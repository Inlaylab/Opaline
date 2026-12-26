import type { Rendered, Style } from '../create.ts'
import { cssVar, luminance as lum } from '../color.ts'
import { drawOr, known } from '../parts/known.ts'
import {
  ci,
  ell,
  f1,
  framed,
  lch,
  lg,
  ln,
  mir,
  mixHex as mix,
  p,
  rr,
  shapeOf,
  SHAPE_NAMES,
  st,
} from '../parts/kit.ts'
import { PALETTES, pickBase, PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'

export type DinosKind =
  | 'jaws'
  | 'frill'
  | 'spikes'
  | 'plates'
  | 'longneck'
  | 'crest'
  | 'sail'
  | 'armour'
  | 'dome'
  | 'raptor'
  | 'helmet'
export type DinosMarkings = 'plain' | 'spots' | 'stripes' | 'patches' | 'rings'
export type DinosEyes = 'round' | 'sleepy' | 'wink' | 'bright'
export type DinosWear = 'none' | 'bandana' | 'bow' | 'glasses' | 'flower'
export type DinosSetting = 'volcano' | 'ferns' | 'palms' | 'lake' | 'moon'
export type DinosScheme = 'fern' | 'lagoon' | 'sunset' | 'plum' | 'clay' | 'candy' | 'dusk' | 'noon'
export type DinosOptions = {
  kind?: DinosKind
  markings?: DinosMarkings
  eyes?: DinosEyes
  wear?: DinosWear
  setting?: DinosSetting
  /** The scene's colours. The dinosaur keeps the seed's own colour. */
  scheme?: DinosScheme
  palette?: PaletteName
  shape?: Shape | 'none'
}

export const DINOS_KINDS: readonly DinosKind[] = [
  'jaws',
  'frill',
  'spikes',
  'plates',
  'longneck',
  'crest',
  'sail',
  'armour',
  'dome',
  'raptor',
  'helmet',
]
export const DINOS_MARKINGS: readonly DinosMarkings[] = [
  'plain',
  'spots',
  'stripes',
  'patches',
  'rings',
]
export const DINOS_EYES: readonly DinosEyes[] = ['round', 'sleepy', 'wink', 'bright']
export const DINOS_WEARS: readonly DinosWear[] = ['none', 'bandana', 'bow', 'glasses', 'flower']
export const DINOS_SETTINGS: readonly DinosSetting[] = ['volcano', 'ferns', 'palms', 'lake', 'moon']
/** Sky, low sky, far ground, near ground. */
const SCHEME: Record<DinosScheme, readonly [string, string, string, string]> = {
  fern: ['#cdeeb4', '#f6fbd8', '#7cc484', '#3c8a5c'],
  lagoon: ['#a9e4ec', '#ecfbf2', '#53b3bd', '#1f7486'],
  sunset: ['#ff9f6b', '#ffe09a', '#d9584f', '#8c2f4b'],
  plum: ['#c9b3ff', '#fbe3ff', '#8f6ad6', '#4e3594'],
  clay: ['#f7dcae', '#fff6de', '#d99a5b', '#9c5631'],
  candy: ['#ffc0d5', '#fff0e4', '#f585a8', '#c0457c'],
  dusk: ['#38407f', '#8e7bc8', '#2c3268', '#191c45'],
  noon: ['#7fc4ff', '#e6f6ff', '#6fb56f', '#357a4e'],
}
export const DINOS_SCHEMES = Object.keys(SCHEME) as readonly DinosScheme[]
/** Accent hue, turned from the body's: a complement and two split complements. */
const ACC_TURN = [180, 140, 220] as const

type N = readonly number[]
type Part = {
  /** Body, belly. */
  d: string
  b: string
  /** Eye x y r, nostril, mouth, cheek, collar x y width, top of head. */
  e: readonly [number, number, number]
  n: readonly [number, number]
  m: string
  k: readonly [number, number]
  c: readonly [number, number, number]
  t: readonly [number, number]
  back: () => string
  front: () => string
}

const dk = (c: string, t = 0.2) => mix(c, '#14101f', t)
const lt = (c: string, t = 0.3) => mix(c, '#ffffff', t)
const at = (x: number, y: number, s: string, k = 1, a = 0) =>
  `<g transform="translate(${f1(x)} ${f1(y)})${a ? ` rotate(${f1(a)})` : ''}${k === 1 ? '' : ` scale(${+k.toFixed(3)})`}">${s}</g>`
const dot = (x: number, y: number, r: number) =>
  `M${f1(x - r)} ${f1(y)}A${r} ${r} 0 1 1 ${f1(x + r)} ${f1(y)}A${r} ${r} 0 1 1 ${f1(x - r)} ${f1(y)}Z`
/** `n` points on an arc of radius `r` from `a0`, spanning `span` degrees. */
const arc = (n: number, r: number, cx: number, cy: number, a0: number, span: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + (i * span) / (n - 1)) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const
  })

/** Chunky, friendly dinosaur portraits with frills, plates and crests. */
export const dinos: Style<DinosOptions> = {
  name: 'dinos',
  options: {
    kind: DINOS_KINDS,
    markings: DINOS_MARKINGS,
    eyes: DINOS_EYES,
    wear: DINOS_WEARS,
    setting: DINOS_SETTINGS,
    scheme: DINOS_SCHEMES,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // The seed's own colour, as in every style: the body is --avatar-c1.
    const b = pickBase(rng, 'vivid')
    const hue = pickBase(rng, known(PALETTES, opts.palette) ?? 'vivid').h
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('dinos')
    const kind = drawOr(g, opts.kind, DINOS_KINDS)
    const sc = drawOr(g, opts.scheme, DINOS_SCHEMES)
    const coatI = g.int(0, 2)
    const skin = drawOr(g, opts.markings, DINOS_MARKINGS)
    const eyes = drawOr(g, opts.eyes, [
      'round',
      'round',
      'round',
      'sleepy',
      'wink',
      'bright',
    ] as const)
    const wear = drawOr(g, opts.wear, [
      'none',
      'none',
      'none',
      'bandana',
      'bow',
      'glasses',
      'flower',
    ] as const)
    const set = drawOr(g, opts.setting, DINOS_SETTINGS)
    const flip = g.next() < 0.5
    const sun = g.float(20, 34)
    const ph = g.next()

    const [s1, s2, far, near] = SCHEME[sc]
    const B = lch(b.l, b.c, b.h)
    const belly = lch(0.94, 0.05, b.h + 25)
    // Olive yellow-greens read muddy on the body, so the accent skips that band.
    const ah = (((b.h + ACC_TURN[coatI]!) % 360) + 360) % 360
    const acc = lch(0.8, 0.16, ah > 80 && ah < 140 ? (ah < 110 ? 70 : 160) : ah)
    const D = dk(B, 0.2)
    const K = mix(dk(B, 0.66), '#1b1430', 0.35)
    const A2 = dk(acc, 0.16)
    const W = 2.6
    const S = (d: string, f: string, w = W) =>
      `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`

    // The scene.
    const night = sc === 'dusk'
    let bg = `<path d="M0 0H100V100H0Z" fill="url(#${id('sky')})"/>`
    if (set !== 'moon') bg += ci(sun, 26, 13, night ? '#ffeeb8' : lt(s2, 0.6))
    const palm = (x: number, y: number, k: number, c: string, t: string) =>
      at(
        x,
        y,
        ln('M0 0Q3 -14 -1 -28', t, 3.2) +
          [-150, -118, -62, -30, -5, -175]
            .map((a) => {
              const q = (a * Math.PI) / 180
              const ex = 17 * Math.cos(q)
              const ey = 17 * Math.sin(q) * 0.8 + 3
              return p(
                `M-1 -28Q${f1(ex * 0.4 - 1)} ${f1(-28 + ey * 0.95 - 7)} ${f1(ex - 1)} ${f1(-28 + ey + 3)}Q${f1(ex * 0.4 - 1)} ${f1(-28 + ey * 0.6)} -1 -28Z`,
                c,
              )
            })
            .join(''),
        k,
      )
    const fern = (x: number, y: number, k: number, a: number, c: string) =>
      at(
        x,
        y,
        ln('M0 0Q1 -14 7 -26', c, 1.8) +
          [4, 8.5, 13, 17.5, 22]
            .map((t, i) => {
              const w = 11 - i * 1.8
              const x0 = t * t * 0.012
              return p(
                `M${f1(x0)} ${-t}Q${f1(x0 + w * 0.6)} ${f1(-t - 5)} ${f1(x0 + w)} ${f1(-t - 1)}Q${f1(x0 + w * 0.5)} ${f1(-t + 1.4)} ${f1(x0)} ${-t}ZM${f1(x0)} ${-t}Q${f1(x0 - w * 0.5)} ${f1(-t - 6)} ${f1(x0 - w)} ${f1(-t - 4)}Q${f1(x0 - w * 0.5)} ${f1(-t)} ${f1(x0)} ${-t}Z`,
                c,
              )
            })
            .join(''),
        k,
        a,
      )
    if (set === 'volcano')
      bg +=
        p('M40 78L66 32Q70 28 78 32L108 82Z', far) +
        p('M66 32Q70 28 78 32L82 39Q78 44 75 39Q72 46 69 41Q65 45 62.4 38.6Z', lt(acc, 0.1)) +
        [
          [72, 22, 6],
          [79, 16, 7.4],
          [88, 11, 6],
        ]
          .map((q: N) => ci(q[0]!, q[1]!, q[2]!, lt(s2, 0.35), 'opacity=".85"'))
          .join('') +
        p('M-2 76Q30 66 102 78V102H-2Z', near)
    if (set === 'ferns')
      bg +=
        p('M-2 70Q40 58 102 68V102H-2Z', far) +
        fern(8, 96, 1.5, -12, near) +
        fern(92, 98, 1.7, 8, near) +
        fern(78, 100, 1.2, -14, dk(near, 0.15)) +
        fern(24, 100, 1.1, 10, dk(near, 0.15))
    if (set === 'palms')
      bg +=
        p('M-2 74Q40 62 102 72V102H-2Z', far) +
        palm(84, 80, 1.35, near, dk(near, 0.3)) +
        palm(12, 82, 1.05, near, dk(near, 0.3)) +
        p('M-2 84Q50 76 102 84V102H-2Z', near)
    if (set === 'lake')
      bg +=
        p('M-2 60L16 44L30 56L50 40L70 56L84 46L102 60V72H-2Z', far) +
        p('M-2 64H102V102H-2Z', lt(far, 0.42)) +
        ln('M4 72H20M12 79H32M74 72H92M82 80H98', lt(s2, 0.5), 1.8) +
        [90, 95, 86]
          .map(
            (x, i) =>
              ln(`M${x} 100L${x + (i - 1) * 2} ${76 - i * 3}`, near, 2) +
              ell(x + (i - 1) * 2, 76 - i * 3, 1.9, 5, dk(acc, 0.25)),
          )
          .join('')
    if (set === 'moon')
      bg +=
        ci(66, 38, 30, night ? '#ffeeb8' : lt(s2, 0.5)) +
        ci(57, 30, 4.4, night ? '#f3d993' : s2) +
        ci(77, 28, 3, night ? '#f3d993' : s2) +
        p('M-2 78Q34 66 102 80V102H-2Z', near) +
        [
          [14, 20, 1.4],
          [24, 38, 1],
          [10, 48, 1.2],
          [92, 14, 1.2],
        ]
          .map((q: N) => ci(q[0]!, q[1]!, q[2]!, night ? '#fff3cf' : '#ffffff'))
          .join('')

    // Shapes facing right: the body, then what goes behind and in front of it.
    const tri = (x: number, y: number, a: number, w: number, h: number, f: string) =>
      at(
        x,
        y,
        S(
          `M${-w} 0Q${f1(-w * 0.9)} ${f1(-h * 0.7)} 0 ${-h}Q${f1(w * 0.9)} ${f1(-h * 0.7)} ${w} 0Z`,
          f,
        ),
        1,
        a,
      )
    const horn = (d: string) => S(d, lt(belly, 0.35))
    const PARTS: Record<DinosKind, () => Part> = {
      jaws: () => ({
        d: 'M8 106C6 80 18 64 30 55C25 31 41 15 61 15C81 14 95 26 94 40C93.6 49 88 52 80 53C82 62 73 68 60 67C57 71 58 76 60 82C63 91 66 98 67 106Z',
        b: 'M34 106C32 90 38 74 52 66L80 53C84 62 74 69 60 67C57 74 63 90 70 106Z',
        e: [60, 33, 5.6],
        n: [86, 31],
        // A wide, toothless grin.
        m: 'M90 43Q77 52 58 49.6',
        k: [56, 44],
        c: [31, 63, 30],
        t: [52, 15],
        back: () =>
          [
            [19, 60, -54, 8],
            [26, 47, -66, 8],
            [29.6, 33, -62, 7.4],
            [38, 21, -38, 7],
          ]
            .map((q: N) => tri(q[0]!, q[1]!, q[2]!, 6, q[3]!, acc))
            .join(''),
        front: () => at(62, 84, S('M-5 -4C2 -6 9 -4 12 0C14 3 11 6 8 5C4 4 0 5 -4 5Z', B)),
      }),
      frill: () => ({
        d: 'M14 106C12 86 22 74 34 68C32 52 40 38 54 36C68 35 76 42 82 49C92 52 95 60 91 66C86 73 74 72 66 71C62 76 62 82 64 88L70 106Z',
        b: 'M30 106C30 90 40 78 54 73C62 74 80 73 91 65C89 74 76 74 66 72C60 80 66 92 72 106Z',
        e: [60, 49.5, 5],
        n: [85, 56],
        m: 'M89 64Q78 68 66 63',
        k: [60, 60],
        c: [30, 80, 31],
        t: [50, 30],
        back: () =>
          arc(11, 31, 37, 43, -200, 240)
            .map((q) => S(dot(q[0], q[1], 4.6), lt(belly, 0.35)))
            .join('') +
          S('M37 12A31 31 0 1 1 36.9 12Z', acc) +
          ci(37, 43, 23, mix(acc, B, 0.35)) +
          arc(7, 24, 37, 43, -190, 200)
            .map((q) => ci(q[0], q[1], 3, lt(acc, 0.45)))
            .join(''),
        front: () =>
          horn('M50 38C49 26 54 14 65 8C64 19 63 29 60 37Z') +
          horn('M80 48C79 41 82 35 88 32C90 39 90 46 87 51Z') +
          S('M84 50C92 52 96 60 91.4 66C89.6 60 86 56 84 50Z', lt(belly, 0.2), 2),
      }),
      spikes: () => ({
        d: 'M16 106C14 86 24 76 36 70C34 54 42 42 56 40C70 39 78 46 83 52C93 55 96 62 92 68C87 75 75 74 67 73C63 78 63 84 65 90L71 106Z',
        b: 'M32 106C32 92 42 80 56 75C64 76 81 75 92 67C90 76 77 76 67 74C61 82 67 94 73 106Z',
        e: [61, 53, 5],
        n: [86, 59],
        m: 'M90 66.5Q79 70 67 66',
        k: [61, 64],
        c: [31, 83, 31],
        t: [50, 34],
        back: () =>
          [
            [-170, 25],
            [-146, 34],
            [-121, 38],
            [-97, 38],
            [-73, 33],
          ]
            .map(([a, h]: N) => {
              const q = (a! * Math.PI) / 180
              return tri(
                40 + 20 * Math.cos(q),
                50 + 20 * Math.sin(q),
                a! + 90,
                6.4,
                h!,
                lt(belly, 0.35),
              )
            })
            .join('') +
          S('M40 25A25 25 0 1 1 39.9 25Z', acc) +
          ci(40, 50, 17.4, mix(acc, B, 0.35)),
        front: () =>
          horn('M78 51C76 38 80 24 88 16C93 28 93 42 89 54Z') +
          S('M85.6 53C93 55 97 62 92.6 68C90.6 62 87.4 59 85.6 53Z', lt(belly, 0.2), 2),
      }),
      plates: () => ({
        d: 'M-6 106C-6 70 12 46 36 46C50 46 56 54 66 54C72 48 84 48 91 55C96 61 94 70 86 72C78 74 72 73 68 74C62 82 64 94 66 106Z',
        b: 'M22 106C24 90 40 80 56 78C62 74 82 76 92 68C90 76 76 74 68 74C62 82 66 94 70 106Z',
        e: [78, 57.6, 4.4],
        n: [90, 60],
        m: 'M92.4 66.6Q84 70.6 75 67',
        k: [74, 65],
        c: [61, 69, 14],
        t: [61, 51],
        back: () =>
          [
            [-1, 70, -62, 8, 18],
            [8, 56, -44, 9.4, 24],
            [22, 47, -20, 10.6, 30],
            [39, 45, 6, 10, 27],
            [53, 50, 24, 7.4, 18],
          ]
            .map(([x, y, a, w, h]: N) =>
              at(
                x!,
                y!,
                S(
                  `M${-w!} 6C${f1(-w! * 1.35)} ${f1(-h! * 0.5)} ${f1(-w! * 0.4)} ${f1(-h! * 0.86)} 0 ${-h!}C${f1(w! * 0.4)} ${f1(-h! * 0.86)} ${f1(w! * 1.35)} ${f1(-h! * 0.5)} ${w} 6Z`,
                  acc,
                ) + ln(`M0 0V${f1(-h! * 0.66)}`, lt(acc, 0.45), 2.4),
                1,
                a,
              ),
            )
            .join(''),
        front: () => '',
      }),
      longneck: () => ({
        d: 'M12 106C16 88 32 80 36 64C39 52 32 38 37 26C42 13 58 9 72 14C87 18 93 27 89 34C85 42 72 42 62 41C58 52 62 64 68 74C76 84 86 92 92 106Z',
        b: 'M44 106C54 90 54 76 51 62C49 52 54 44 62 40C74 43 86 40 90 33C89 44 74 44 63 42C59 53 63 64 69 74C77 84 87 92 93 106Z',
        e: [62, 24, 5],
        n: [84, 21.6],
        m: 'M88 32.6Q76 38 63 35',
        k: [61, 33],
        c: [35, 66, 29],
        t: [50, 12],
        back: () =>
          [
            [31, 74, -52],
            [35.4, 62, -74],
            [35.4, 50, -88],
            [34, 38, -96],
            [36.6, 26, -70],
          ]
            .map((q: N) => tri(q[0]!, q[1]!, q[2]!, 5.4, 7, acc))
            .join(''),
        front: () => '',
      }),
      crest: () => ({
        d: 'M12 106C14 86 28 74 35 62C33 48 37 38 47 32C58 27 70 32 78 39C90 38 98 44 96 52C94 60 80 61 68 59C62 62 60 70 62 78C65 88 70 96 72 106Z',
        b: 'M36 106C36 90 44 76 54 66C66 60 86 62 96 51C96 64 80 63 68 60C61 68 66 88 75 106Z',
        e: [59, 42.6, 5.2],
        n: [84, 44],
        m: 'M94 52.6Q80 57 66 54',
        k: [59, 54],
        c: [34, 70, 29],
        t: [60, 30],
        back: () =>
          S('M58 42C44 40 24 30 13 13C9 6 17 1 24 6C38 14 58 22 70 36Z', acc) +
          ln('M60 33C46 28 30 20 20 9', lt(acc, 0.42), 3),
        front: () =>
          S(
            'M80 39.6C91 37.6 99 44 96.4 52C93 57 87 55 86 50C85 46 83 42 80 39.6Z',
            lt(belly, 0.15),
            2,
          ) + ci(89.4, 45, 1.3, K),
      }),
      sail: () => ({
        d: 'M-6 106C-4 84 12 74 28 72C36 62 34 44 48 37C58 32 66 36 72 41C84 42 98 46 97 53C96 60 80 61 66 61C58 66 54 74 56 84C58 94 62 100 64 106Z',
        b: 'M18 106C24 92 36 82 46 70C54 62 84 64 97 54C97 65 80 64 66 63C58 68 58 86 68 106Z',
        e: [58, 45, 5],
        n: [92, 49],
        m: 'M95 56Q80 58.6 62 56',
        k: [56, 55],
        c: [32, 80, 25],
        t: [43, 37],
        back: () =>
          S('M-6 84C-8 40 4 8 24 6C40 6 46 26 42 50L34 76Z', acc) +
          ln('M4 78Q0 44 12 20M13 75Q10 42 22 13M23 72Q22 40 32 16', A2, 2.6) +
          [
            [8, 34],
            [18, 28],
            [29, 30],
            [6, 54],
            [17, 50],
            [29, 50],
          ]
            .map((q: N) => ci(q[0]! + 2, q[1]!, 2.6, lt(acc, 0.42)))
            .join(''),
        front: () => '',
      }),
      armour: () => ({
        d: 'M-6 106C-6 74 8 56 30 53C40 42 56 36 70 40C86 42 96 52 95 63C93 74 80 77 66 76C62 84 64 94 66 106Z',
        b: 'M22 106C24 92 40 82 58 78C70 78 90 78 95 62C97 78 80 80 66 77C62 86 66 96 70 106Z',
        e: [68, 56, 5],
        n: [89, 59],
        m: 'M92 67.6Q80 73 68 68.4',
        k: [66, 66],
        c: [46, 80, 20],
        t: [64, 38],
        back: () =>
          [
            [-2, 72, -60],
            [8, 60, -44],
            [21, 53, -22],
          ]
            .map((q: N) => tri(q[0]!, q[1]!, q[2]!, 8, 14, acc))
            .join('') + tri(49, 42, -44, 7.4, 16, acc),
        front: () =>
          [
            [8, 80, 5.6],
            [21, 68, 6],
            [36, 60, 5.4],
            [4, 95, 5],
            [19, 86, 5.6],
            [34, 76, 5.2],
          ]
            .map(
              ([x, y, r]: N) =>
                S(
                  `M${f1(x! - r!)} ${y}A${r} ${f1(r! * 0.86)} 0 1 1 ${f1(x! + r!)} ${y}A${r} ${f1(r! * 0.86)} 0 1 1 ${f1(x! - r!)} ${y}Z`,
                  acc,
                  2,
                ) + ell(x! - 1, y! - 1.6, r! * 0.45, r! * 0.28, lt(acc, 0.5)),
            )
            .join('') +
          [
            [60, 43, 3.6],
            [70, 42, 3.8],
            [80, 46, 3.4],
          ]
            .map((q: N) => S(dot(q[0]!, q[1]!, q[2]!), acc, 2))
            .join(''),
      }),
      dome: () => ({
        d: 'M16 106C14 88 26 78 32 68C26 58 28 50 33 46C40 40 72 42 80 50C90 50 96 57 94 64C91 73 78 74 66 73C61 78 62 86 65 94L69 106Z',
        b: 'M34 106C34 92 44 80 54 74C66 74 88 74 94 63C95 77 78 76 66 74C60 82 66 94 73 106Z',
        e: [63, 54, 5.4],
        n: [88, 57],
        m: 'M91.6 65Q80 70 67 66.4',
        k: [62, 65],
        c: [32, 78, 31],
        t: [54, 16],
        back: () => '',
        front: () =>
          S('M31 48C28 24 40 12 55 12C71 12 79 26 77 47C64 41 45 41 31 48Z', mix(acc, B, 0.3)) +
          ln('M42 23Q47 18 55 17.8', lt(acc, 0.5), 3) +
          [
            [62, 25, 3.4],
            [69, 33, 2.6],
            [40, 34, 3],
            [54, 31, 2.4],
          ]
            .map((q: N) => ci(q[0]!, q[1]!, q[2]!, A2))
            .join('') +
          [
            [32, 49.4, 4],
            [42, 46, 3],
            [51, 44.6, 4],
            [61, 44.8, 3],
            [70, 46.4, 4],
            [78, 49, 3],
          ]
            .map((q: N) => S(dot(q[0]!, q[1]!, q[2]!), lt(B, 0.4), 2))
            .join(''),
      }),
      raptor: () => ({
        d: 'M14 106C12 88 24 78 32 66C30 48 40 34 54 33C64 33 70 38 76 43C88 44 98 49 96 55C93 62 78 63 66 63C61 68 60 76 63 86L69 106Z',
        b: 'M36 106C34 92 42 78 54 68C66 64 86 66 96 55C96 67 78 66 66 64C60 70 64 90 73 106Z',
        e: [59, 44.4, 5.6],
        n: [88, 50],
        m: 'M94 57Q80 61 65 57.6',
        k: [58, 56],
        c: [32, 74, 29],
        t: [50, 32],
        back: () =>
          [
            [42, 40, -64, 34],
            [37, 48, -88, 32],
            [34, 58, -106, 29],
            [31, 70, -120, 26],
            [48, 35, -40, 31],
          ]
            .map(([x, y, a, h]: N, i) =>
              at(
                x!,
                y!,
                S(
                  `M-6.4 2C-10 ${f1(-h! * 0.5)} -6 ${f1(-h! * 0.9)} 0 ${-h!}C6 ${f1(-h! * 0.9)} 10 ${f1(-h! * 0.5)} 6.4 2Z`,
                  i % 2 ? lt(acc, 0.36) : acc,
                ) + ln(`M0 -4V${f1(-h! * 0.72)}`, A2, 1.5),
                1,
                a! + 24,
              ),
            )
            .join(''),
        front: () =>
          [
            [22, 80],
            [30, 88],
            [18, 92],
            [27, 99],
            [38, 79],
            [40, 94],
          ]
            .map((q: N) => ln(`M${q[0]! - 4} ${q[1]}q4 5 8 0`, acc, 2.6))
            .join(''),
      }),
      helmet: () => ({
        d: 'M20 106C18 88 28 78 36 66C31 52 38 38 52 36C66 35 74 42 80 51C88 54 91 60 87 65C82 70 73 69 66 69C61 74 61 82 63 90L68 106Z',
        b: 'M38 106C36 92 46 80 56 72C62 70 74 72 80 68C78 74 72 71 66 70C60 76 64 92 72 106Z',
        e: [60, 48, 6],
        n: [78, 53],
        m: 'M86 63.4Q76 64 66 61',
        k: [60, 60],
        c: [35, 76, 27],
        t: [52, 24],
        back: () =>
          [
            [27, 84, -70, 22],
            [25, 95, -88, 22],
            [31, 74, -52, 20],
          ]
            .map(([x, y, a, h]: N, i) =>
              at(
                x!,
                y!,
                S(
                  `M-5 2C-8 ${f1(-h! * 0.5)} -4 ${f1(-h! * 0.9)} 0 ${-h!}C4 ${f1(-h! * 0.9)} 8 ${f1(-h! * 0.5)} 5 2Z`,
                  i % 2 ? lt(acc, 0.36) : acc,
                ),
                1,
                a,
              ),
            )
            .join('') +
          S('M40 46C30 24 40 4 58 8C74 11 80 30 78 49C70 40 54 36 40 46Z', acc) +
          ln('M48 32C47 20 53 14 60 16M58 32C59 25 62 23 66 25', lt(acc, 0.45), 3),
        front: () =>
          S('M76 48C85 49 94 58 87.4 65C82 69 78 66 78 60C78 55 78 51 76 48Z', lt(acc, 0.35), 2),
      }),
    }
    const Q = PARTS[kind]()

    // Markings on the skin, always clear of the face.
    const [ex, ey, er] = Q.e
    const clear = (x: number, y: number) => Math.hypot(x - ex - 6, y - ey - 4) > 17
    let pat = ''
    if (skin === 'spots')
      for (let i = 0; i < 16; i++) {
        const x = 8 + (i % 4) * 15 + ((i >> 2) % 2) * 7 + ph * 6
        const y = 20 + (i >> 2) * 22 + (i % 3) * 5
        if (clear(x, y)) pat += ci(x, y, 2.6 + ((i * 7) % 3), D)
      }
    if (skin === 'patches')
      for (let i = 0; i < 8; i++) {
        const x = 10 + (i % 3) * 20 + ph * 8
        const y = 24 + (i >> 1) * 21 + (i % 2) * 8
        if (clear(x, y))
          pat += p(
            `M${f1(x - 8)} ${f1(y)}Q${f1(x - 7)} ${f1(y - 8)} ${f1(x + 1)} ${f1(y - 6)}Q${f1(x + 10)} ${f1(y - 6)} ${f1(x + 7)} ${f1(y + 2)}Q${f1(x + 5)} ${f1(y + 8)} ${f1(x - 2)} ${f1(y + 6)}Q${f1(x - 8)} ${f1(y + 7)} ${f1(x - 8)} ${f1(y)}Z`,
            D,
          )
      }
    const [cx, cy, cw] = Q.c
    if (skin === 'stripes')
      for (let i = 0; i < 5; i++)
        pat += ln(
          `M${cx - 22} ${cy - 13 + i * 11}Q${cx - 4} ${cy - 13 + i * 11} ${cx + 6} ${cy - 6 + i * 12}`,
          D,
          4.4,
        )
    if (skin === 'rings')
      for (let i = 0; i < 12; i++) {
        const x = 10 + (i % 3) * 18 + (((i / 3) | 0) % 2) * 8 + ph * 6
        const y = 22 + ((i / 3) | 0) * 22
        if (clear(x, y)) pat += ci(x, y, 4, 'none', `stroke="${D}" stroke-width="2.4"`)
      }
    const CL = id('body')
    const body =
      S(Q.d, cssVar(1, B)) +
      `<g clip-path="url(#${CL})">${pat}${p(Q.b, belly)}${
        skin === 'plain'
          ? ln(`M${cx + cw - 3} ${cy + 12}h9M${cx + cw - 2} ${cy + 22}h12`, dk(belly, 0.12), 2.2)
          : ''
      }</g><path d="${Q.d}" fill="none" stroke="${K}" stroke-width="${W}"/>`

    // The face: friendly eyes and a soft smile, never teeth.
    const lid =
      eyes === 'sleepy'
        ? p(
            `M${ex - er - 0.8} ${ey + 0.2}A${er + 0.8} ${er + 0.8} 0 0 1 ${ex + er + 0.8} ${ey + 0.2}Z`,
            D,
          ) + ln(`M${ex - er - 0.4} ${ey + 0.3}H${ex + er + 0.4}`, K, 1.7)
        : ''
    const eye =
      eyes === 'wink'
        ? ln(`M${ex - er} ${ey + 1}Q${ex} ${f1(ey - er * 1.1)} ${ex + er} ${ey + 1}`, K, 2.6)
        : ci(ex, ey, er + 1.4, K) +
          ci(ex, ey, er, '#fffdf4') +
          ci(ex + 1.4, ey + 0.4, er * (eyes === 'bright' ? 0.8 : 0.62), '#1c1526') +
          ci(ex + 0.2, ey - 1.6, er * 0.27, '#ffffff') +
          (eyes === 'bright' ? ci(ex + 3, ey + 2.2, er * 0.15, '#ffffff') : '') +
          lid
    const face =
      eye +
      ell(Q.k[0], Q.k[1] + 1, 4.2, 2.6, '#ff6b6b', 'opacity=".38"') +
      (kind === 'crest' ? '' : ci(Q.n[0], Q.n[1], 1.4, K)) +
      ln(Q.m, K, 2.4)

    const bandC = lum(belly) > 0.6 ? dk(near, 0.08) : belly
    const petals = (r: number, s: (x: number, y: number) => string) =>
      Array.from({ length: 7 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 7
        return s(r * Math.cos(a), r * Math.sin(a))
      }).join('') + ci(0, 0, 3, '#f7bd35')
    const worn =
      wear === 'bandana'
        ? at(
            cx,
            cy,
            S(
              `M-2 -3Q${cw / 2} 9 ${cw + 1} -1L${cw} 6Q${f1(cw * 0.72)} 11 ${f1(cw * 0.6)} ${kind === 'plates' ? 16 : 20}Q${f1(cw * 0.36)} 14 ${f1(cw * 0.22)} 8Q${f1(cw * 0.06)} 6 -2 5Z`,
              bandC,
            ) +
              ci(cw * 0.62, 8.6, 1.4, '#fff') +
              ci(cw * 0.44, 9, 1.4, '#fff') +
              ci(cw * 0.58, 13.4, 1.4, '#fff'),
          )
        : wear === 'bow'
          ? at(
              cx + cw * 0.62,
              cy + 5,
              S('M0 0L-9.6 -6.4Q-12 0 -9.6 6.4ZM0 0L9.6 -6.4Q12 0 9.6 6.4Z', bandC, 2.2) +
                S(rr(-2.9, -3.2, 5.8, 6.4, 2), lt(bandC, 0.3), 2),
            )
          : wear === 'flower' && kind !== 'armour'
            ? at(
                Q.t[0],
                Q.t[1] + (kind === 'dome' ? 1 : kind === 'frill' || kind === 'spikes' ? 2 : 3),
                petals(4.4, (x, y) => S(dot(x, y, 3.1), '#fff7ee', 1.6)),
              )
            : wear === 'flower'
              ? at(
                  cx + cw * 0.62,
                  cy + 4,
                  petals(4.4, (x, y) => ci(x, y, 3.2, '#fff7ee')),
                )
              : wear === 'glasses'
                ? ci(
                    ex + 0.6,
                    ey,
                    er + 3.6,
                    '#ffffff',
                    `fill-opacity=".22" stroke="${dk(near, 0.4)}" stroke-width="2.4"`,
                  ) +
                  ln(
                    `M${f1(ex - er - 3)} ${ey - 1}L${f1(ex - er - 13)} ${ey - 3}M${f1(ex + er + 4.2)} ${f1(ey - 0.6)}q3 -2 6 .4`,
                    dk(near, 0.4),
                    2.4,
                  )
                : ''
    const art = bg + Q.back() + body + Q.front() + face + worn

    const picks: Record<string, unknown> = {
      hue: Math.round(hue),
      kind,
      markings: skin,
      eyes,
      wear,
      setting: set,
      scheme: sc,
    }
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      s1,
      [
        lg(id('sky'), 0, 0, 0, 1, st(0, s1) + st(0.75, s2)),
        `<clipPath id="${CL}"><path d="${Q.d}"/></clipPath>`,
      ],
      flip ? mir(art) : art,
      picks,
      undefined,
      'circle',
    )
  },
}
