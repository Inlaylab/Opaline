import type { Rendered, Style } from '../create.ts'
import { cssVar } from '../color.ts'
import {
  ci,
  ell,
  f1,
  framed,
  lch,
  lg,
  ln,
  mir,
  mixHex as mx,
  p,
  pk,
  rr,
  shapeOf,
  SHAPE_NAMES,
  st,
} from '../parts/kit.ts'
import { known } from '../parts/known.ts'
import { PALETTES, pickBase, PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'

export type RidesRide =
  | 'van'
  | 'camper'
  | 'truck'
  | 'treats'
  | 'scooter'
  | 'cargobike'
  | 'car'
  | 'bus'
  | 'tram'
  | 'gondola'
  | 'sailboat'
  | 'tugboat'
  | 'ferry'
  | 'balloon'
  | 'seaplane'
export type RidesPaint = 'plain' | 'stripe' | 'twotone' | 'dots' | 'waves'
export type RidesSetting = 'town' | 'hills' | 'coast' | 'desert' | 'snow'
export type RidesScheme = 'morning' | 'sunset' | 'mint' | 'cobalt' | 'sand' | 'night' | 'blossom'
export type RidesOptions = {
  ride?: RidesRide
  /** The livery: a pattern in the second colour over the seed's colour. */
  paint?: RidesPaint
  setting?: RidesSetting
  /** Sky, ground and the livery's second colour and trim. The body keeps the seed's colour. */
  scheme?: RidesScheme
  palette?: PaletteName
  shape?: Shape | 'none'
}

export const RIDES_RIDES: readonly RidesRide[] = [
  'van',
  'camper',
  'truck',
  'treats',
  'scooter',
  'cargobike',
  'car',
  'bus',
  'tram',
  'gondola',
  'sailboat',
  'tugboat',
  'ferry',
  'balloon',
  'seaplane',
]
export const RIDES_PAINTS: readonly RidesPaint[] = ['plain', 'stripe', 'twotone', 'dots', 'waves']
export const RIDES_SETTINGS: readonly RidesSetting[] = ['town', 'hills', 'coast', 'desert', 'snow']
/** Sky top, sky low, far, mid, road, line, then three liveries: (body, unused here), second, trim. */
type Scheme = readonly [string, string, string, string, string, string, readonly string[]]
const SCHEME: Record<RidesScheme, Scheme> = {
  morning: [
    '#bfe6ff',
    '#fff4dc',
    '#a3cfe8',
    '#6fb48a',
    '#4b5570',
    '#f6e9c8',
    ['#fff3e0', '#27355a', '#fffbe9', '#2d3f73', '#fdf3d8', '#f2674a'],
  ],
  sunset: [
    '#ff9d7a',
    '#ffe3a3',
    '#e2705f',
    '#a8405c',
    '#4a2a52',
    '#ffd9a0',
    ['#fff2d8', '#ffc94a', '#e8503f', '#3b2a5c', '#ffd97a', '#ff8a6b'],
  ],
  mint: [
    '#b9f0dc',
    '#f6fff2',
    '#86d4bd',
    '#3f9f86',
    '#30505c',
    '#e9fff2',
    ['#fff3f0', '#32406b', '#fff6e0', '#2b5a6b', '#f4f7ff', '#ffcf4a'],
  ],
  cobalt: [
    '#6fa4ff',
    '#dcebff',
    '#5a86e0',
    '#3558b0',
    '#1f2a5a',
    '#c9dcff',
    ['#fffbe6', '#1f2f6b', '#fff1e6', '#1d2a5e', '#ff5f7f', '#23327a'],
  ],
  sand: [
    '#ffe2b0',
    '#fffaeb',
    '#eab878',
    '#c98a4c',
    '#6d4a3c',
    '#fff0cf',
    ['#fff6e0', '#f2603c', '#ffe9c2', '#2f4858', '#fdf6d6', '#7a3b2a'],
  ],
  night: [
    '#141b45',
    '#4a4a9a',
    '#2b3272',
    '#1c2156',
    '#0f1230',
    '#ffd97a',
    ['#ffe9cf', '#ffd45c', '#f0fffa', '#ff9ec0', '#fff8dd', '#7f8cff'],
  ],
  blossom: [
    '#ffd0e0',
    '#fff6f0',
    '#f7a3be',
    '#c9668f',
    '#5a3a5c',
    '#ffeaf0',
    ['#f0fbff', '#ff7a59', '#f6efff', '#ffcf57', '#fff4e6', '#44356b'],
  ],
}
export const RIDES_SCHEMES = Object.keys(SCHEME) as readonly RidesScheme[]

const dk = (c: string, t = 0.2) => mx(c, '#14101f', t)
const lt = (c: string, t = 0.3) => mx(c, '#ffffff', t)
const at = (x: number, y: number, s: string, k = 1) =>
  `<g transform="translate(${f1(x)} ${f1(y)})${k === 1 ? '' : ` scale(${+k.toFixed(3)})`}">${s}</g>`
const L = (pts: readonly (readonly [number, number])[], c: string, w: number) =>
  ln('M' + pts.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L'), c, w)
const WATER: readonly RidesRide[] = ['sailboat', 'tugboat', 'ferry', 'seaplane']

/** Small vehicles in a little scene: vans, scooters, trams, boats and a balloon, each with a fleet number. */
export const rides: Style<RidesOptions> = {
  name: 'rides',
  defaults: { shape: 'circle' },
  options: {
    ride: RIDES_RIDES,
    paint: RIDES_PAINTS,
    setting: RIDES_SETTINGS,
    scheme: RIDES_SCHEMES,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('rides')
    const kind = pk(g, opts.ride, RIDES_RIDES)
    const sc = pk(g, opts.scheme, RIDES_SCHEMES)
    const ct = g.int(0, 2)
    const paint = pk(g, opts.paint, RIDES_PAINTS)
    const set = pk(g, opts.setting, RIDES_SETTINGS)
    const flip = g.next() < 0.5
    const num = String(g.int(1, 99))
    const r = Array.from({ length: 6 }, () => g.next()) as number[]
    const b = pickBase(rng, 'vivid')
    // The seed's colour is the body (--avatar-c1); the scheme gives the scene and the livery's other colours.
    const B = lch(b.l, b.c, b.h)
    const [s1, s2, far, mid, road, line, liv] = SCHEME[sc]
    const S2 = liv[ct * 2]!
    const T = liv[ct * 2 + 1]!
    const night = sc === 'night'
    const K = mx(road, '#0e0b1c', 0.55)
    const gs = id('sky')
    const gb = id('body')
    const glass = night ? '#ffe9a6' : mx(s1, '#ffffff', 0.55)
    const glassD = night ? '#f3c868' : mx(s1, mid, 0.3)
    const defs =
      lg(gs, 0, 0, 0, 1, st(0, s1) + st(0.72, s2)) +
      lg(gb, 0, 0, 0, 1, st(0, lt(B, 0.2)) + st(0.45, cssVar(1, B)) + st(1, dk(B, 0.12)))
    const F = `url(#${gb})`
    const water = WATER.includes(kind)
    const air = kind === 'balloon' || kind === 'gondola'
    let n = 0
    const clipTo = (d: string, s: string) => {
      const i = id('c' + ++n)
      return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${s}</g>`
    }
    // The scene.
    const cloud = (x: number, y: number, k: number) =>
      at(
        x,
        y,
        p(
          'M-13 4C-17 4 -17 -3 -11 -3C-10 -9 -1 -10 1 -5C6 -8 12 -4 11 0C15 0 15 4 12 4Z',
          night ? lt(far, 0.14) : '#ffffff',
          night ? '' : 'opacity=".85"',
        ),
        k,
      )
    let bg =
      `<path d="M0 0H100V100H0Z" fill="url(#${gs})"/>` +
      ci(22 + r[0]! * 10, 24, 9, night ? '#ffeeb8' : lt(line, 0.35)) +
      cloud(76, 18 + r[1]! * 6, 0.85) +
      cloud(44, 11, 0.55)
    const wnd = (l: number[][]) =>
      l.map((q) => p(rr(q[0]!, q[1]!, 2.4, 3, 0.4), night ? line : lt(far, 0.42))).join('')
    if (set === 'town')
      bg +=
        p('M-2 72V42H8V34H20V48H30V38L37 31L44 38V72ZM54 72V44H64V30H76V40H84V48H102V72Z', far) +
        wnd([
          [2, 46],
          [10, 38],
          [15, 38],
          [10, 44],
          [15, 44],
          [34, 42],
          [38.6, 42],
          [57, 48],
          [67, 34],
          [71.6, 34],
          [67, 40],
          [71.6, 40],
          [88, 52],
          [94, 52],
          [57, 54],
        ]) +
        p('M-2 64H12V58H24V66H70V60H88V64H102V80H-2Z', mid)
    if (set === 'hills')
      bg +=
        p('M-2 66C12 44 28 46 42 58C56 40 76 38 102 60V82H-2Z', far) +
        p('M-2 72C20 60 40 64 56 70S90 60 102 70V84H-2Z', mid) +
        [
          [10, 66, 1],
          [90, 64, 1.1],
          [17, 68, 0.7],
        ]
          .map((q) =>
            at(
              q[0]!,
              q[1]!,
              p('M-1 0H1V8H-1Z', dk(mid, 0.35)) + p('M0 -16L7 1H-7Z', dk(mid, 0.18)),
              q[2],
            ),
          )
          .join('')
    if (set === 'coast')
      bg +=
        p('M-2 60H102V82H-2Z', far) +
        ln('M8 66H20M36 69H48M72 65H88M84 71H96', lt(far, 0.5), 1.4) +
        p('M102 48C92 46 86 54 78 60H102Z', mid) +
        at(
          90,
          54,
          p(
            'M-2.8 0L-1.9 -14H1.9L2.8 0Z',
            '#fffaf0',
            `stroke="${mx(mid, K, 0.35)}" stroke-width="1.1"`,
          ) +
            p('M-2.1 -4.6H2.1L1.9 -8.4H-1.9Z', T) +
            p('M-2.4 -14H2.4L0 -18.6Z', T),
          1.1,
        ) +
        p('M-2 74Q40 68 102 74V84H-2Z', mx(mid, line, 0.35))
    if (set === 'desert')
      bg +=
        p('M-2 64H8L12 44H30L35 64H58L61 52H76L80 64H102V82H-2Z', far) +
        p('M12 44H30L31.6 50H11Z', lt(far, 0.2)) +
        p('M-2 70Q50 62 102 70V84H-2Z', mid) +
        [
          [88, 72, 1],
          [8, 72, 0.8],
        ]
          .map((q) =>
            at(q[0]!, q[1]!, ln('M0 2V-17M0 -5H-6V-12M0 -8H5.6V-14', dk(mid, 0.4), 3.6), q[2]),
          )
          .join('')
    if (set === 'snow')
      bg +=
        p('M-2 72L20 34L36 56L56 26L82 60L92 48L102 60V82H-2Z', far) +
        p('M20 34L28 45L23 44L19 49L14 44.4ZM56 26L66 39L60 38L55 45L50 38.6L46.4 41Z', '#ffffff') +
        p('M-2 72Q30 62 60 70T102 68V84H-2Z', night ? lt(mid, 0.24) : lt(mid, 0.62)) +
        [
          [8, 30],
          [34, 18],
          [66, 32],
          [90, 34],
          [50, 48],
          [14, 58],
          [78, 46],
          [94, 14],
        ]
          .map((q) => ci(q[0]!, q[1]!, 1.15, '#ffffff'))
          .join('')
    if (water) bg += p('M-2 70H102V102H-2Z', mx(road, s1, night ? 0.18 : 0.45))
    else if (!air)
      bg +=
        p('M-2 79H102V102H-2Z', road) +
        p('M-2 79H102V81.4H-2Z', mx(road, line, 0.3)) +
        (kind === 'tram'
          ? ln('M-2 87H102M-2 93H102', mx(road, line, 0.55), 1.6)
          : ln('M4 93H20M34 93H50M64 93H80M94 93H104', line, 2.2))
    else bg += p('M-2 80Q50 70 102 80V102H-2Z', dk(mid, 0.16))
    const wave = lt(mx(road, s1, 0.5), 0.42)
    const waves =
      ln('M-4 80q5 -4 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0', wave, 2) +
      ln('M2 90q5 -3.4 10 0t10 0t10 0M58 91q5 -3.4 10 0t10 0t10 0', lt(mx(road, s1, 0.5), 0.3), 1.7)
    const sh = (a: number, z: number) => p(rr(a, 81, z - a, 4, 2), K, 'opacity=".32"')
    const wh = (x: number, y = 79, q = 8) =>
      ci(x, y, q, K) + ci(x, y, q * 0.56, mx(S2, '#c9ccd6', 0.3)) + ci(x, y, q * 0.22, K)
    const win = (d: string) =>
      p(d, glass) +
      clipTo(d, ln('M-10 90L90 -10M-2 98L98 -2M22 100L110 12', glassD, 3.4, 'opacity=".5"'))
    const lamp = (x: number, y: number) =>
      p(rr(x, y, 3.6, 5, 1.6), '#fff3b8') +
      (night
        ? p(
            `M${x + 3} ${y}L${x + 18} ${y - 5}V${y + 13}L${x + 3} ${y + 5}Z`,
            '#fff3b8',
            'opacity=".32"',
          )
        : '')
    // The livery, clipped to a panel.
    const skin = (d: string, x0: number, x1: number, y0: number, y1: number) => {
      const m = (y0 + y1) / 2
      const H = y1 - y0
      if (paint === 'plain') return ''
      return clipTo(
        d,
        paint === 'stripe'
          ? p(`M${x0} ${f1(m - H * 0.1)}H${x1}V${f1(m + H * 0.1)}H${x0}Z`, S2) +
              p(`M${x0} ${f1(m + H * 0.17)}H${x1}V${f1(m + H * 0.24)}H${x0}Z`, T)
          : paint === 'twotone'
            ? p(
                `M${x0} ${f1(m + H * 0.02)}Q${(x0 + x1) / 2} ${f1(m + H * 0.14)} ${x1} ${f1(m - H * 0.06)}V${y1 + 4}H${x0}Z`,
                S2,
              )
            : paint === 'dots'
              ? Array.from({ length: 18 }, (_, i) =>
                  ci(
                    x0 + ((i % 6) + 0.35 + 0.5 * (((i / 6) | 0) % 2)) * ((x1 - x0) / 6),
                    y0 + (((i / 6) | 0) + 0.5) * (H / 3),
                    2.3,
                    S2,
                  ),
                ).join('')
              : [0, 1]
                  .map((k) => {
                    let q = `M${x0 - 2} ${f1(m + k * H * 0.26 - H * 0.04)}`
                    for (let i = 0; i < 7; i++)
                      q += `q${f1((x1 - x0) / 14)} ${i % 2 ? 5 : -5} ${f1((x1 - x0) / 7)} 0`
                    return ln(q, k ? T : S2, 3.4)
                  })
                  .join(''),
      )
    }
    // The fleet number sits on a plate and is never mirrored.
    let plate = ''
    const badge = (x: number, y: number, w = 17, h = 11) => {
      const X = flip ? 100 - x : x
      plate =
        p(
          rr(X - w / 2, y - h / 2, w, h, 3),
          paint === 'plain' || paint === 'stripe' ? S2 : '#ffffff',
          `stroke="${K}" stroke-width="1.3"`,
        ) +
        `<text x="${f1(X)}" y="${f1(y + 0.3)}" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="${f1(Math.min(h * 0.86, (w * 1.45) / Math.max(2, num.length)))}" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="${K}">${num}</text>`
    }
    const out = (d: string, w = 1.8) =>
      `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`
    const red = '#ff6b5e'
    let art = ''
    let front = ''
    if (kind === 'van' || kind === 'treats') {
      const d = 'M10 77V38Q10 29 19 29H59Q67 29 71.6 37L78 49Q91 51 91 60V77Z'
      const w = 'M61 35H64Q67 35 69 39L74 49H61Z'
      art =
        sh(8, 93) +
        p(d, F) +
        skin(d, 8, 60, 30, 78) +
        p('M10 71H91V77H10Z', dk(B, 0.28)) +
        win(w) +
        out(w, 1.4) +
        out(d) +
        ln('M58 32V71M62 56H66', dk(B, 0.32), 1.5) +
        lamp(86.6, 56) +
        p(rr(8, 69, 5, 5, 2), red) +
        wh(25) +
        wh(75)
      if (kind === 'treats') {
        const a = 'M12 33H54L58 43H8Z'
        const cone = 'M-7 -9C-9 -15 -4 -20 0 -20S9 -15 7 -9Z'
        art +=
          p('M16 39H50V56H16Z', glass) +
          out('M16 39H50V56H16Z', 1.6) +
          p(a, S2) +
          clipTo(
            a,
            [14, 26, 38, 50].map((x) => p(`M${x} 30H${x + 6}L${x + 7} 44H${x - 2}Z`, T)).join(''),
          ) +
          [8, 18, 28, 38, 48]
            .map((x, i) => p(`M${x} 43h10a5 5 0 0 1 -10 0Z`, i % 2 ? S2 : T))
            .join('') +
          p('M14 56H52V59H14Z', dk(B, 0.35)) +
          at(
            35,
            29,
            p('M-6 -9L0 3L6 -9Z', '#d9944a') +
              ln('M-3.4 -7L1.4 .4M3.4 -7L-1.4 .4', '#a9692b', 0.9) +
              p(cone, '#ffd9e6') +
              ci(0, -21, 2.4, '#e5405e') +
              out(cone, 1.4),
          ) +
          ci(24, 50, 3, '#ffb0c4') +
          ci(32, 50, 3, '#fff1c4') +
          ci(40, 50, 3, '#a8e0c4')
        badge(35, 65.4, 17, 10)
      } else badge(35, 49, 22, 14)
    }
    if (kind === 'camper') {
      const d = 'M9 77V40Q9 31 18 31H72Q79 31 82 38L90 54Q92 58 92 62V77Z'
      const a = 'M22 31L30 15H64L60 31Z'
      const roof = 'M27 11.6H68L66 16H28Z'
      art =
        sh(7, 94) +
        p(a, S2) +
        clipTo(a, [28, 38, 48, 58].map((x) => ln(`M${x + 5} 12L${x - 3} 33`, T, 3.2)).join('')) +
        out(a, 1.5) +
        p(roof, B) +
        out(roof, 1.5) +
        p(d, S2) +
        clipTo(
          d,
          p('M6 56Q40 58 66 56Q80 54 94 60V80H6Z', B) +
            (paint === 'dots'
              ? [14, 28, 42, 56, 70, 84].map((x) => ci(x, 65, 2.4, S2)).join('')
              : paint === 'waves'
                ? ln('M6 65q5 -4 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0', T, 2.6)
                : paint === 'stripe'
                  ? p('M6 61H94V64H6Z', T)
                  : ''),
        ) +
        ln('M9 56Q40 58 66 56Q80 54 90 58', T, 1.7) +
        ['M16 38H32V50H16Z', 'M37 38H53V50H37Z', 'M58 38H71Q75 38 77 42L81 50H58Z']
          .map((q) => win(q) + out(q, 1.5))
          .join('') +
        p(
          'M16 38H22Q20 44 16 47ZM32 38H26Q28 44 32 47ZM37 38H43Q41 44 37 47ZM53 38H47Q49 44 53 47Z',
          T,
        ) +
        out(d) +
        lamp(87, 60) +
        p(rr(7, 66, 4.6, 5, 2), red) +
        wh(26) +
        wh(74)
      badge(50, 66, 15, 9)
    }
    if (kind === 'truck') {
      const c = 'M62 77V38H74Q80 38 83 44L87 54Q93 56 93 62V77Z'
      const box = rr(7, 22, 54, 48, 3)
      const w = 'M66 43H73Q77 43 79 47L82.4 55H66Z'
      art =
        sh(6, 94) +
        p('M8 68H92V77H8Z', dk(T, 0.25)) +
        p(box, paint === 'plain' ? S2 : F) +
        skin(box, 7, 61, 22, 70) +
        ln('M20 24V68M34 24V68M48 24V68', K, 0.8, 'opacity=".22"') +
        out(box) +
        p(c, F) +
        win(w) +
        out(w, 1.4) +
        out(c) +
        ln('M67 61H71', K, 1.6) +
        lamp(88.6, 61) +
        p('M62 77H94V72H62Z', dk(B, 0.3)) +
        wh(22) +
        wh(38) +
        wh(79)
      badge(34, 46, 25, 16)
    }
    if (kind === 'car') {
      const d =
        'M8 75V61Q8 54 16 53L26 38Q29 33 36 33H58Q65 33 69 39L77 51Q92 53 93 62V75Q93 77 90 77H11Q8 77 8 75Z'
      const rack = rr(34, 22, 26, 8, 2.4)
      art =
        sh(6, 95) +
        p(d, F) +
        skin(d, 8, 93, 52, 78) +
        ['M31 41Q33 38.6 36 38.6H46V52H24.6Z', 'M50 38.6H58Q62 38.6 64.6 42L71 52H50Z']
          .map((q) => win(q) + out(q, 1.5))
          .join('') +
        ln('M48 53V74M53 58H57', dk(B, 0.35), 1.5) +
        out(d) +
        lamp(88.4, 58) +
        p(rr(7, 58, 4.6, 6, 2), red) +
        (r[2]! < 0.55
          ? p(rack, mx('#b57a42', T, 0.2)) +
            ln('M40 22V30M54 22V30', K, 1.4) +
            out(rack, 1.4) +
            ln('M32 33V30.6H62V33', K, 1.8)
          : ln('M28 34L20 24', K, 1.4) + ci(20, 24, 1.4, T)) +
        wh(26, 78, 8.6) +
        wh(75, 78, 8.6)
      badge(51, 64, 14, 9)
    }
    if (kind === 'bus') {
      const d = rr(6, 25, 88, 52, 8)
      const door = rr(54, 32, 14, 41, 2)
      const w = 'M72 32H86Q90 32 90 37V52H72Z'
      art =
        sh(5, 95) +
        p(d, F) +
        skin(d, 6, 94, 50, 77) +
        p('M12 25H80V22H12Z', T) +
        [12, 26, 40]
          .map((x) => {
            const q = rr(x, 32, 11.6, 14, 2)
            return win(q) + out(q, 1.4)
          })
          .join('') +
        win(door) +
        out(door, 1.5) +
        ln('M61 32V73', K, 1.4) +
        win(w) +
        out(w, 1.5) +
        out(d) +
        lamp(90, 60) +
        p(rr(5, 62, 4, 6, 1.6), red) +
        wh(24) +
        wh(78)
      badge(38, 57, 18, 10)
    }
    if (kind === 'tram') {
      const d = 'M9 26Q10 21 16 21H84Q90 21 91 26L94 56V76H6V56Z'
      art =
        ln('M-14 8H114', K, 1.2) +
        ln('M44 21L52 14L44 8.4M40 8.4H50', K, 1.7) +
        sh(8, 92) +
        p('M10 74H90V82H10Z', K) +
        [20, 32, 68, 80].map((x) => ci(x, 82, 4.4, K) + ci(x, 82, 1.8, S2)).join('') +
        p(d, F) +
        skin(d, 6, 94, 50, 76) +
        p('M14 17H86L84 21H16Z', T) +
        [27, 51]
          .map((x) => {
            const q = rr(x, 28, 20, 22, 2)
            return win(q) + out(q, 1.5) + ln(`M${x + 10} 28V50`, K, 1.2)
          })
          .join('') +
        ['M12.6 28H23V72H9.6V56Z', 'M87.4 28H77V72H90.4V56Z']
          .map((q) => win(q) + out(q, 1.5))
          .join('') +
        ln('M74 27V74M26 27V74', dk(B, 0.3), 1.3) +
        out(d) +
        lamp(90.6, 64)
      badge(50, 62, 20, 12)
    }
    if (kind === 'scooter') {
      const d =
        'M12 72C12 56 22 50 36 50H48C52 58 52 64 60 68H68C62 58 60 50 62 42H69C70 56 74 62 78 68L73 78H34C34 70 12 68 12 72Z'
      const guard = 'M66 66C70 60 84 60 88 72C82 68 74 68 70 74Z'
      const boxC = paint === 'plain' ? S2 : T
      art =
        sh(14, 86) +
        ln('M75 78L66 41', K, 4.4) +
        ln('M66 41L58 37M66 41L70 38.6', K, 3.4) +
        ci(57.6, 36.8, 2, T) +
        wh(25, 77, 10) +
        wh(76, 77, 10) +
        p(d, F) +
        clipTo(
          d,
          paint === 'stripe' || paint === 'waves'
            ? ln('M10 62Q30 54 52 66', S2, 3.4)
            : paint === 'twotone'
              ? p('M10 64Q36 58 60 70H80V82H10Z', S2)
              : paint === 'dots'
                ? [
                    [20, 62],
                    [28, 57],
                    [37, 57],
                    [30, 65],
                    [40, 66],
                    [47, 72],
                  ]
                    .map((q) => ci(q[0]!, q[1]!, 1.9, S2))
                    .join('')
                : '',
        ) +
        out(d, 1.7) +
        p('M30 50Q30 44 37 44H50Q53 47 50 51Z', K) +
        p(guard, T) +
        out(guard, 1.4) +
        ci(68, 45, 3.4, '#fff3b8', `stroke="${K}" stroke-width="1.4"`) +
        p(rr(9, 18, 31, 27, 3), boxC) +
        p('M9 24H40V18H9Z', dk(boxC, 0.14)) +
        out(rr(9, 18, 31, 27, 3)) +
        ln('M14 48H36', K, 2.6)
      badge(24.5, 34.6, 18, 12)
    }
    if (kind === 'cargobike') {
      const box = 'M55 47H93L88 73H58Z'
      art =
        sh(8, 92) +
        wh(20, 75, 11) +
        ci(20, 75, 7.6, 'none', `stroke="${S2}" stroke-width="1"`) +
        wh(84, 79, 7.4) +
        L(
          [
            [20, 75],
            [34, 52],
            [52, 76],
            [20, 75],
          ],
          B,
          3.6,
        ) +
        L(
          [
            [34, 52],
            [52, 58],
            [52, 76],
            [84, 76],
          ],
          B,
          3.6,
        ) +
        ln('M52 60L50 40', B, 3.6) +
        ln('M50 40L43 37M50 40L54 38', K, 3) +
        ln('M34 52L32 46', B, 3.4) +
        p('M24 43.4H39Q41 46.6 38 47H27Q24 46.6 24 43.4Z', K) +
        ci(38, 75, 5, K) +
        ci(38, 75, 2.2, S2) +
        ln('M38 75L43 81M41 81.4H46', K, 2.2) +
        p(box, paint === 'plain' ? mx('#c98d50', T, 0.12) : F) +
        (paint === 'plain'
          ? ln('M56 55H91M57 63H89', dk('#c98d50', 0.25), 1.3)
          : skin(box, 54, 94, 46, 74)) +
        out(box) +
        ln('M53.6 47H94.4', K, 3) +
        ci(64, 41, 4.6, '#4fa35c') +
        ci(70, 38.6, 5.6, '#6fbf5b') +
        p('M76 46V33L80 30L84 33V46Z', '#fff1d6') +
        p('M76 36H84V39.6H76Z', T) +
        ci(88, 42.6, 3.6, '#f08a3c') +
        ln('M66 44L62 32M67 43L66 31', '#e2b04a', 3) +
        p('M55 47H93V49H55Z', K)
      badge(74, 60, 19, 12)
    }
    if (kind === 'gondola') {
      const d = 'M22 44Q22 36 32 36H68Q78 36 78 44V68Q78 82 66 82H34Q22 82 22 68Z'
      const cap = 'M20 37Q20 32 30 32H70Q80 32 80 37Z'
      art =
        ln('M-2 14L102 6', K, 2) +
        ln('M44 10L46 14M56 9L54 13', K, 3) +
        p(rr(41, 7.6, 18, 5, 2.4), T) +
        out(rr(41, 7.6, 18, 5, 2.4), 1.3) +
        ln('M50 13V24Q50 30 40 36M50 24Q50 30 60 36', K, 3) +
        p(d, F) +
        skin(d, 22, 78, 60, 82) +
        ['M28 42H47V60H27V46Q27 42 31 42Z', 'M53 42H69Q73 42 73 46V60H53Z']
          .map((q) => win(q) + out(q, 1.5))
          .join('') +
        p(cap, T) +
        out(cap, 1.5) +
        out(d) +
        ln('M16 60V76M16 66H22', K, 2) +
        ln('M13.6 58L15.4 76', S2, 1.8)
      badge(50, 70, 20, 12)
    }
    if (kind === 'balloon') {
      const d = 'M50 5C73 5 84 21 82 37C80 52 66 62 60 70H40C34 62 20 52 18 37C16 21 27 5 50 5Z'
      const ring = 'M38.6 67H61.4L60 72H40Z'
      art =
        ln('M41 70L44 82M59 70L56 82M50 70V82', K, 1.5) +
        p(d, F) +
        clipTo(
          d,
          paint === 'plain'
            ? p(
                'M50 5C38 14 36 50 45 70H36C24 50 24 20 50 5ZM50 5C62 14 64 50 55 70H64C76 50 76 20 50 5Z',
                S2,
              )
            : paint === 'stripe'
              ? p('M10 30Q50 42 90 30V42Q50 54 10 42Z', S2) +
                p('M10 45Q50 57 90 45V49Q50 61 10 49Z', T)
              : paint === 'twotone'
                ? p(
                    'M50 5C38 14 36 50 45 70H55C64 50 62 14 50 5ZM10 5H27C14 24 26 50 38 70H10ZM90 5H73C86 24 74 50 62 70H90Z',
                    S2,
                  )
                : paint === 'dots'
                  ? [
                      [34, 18],
                      [50, 15],
                      [66, 18],
                      [26, 32],
                      [42, 31],
                      [58, 31],
                      [74, 32],
                      [34, 46],
                      [50, 46],
                      [66, 46],
                      [45, 60],
                      [56, 60],
                    ]
                      .map((q) => ci(q[0]!, q[1]!, 3.4, S2))
                      .join('')
                  : [18, 32, 46, 60]
                      .map((y, i) =>
                        ln(`M10 ${y}q7 -7 14 0t14 0t14 0t14 0t14 0t14 0`, i % 2 ? T : S2, 4.4),
                      )
                      .join(''),
        ) +
        clipTo(d, ell(34, 24, 6, 14, '#ffffff', 'opacity=".3" transform="rotate(24 34 24)"')) +
        out(d) +
        p(ring, T) +
        out(ring, 1.4) +
        p(rr(41, 81, 18, 12, 2.6), '#c98d50') +
        ln('M42 85H58M42 89H58M47 82V92M53 82V92', '#92653a', 1.1) +
        p(rr(40, 79.6, 20, 3.4, 1.6), T) +
        out(rr(41, 81, 18, 12, 2.6), 1.4)
      badge(50, 88, 12, 7.4)
    }
    if (kind === 'sailboat') {
      const h = 'M10 68H88Q86 84 74 86H26Q14 82 10 68Z'
      const main = 'M51 11C70 26 80 44 82 62H51Z'
      const jib = 'M45 18C34 32 24 48 18 62H45Z'
      art =
        ln('M48 70V8', K, 3) +
        p(main, paint === 'plain' ? S2 : F) +
        skin(main, 50, 84, 12, 62) +
        out(main, 1.6) +
        p(jib, paint === 'plain' ? B : S2) +
        out(jib, 1.6) +
        p('M48 6L62 9.6L48 13Z', T) +
        p(h, F) +
        clipTo(h, p('M8 78H92V90H8Z', dk(B, 0.25)) + p('M8 72H92V75H8Z', S2)) +
        out(h) +
        p('M36 62H60V68H34Z', S2) +
        out('M36 62H60V68H34Z', 1.4)
      front = waves
      badge(64, 50, 13, 10)
    }
    if (kind === 'tugboat') {
      const h = 'M6 58Q20 64 40 63Q70 62 94 50Q93 76 78 86H22Q8 78 6 58Z'
      art =
        p('M28 40H38V18H28Z', T) +
        p('M28 26H38V31H28Z', S2) +
        p('M26.6 15H39.4V20H26.6Z', K) +
        out('M28 40H38V18H28Z', 1.5) +
        ci(30, 9, 4, '#ffffff', 'opacity=".7"') +
        ci(23, 6, 4.8, '#ffffff', 'opacity=".7"') +
        p(rr(22, 42, 46, 22, 3), S2) +
        out(rr(22, 42, 46, 22, 3), 1.6) +
        p(rr(44, 26, 22, 18, 3), S2) +
        out(rr(44, 26, 22, 18, 3), 1.6) +
        win('M50 31H63V40H50Z') +
        out('M50 31H63V40H50Z', 1.4) +
        p('M41 23H70V27H41Z', B) +
        out('M41 23H70V27H41Z', 1.4) +
        [29, 38, 47, 56]
          .map((x) => ci(x + 3, 52, 3, glass, `stroke="${K}" stroke-width="1.4"`))
          .join('') +
        p(h, F) +
        skin(h, 6, 94, 60, 84) +
        clipTo(h, p('M2 78H96V90H2Z', T)) +
        ln('M6 58Q20 64 40 63Q70 62 94 50', S2, 3) +
        out(h) +
        [18.5, 51, 77].map((x) => ci(x, 70, 4.2, 'none', `stroke="${K}" stroke-width="3"`)).join('')
      front = waves
      badge(36, 72, 16, 10)
    }
    if (kind === 'ferry') {
      const h = 'M4 62H96L88 86H14Q6 78 4 62Z'
      const decks = [rr(12, 46, 72, 18, 3), rr(22, 31, 52, 17, 3), rr(50, 19, 18, 14, 3)]
      const stack = 'M28 31L30 16H40L41 31Z'
      art =
        decks.map((q) => p(q, S2)).join('') +
        p(stack, B) +
        p('M29 21H40.4V25H29Z', T) +
        [...decks, stack].map((q) => out(q, 1.6)).join('') +
        win('M54 23H66V29H54Z') +
        [17, 28, 39, 50, 61, 72]
          .map((x) => p(rr(x, 51, 7, 7, 1.4), glass) + out(rr(x, 51, 7, 7, 1.4), 1.1))
          .join('') +
        [27, 37, 47, 57]
          .map((x) => ci(x + 3, 39.6, 2.8, glass, `stroke="${K}" stroke-width="1.2"`))
          .join('') +
        p(h, F) +
        skin(h, 4, 96, 62, 84) +
        clipTo(h, p('M0 80H100V90H0Z', dk(B, 0.3))) +
        out(h)
      front = waves
      badge(78, 70, 14, 9)
    }
    if (kind === 'seaplane') {
      const d =
        'M8 40C7 34 13 31 17 37L24 46C40 41 60 40 72 43C84 45 91 50 91 56C90 63 80 66 66 66H40C24 64 11 56 8 40Z'
      const fl = 'M16 82Q14 75 24 75H74Q86 75 90 80Q82 85 70 85H26Q18 85 16 82Z'
      const tail = 'M8 40C2 34 4 22 9 20C16 22 21 32 24 45Z'
      const w = 'M60 44C70 43 79 47 82 53H60Z'
      const wing = 'M28 33Q30 28 38 28H78Q83 31 78 35H32Q27 36 28 33Z'
      art =
        p(fl, S2) +
        out(fl, 1.6) +
        ln('M36 64L32 76M62 65L66 76M36 64L48 76', K, 2.2) +
        p(d, F) +
        skin(d, 8, 92, 44, 66) +
        p(tail, T) +
        out(tail, 1.6) +
        win(w) +
        out(w, 1.5) +
        [32, 41, 50]
          .map((x) => ci(x + 1, 52, 3, glass, `stroke="${K}" stroke-width="1.4"`))
          .join('') +
        out(d) +
        p(wing, S2) +
        p('M66 28H78Q83 31 78 35H66Z', T) +
        out(wing, 1.6) +
        ln('M42 35L46 44M62 35L60 42', K, 2) +
        ci(91.4, 56, 3.4, K) +
        ell(94, 56, 1.6, 14, mx(K, s2, 0.35), 'opacity=".75"')
      front = waves
      badge(43, 60.4, 12, 7.6)
    }
    const shape = shapeOf(opts.shape, 'circle')
    // Wide vehicles shrink a little on a circle, so its edge never cuts them.
    const fit = (x: string) => (shape === 'circle' && !air ? at(50, 82, at(-50, -82, x), 0.89) : x)
    const m = (x: string) => (flip ? mir(x) : x)
    const native = known(PALETTES, opts.palette) ?? 'vivid'
    return framed(
      id,
      shape,
      s2,
      [defs],
      m(bg) + fit(m(art) + plate) + m(front),
      {
        ride: kind,
        paint,
        setting: set,
        scheme: sc,
        // The seed's hue in the asked preset, as every other style reports it.
        hue: Math.round(native === 'vivid' ? b.h : pickBase(rng, native).h),
      },
      undefined,
      'circle',
    )
  },
}
