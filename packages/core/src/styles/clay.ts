import type { Rendered, Style } from '../create.ts'
import { face } from '../parts/face.ts'
import {
  bbox,
  drawBubbles,
  finishDefs,
  finishOver,
  FINISHES,
  gummyDefs,
  gummyOver,
  gummyPart,
  gummyShadow,
  shadeOnly,
  type Box,
} from '../parts/finish.ts'
import { inscribed } from '../parts/inscribed.ts'
import { known } from '../parts/known.ts'
import { BODY_COLOR_NAMES, PALETTES, pickBase, type BodyColor } from '../parts/palette.ts'
import { backdrop, SHAPES } from '../parts/tile.ts'
import { ALL_FAMILIES, genome, smoothPath, type Family, type Point } from '../parts/shape.ts'
import { el, num } from '../svg.ts'
import type { BlobOptions } from './blob.ts'
import { BLOB_NATIVE, BLOB_OPTIONS } from './morph.ts'
import { colorVars, lch } from './paint.ts'

// Clay always has a face, so it takes no `face`.
const { face: _, ...CLAY_OPTIONS } = BLOB_OPTIONS

export type ClayOptions = Omit<BlobOptions, 'face'> & {
  /** `jelly`: the blob with nub arms. `hood`: a hood with animal ears. `mochi`: a squat dome on little feet. Each takes its outline from `family`. */
  body?: ClayBody
  /** Seeded only on the hood; set, it shows on every body, and with no `body` it picks the hood. */
  ears?: ClayEars
}
export type ClayBody = 'jelly' | 'hood' | 'mochi'
export type ClayEars = 'cat' | 'bear' | 'bunny' | 'fox' | 'mouse' | 'horn'

const BODIES = { jelly: true, hood: true, mochi: true }
const EARS = { cat: true, bear: true, bunny: true, fox: true, mouse: true, horn: true }
export const CLAY_BODIES = Object.keys(BODIES) as ClayBody[]
export const CLAY_EARS = Object.keys(EARS) as ClayEars[]
/** Stretches a family outline into a box. */
const fit = (poly: Point[], x: number, y: number, w: number, h: number): Point[] => {
  const b = bbox(poly)
  return poly.map(([px, py]): Point => [x + ((px - b.x) * w) / b.w, y + ((py - b.y) * h) / b.h])
}
/**
 * Cuts an outline along a level line, low enough to keep at least half its width, and closes it
 * with `hem` (from one end of the cut to the other). Returns the closed outline and its cut.
 */
function cut(
  poly: Point[],
  frac: number,
  hem: (from: number, to: number, y: number) => Point[],
): { pts: Point[]; level: number; left: number; right: number } {
  const b = bbox(poly)
  const n = poly.length
  let level = b.y + b.h * frac
  let arc: Point[] = []
  let ends: [number, number] = [0, 0]
  for (let step = 0; step < 40; step++, level -= 1) {
    // Every run of points above the line; the longest is the body.
    let best: Point[] = []
    let bestEnds: [number, number] = [0, 0]
    for (let at = 0; at < n; at++) {
      const p = poly[at]!
      const q = poly[(at + n - 1) % n]!
      if (!(p[1] < level && q[1] >= level)) continue
      const run: Point[] = []
      let j = at
      while (poly[j]![1] < level && run.length < n) {
        run.push(poly[j]!)
        j = (j + 1) % n
      }
      if (run.length > best.length) {
        const cross = (a: Point, c: Point) =>
          a[0] + ((c[0] - a[0]) * (level - a[1])) / (c[1] - a[1])
        best = run
        bestEnds = [cross(q, p), cross(poly[(j + n - 1) % n]!, poly[j]!)]
      }
    }
    arc = best
    ends = bestEnds
    if (Math.abs(ends[1] - ends[0]) >= b.w * 0.5) break
  }
  const [x0, x1] = ends
  return {
    pts: [...arc.filter((_, i) => i % 3 === 0), ...hem(x1, x0, level)],
    level,
    left: Math.min(x0, x1),
    right: Math.max(x0, x1),
  }
}
/** A hem along the cut: `n` steps, each lifted or dropped by `wave`. */
const hemLine =
  (n: number, wave: (t: number) => number) =>
  (from: number, to: number, y: number): Point[] =>
    Array.from({ length: n + 1 }, (_, i): Point => [from + ((to - from) * i) / n, y + wave(i / n)])
/** Where each ear meets the head: its distance from the middle. */
const EAR_AT: Record<ClayEars, number> = {
  cat: 33,
  bear: 27,
  fox: 30,
  horn: 19,
  mouse: 30,
  bunny: 14,
}
const FAMILIES: Family[] = ['egg', 'duo', 'cushion', 'tri']
const ANY_FAMILY = Object.fromEntries(ALL_FAMILIES.map((f) => [f, true])) as Record<Family, true>
const INNER_EAR = lch(0.82, 0.08, 12)

const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${num(cx)} ${num(cy - ry)}A${num(rx)} ${num(ry)} 0 1 1 ${num(cx)} ${num(cy + ry)}A${num(rx)} ${num(ry)} 0 1 1 ${num(cx)} ${num(cy - ry)}Z`
const rotate = (a: number, x: number, y: number) => `rotate(${num(a)} ${num(x)} ${num(y)})`
/** A line pressed into the clay: a lit lip under a dark wall, in any colour theme. */
const groove = (d: string, w: number, t = '') =>
  ['#fff', '#000']
    .map((stroke, k) =>
      el('path', {
        d,
        fill: 'none',
        stroke,
        'stroke-width': w,
        'stroke-linecap': 'round',
        opacity: k ? 0.22 : 0.4,
        transform: k ? t : 'translate(0.5 0.7)' + t,
      }),
    )
    .join('')
/** A thumb dent: a lit lower lip, the clay pressed back over it, then the shaded hollow. */
const dent = ([x, y]: Point, a: number, fill: string) =>
  (
    [
      [0.6, 0.8, 6, '#fff', 0.5],
      [0, 0, 6, fill],
      [-0.2, -0.3, 5.6, '#000', 0.12],
    ] as const
  )
    .map(([dx, dy, rx, f, opacity]) =>
      el('ellipse', {
        cx: x + dx,
        cy: y + dy,
        rx,
        ry: rx * 0.7,
        fill: f,
        opacity,
        transform: rotate(a, x, y),
      }),
    )
    .join('')
/** A few ridges of a fingerprint left in the clay. */
const print = ([x, y]: Point, a: number) =>
  el(
    'g',
    { opacity: 0.85 },
    groove(
      [3, 4.4, 5.8, 7.2]
        .map(
          (r) =>
            `M${num(x - r * 0.57)} ${num(y + 5 - r * 0.82)}A${r} ${r} 0 0 1 ${num(x + r * 0.57)} ${num(y + 5 - r * 0.82)}`,
        )
        .join(''),
      0.6,
      ' ' + rotate(a, x, y),
    ),
  )
/** The seam where a part is pressed on: the run of the outline within `r` of the part. */
const seam = (poly: Point[], cx: number, cy: number, r = 7.5) => {
  const n = poly.length
  const near = (i: number) => Math.hypot(poly[i % n]![0] - cx, poly[i % n]![1] - cy) < r
  let at = 0
  while (at < n && !(near(at) && !near(at + n - 1))) at++
  const run: Point[] = []
  for (let i = at; at < n && near(i) && run.length < n; i++) run.push(poly[i % n]!)
  return run.length > 1
    ? groove('M' + run.map(([x, y]) => `${num(x)} ${num(y)}`).join('L'), 1.1)
    : ''
}

/** Squishy 3D clay figures: a `jelly` blob with nub arms, or a `hood` with animal ears. */
export const clay: Style<ClayOptions> = {
  name: 'clay',
  defaults: { finish: 'soft', palette: 'vivid', backdrop: 'none' },
  options: { body: CLAY_BODIES, ears: CLAY_EARS, family: ALL_FAMILIES, ...CLAY_OPTIONS },
  native: BLOB_NATIVE,
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    const finish = known(FINISHES, opts.finish) ?? 'soft'
    const b = pickBase(rng, palette, opts.color)
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('clay')
    const drawnBody = g.pick(CLAY_BODIES)
    const drawnFamily = g.pick(FAMILIES)
    const armAt = g.float(0.56, 0.68)
    const wave = g.next() < 0.33
    const leftAngle = g.float(18, 34)
    const rightAngle = g.float(18, 34)
    const drawnEars = g.pick(CLAY_EARS)
    // The hood is the body made for ears, so setting `ears` alone picks it; with `body` set too, any
    // body wears them.
    const body = known(BODIES, opts.body) ?? (known(EARS, opts.ears) ? 'hood' : drawnBody)
    // Every body takes its outline from the family shape.
    const outline = genome(rng, known(ANY_FAMILY, opts.family) ?? drawnFamily)

    const color = colorVars()
    const base = color(lch(b.l, b.c, b.h))
    // Hand-made marks and the second clay (arms, ears, feet) come from their own fork.
    const m = rng.fork('clay-marks')
    const dark = color(lch(b.l - 0.05, b.c, b.h + (m.next() < 0.5 ? 1 : -1) * m.float(35, 65)))
    const marks = [0, 1, 2].map(() => [m.next(), m.float(-30, 30)] as const)
    const rough = (pts: Point[]) =>
      pts.map(([x, y]): Point => [x + m.float(-0.5, 0.5), y + m.float(-0.5, 0.5)])
    // Two thumb dents and a fingerprint on the top of the body, a little in from its edge.
    const press = (pts: Point[], cx: number, cy: number, k: number) => {
      const top = pts.filter((p) => p[1] < cy)
      return marks
        .map(([f, a], i) => {
          const [px, py] = top[Math.floor(f * top.length)]!
          const q: Point = [px + (cx - px) * k, py + (cy - py) * k]
          return i < 2 ? dent(q, a, base) : print(q, a * 3)
        })
        .join('')
    }
    // Clay is matte: soft keeps its shade but only a faint, broad light.
    const over = (d: string, box: Box) =>
      finish === 'soft'
        ? shadeOnly(id, d) + el('path', { d, fill: `url(#${id('fl')})`, opacity: 0.4 })
        : finishOver(finish, id, d, box)
    const picks: Record<string, unknown> = {
      palette,
      hue: Math.round(b.h),
      body,
      family: outline.family,
      finish,
    }
    if (BODY_COLOR_NAMES.includes(opts.color as BodyColor)) picks.color = opts.color
    let out = ''
    let at: { x: number; y: number; r: number }
    // Gummy: its defs, bubbles (from their own fork) and pooled shadow; the jelly goes on below.
    const gummy = finish === 'gummy'
    const bubbles = gummy ? drawBubbles(rng.fork('gummy'), 48) : []
    const gummyDef = gummy
      ? gummyDefs(id, color(lch(Math.min(b.l + 0.14, 0.97), b.c * 0.7, b.h)), b)
      : ''
    let shadowBox: Box | undefined
    const jelly = (
      d: string,
      box: Box,
      edge: Point[],
      center: readonly [number, number],
      f: { x: number; y: number; r: number },
    ) => (gummy ? gummyOver(id, d, box, edge, center, bubbles, [f.x, f.y, f.r]) : '')

    // The hood always wears ears; jelly and mochi only when they are set.
    const setEars = known(EARS, opts.ears)
    /**
     * Ears grown from the body: its own clay and finish, softer tips, scaled to
     * the narrower top and sunk into it. Each entry: outer path, inner path, inner fill, and the
     * ear's left-side base point in the hood drawing it is sized from.
     */
    // The hood lining and the fox and horn insides share one colour, kept as --avatar-c3.
    const lining = color(lch(0.95, 0.025, b.h + 30))
    const SOFT: Record<ClayEars, readonly [string, string, string, number, number]> = {
      cat: [
        'M18 40L24 11Q26 5 31 8L47 25Z',
        'M24.6 32L27.4 16Q28.4 13 31 15L39 24Z',
        INNER_EAR,
        31,
        30,
      ],
      bear: [ellipse(23, 25, 11, 11), ellipse(23, 25, 5.8, 5.8), INNER_EAR, 23, 33],
      bunny: [ellipse(36, 17, 7.5, 17), ellipse(36, 19, 3.6, 12), INNER_EAR, 36, 31],
      fox: [
        // Taller and sharper than the cat's, with a pale inside.
        'M15 44L22.6 3Q23.6 -0.4 27.4 2L47 28.5Z',
        'M20.8 37L25 11.4L38.4 29Z',
        lining,
        29,
        32,
      ],
      mouse: [ellipse(20, 26, 15, 15), ellipse(20, 26, 8.4, 8.4), INNER_EAR, 20, 37],
      horn: [
        'M24 32Q22 14 30 8Q33 18 39 26Z',
        'M28.6 16Q29.4 11 30.4 9.6Q32 15 34.6 19Z',
        lining,
        31,
        29,
      ],
    }
    const softEars = (ears: ClayEars, pts: Point[], sx: number, at: number) => {
      const [outer, inner, fill, bx, by] = SOFT[ears]
      const top = (x: number) =>
        Math.min(70, ...pts.filter((p) => Math.abs(p[0] - x) < 4 && p[1] < 60).map((p) => p[1]))
      const shade = (d: string, t: string) =>
        gummy ? gummyPart(id, d, t) : finish === 'flat' ? '' : shadeOnly(id, d, t)
      return ([-1, 1] as const)
        .map((k) => {
          const x = 50 + k * at
          // Sunk 3 units into the top, so the body hides the base.
          const place = `translate(${num(x)} ${num(top(x) + 3)}) scale(${-k * sx} ${sx}) translate(${num(-bx)} ${num(-by)})`
          const tilt = ears === 'bunny' ? ` rotate(-12 ${bx} 17)` : ''
          const t = place + tilt
          return (
            el('path', { d: outer, fill: base, transform: t }) +
            shade(outer, t) +
            el('path', { d: inner, fill, transform: t })
          )
        })
        .join('')
    }
    const softSeams = (pts: Point[], at: number) =>
      [-1, 1]
        .map((k) => {
          const x = 50 + k * at
          const y = Math.min(
            70,
            ...pts.filter((p) => Math.abs(p[0] - x) < 4 && p[1] < 60).map((p) => p[1]),
          )
          return seam(pts, x, y, 6)
        })
        .join('')
    if (body === 'jelly') {
      // Shrink the body so the arms fit inside the frame.
      const poly = rough(
        outline.poly.map(([x, y]): Point => [50 + (x - 50) * 0.78, 53 + (y - 50) * 0.8]),
      )
      const d = smoothPath(poly.filter((_, i) => i % 3 === 0))
      const box = bbox(poly)
      const ay = box.y + box.h * armAt
      const near = poly.filter((p) => Math.abs(p[1] - ay) < 5).map((p) => p[0])
      const lx = Math.min(...near)
      const rx = Math.max(...near)
      const arm = (x: number, y: number, a: number) => {
        const p = ellipse(x, y, 7.5, 5.2)
        const t = rotate(a, x, y)
        return (
          el('path', { d: p, fill: dark, transform: t }) +
          (gummy ? gummyPart(id, p, t) : finish === 'flat' ? '' : shadeOnly(id, p, t))
        )
      }
      const earAt = Math.min(15, box.w * 0.24)
      if (setEars) {
        out += softEars(setEars, poly, 0.6, earAt)
        picks.ears = setEars
      }
      out += arm(lx + 1, ay, leftAngle)
      out += wave ? arm(rx + 1, ay - 13, -62) : arm(rx - 1, ay, -rightAngle)
      const [x, y, r] = inscribed(poly)
      at = { x, y, r }
      out +=
        el('path', { d, fill: base }) +
        press(poly, x, y, 0.2) +
        over(d, box) +
        jelly(d, box, poly, [box.x + box.w / 2, box.y + box.h / 2], at) +
        seam(poly, lx + 1, ay) +
        (wave ? seam(poly, rx + 1, ay - 13) : seam(poly, rx - 1, ay)) +
        (setEars ? softSeams(poly, earAt) : '')
      shadowBox = box
      picks.wave = wave
    } else if (body === 'mochi') {
      // A squat dome cut flat, on little feet.
      const { pts, level, left, right } = cut(
        rough(fit(outline.poly, 14, 28, 72, 70)),
        0.82,
        hemLine(6, () => 0),
      )
      const d = smoothPath(pts)
      const box = bbox(pts)
      const [x, y, r] = inscribed(pts)
      at = { x, y, r }
      const mid = (left + right) / 2
      const spread = Math.max(6, Math.min(17, (right - left) / 2 - 7))
      const foot = (fx: number) => {
        const f = ellipse(fx, level + 2, 8, 4.4)
        return el('path', { d: f, fill: dark }) + (gummy ? gummyPart(id, f) : '')
      }
      const earAt = Math.min(17, box.w * 0.25)
      if (setEars) {
        out += softEars(setEars, pts, 0.66, earAt)
        picks.ears = setEars
      }
      out +=
        foot(mid - spread) +
        foot(mid + spread) +
        el('path', { d, fill: base }) +
        press(pts, x, y, 0.2) +
        over(d, box) +
        jelly(d, box, pts, [box.x + box.w / 2, box.y + box.h / 2], at) +
        [-1, 1]
          .map((k) => groove(`M${num(mid + k * spread - 5.5)} ${num(level)}h11`, 1.1))
          .join('') +
        (setEars ? softSeams(pts, earAt) : '')
      shadowBox = box
    } else {
      const ears = known(EARS, opts.ears) ?? drawnEars
      // The family outline, blended with the classic round hood so it still reads as a hood.
      const head = rough(fit(outline.poly, 11, 22, 78, 72)).map(([px, py]): Point => {
        const t = Math.atan2(py - 58, px - 50)
        return [
          (50 + 39 * Math.cos(t)) * 0.35 + px * 0.65,
          (58 + 36 * Math.sin(t)) * 0.35 + py * 0.65,
        ]
      })
      out += softEars(ears, head, 0.86, EAR_AT[ears])
      const d = smoothPath(head.filter((_, i) => i % 3 === 0))
      const hood = bbox(head)
      // The face opening: the same outline, smaller and rounder, a little low.
      const hole = head.map(([px, py]): Point => {
        const t = Math.atan2(py - 58, px - 50)
        return [
          50 + ((px - 50) * 0.65 + 25.5 * Math.cos(t)) / 2,
          63 + ((py - 58) * 0.62 + 22.5 * Math.sin(t)) / 2,
        ]
      })
      const [hx, hy, hr] = inscribed(hole)
      at = { x: hx, y: hy, r: Math.min(21, hr) }
      shadowBox = hood
      out +=
        el('path', { d, fill: base }) +
        press(head, 50, 58, 0.16) +
        over(d, hood) +
        jelly(d, hood, head, [50, 58], at) +
        softSeams(head, EAR_AT[ears]) +
        // The darker inner edge gives the opening depth.
        el('path', {
          d: smoothPath(hole.filter((_, i) => i % 3 === 0)),
          fill: lining,
          stroke: dark,
          'stroke-width': 3.2,
        })
      picks.ears = ears
    }

    if (gummy && shadowBox) out = gummyShadow(id, shadowBox) + out
    const shape = known(SHAPES, opts.shape)
    if (opts.backdrop === 'tint' || shape)
      out = backdrop(shape, `var(--avatar-bg, ${lch(0.95, 0.03, b.h)})`) + out
    if (shape) picks.shape = shape
    // Its own expression pick; pressed-in holes and grooves.
    const f = face(rng, { ...at, hue: b.h }, opts, undefined, {
      salt: 'clay-face',
      look: 'pressed',
    })
    out += f.svg
    picks.expression = f.expression
    return { defs: finishDefs(finish, id, b.h) + gummyDef, body: out, picks }
  },
}
