import type { Rendered, Style } from '../create.ts'
import {
  bbox,
  drawBubbles,
  finishDefs,
  finishOver,
  FINISHES,
  gummyDefs,
  gummyOver,
  gummyShadow,
  type Finish,
} from '../parts/finish.ts'
import { inscribed } from '../parts/inscribed.ts'
import { known } from '../parts/known.ts'
import {
  BODY_COLOR_NAMES,
  PALETTES,
  pickBase,
  PRESETS,
  type BodyColor,
  type NativePalette,
  type PaletteName,
} from '../parts/palette.ts'
import { smoothPath, type Point } from '../parts/shape.ts'
import { backdrop, SHAPES, type Shape } from '../parts/tile.ts'
import { el, num } from '../svg.ts'
import { colorVars, lch } from './paint.ts'

/** The outline of a Pip's body. */
export type PipForm =
  | 'circle'
  | 'squircle'
  | 'triangle'
  | 'hexagon'
  | 'diamond'
  | 'heart'
  | 'drop'
  | 'pill'
  | 'dome'
  | 'star'
  | 'shield'
  | 'octagon'
  | 'ghost'
  | 'pentagon'
  | 'bean'

export type PipOptions = {
  /** The body colour by name; the seed picks one when unset. */
  color?: BodyColor
  palette?: PaletteName
  /** The body outline. Unset: drawn from the seed. */
  form?: PipForm
  /** The two pill eyes. Default on. */
  face?: boolean
  /** Light and shade over the body. Default `flat`. */
  finish?: Finish
  backdrop?: 'none' | 'tint'
  /** Draws the tint backdrop in this outline. */
  shape?: Shape
}

type Corner = number
/** Vertices, the corner size of each (a fraction of the shorter edge), and the optical size. */
type Polygon = { kind: 'poly'; v: Point[]; t: Corner[]; fit: number }
type Curve = { kind: 'curve'; at: (t: number) => Point; fit: number }

const TAU = Math.PI * 2
const ring = (n: number, start: number): Point[] =>
  Array.from({ length: n }, (_, i): Point => {
    const a = start + (i / n) * TAU
    return [Math.cos(a), Math.sin(a)]
  })

/**
 * Each form in unit space. Polygons get small, crisp cubic corners (never a soft blob); the heart and the drop are smooth curves.
 * `fit` is the size of the longer side in the 100-unit frame, tuned so every form reads as big.
 */
const FORMS: Record<PipForm, Polygon | Curve> = {
  circle: { kind: 'poly', v: ring(4, Math.PI / 4), t: [0.5, 0.5, 0.5, 0.5], fit: 80 },
  squircle: { kind: 'poly', v: ring(4, Math.PI / 4), t: [0.26, 0.26, 0.26, 0.26], fit: 78 },
  triangle: { kind: 'poly', v: ring(3, -Math.PI / 2), t: [0.13, 0.13, 0.13], fit: 88 },
  hexagon: { kind: 'poly', v: ring(6, -Math.PI / 2), t: Array(6).fill(0.14), fit: 84 },
  diamond: { kind: 'poly', v: ring(4, -Math.PI / 2), t: [0.13, 0.13, 0.13, 0.13], fit: 88 },
  pill: {
    kind: 'poly',
    v: [
      [-0.8, -0.5],
      [0.8, -0.5],
      [0.8, 0.5],
      [-0.8, 0.5],
    ],
    t: [0.5, 0.5, 0.5, 0.5],
    fit: 86,
  },
  dome: {
    kind: 'poly',
    v: [
      [-0.5, -0.55],
      [0.5, -0.55],
      [0.5, 0.55],
      [-0.5, 0.55],
    ],
    t: [0.5, 0.5, 0.08, 0.08],
    fit: 82,
  },
  heart: {
    kind: 'curve',
    // The classic heart curve, its bottom tip softened by the spline.
    at: (t) => [
      16 * Math.sin(t) ** 3,
      -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)),
    ],
    fit: 88,
  },
  drop: {
    kind: 'curve',
    // A teardrop with its tip up.
    at: (t) => [Math.sin(t) * Math.sin(t / 2) ** 1.3, -Math.cos(t)],
    fit: 84,
  },
  // A plump four-point sparkle: soft tips and round inner corners (never a five-point star).
  star: {
    kind: 'poly',
    v: Array.from({ length: 8 }, (_, i): Point => {
      const a = -Math.PI / 2 + (i * Math.PI) / 4
      const r = i % 2 ? 0.56 : 1
      return [Math.cos(a) * r, Math.sin(a) * r]
    }),
    t: [0.16, 0.5, 0.16, 0.5, 0.16, 0.5, 0.16, 0.5],
    fit: 88,
  },
  shield: {
    kind: 'poly',
    v: [
      [0, -0.8],
      [0.68, -0.58],
      [0.62, 0.12],
      [0, 0.82],
      [-0.62, 0.12],
      [-0.68, -0.58],
    ],
    t: [0.1, 0.14, 0.3, 0.14, 0.3, 0.14],
    fit: 84,
  },
  octagon: { kind: 'poly', v: ring(8, Math.PI / 8), t: Array(8).fill(0.12), fit: 82 },
  ghost: {
    kind: 'curve',
    // A dome over a wavy hem.
    at: (t) =>
      Math.sin(t) < 0
        ? [Math.cos(t), Math.sin(t)]
        : [
            Math.cos(t),
            0.9 * Math.min(1, Math.sin(t) * 3) + 0.08 * Math.cos(Math.cos(t) * Math.PI * 3),
          ],
    fit: 84,
  },
  // 2.0
  pentagon: { kind: 'poly', v: ring(5, -Math.PI / 2), t: Array(5).fill(0.14), fit: 86 },
  bean: {
    kind: 'curve',
    // A kidney bean: an oval pinched in at the top.
    at: (t) => {
      const fromTop = Math.atan2(Math.sin(t + Math.PI / 2), Math.cos(t + Math.PI / 2))
      const r = 1 - 0.24 * Math.exp(-((fromTop / 0.55) ** 2))
      return [Math.cos(t) * r * 1.18, Math.sin(t) * r * 0.86]
    },
    fit: 86,
  },
}
/** The seeded pool: every form (2.0). */
export const PIP_FORMS = Object.keys(FORMS) as PipForm[]
const FORM_NAMES = PIP_FORMS

/** A cubic that bends to the next edge: 0.55 of the way to the vertex makes a right angle round. */
const K = 0.55

/** Path and outline samples of a polygon with rounded corners. */
function roundedPolygon(v: Point[], t: Corner[]): { d: string; poly: Point[] } {
  const n = v.length
  const lerp = (a: Point, b: Point, f: number): Point => [
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
  ]
  const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1])
  let d = ''
  const poly: Point[] = []
  for (let i = 0; i < n; i++) {
    const p = v[(i + n - 1) % n]!
    const c = v[i]!
    const q = v[(i + 1) % n]!
    const r = t[i]! * Math.min(dist(p, c), dist(c, q))
    const a = lerp(c, p, r / dist(p, c))
    const b = lerp(c, q, r / dist(c, q))
    const c1 = lerp(a, c, K)
    const c2 = lerp(b, c, K)
    d += `${i ? 'L' : 'M'}${num(a[0])} ${num(a[1])}C${num(c1[0])} ${num(c1[1])} ${num(c2[0])} ${num(c2[1])} ${num(b[0])} ${num(b[1])}`
    for (let s = 0; s <= 8; s++) {
      const u = s / 8
      const w = 1 - u
      poly.push([
        w * w * w * a[0] + 3 * w * w * u * c1[0] + 3 * w * u * u * c2[0] + u * u * u * b[0],
        w * w * w * a[1] + 3 * w * w * u * c1[1] + 3 * w * u * u * c2[1] + u * u * u * b[1],
      ])
    }
  }
  return { d: d + 'Z', poly }
}

/** The form, turned and squashed, then scaled to its optical size around the frame center. */
function body(form: PipForm, turn: number, squash: number): { d: string; poly: Point[] } {
  const spec = FORMS[form]
  const cos = Math.cos(turn)
  const sin = Math.sin(turn)
  const move = ([x, y]: Point): Point => [
    (x * cos - y * sin) * squash,
    (x * sin + y * cos) / squash,
  ]
  const raw =
    spec.kind === 'poly'
      ? spec.v.map(move)
      : Array.from({ length: 36 }, (_, i) => move(spec.at((i / 36) * TAU)))
  const shape = (pts: Point[]) =>
    spec.kind === 'poly'
      ? roundedPolygon(pts, spec.t)
      : { d: smoothPath(pts.filter((_, i) => i % 2 === 0)), poly: pts }
  // Fit on the drawn outline, not the vertices: rounded corners stop short of them.
  const box = bbox(shape(raw).poly)
  const s = spec.fit / Math.max(box.w, box.h)
  const ox = 50 - (box.x + box.w / 2) * s
  const oy = 50 - (box.y + box.h / 2) * s
  return shape(raw.map(([x, y]): Point => [x * s + ox, y * s + oy]))
}

/** Faces are dots of ink: never thinner than this, so they still read at 24px. */
export const MIN_EYE = 4.6

/** Flat geometric characters with two pill eyes. */
export const pip: Style<PipOptions> = {
  name: 'pip',
  defaults: { palette: 'vivid', face: true, finish: 'flat', backdrop: 'none' },
  options: {
    form: PIP_FORMS,
    face: [true, false],
    finish: Object.keys(FINISHES),
    backdrop: ['none', 'tint'],
    color: BODY_COLOR_NAMES,
    palette: PRESETS.characters,
    shape: Object.keys(SHAPES),
  },
  native: Object.keys(PALETTES) as NativePalette[],
  render({ rng, id }, opts): Rendered {
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    const finish = known(FINISHES, opts.finish) ?? 'flat'
    const b = pickBase(rng, palette, opts.color)
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('pip')
    const drawnForm = g.pick(FORM_NAMES)
    const turn = g.float(-0.2, 0.2)
    const squash = g.float(0.95, 1.05)
    const spread = g.float(0.3, 0.4)
    const gazeX = g.float(-0.14, 0.14)
    const gazeY = g.float(-0.12, 0.06)
    const tilt = g.float(-7, 7)
    const tall = g.float(1.9, 2.35)
    const form = known(FORMS, opts.form) ?? drawnForm

    const { d, poly } = body(form, form === 'circle' ? 0 : turn, squash)
    const [x, y, r] = inscribed(poly)
    // The gloss highlight goes by the inscribed circle, so it never floats off a tip or a lobe.
    const light = { x: x - r * 1.2, y: y - r * 1.2, w: r * 2.4, h: r * 2.4 }
    const color = colorVars()
    let out = el('path', { d, fill: color(lch(b.l, b.c, b.h)) }) + finishOver(finish, id, d, light)
    let gummy = ''
    if (finish === 'gummy') {
      const box = bbox(poly)
      gummy = gummyDefs(id, color(lch(Math.min(b.l + 0.14, 0.97), b.c * 0.7, b.h)), b)
      out =
        gummyShadow(id, box) +
        out +
        gummyOver(
          id,
          d,
          box,
          poly,
          [box.x + box.w / 2, box.y + box.h / 2],
          drawBubbles(rng.fork('gummy'), poly.length),
          opts.face !== false ? [x, y, r] : undefined,
        )
    }
    const tile = known(SHAPES, opts.shape)
    if (opts.backdrop === 'tint' || tile)
      out = backdrop(tile, `var(--avatar-bg, ${lch(0.95, 0.03, b.h)})`) + out
    const picks: Record<string, unknown> = { palette, hue: Math.round(b.h), form }
    if (BODY_COLOR_NAMES.includes(opts.color as BodyColor)) picks.color = opts.color
    if (finish !== 'flat') picks.finish = finish
    if (tile) picks.shape = tile

    if (opts.face !== false) {
      const w = Math.min(10, Math.max(MIN_EYE, r * 0.24))
      const h = w * tall
      const cx = x + gazeX * r
      const cy = y - r * 0.08 + gazeY * r
      const ink = lch(0.22, 0.035, b.h)
      let eyes = ''
      for (const k of [-1, 1]) {
        const ex = k * spread * r
        eyes +=
          el('rect', { x: ex - w / 2, y: -h / 2, width: w, height: h, rx: w / 2, fill: ink }) +
          // The library's signature light: a small glint toward the top-left of each eye.
          el('circle', {
            cx: ex - w * 0.12,
            cy: -h / 2 + w * 0.52,
            r: w * 0.2,
            fill: '#fff',
            opacity: 0.9,
          })
      }
      out += el('g', { transform: `translate(${num(cx)} ${num(cy)}) rotate(${num(tilt)})` }, eyes)
    }
    return { defs: finishDefs(finish, id, b.h) + gummy, body: out, picks }
  },
}
