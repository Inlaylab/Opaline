import type { Rendered, Style } from '../create.ts'
import {
  bbox,
  drawBubbles,
  finishDefs,
  finishOver,
  gummyDefs,
  gummyOver,
  type Finish,
} from '../parts/finish.ts'
import {
  ci,
  ell,
  f1,
  framed,
  hueOf,
  lch,
  ln,
  numOr,
  p,
  pk,
  rr,
  shapeOf,
  SHAPE_NAMES,
  smooth,
  type Pt,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'
import { CREATURE_TOPS, drawTop, TOP_BEHIND, type CreatureTop } from '../parts/tops.ts'
import { R4_PUPIL, R4_TONGUE, TOY_EYES, type ToyEyes } from '../parts/toy.ts'

export type PeekersBody = 'round' | 'tall' | 'blob' | 'fuzzy' | 'wide'
/** The creature tops: horns, ears, sprouts and more. */
export type PeekersTop = CreatureTop
export type PeekersPattern = 'spots' | 'belly' | 'stripes' | 'freckles' | 'none'
export type PeekersMouth = 'smile' | 'open' | 'grin' | 'tooth' | 'smirk' | 'flat'
/** Face on, leaning in from the side, or peeking over a ledge. */
export type PeekersView = 'front' | 'side' | 'ledge'
export type PeekersOptions = {
  body?: PeekersBody
  top?: PeekersTop
  /** How many eyes: 1, 2 or 3. */
  count?: number
  /** Kept off the face. */
  pattern?: PeekersPattern
  eyes?: ToyEyes
  /** Smiles and small teeth only. */
  mouth?: PeekersMouth
  /** Over a ledge only the eyes and top show. */
  view?: PeekersView
  /** Light and shade over the body. Default `flat`. */
  finish?: Finish
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

export const PEEKERS_BODY: readonly PeekersBody[] = ['round', 'tall', 'blob', 'fuzzy', 'wide']
// Ram horns and wings are near white and vanish on the pale wall.
export const PEEKERS_TOP: readonly PeekersTop[] = CREATURE_TOPS.filter(
  (x) => x !== 'ram' && x !== 'wings',
)
/** In the lab's draw order (two, one, three). */
export const PEEKERS_COUNT: readonly number[] = [2, 1, 3]
export const PEEKERS_PATTERN: readonly PeekersPattern[] = [
  'spots',
  'belly',
  'stripes',
  'freckles',
  'none',
]
export const PEEKERS_EYES = TOY_EYES
export const PEEKERS_MOUTH: readonly PeekersMouth[] = [
  'smile',
  'open',
  'grin',
  'tooth',
  'smirk',
  'flat',
]
export const PEEKERS_FINISH: readonly Finish[] = ['flat', 'soft', 'gloss', 'gummy']
export const PEEKERS_VIEW: readonly PeekersView[] = ['front', 'side', 'ledge']

const bumps = (cx: number, cy: number, r: number, a0: number, a1: number, n: number, br: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180
    const x = cx + r * Math.cos(a)
    const y = cy + r * Math.sin(a)
    return `M${f1(x - br)} ${f1(y)}a${br} ${br} 0 1 0 ${2 * br} 0a${br} ${br} 0 1 0 ${-2 * br} 0Z`
  }).join('')
/** An ellipse as a path, wound like `bumps` so the two fill as one. */
const oval = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`
const ring = (cx: number, cy: number, rx: number, ry: number): Pt[] =>
  Array.from({ length: 32 }, (_, i): Pt => [
    cx + rx * Math.cos((i / 32) * 2 * Math.PI),
    cy + ry * Math.sin((i / 32) * 2 * Math.PI),
  ])
// A lopsided pear: a small head lump to one side, wide at the foot.
const BLOB: Pt[] = [
  [2, 112],
  [6, 78],
  [16, 50],
  [26, 30],
  [42, 20],
  [56, 24],
  [64, 36],
  [82, 50],
  [96, 76],
  [98, 112],
]

/** A four-point white star glint centred on x, y, s long. */
const glint = (x: number, y: number, s: number) =>
  p(
    `M${f1(x)} ${f1(y - s)}Q${f1(x)} ${f1(y)} ${f1(x + s)} ${f1(y)}Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y + s)}Q${f1(x)} ${f1(y)} ${f1(x - s)} ${f1(y)}Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y - s)}Z`,
    '#fff',
  )

/** Smooth, shy monsters that face you, lean in from one side or peek over a ledge. */
export const peekers: Style<PeekersOptions> = {
  name: 'peekers',
  defaults: { shape: 'circle' },
  options: {
    body: PEEKERS_BODY,
    top: PEEKERS_TOP,
    count: PEEKERS_COUNT,
    pattern: PEEKERS_PATTERN,
    eyes: PEEKERS_EYES,
    mouth: PEEKERS_MOUTH,
    view: PEEKERS_VIEW,
    finish: PEEKERS_FINISH,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('peekers')
    const h = hueOf(rng)
    const body = pk(g, opts.body, PEEKERS_BODY)
    const top = pk(g, opts.top, PEEKERS_TOP)
    const count = numOr(g, opts.count, PEEKERS_COUNT)
    const pattern = pk(g, opts.pattern, PEEKERS_PATTERN)
    const eyes = pk(g, opts.eyes, PEEKERS_EYES)
    const mouth = pk(g, opts.mouth, PEEKERS_MOUTH)
    const finish = PEEKERS_FINISH.includes(opts.finish!) ? opts.finish! : 'flat'
    const bh = (h + g.pick([0, 0, 140, 200])) % 360
    const drawnView = g.pick(['front', 'front', 'side', 'ledge'] as const)
    const view = PEEKERS_VIEW.includes(opts.view!) ? opts.view! : drawnView
    const flip = g.next() < 0.5
    const M = [0.68, 0.15, bh] as const
    const B = lch(...M)
    const Bd = lch(M[0] - 0.12, M[1], M[2])
    const Bl = lch(M[0] + 0.14, M[1] * 0.7, M[2] + 8)
    const bg = lch(0.9, 0.07, (bh + 170) % 360)
    const ink = lch(0.26, 0.06, bh)
    const ty = { round: 22, tall: 12, blob: 22, fuzzy: 22, wide: 46 }[body]
    // The face sits higher on the tall body and lower on the wide one.
    const fy = { round: 0, tall: -4, blob: 2, fuzzy: 0, wide: 12 }[body]
    // Each body as one path (for the finish) and its edge points (for gummy bubbles).
    const [d, edge]: [string, Pt[]] =
      body === 'round'
        ? [oval(50, 66, 44, 44), ring(50, 66, 44, 44)]
        : body === 'tall'
          ? [rr(24, ty, 52, 100, 26), ring(50, ty + 50, 26, 50)]
          : body === 'blob'
            ? [smooth(BLOB), BLOB]
            : body === 'fuzzy'
              ? [oval(50, 66, 42, 42) + bumps(50, 66, 42, 200, 340, 9, 6), ring(50, 66, 42, 42)]
              : [oval(50, 84, 50, 38), ring(50, 84, 50, 38)]
    const top0 = drawTop(
      top,
      ty,
      (dl, cm = 1, dh = 0) => lch(M[0] + dl, M[1] * cm, M[2] + dh),
      (bh + 170) % 360,
    )
    let s = (TOP_BEHIND.has(top) ? top0 : '') + p(d, B) + (TOP_BEHIND.has(top) ? '' : top0)
    // Pattern, kept off the face and clipped to the body.
    let pt = ''
    if (pattern === 'belly') pt += ell(50, 104, 28, 22, Bl)
    if (pattern === 'stripes') {
      // Tiger flank stripes in from both sides, clear of the face, over the lower bands.
      const xi = body === 'tall' ? 35 : 22
      for (const y of [48, 60, 72])
        for (const [a, b] of [
          [0, xi],
          [100, 100 - xi],
        ] as const)
          pt += p(
            `M${a} ${y - 4 + fy}Q${(a + b) / 2} ${y - 2.4 + fy} ${b} ${y + 0.6 + fy}Q${(a + b) / 2} ${y + 2.6 + fy} ${a} ${y + 4 + fy}Z`,
            Bd,
            'opacity=".75"',
          )
      pt += ln(
        `M10 ${86 + fy}Q50 ${96 + fy} 90 ${86 + fy}M8 ${96 + fy}Q50 ${106 + fy} 92 ${96 + fy}`,
        Bd,
        3.2,
        'opacity=".7"',
      )
    }
    if (pattern === 'spots')
      for (const [x, y, r] of [
        [20, 58, 4],
        [80, 62, 5],
        [24, 80, 3],
        [78, 84, 3.4],
        [30, 40, 2.6],
        [72, 42, 2.4],
      ] as const)
        pt += ci(x + g.float(-2, 2), y + g.float(-2, 2), r, Bd, 'opacity=".55"')
    if (pattern === 'freckles')
      for (const x of [32, 35, 38, 62, 65, 68]) pt += ci(x, 64 + fy + (x % 2), 0.9, Bd)
    if (pt) {
      const cid = id('pc')
      s += `<clipPath id="${cid}"><path d="${d}"/></clipPath><g clip-path="url(#${cid})">${pt}</g>`
    }
    const E: readonly (readonly [number, number, number])[] =
      count === 1
        ? [[50, 52, 1.7]]
        : count === 3
          ? [
              [37, 56, 1.15],
              [63, 56, 1.15],
              [50, 42, 0.95],
            ]
          : [
              [39, 54, 1.35],
              [61, 54, 1.35],
            ]
    // The finish lies over the body and its pattern, under the face.
    const defs: string[] = []
    const box = bbox(edge)
    if (finish === 'gummy') {
      defs.push(
        gummyDefs(id, lch(Math.min(M[0] + 0.14, 0.97), M[1] * 0.7, M[2]), {
          l: M[0],
          c: M[1],
          h: M[2],
        }),
      )
      s += gummyOver(
        id,
        d,
        box,
        edge,
        [50, 62],
        drawBubbles(rng.fork('gummy'), edge.length),
        [50, 60, 24],
      )
    } else if (finish !== 'flat') {
      defs.push(finishDefs(finish, id, bh))
      s += finishOver(finish, id, d, box)
    }
    let face = ''
    for (const [x, y, k] of E) {
      const r = 4.4 * k
      face +=
        eyes === 'happy' || (eyes === 'wink' && x > 50) || (eyes === 'wink' && E.length === 1)
          ? ln(
              `M${f1(x - r)} ${f1(y + r * 0.35)}Q${x} ${f1(y - r * 1.05)} ${f1(x + r)} ${f1(y + r * 0.35)}`,
              ink,
              2.2,
            )
          : eyes === 'sleepy'
            ? ell(x, y, r, r * 1.1, '#fff') +
              ci(x, y + r * 0.25, r * 0.6, R4_PUPIL) +
              p(
                `M${f1(x - r - 0.4)} ${f1(y)}A${f1(r + 0.4)} ${f1(r * 1.1 + 0.4)} 0 0 1 ${f1(x + r + 0.4)} ${f1(y)}Z`,
                B,
              ) +
              ln(`M${f1(x - r)} ${f1(y)}H${f1(x + r)}`, ink, 1.4)
            : eyes === 'shine'
              ? // Glossy: a bigger pupil with a star glint and a second catch-light.
                ell(x, y, r, r * 1.1, '#fff') +
                ci(x + 0.3 * k, y + 0.5 * k, r * 0.72, R4_PUPIL) +
                glint(x - 0.7 * k, y - 0.8 * k, r * 0.52) +
                ci(x + 1.6 * k, y + 1.8 * k, r * 0.16, '#fff')
              : ell(x, y, r, r * 1.1, '#fff') +
                ci(x + 0.4 * k, y + 0.6 * k, r * 0.6, R4_PUPIL) +
                ci(x - 0.7 * k, y - 0.9 * k, r * 0.24, '#fff') +
                ci(x + 1.5 * k, y + 1.6 * k, r * 0.12, '#fff')
    }
    // Mouth: smiles and small teeth only.
    const my = count === 3 ? 72 : 70
    const X = (n: number) => f1(50 + n)
    const Y = (n: number) => f1(my + n)
    const MOUTH: Record<PeekersMouth, () => string> = {
      smile: () => ln(`M${X(-8)} ${Y(0)}Q50 ${Y(7)} ${X(8)} ${Y(0)}`, ink, 2.4),
      open: () =>
        p(
          `M${X(-7)} ${Y(-1)}Q50 ${Y(1)} ${X(7)} ${Y(-1)}Q${X(6)} ${Y(9)} 50 ${Y(9.4)}Q${X(-6)} ${Y(9)} ${X(-7)} ${Y(-1)}Z`,
          R4_PUPIL,
        ) + ell(50, my + 6.4, 3.6, 2, R4_TONGUE),
      grin: () =>
        p(
          `M${X(-9)} ${Y(-1)}Q50 ${Y(1.4)} ${X(9)} ${Y(-1)}Q${X(7.4)} ${Y(9)} 50 ${Y(9.4)}Q${X(-7.4)} ${Y(9)} ${X(-9)} ${Y(-1)}Z`,
          R4_PUPIL,
        ) +
        p(
          `M${X(-8)} ${Y(-0.5)}Q50 ${Y(1.6)} ${X(8)} ${Y(-0.5)}L${X(7)} ${Y(2.6)}Q50 ${Y(4)} ${X(-7)} ${Y(2.6)}Z`,
          '#fff',
        ),
      tooth: () =>
        ln(`M${X(-8)} ${Y(0)}Q50 ${Y(6)} ${X(8)} ${Y(0)}`, ink, 2.4) +
        p(rr(46.6, my + 2.6, 6.8, 4.6, 1.4), '#fff'),
      smirk: () => ln(`M${X(-7)} ${Y(2)}Q${X(2)} ${Y(5)} ${X(8)} ${Y(-2)}`, ink, 2.4),
      flat: () => ln(`M${X(-6)} ${Y(2)}Q50 ${Y(3.2)} ${X(6)} ${Y(2)}`, ink, 2.4),
    }
    face += MOUTH[mouth]()
    const cx = body === 'tall' ? 18 : 22
    face +=
      ell(50 - cx, 66, 4.2, 2.4, '#ff8fa3', 'opacity=".4"') +
      ell(50 + cx, 66, 4.2, 2.4, '#ff8fa3', 'opacity=".4"')
    s += fy ? `<g transform="translate(0 ${fy})">${face}</g>` : face
    // Side: leans in from one edge. Ledge: sinks behind a ledge so only the eyes and top show.
    const T =
      view === 'side'
        ? `translate(${(flip ? 1 : -1) * (body === 'wide' ? 10 : 20)} 4) rotate(${(flip ? -1 : 1) * (body === 'wide' ? 6 : 14)} 50 100)`
        : view === 'ledge'
          ? `translate(0 ${12 - fy})`
          : ''
    if (T) s = `<g transform="${T}">${s}</g>`
    if (view === 'ledge')
      s +=
        p('M0 82H100V100H0Z', lch(0.76, 0.08, (bh + 170) % 360)) +
        p(rr(-2, 80, 104, 5, 2.5), lch(0.84, 0.06, (bh + 170) % 360)) +
        [34, 66]
          .map((x) => ell(x, 81, 7, 4.4, B) + ln(`M${x - 2.4} 80V83.6M${x + 2.4} 80V83.6`, Bd, 1.2))
          .join('')
    const picks = { body, top, count, pattern, eyes, mouth, finish, view }
    return framed(id, shapeOf(opts.shape, 'circle'), bg, defs, s, picks, undefined, 'circle')
  },
}
