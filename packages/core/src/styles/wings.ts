import type { Rendered, Style } from '../create.ts'
import { adjust, cssVar, hexToOklch } from '../color.ts'
import {
  ci,
  clip,
  ell,
  framed,
  lch,
  ln,
  mixHex as mx,
  p,
  pk,
  rg,
  rr,
  shapeOf,
  SHAPE_NAMES,
  st,
  type Pt,
} from '../parts/kit.ts'
import { pickBase, PRESETS, type PaletteName } from '../parts/palette.ts'
import { SHAPES, type Shape } from '../parts/tile.ts'

export type WingsInsect =
  'butterfly' | 'moth' | 'beetle' | 'stag' | 'longhorn' | 'ladybird' | 'dragonfly'
export type WingsWing = 'broad' | 'pointed' | 'round' | 'long' | 'hooked'
export type WingsHind = 'round' | 'tailed' | 'scalloped' | 'fan'
export type WingsPattern = 'veins' | 'bands' | 'eyes' | 'dots' | 'tiger' | 'windows' | 'splash'
export type WingsCard = 'plain' | 'leaves' | 'grid' | 'sun'
export type WingsScheme =
  'monarch' | 'morpho' | 'rose' | 'moss' | 'plum' | 'gilt' | 'dusk' | 'brick'
export type WingsOptions = {
  insect?: WingsInsect
  /** Forewing, or a beetle's wing case; setting it (or `hind`) without `insect` draws a butterfly. */
  wing?: WingsWing
  /** Hindwing; beetles and ladybirds open their flight wings. */
  hind?: WingsHind
  pattern?: WingsPattern
  card?: WingsCard
  /** Fixed card and insect colours. Unset, the insect takes the seed's own colour. */
  scheme?: WingsScheme
  palette?: PaletteName
  shape?: Shape | 'none'
}

export const WINGS_INSECTS: readonly WingsInsect[] = [
  'butterfly',
  'moth',
  'beetle',
  'stag',
  'longhorn',
  'ladybird',
  'dragonfly',
]
export const WINGS_WINGS: readonly WingsWing[] = ['broad', 'pointed', 'round', 'long', 'hooked']
export const WINGS_HINDS: readonly WingsHind[] = ['round', 'tailed', 'scalloped', 'fan']
export const WINGS_PATTERNS: readonly WingsPattern[] = [
  'veins',
  'bands',
  'eyes',
  'dots',
  'tiger',
  'windows',
  'splash',
]
export const WINGS_CARDS: readonly WingsCard[] = ['plain', 'leaves', 'grid', 'sun']
const KIND_DRAW: readonly WingsInsect[] = [
  ...['butterfly', 'butterfly', 'butterfly', 'butterfly', 'moth', 'moth', 'beetle', 'beetle'],
  ...['stag', 'longhorn', 'ladybird', 'dragonfly'],
] as WingsInsect[]

/** Mat, frame, leaf, then two coats: base, second, light, dark. A mat unlike the paper is a dark card. */
type Coat = readonly [string, string, string, string]
const SCHEME: Record<WingsScheme, readonly [string, string, string, readonly [Coat, Coat]]> = {
  monarch: [
    '#fbeccb',
    '#b4602b',
    '#8aa36a',
    [
      ['#f28a1f', '#ffd05a', '#fff4d6', '#2b1a1c'],
      ['#e2572b', '#ffb347', '#fff0d8', '#34161a'],
    ],
  ],
  morpho: [
    '#e4f1fb',
    '#2f63a8',
    '#6fa3b8',
    [
      ['#2478e0', '#6fd0ff', '#eefaff', '#131b3f'],
      ['#1fa3b8', '#8df0dc', '#f0fffa', '#0e2b3a'],
    ],
  ],
  rose: [
    '#ffe6e4',
    '#b84868',
    '#96a86c',
    [
      ['#ee5a85', '#ffb0ae', '#fff3ec', '#471632'],
      ['#c43a68', '#ffc76a', '#ffeedd', '#3b1130'],
    ],
  ],
  moss: [
    '#eef2d2',
    '#5b7a35',
    '#8fae5c',
    [
      ['#6fae3a', '#d8e85a', '#fbffe0', '#1d3320'],
      ['#2f9068', '#a9e08a', '#f4ffe6', '#12302b'],
    ],
  ],
  plum: [
    '#f0e6fb',
    '#7043a8',
    '#8d9fd0',
    [
      ['#8a4fd8', '#e7a2f2', '#fbf0ff', '#27144a'],
      ['#5b4bd0', '#ffb072', '#fff1e4', '#1c1446'],
    ],
  ],
  gilt: [
    '#1f3b36',
    '#e0b860',
    '#5c9a80',
    [
      ['#e8b93c', '#ffe9a0', '#fffbe8', '#4a2b14'],
      ['#53c7a4', '#f6d977', '#f4fff6', '#103028'],
    ],
  ],
  dusk: [
    '#2a2752',
    '#e79ac0',
    '#8f86c9',
    [
      ['#ff9a6b', '#ffd9a0', '#fff5e6', '#3d1a3f'],
      ['#8fb0ff', '#f3b6e6', '#f7f4ff', '#1c1b46'],
    ],
  ],
  brick: [
    '#f6d9c4',
    '#8f3325',
    '#b08a5a',
    [
      ['#d8412f', '#f7a63b', '#fff1da', '#331313'],
      ['#21566f', '#f0b13f', '#fdf5df', '#0f2230'],
    ],
  ],
}
export const WINGS_SCHEMES = Object.keys(SCHEME) as readonly WingsScheme[]
const PAPER: Partial<Record<WingsScheme, string>> = { gilt: '#f7e8bd', dusk: '#f9dfe6' }

const FORE: Record<WingsWing, string> = {
  broad: 'M51 45C55 27 70 12 87 14C95 16 94 30 88 40C81 51 66 55 51 53Z',
  pointed: 'M51 45C58 30 74 11 95 11C96 21 88 33 83 41C77 51 64 55 51 53Z',
  round: 'M51 46C53 28 66 17 79 18C93 20 94 38 86 47C78 55 62 55 51 53Z',
  long: 'M51 47C60 33 78 21 96 27C99 36 86 47 75 51C66 54 58 54 51 53Z',
  hooked: 'M51 45C56 28 72 13 88 11C97 13 88 22 90 30C93 42 80 50 70 53C63 54 56 54 51 53Z',
}
const HIND: Record<WingsHind, string> = {
  round: 'M51 51C66 52 84 51 87 62C89 75 77 86 66 84C57 82 52 70 51 62Z',
  tailed:
    'M51 51C64 52 82 50 86 60C88 68 82 74 77 78C79 86 80 92 75 95C71 94 72 86 69 83C59 84 52 72 51 62Z',
  scalloped:
    'M51 51C66 52 82 50 88 58C88 63 86 65 86 69C82 71 81 75 80 79C75 79 72 82 69 86C64 84 60 83 57 80C53 74 51 68 51 62Z',
  fan: 'M51 51C68 50 90 52 92 64C88 76 74 80 64 78C56 76 52 68 51 62Z',
}

/** Dragonfly fore- and hindwings by the same names: long and narrow. */
const DRAGON_FORE: Record<WingsWing, string> = {
  broad: 'M52 35C64 24 82 18 96 21C99 31 90 39 78 41C68 43 60 42 52 42Z',
  pointed: 'M52 36C66 26 84 18 98 19C96 28 88 36 78 39C68 41 60 41 52 41Z',
  round: 'M52 36C62 27 78 22 90 23C98 25 96 34 86 38C74 41 60 41 52 41Z',
  long: 'M52 37C66 29 86 24 99 27C100 32 92 36 80 38C68 40 60 41 52 41Z',
  hooked: 'M52 36C64 26 80 19 94 18C99 20 94 24 96 28C96 34 88 38 78 39C68 41 60 41 52 41Z',
}
const DRAGON_HIND: Record<WingsHind, string> = {
  round: 'M52 43C64 41 82 41 91 48C96 56 84 60 72 57C62 54 57 50 52 47Z',
  tailed:
    'M52 43C64 42 84 42 94 50C95 55 90 57 86 57C84 62 82 66 79 66C77 64 79 60 76 57C66 54 58 50 52 47Z',
  scalloped:
    'M52 43C64 42 84 42 94 50C94 53 92 54 92 56C88 57 86 58 84 59C80 58 77 58 74 57C64 53 58 49 52 47Z',
  fan: 'M52 43C66 40 88 40 96 50C96 60 82 62 72 58C62 55 57 50 52 47Z',
}
/** Beetle and ladybird wing cases by the same names. */
const CASE: Record<WingsWing, string> = {
  broad: 'M50.4 39H64C76 46 76 62 70 74C65 83 57 86 50.4 86Z',
  pointed: 'M50.4 39H62C70 42 72 54 68 68C63 80 56 88 50.4 92Z',
  round: 'M50.4 39H62C71 42 73 54 70 66C67 80 58 88 50.4 90Z',
  long: 'M50.4 39H60C66 41 66 56 63 70C60 82 55 89 50.4 90Z',
  hooked: 'M50.4 39H60C67 44 68 54 72 64C72 78 62 88 50.4 88Z',
}
const LADY_CASE: Record<WingsWing, string> = {
  broad: 'M50.4 32C70 32 82 44 82 60C81 78 66 88 50.4 88Z',
  pointed: 'M50.4 32C68 32 80 46 79 62C76 78 62 90 50.4 92Z',
  round: 'M50.4 30C72 30 84 44 84 60C83 80 66 90 50.4 90Z',
  long: 'M50.4 32C66 32 76 46 76 62C75 80 63 90 50.4 92Z',
  hooked: 'M50.4 32C72 30 84 42 83 58C81 76 64 88 50.4 88Z',
}

/** `n` points along the outer edge of a closed cubic path, pulled a little towards its middle. */
function edge(d: string, n: number, pull: number, a: number, b: number): Pt[] {
  const v = d.match(/-?[\d.]+/g)!.map(Number)
  const all: Pt[] = []
  let c: Pt = [v[0]!, v[1]!]
  for (let i = 2; i + 5 < v.length; i += 6) {
    const q = [c, [v[i]!, v[i + 1]!], [v[i + 2]!, v[i + 3]!], [v[i + 4]!, v[i + 5]!]] as const
    for (let k = 0; k < 12; k++) {
      const t = k / 12
      const u = 1 - t
      const f = (j: 0 | 1) =>
        u * u * u * q[0][j] +
        3 * u * u * t * q[1][j] +
        3 * u * t * t * q[2][j] +
        t * t * t * q[3][j]
      all.push([f(0), f(1)])
    }
    c = q[3]
  }
  const cx = all.reduce((x, q) => x + q[0], 0) / all.length
  const cy = all.reduce((x, q) => x + q[1], 0) / all.length
  return Array.from({ length: n }, (_, i) => {
    const q = all[Math.floor((a + ((b - a) * i) / (n - 1)) * (all.length - 1))]!
    return [q[0] + (cx - q[0]) * pull, q[1] + (cy - q[1]) * pull] as const
  })
}

const dk = (c: string, t = 0.2) => mx(c, '#14101f', t)
const lt = (c: string, t = 0.3) => mx(c, '#ffffff', t)
const G = (x: number, y: number, s: string, k = 1, a = 0) =>
  `<g transform="translate(${x} ${y})${a ? ` rotate(${a})` : ''}${k === 1 ? '' : ` scale(${k})`}">${s}</g>`
const rot = (a: number, x: number, y: number) => `transform="rotate(${a} ${x} ${y})"`
const out = (d: string, c: string, w: number, x = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${x}/>`

/** Butterflies, moths, beetles and dragonflies pinned on a collector's card. */
export const wings: Style<WingsOptions> = {
  name: 'wings',
  options: {
    insect: WINGS_INSECTS,
    wing: WINGS_WINGS,
    hind: WINGS_HINDS,
    pattern: WINGS_PATTERNS,
    card: WINGS_CARDS,
    scheme: WINGS_SCHEMES,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('wings')
    let kind = pk(g, opts.insect, KIND_DRAW)
    const sc = pk(g, opts.scheme, WINGS_SCHEMES)
    const ct = g.int(0, 1)
    const fw = pk(g, opts.wing, WINGS_WINGS)
    const hw = pk(g, opts.hind, WINGS_HINDS)
    const pat = pk(g, opts.pattern, WINGS_PATTERNS)
    const card = pk(g, opts.card, WINGS_CARDS)
    const r = Array.from({ length: 12 }, () => g.next())
    // Other insects take `wing` and `hind` only when set, so their seeded drawings never move.
    const fwSet = WINGS_WINGS.includes(opts.wing!)
    const hwSet = WINGS_HINDS.includes(opts.hind!)
    if (
      !WINGS_INSECTS.includes(opts.insect!) &&
      (WINGS_WINGS.includes(opts.wing!) || WINGS_HINDS.includes(opts.hind!))
    )
      kind = 'butterfly'
    const base = pickBase(rng, 'vivid')
    const named = WINGS_SCHEMES.includes(opts.scheme!)
    const [mat, fr0, leaf, coats] = SCHEME[sc]
    const paper = PAPER[sc] ?? mat
    let [B0, S0, Lt, K] = coats[ct as 0 | 1]
    let frame = fr0
    const tn = (c: string, q: number) => (q < 0.5 ? dk(c, 0.2 - q * 0.4) : lt(c, (q - 0.5) * 0.44))
    let A: string
    let C: string
    let swap = false
    if (named) {
      const B = tn(B0, r[2]!)
      const S2 = tn(S0, r[4]!)
      swap = r[0]! < 0.4
      A = swap ? S2 : B
      C = swap ? B : S2
    } else {
      // Unset, the insect wears the seed's own colour; the coat and frame turn with it.
      A = lch(base.l, base.c, base.h)
      const h = { h: base.h - hexToOklch(B0).h }
      ;[S0, Lt, K, frame] = [S0, Lt, K, frame].map((c) => adjust(c, h)) as [
        string,
        string,
        string,
        string,
      ]
      C = tn(S0, r[4]!)
    }
    const A1 = cssVar(1, A)
    const darkP = mat !== paper
    const shape = shapeOf(opts.shape, 'circle')
    const gid = id('g')
    const half = id('h')
    const defs = [rg(gid, 0.12, 0.5, 1, st(0, lt(A, 0.3)) + st(0.5, A1) + st(1, dk(A, 0.14)))]
    let n = 0
    const clipTo = (d: string, s: string) => {
      const i = id('c' + ++n)
      defs.push(clip(i, d))
      return `<g clip-path="url(#${i})">${s}</g>`
    }

    // The card
    let bg = ''
    if (card === 'sun') bg += ci(50, 50, 40, mx(paper, C, 0.36))
    if (card === 'grid')
      bg += ln(
        [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `M${i * 10} 0V100M0 ${i * 10}H100`).join(''),
        mx(paper, frame, 0.2),
        0.7,
      )
    if (card === 'leaves') {
      const sprig = (x: number, y: number, a: number, k: number) =>
        G(
          x,
          y,
          ln('M0 0Q3 -14 0 -30', leaf, 1.7) +
            [5, 11, 17, 23]
              .map((t, i) =>
                p(
                  `M1.4 ${-t}Q10 ${-t - 8} ${13 - i * 1.6} ${-t - 7}Q9 ${-t + 1} 1.4 ${-t}ZM1.2 ${-t - 2}Q-7 ${-t - 10} ${-11 + i * 1.4} ${-t - 9}Q-7 ${-t - 1} 1.2 ${-t - 2}Z`,
                  leaf,
                ),
              )
              .join('') +
            p('M0 -29Q-5 -36 0 -42Q5 -36 0 -29Z', leaf),
          k,
          a,
        )
      bg +=
        sprig(22, 98, -24, 1) +
        sprig(78, 98, 24, 1) +
        sprig(16, 10, -150, 0.62) +
        sprig(84, 10, 150, 0.62)
    }
    const sq = shape === 'none' ? 'circle' : shape
    const fr = (q: number, w: number) =>
      sq === 'circle'
        ? ci(50, 50, 50 - q, 'none', `stroke="${frame}" stroke-width="${w}"`)
        : sq === 'squircle'
          ? G(
              50,
              50,
              G(-50, -50, out(SHAPES.squircle, frame, +(w / (1 - q / 50)).toFixed(2))),
              +(1 - q / 50).toFixed(3),
            )
          : out(rr(q, q, 100 - 2 * q, 100 - 2 * q, 1), frame, w)
    if (darkP)
      bg =
        p('M0 0H100V100H0Z', mat) +
        clipTo(
          sq === 'circle'
            ? 'M7 50A43 43 0 1 1 93 50A43 43 0 1 1 7 50Z'
            : sq === 'squircle'
              ? 'M50 7C82.7 7 93 17.3 93 50S82.7 93 50 93 7 82.7 7 50 17.3 7 50 7Z'
              : rr(7, 7, 86, 86, 2),
          p('M0 0H100V100H0Z', paper) + bg,
        )
    bg += darkP ? fr(1.2, 2.4) + fr(6.4, 1.4) : fr(1.2, 2.4) + fr(4.6, 0.8)

    const wing = (d: string, fill: string, isF: boolean) => {
      const bc = isF ? A : fill
      const c0 = isF ? [52, 48] : [52, 54]
      const V = (
        isF
          ? [
              [70, 16],
              [82, 17],
              [89, 26],
              [87, 38],
              [78, 48],
            ]
          : [
              [84, 58],
              [84, 70],
              [74, 82],
              [63, 82],
            ]
      )
        .map(
          (q) =>
            `M${c0[0]} ${c0[1]}Q${(c0[0]! + q[0]!) / 2 + 2} ${(c0[1]! + q[1]!) / 2 - (isF ? 3 : -2)} ${q[0]! + 3} ${q[1]! + (isF ? -2 : 3)}`,
        )
        .join('')
      let s = ''
      if (pat === 'bands')
        s +=
          ln(isF ? 'M80 4Q70 30 72 60' : 'M90 50Q72 62 58 88', C, 8) +
          ln(isF ? 'M66 8Q61 30 63 60' : 'M76 48Q64 58 52 78', Lt, 2.8)
      if (pat === 'eyes') {
        const [x, y, e] = isF ? [76, 31, 8.6] : [72, 68, 8]
        s +=
          ci(x, y, e, K) +
          ci(x, y, e * 0.8, C) +
          ci(x, y, e * 0.5, K) +
          ci(x - 1.4, y - 1.6, e * 0.2, '#ffffff')
      }
      if (pat === 'dots')
        s += (
          isF
            ? [
                [64, 34, 3.4],
                [72, 26, 3.8],
                [82, 22, 3],
                [76, 38, 3.6],
                [66, 44, 2.8],
                [84, 32, 2.8],
              ]
            : [
                [62, 60, 3.2],
                [72, 58, 3.4],
                [80, 62, 3],
                [68, 68, 3.8],
                [76, 72, 3.2],
                [64, 76, 2.8],
              ]
        )
          .map(([x, y, e]) => ci(x!, y!, e!, Lt))
          .join('')
      if (pat === 'tiger')
        s += (
          isF
            ? ['M64 14Q66 30 58 44', 'M75 10Q76 30 66 50', 'M87 12Q86 32 76 54']
            : ['M66 50Q66 66 57 80', 'M78 48Q78 68 67 88']
        )
          .map((q) => ln(q, K, 4.6))
          .join('')
      if (pat === 'windows')
        s +=
          ln(V, K, 4.4) +
          (isF
            ? [
                [66, 31, 5, 3, -48],
                [78, 24, 5.6, 3.2, -34],
                [80, 36, 5, 2.8, -10],
              ]
            : [
                [68, 60, 5.6, 2.8, 10],
                [73, 69, 5, 2.8, 36],
                [64, 74, 4.6, 2.6, 66],
              ]
          )
            .map(([x, y, a, b, t]) => ell(x!, y!, a!, b!, Lt, rot(t!, x!, y!)))
            .join('')
      if (pat === 'splash')
        s +=
          p(
            isF
              ? 'M51 53C52 38 60 30 70 30C80 32 76 44 68 50Z'
              : 'M51 50C64 50 76 56 72 66C66 74 56 70 51 62Z',
            C,
          ) +
          p(
            isF
              ? 'M51 53C53 44 58 38 64 38C70 40 66 47 62 52Z'
              : 'M51 51C60 51 67 56 64 62C60 67 54 64 51 60Z',
            Lt,
          )
      if (pat === 'veins')
        s += p(isF ? 'M51 53C54 44 60 40 68 42L62 54Z' : 'M51 50C60 52 66 56 62 64L51 62Z', C)
      const moth = kind === 'moth'
      return (
        p(d, fill) +
        clipTo(
          d,
          s +
            (pat === 'tiger' || pat === 'windows' ? '' : ln(V, mx(K, bc, 0.25), 1.3)) +
            out(d, moth ? dk(bc, 0.42) : K, moth ? 6.4 : 8.4) +
            edge(d, isF ? 7 : 6, moth ? 0.1 : 0.075, isF ? 0.3 : 0.32, isF ? 0.74 : 0.78)
              .map((q) => ci(q[0], q[1], moth ? 1.1 : 1.35, Lt))
              .join(''),
        ) +
        out(d, K, 1.6, ' stroke-linejoin="round"')
      )
    }
    const both = (s: string) =>
      `<g id="${half}">${s}</g><use href="#${half}" transform="translate(100 0) scale(-1 1)"/>`
    const shine = (d: string, x: number, y: number, rx: number, ry: number, a: number) =>
      clipTo(d, ell(x, y, rx, ry, '#ffffff', `opacity=".5" ${rot(a, x, y)}`))
    const grad = `url(#${gid})`
    let art = ''
    if (kind === 'butterfly')
      art =
        both(
          wing(HIND[hw], swap ? A : mx(A, C, r[1]! < 0.5 ? 0 : 0.5), false) +
            wing(FORE[fw], grad, true) +
            ln('M50.6 38C54 28 58 22 63 17', K, 1.3) +
            ell(63.6, 16.4, 1.9, 1.3, K, rot(-45, 63.6, 16.4)),
        ) +
        p(
          'M50 35C53.4 35 54 38 53.4 41C55 46 54.4 52 53 56C53.6 66 52.4 76 50 80C47.6 76 46.4 66 47 56C45.6 52 45 46 46.6 41C46 38 46.6 35 50 35Z',
          K,
        ) +
        ln('M48.4 58H51.6M48.2 63H51.8M48.4 68H51.6M49 73H51', mx(K, C, 0.55), 1.2) +
        ci(48.6, 38, 0.9, Lt) +
        ci(51.4, 38, 0.9, Lt)
    if (kind === 'moth')
      art =
        both(
          wing(
            hwSet ? HIND[hw] : 'M51 53C64 56 78 58 80 68C78 80 66 84 58 80C53 76 51 68 51 62Z',
            mx(A, C, 0.45),
            false,
          ) +
            wing(
              fwSet ? FORE[fw] : 'M51 42C62 30 80 24 95 30C94 42 84 54 72 60C64 62 56 58 51 54Z',
              grad,
              true,
            ) +
            ln('M51 36Q56 26 67 19', K, 1.5) +
            ln(
              [
                [55, 30],
                [58, 26],
                [61.4, 22.6],
                [65, 20],
              ]
                .map(([x, y]) => `M${x} ${y}l-4.4 -3.4M${x} ${y}l4.6 2.6`)
                .join(''),
              K,
              1.2,
            ),
        ) +
        p(
          'M50 34C55 34 58 38 57.4 44C59 52 58 62 55 70C54 76 52 80 50 82C48 80 46 76 45 70C42 62 41 52 42.6 44C42 38 45 34 50 34Z',
          mx(Lt, A, 0.25),
        ) +
        ln('M43.6 58Q50 62 56.4 58M44.6 65Q50 69 55.4 65M46.4 72Q50 75 53.6 72', dk(A, 0.35), 2) +
        ln('M44 45Q50 50 56 45', mx(Lt, '#ffffff', 0.5), 3) +
        ci(47, 38.6, 1.7, K) +
        ci(53, 38.6, 1.7, K)
    // Open flight wings under the case, shown only when `hind` is set.
    const flight = () =>
      hwSet
        ? `<g transform="rotate(-34 52 50) translate(6 -2) scale(1.08)">${
            p(HIND[hw], mx(Lt, '#ffffff', 0.55), `opacity=".82" stroke="${K}" stroke-width="1.2"`) +
            ln('M52 54Q68 58 84 64M52 58Q64 66 74 78', mx(K, Lt, 0.5), 0.8)
          }</g>`
        : ''
    if (kind === 'beetle' || kind === 'stag' || kind === 'longhorn') {
      const d = fwSet
        ? CASE[fw]
        : kind === 'longhorn'
          ? r[5]! < 0.5
            ? 'M50.4 39H60C66 41 66 56 63 70C60 82 55 89 50.4 90Z'
            : 'M50.4 39H62C67 44 64 58 65 72C64 84 57 90 50.4 90Z'
          : r[5]! < 0.34
            ? 'M50.4 39H62C71 42 73 54 70 66C67 80 58 88 50.4 90Z'
            : r[5]! < 0.67
              ? 'M50.4 39H64C76 46 76 62 70 74C65 83 57 86 50.4 86Z'
              : 'M50.4 39H60C67 44 68 54 72 64C72 78 62 88 50.4 88Z'
      const legs = ln(
        r[7]! < 0.5
          ? 'M60 42L73 35L78 24M62 54L78 54L86 62M60 66L72 74L75 87'
          : 'M60 42L75 39L84 30M62 54L79 58L83 69M60 68L70 79L67 91',
        K,
        2.7,
      )
      const top =
        kind === 'stag'
          ? p(
              'M54 23C55 10 64 5 70 9C75 13 72 21 66 24C68 19 68 14 65 14.6C61 15.6 60 20 60 26Z',
              K,
            ) + p('M63.4 12.6L59 12L62 16Z', K)
          : kind === 'longhorn'
            ? ln('M54 25C64 6 84 8 90 28C94 44 92 56 88 66', K, 2) +
              [
                [63, 13.6],
                [72, 10.4],
                [81, 14],
                [87, 22],
                [90.6, 32],
                [92, 43],
                [91, 55],
              ]
                .map(([x, y]) => ci(x!, y!, 1.9, K))
                .join('')
            : r[6]! < 0.4
              ? ln('M54 23Q60 16 64 9', K, 1.9) +
                ell(65.4, 8, 3.2, 1.8, K, rot(-50, 65.4, 8)) +
                ell(68, 10.6, 3.2, 1.6, K, rot(-20, 68, 10.6))
              : r[6]! < 0.7
                ? ln('M54 23Q66 20 72 10', K, 1.7) +
                  [
                    [62, 20],
                    [66.6, 16.4],
                    [70, 12.6],
                    [72, 9],
                  ]
                    .map(([x, y]) => ci(x!, y!, 1.7, K))
                    .join('')
                : ln('M54 23Q58 12 68 12Q74 13 73 19', K, 2)
      const ely =
        pat === 'veins'
          ? ln('M54 42V86M58.4 42Q60 64 56 84M63 44Q66 62 60 80', dk(A, 0.32), 1.4)
          : pat === 'bands'
            ? ln('M48 50Q60 46 74 52M48 64Q60 60 74 66M48 77Q58 73 70 79', C, 5)
            : pat === 'eyes'
              ? ci(59, 52, 5, K) +
                ci(59, 52, 3.4, C) +
                ci(59, 52, 1.4, K) +
                ci(57.6, 69, 4.4, K) +
                ci(57.6, 69, 3, C) +
                ci(57.6, 69, 1.2, K)
              : pat === 'dots'
                ? [
                    [56, 46],
                    [63, 50],
                    [55.6, 56],
                    [62, 61],
                    [55.6, 66],
                    [60, 71],
                    [54.6, 76],
                  ]
                    .map(([x, y]) => ci(x!, y!, 2.1, Lt))
                    .join('')
                : pat === 'tiger'
                  ? ln('M46 44L64 54M46 54L66 65M46 64L64 75M46 74L60 83', K, 3.8)
                  : pat === 'windows'
                    ? ln('M58 38V90M48 52H72M48 66H72', K, 2.6) +
                      [
                        [54, 46],
                        [54, 59],
                        [54, 73],
                      ]
                        .map(([x, y]) => ci(x!, y!, 1.7, C))
                        .join('')
                    : p('M50 38H70C66 50 58 56 50 58Z', C) +
                      p('M50 90C60 86 64 78 64 70C58 70 53 74 50 78Z', Lt)
      art =
        both(
          flight() +
            legs +
            top +
            p(d, grad) +
            clipTo(d, ely) +
            out(d, K, 2.2, ' stroke-linejoin="round"') +
            shine(d, 64, 49, 2.6, 8, 14),
        ) +
        p('M43 24C43 17 57 17 57 24L58 31H42Z', K) +
        p(
          'M39 38C36 28 43 26 50 26S64 28 61 38C56 41 44 41 39 38Z',
          C,
          `stroke="${K}" stroke-width="2.2"`,
        ) +
        ln('M43 31.4Q46 29.4 50 29.4', lt(C, 0.6), 2) +
        ci(45, 21.6, 1.6, Lt) +
        ci(55, 21.6, 1.6, Lt)
    }
    if (kind === 'ladybird') {
      const d = fwSet ? LADY_CASE[fw] : 'M50.4 32C70 32 82 44 82 60C81 78 66 88 50.4 88Z'
      const sp =
        pat === 'tiger'
          ? ln('M54 38Q64 44 60 54T70 74M70 36Q80 48 74 58T80 80', K, 4.6)
          : pat === 'bands'
            ? ln('M48 46Q66 42 84 56M48 62Q66 58 84 72M50 78Q62 74 74 84', K, 5)
            : pat === 'windows'
              ? ln('M66 30V90M48 52H86M48 70H86', K, 3.6)
              : pat === 'veins'
                ? ln('M58 32Q64 60 56 88M67 34Q75 60 66 84', K, 2)
                : pat === 'eyes'
                  ? [
                      [63, 48, 6],
                      [70, 66, 6],
                      [58, 74, 5],
                    ]
                      .map(([x, y, e]) => ci(x!, y!, e!, Lt) + ci(x!, y!, e! * 0.62, K))
                      .join('')
                  : pat === 'splash'
                    ? p('M50 30H76C70 46 60 50 50 50Z', C) + ci(68, 66, 6, K) + ci(56, 76, 4.4, K)
                    : (r[8]! < 0.34
                        ? [
                            [59, 44, 4.8],
                            [72, 54, 5],
                            [59, 62, 5.2],
                            [71, 72, 4.8],
                            [57, 79, 4.2],
                          ]
                        : r[8]! < 0.67
                          ? [
                              [62, 46, 6.4],
                              [70, 66, 6.8],
                              [56, 76, 5],
                            ]
                          : [
                              [57, 42, 3.4],
                              [67, 44, 3.4],
                              [75, 54, 3.4],
                              [62, 55, 3.6],
                              [56, 65, 3.4],
                              [72, 67, 3.6],
                              [64, 74, 3.4],
                              [56, 81, 3],
                            ]
                      )
                        .map(([x, y, e]) => ci(x!, y!, e!, K))
                        .join('')
      art =
        both(
          flight() +
            ln('M74 40L86 32M81 58L93 57M76 76L86 86', K, 3) +
            ln('M55 18Q60 11 66 10', K, 1.9) +
            ci(66.6, 10, 2, K) +
            p(d, grad) +
            clipTo(d, sp) +
            out(d, K, 2.2) +
            shine(d, 70, 42, 8, 3.4, 36),
        ) +
        p('M32 35C30 22 40 15 50 15S70 22 68 35C58 31 42 31 32 35Z', K) +
        ell(39, 26, 4, 5, Lt, rot(24, 39, 26)) +
        ell(61, 26, 4, 5, Lt, rot(-24, 61, 26))
    }
    if (kind === 'dragonfly') {
      const hi = lt(mx(A, Lt, 0.45), 0.2)
      const w = (d: string, f: boolean) =>
        p(d, hi, 'fill-opacity=".92"') +
        clipTo(
          d,
          (pat === 'splash'
            ? p(f ? 'M52 41C60 32 68 28 74 26L70 42Z' : 'M52 45C62 43 70 44 74 46L66 56Z', C)
            : pat === 'bands'
              ? p(f ? 'M70 14H81V46H70Z' : 'M68 38H79V64H68Z', C)
              : pat === 'eyes'
                ? ci(80, f ? 30 : 50, 4.4, K) + ci(80, f ? 30 : 50, 3, C)
                : pat === 'dots'
                  ? [
                      [66, f ? 34 : 46],
                      [76, f ? 30 : 49.6],
                      [85, f ? 28 : 52],
                    ]
                      .map(([x, y]) => ci(x!, y!, 2.6, C))
                      .join('')
                  : pat === 'tiger'
                    ? ln(f ? 'M62 20V50M72 16V50M82 14V50' : 'M62 36V60M72 36V64M82 36V66', C, 3.4)
                    : pat === 'windows'
                      ? p(
                          f ? 'M52 41C60 34 72 28 80 26L82 40Z' : 'M52 45C64 44 74 46 80 48L78 60Z',
                          C,
                          'opacity=".7"',
                        )
                      : '') +
            ln(
              f
                ? 'M52 38Q74 26 96 27M54 40Q74 33 94 32M66 30L68 41M74 26L77 40M82 23L86 38M90 22L92 35'
                : 'M52 44Q74 44 94 53M54 46Q72 50 88 57M64 42L62 52M72 42L70 56M80 43L78 59M88 46L86 59',
              mx(K, A, 0.35),
              0.9,
            ) +
            p(f ? 'M85 22H92V26H85Z' : 'M84 44H91V48.6H84Z', K),
        ) +
        out(d, K, 1.5)
      const eye = (x: number) => ci(x, 23.6, 5, C, `stroke="${K}" stroke-width="1.8"`)
      art =
        both(
          w(
            hwSet
              ? DRAGON_HIND[hw]
              : 'M52 43C64 42 84 42 94 50C95 57 84 59 74 56C64 53 58 49 52 47Z',
            false,
          ) +
            w(
              fwSet
                ? DRAGON_FORE[fw]
                : 'M52 36C64 26 82 20 96 24C99 31 90 37 78 39C68 41 60 41 52 41Z',
              true,
            ),
        ) +
        ln('M50 48V90', K, 7) +
        ln('M50 48V89', A1, 4.2) +
        ln('M48 56H52M48 62H52M48 68H52M48 74H52M48 80H52M48 86H52', K, 1.3) +
        p(
          'M50 27C56 27 58 33 57 40C56 48 53 52 50 52S44 48 43 40C42 33 44 27 50 27Z',
          A1,
          `stroke="${K}" stroke-width="2"`,
        ) +
        ln('M46 36Q50 40 54 36M46 43Q50 47 54 43', C, 2.2) +
        eye(45.4) +
        eye(54.6) +
        ci(44, 22, 1.4, '#ffffff') +
        ci(53, 22, 1.4, '#ffffff')
    }
    const k = sq === 'circle' ? 0.8 : 0.86
    const picks: Record<string, unknown> = {
      insect: kind,
      pattern: pat,
      card,
      scheme: sc,
      hue: Math.round(base.h),
    }
    if (kind === 'butterfly') Object.assign(picks, { wing: fw, hind: hw })
    else {
      if (fwSet) picks.wing = fw
      if (hwSet) picks.hind = hw
    }
    return framed(
      id,
      shape,
      paper,
      defs,
      (shape === 'none' ? '' : bg) + G(50, 51.5, G(-50, -50, art), k),
      picks,
      undefined,
      'circle',
    )
  },
}
