import type { Rendered, Style } from '../create.ts'
import { cssVar, hexToOklch } from '../color.ts'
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

export type ReefCreature =
  | 'angelfish'
  | 'lionfish'
  | 'puffer'
  | 'boxfish'
  | 'seahorse'
  | 'jellyfish'
  | 'octopus'
  | 'ray'
  | 'turtle'
  | 'nautilus'
  | 'cuttlefish'
  | 'eel'
export type ReefMarkings = 'plain' | 'spots' | 'bands' | 'maze' | 'dapple'
export type ReefSetting = 'corals' | 'kelp' | 'open' | 'arch'
export type ReefScheme = 'lagoon' | 'deep' | 'sunlit' | 'violet' | 'emerald' | 'coral' | 'night'
export type ReefOptions = {
  creature?: ReefCreature
  markings?: ReefMarkings
  setting?: ReefSetting
  /** The water and reef colours; the creature keeps the seed's own colour. */
  scheme?: ReefScheme
  palette?: PaletteName
  shape?: Shape | 'none'
}

export const REEF_CREATURES: readonly ReefCreature[] = [
  'angelfish',
  'lionfish',
  'puffer',
  'boxfish',
  'seahorse',
  'jellyfish',
  'octopus',
  'ray',
  'turtle',
  'nautilus',
  'cuttlefish',
  'eel',
]
export const REEF_MARKINGS: readonly ReefMarkings[] = ['plain', 'spots', 'bands', 'maze', 'dapple']
export const REEF_SETTINGS: readonly ReefSetting[] = ['corals', 'kelp', 'open', 'arch']
/** Water top, water low, far reef, near reef and two corals. */
const SCHEME: Record<ReefScheme, readonly [string, string, string, string, string, string]> = {
  lagoon: ['#a5f0ea', '#1b93b4', '#1a7d9c', '#0c4f6d', '#ff7f6b', '#ffc14d'],
  deep: ['#4f7fe8', '#101f5c', '#1b2f7d', '#0a1440', '#8b5cf0', '#ff6f91'],
  sunlit: ['#fff3b8', '#37b9c2', '#279aa8', '#12667c', '#f2567a', '#ff9d3c'],
  violet: ['#e8c6ff', '#6a3fb5', '#59319d', '#321a68', '#ff8a5c', '#58d6c0'],
  emerald: ['#d4f7bf', '#168a72', '#0f7361', '#07453f', '#ffb23e', '#f0647c'],
  coral: ['#ffd9c2', '#e8637a', '#cc4a68', '#7f2450', '#ffd05c', '#5ecfc6'],
  night: ['#3a4f8f', '#070d2b', '#141f52', '#040819', '#3fd0c9', '#e85fa8'],
}
export const REEF_SCHEMES = Object.keys(SCHEME) as readonly ReefScheme[]
const WATER_HUE = REEF_SCHEMES.map((s) => hexToOklch(SCHEME[s][1]).h)
/** The marking colour's hue turn from the body, per drawn coat. */
const COAT_TURN = [-35, 0, 28]

const dk = (c: string, t = 0.2) => mx(c, '#14101f', t)
const lt = (c: string, t = 0.3) => mx(c, '#ffffff', t)
const at = (x: number, y: number, s: string, k = 1, a = 0) =>
  `<g transform="translate(${f1(x)} ${f1(y)})${a ? ` rotate(${f1(a)})` : ''}${k === 1 ? '' : ` scale(${k})`}">${s}</g>`
const hueGap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180)

/** Sea creatures in lit water, among corals and kelp. */
export const reef: Style<ReefOptions> = {
  name: 'reef',
  options: {
    creature: REEF_CREATURES,
    markings: REEF_MARKINGS,
    setting: REEF_SETTINGS,
    scheme: REEF_SCHEMES,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    const base = pickBase(rng, 'vivid')
    const hue = pickBase(rng, known(PALETTES, opts.palette) ?? 'vivid').h
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('reef')
    const kind = pk(g, opts.creature, REEF_CREATURES)
    const drawnSc = g.pick(REEF_SCHEMES)
    const ct = g.int(0, 2)
    const mark = pk(g, opts.markings, REEF_MARKINGS)
    const set = pk(g, opts.setting, REEF_SETTINGS)
    const flip = g.next() < 0.5
    const tilt = g.float(-7, 7)
    const ph = g.next()
    const r = Array.from({ length: 8 }, () => g.next())
    // A drawn water never shares the creature's hue, so the creature always stands out.
    let si = REEF_SCHEMES.indexOf(drawnSc)
    while (hueGap(WATER_HUE[si]!, base.h) < 38) si = (si + 1) % REEF_SCHEMES.length
    const sc = known(SCHEME, opts.scheme) ?? REEF_SCHEMES[si]!
    const [w1, w2, far, near, c1, c2] = SCHEME[sc]
    const B = lch(base.l, base.c, base.h)
    // A deep second colour: a warmer or cooler shade, or navy ink.
    const M = ct === 1 ? lch(0.32, 0.09, 262) : lch(0.44, 0.15, base.h + COAT_TURN[ct]!)
    const Lt = lch(0.96, 0.035, base.h + 15)
    const Bv = cssVar(1, B)
    const D = dk(B, 0.2)
    const K = mx(near, '#0b0a1c', 0.45)
    const gw = id('rw')
    const gb = id('rb')
    const F = `url(#${gb})`
    const defs = [
      lg(gw, 0, 0, 0, 1, st(0, w1) + st(0.8, w2)),
      lg(gb, 0, 0, 0, 1, st(0, lt(B, 0.28)) + st(0.5, Bv) + st(1, mx(B, M, 0.28))),
    ]
    let n = 0
    const clipTo = (d: string, s: string) => {
      const i = id('rc' + n++)
      return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${s}</g>`
    }

    // Light from the surface.
    let bg =
      `<path d="M0 0H100V100H0Z" fill="url(#${gw})"/>` +
      (
        [
          [8 + r[0]! * 8, 9, -16],
          [34 + r[1]! * 8, 13, -6],
          [62 + r[2]! * 8, 8, 6],
          [84, 14, 18],
        ] as const
      )
        .map(([x, w, s]) =>
          p(
            `M${f1(x)} -2H${f1(x + w)}L${f1(x + w * 1.9 + s)} 84H${f1(x - w * 0.7 + s)}Z`,
            '#ffffff',
            'opacity=".13"',
          ),
        )
        .join('')
    const coralFan = (x: number, y: number, k: number, c: string, a = 0) =>
      at(
        x,
        y,
        ln(
          'M0 0V-9M0 -6Q-8 -9 -10 -18M0 -9Q-3 -16 -3 -25M0 -8Q7 -12 8 -22M-8 -13Q-13 -14 -15 -19M5.6 -14Q12 -15 14 -20M-3 -17Q1 -20 3 -26',
          c,
          3.6,
        ) +
          [
            [-10, -18],
            [-3, -25],
            [8, -22],
            [-15, -19],
            [14, -20],
            [3, -26],
          ]
            .map(([qx, qy]) => ci(qx!, qy!, 2.5, lt(c, 0.35)))
            .join(''),
        k,
        a,
      )
    const tube = (x: number, y: number, k: number, c: string) =>
      at(
        x,
        y,
        [
          [-8, 15, -9],
          [0, 23, 1],
          [7.6, 17, 10],
        ]
          .map(([q, h, a]) =>
            at(
              q!,
              0,
              p(rr(-3.7, -h!, 7.4, h! + 3, 3.4), c) +
                ell(0, -h! + 1.6, 3.7, 2.1, lt(c, 0.4)) +
                ell(0, -h! + 1.6, 2.1, 1.1, dk(c, 0.45)),
              1,
              a,
            ),
          )
          .join(''),
        k,
      )
    const brain = (x: number, y: number, k: number, c: string) =>
      at(
        x,
        y,
        p('M-15 2C-16 -14 16 -15 15 2Z', c) +
          ln('M-10 -3Q-8 -8 -4 -6T3 -8.4M-6 0Q-2 -4 3 -2T10 -4M6 -7Q10 -6 11 -2', lt(c, 0.32), 1.7),
        k,
      )
    const kelp = (x: number, h: number, c: string, s: number) => {
      let d = ''
      let q = ''
      for (let i = 0; i <= h / 8; i++) {
        const y = 102 - i * 8
        const xx = x + Math.sin(i * 0.8 + s) * 3.4
        d += (i ? 'L' : 'M') + f1(xx) + ' ' + y
        if (i > 1) {
          const e = i % 2 ? 1 : -1
          q += p(
            `M${f1(xx)} ${y}Q${f1(xx + e * 7)} ${y - 9} ${f1(xx + e * 12)} ${y - 7}Q${f1(xx + e * 8)} ${y + 1} ${f1(xx)} ${y}Z`,
            c,
          )
        }
      }
      return ln(d, c, 2.4) + q
    }
    const small = (x: number, y: number, k: number, c: string) =>
      at(x, y, p('M-6 0C-3 -4 3 -4 6 0C3 4 -3 4 -6 0ZM-5 0L-9.6 -3.4V3.4Z', c), k)
    if (set === 'corals')
      bg +=
        p('M-2 74C8 58 20 66 30 72C44 62 60 74 72 64C84 54 94 62 102 60V102H-2Z', far) +
        p('M-2 88Q30 80 60 88T102 84V102H-2Z', near) +
        coralFan(12, 92, 1.15, c1, -6) +
        tube(88, 93, 1, c2) +
        brain(67, 95, 0.8, c1) +
        coralFan(33, 98, 0.7, c2, 8)
    if (set === 'kelp')
      bg +=
        [
          [6, 84],
          [22, 60],
          [80, 66],
          [94, 90],
        ]
          .map(([x, h], i) => kelp(x!, h!, i % 3 ? far : near, i + r[3]! * 6))
          .join('') +
        p('M-2 90Q40 82 102 90V102H-2Z', near) +
        brain(78, 97, 0.75, c1) +
        tube(20, 98, 0.7, c2)
    if (set === 'open')
      bg +=
        [
          [14, 20],
          [24, 15],
          [29, 24],
          [80, 80],
          [90, 75],
          [87, 86],
          [72, 87],
        ]
          .map(([x, y], i) =>
            small(x!, y!, i < 3 ? 0.75 : 0.95, i < 3 ? mx(w1, w2, 0.6) : lt(w2, 0.24)),
          )
          .join('') + p('M-2 94Q40 88 102 95V102H-2Z', far)
    if (set === 'arch')
      bg +=
        p(
          'M-2 -2H26C14 14 12 40 16 62C18 76 12 84 24 102H-2ZM102 -2H80C92 10 92 34 88 56C84 74 94 84 80 102H102Z',
          far,
        ) +
        p(
          'M-2 -2H10C2 24 6 46 6 64C6 82 14 86 12 102H-2ZM102 40C94 54 98 70 94 82L90 102H102ZM-2 93Q50 86 102 94V102H-2Z',
          near,
        ) +
        coralFan(11, 82, 0.62, c1, 24) +
        tube(88, 95, 0.8, c2) +
        coralFan(26, 99, 0.75, c2, -4) +
        brain(66, 98, 0.7, c1)
    const bub = (x: number, y: number, q: number) =>
      ci(
        x,
        y,
        q,
        '#ffffff',
        'fill-opacity=".22" stroke="#ffffff" stroke-width=".9" stroke-opacity=".85"',
      ) + ci(x - q * 0.35, y - q * 0.35, q * 0.24, '#ffffff')
    // Markings, clipped to the body.
    const marks = (d: string, x0 = 14, x1 = 88, y0 = 18, y1 = 84) => {
      let s = ''
      const W = x1 - x0
      const H = y1 - y0
      if (mark === 'spots')
        for (let i = 0; i < 30; i++) {
          const c = i % 6
          const q = (i / 6) | 0
          s += ci(
            x0 + ((c + 0.5 * (q % 2) + 0.2) * W) / 6,
            y0 + ((q + 0.4) * H) / 5,
            2 + (((i * 7 + ph * 9) | 0) % 3) * 0.7,
            M,
          )
        }
      if (mark === 'bands')
        for (let i = 0; i < 5; i++) {
          const x = x0 + W * (0.1 + i * 0.2)
          s += ln(
            `M${f1(x)} ${y0 - 4}Q${f1(x + 6)} ${f1((y0 + y1) / 2)} ${f1(x - 1)} ${y1 + 4}`,
            M,
            i % 2 ? 6.4 : 3.6,
          )
        }
      if (mark === 'maze')
        for (let i = 0; i < 6; i++) {
          const y = y0 + H * (0.08 + i * 0.17)
          let q = `M${x0 - 3} ${f1(y)}`
          for (let k = 0; k < 6; k++)
            q += `q${f1(W / 12)} ${(k % 2) ^ (i % 2) ? -7 : 7} ${f1(W / 6)} 0`
          s += ln(q, M, 2.7)
        }
      if (mark === 'dapple')
        for (let i = 0; i < 14; i++) {
          const c = i % 5
          const q = (i / 5) | 0
          const x = x0 + ((c + 0.3 + 0.5 * (q % 2)) * W) / 5
          const y = y0 + ((q + 0.45) * H) / 3
          s += ci(x, y, 4.4, 'none', `stroke="${M}" stroke-width="2.2"`) + ci(x, y, 1.2, M)
        }
      return s ? clipTo(d, `<g opacity=".88">${s}</g>`) : ''
    }
    const eye = (x: number, y: number, q = 4.4, c = Lt) =>
      ci(x, y, q + 1.3, K) +
      ci(x, y, q, c) +
      ci(x + 0.6, y + 0.2, q * 0.62, '#120f1f') +
      ci(x - 0.6, y - q * 0.36, q * 0.27, '#ffffff')
    const sheen = (d: string, x: number, y: number, rx: number, ry: number, a: number) =>
      clipTo(d, ell(x, y, rx, ry, '#ffffff', `opacity=".28" transform="rotate(${a} ${x} ${y})"`))
    const rays = (l: string, c = M, w = 1.5) => ln(l, c, w)
    const fin = (d: string, c = M) => p(d, c)
    const blush = (x: number, y: number, rx = 2.8, ry = 1.6) =>
      ell(x, y, rx, ry, '#ff6f6f', 'opacity=".4"')
    let art = ''
    if (kind === 'angelfish') {
      const d = 'M21 50C27 31 47 21 63 29C75 35 85 45 88 51C83 58 74 64 63 70C47 78 27 69 21 50Z'
      art =
        fin('M56 28C54 12 38 4 14 3C28 11 33 24 34 38Z') +
        fin('M56 72C54 88 38 95 14 97C28 88 33 77 34 62Z') +
        rays('M22 6C36 12 42 22 44 31M22 94C36 88 42 78 44 69', lt(M, 0.3)) +
        fin('M25 50C17 38 9 34 3 34C8 44 8 56 3 66C10 66 18 62 25 50Z', B) +
        rays('M8 41L20 49M7 50H20M8 59L20 51') +
        p(d, F) +
        (mark === 'plain'
          ? clipTo(
              d,
              p('M60 20C54 36 54 62 60 78H50C44 60 44 38 50 20ZM36 20C31 38 31 62 36 80H30V20Z', M),
            )
          : marks(d)) +
        sheen(d, 50, 34, 24, 7, -14) +
        p('M52 52C44 48 36 52 33 59C42 64 50 62 52 52Z', Lt) +
        rays('M37 58L48 54M40 60L49 56', D, 1) +
        eye(74, 47) +
        ln('M87 52Q83.6 54.4 81 53.6', K, 1.6)
    }
    if (kind === 'lionfish') {
      const d = 'M17 54C28 40 50 34 70 42C80 46 87 51 89 56C83 64 66 69 50 68C34 68 24 62 17 54Z'
      // Soft scalloped fins with knobbed rays: a feathery lionfish, never a spiky one.
      const tips = [
        [26, 18],
        [36, 11],
        [47, 9],
        [58, 10],
        [67, 16],
      ] as const
      const low = [
        [27, 90],
        [37, 93],
        [48, 93],
        [58, 88],
      ] as const
      art =
        fin('M20 54C12 44 6 42 1 43C5 50 5 60 1 68C8 68 14 64 20 54Z', Lt) +
        rays('M5 48L17 54M4 55H16M5 63L17 56') +
        p(
          'M26 48C22 34 21 22 26 17C30 16 32 20 33 24C33 15 35 10 39 10C42 11 44 15 44 20C45 12 48 8 52 8C56 9 57 13 57 20C59 14 62 12 66 14C70 18 70 30 68 42Z',
          Lt,
          'opacity=".7"',
        ) +
        tips
          .map(([x, y], i) => ln(`M${30 + i * 8} 46L${x} ${y + 8}`, mx(M, Lt, 0.2), 1.8))
          .join('') +
        p(d, F) +
        (mark === 'plain'
          ? clipTo(
              d,
              [26, 35, 44, 53, 63]
                .map((x, i) => ln(`M${x} 34Q${x + 4} 54 ${x - 1} 74`, M, i % 2 ? 2.4 : 4))
                .join(''),
            )
          : marks(d, 14, 68, 36, 72)) +
        sheen(d, 52, 45, 20, 4.5, -4) +
        p(
          'M60 60C48 62 30 74 24 90C27 95 32 95 34 92C37 97 43 97 45 93C49 97 55 96 56 90C60 90 62 86 61 78Z',
          Lt,
          'opacity=".8"',
        ) +
        low.map(([x, y]) => ln(`M60 61L${x} ${y - 5}`, mx(M, Lt, 0.2), 1.8)).join('') +
        eye(75, 51) +
        ln('M88 57Q84 59.6 80 58.6', K, 1.6) +
        blush(80, 61) +
        ln('M80 45L82 39.6', M, 2.2) +
        ci(82, 39, 1.8, M)
    }
    if (kind === 'puffer') {
      const d = 'M20 52C20 32 34 22 50 22C68 22 82 34 82 52C82 70 68 80 50 80C34 80 20 72 20 52Z'
      art =
        Array.from({ length: 22 }, (_, i) => {
          const a = ((i * 360) / 22 + 8) * (Math.PI / 180)
          return at(
            51 + 30 * Math.cos(a),
            51 + 28 * Math.sin(a),
            p('M-3.2 1Q-1.6 -3 0 -7Q1.6 -3 3.2 1Z', D),
            1,
            (i * 360) / 22 + 98,
          )
        }).join('') +
        fin('M22 50C14 40 8 40 4 41C8 48 8 56 4 62C10 63 16 60 22 53Z') +
        rays('M8 46L18 51M8 57L18 53', lt(M, 0.35)) +
        fin('M42 24C42 14 50 11 58 13C57 18 58 21 60 24Z') +
        p(d, F) +
        marks(d, 18, 66, 20, 56) +
        clipTo(
          d,
          p('M16 62C34 54 62 56 88 58V86H16Z', Lt) +
            [
              [32, 68],
              [42, 72],
              [53, 73],
              [37, 62],
              [48, 64],
              [64, 71],
            ]
              .map(([x, y]) => ln(`M${x} ${y}l-1.6 -3`, dk(Lt, 0.18), 1.6))
              .join(''),
        ) +
        sheen(d, 44, 31, 15, 5, -16) +
        p('M44 50C36 44 28 47 26 55C31 62 41 60 44 50Z', M) +
        rays('M29 55L39 52M31 58L40 55', lt(M, 0.35), 1.1) +
        eye(68, 46, 6.6) +
        ln('M81 57Q77 60.5 73 58.6', K, 2) +
        blush(66, 57, 3.6, 2)
    }
    if (kind === 'boxfish') {
      const d =
        'M24 36C26 28 34 25 46 25H62C72 26 80 36 83 48C84 53 84 57 80 60C74 72 66 75 54 75H36C27 74 24 68 23 60Z'
      art =
        fin('M25 52C17 44 11 40 5 41C8 48 8 58 5 65C12 65 19 61 25 55Z') +
        rays('M9 46L20 52M8 53H20M9 60L20 54', lt(M, 0.35)) +
        fin('M36 27C33 18 36 13 46 13C47 19 49 23 52 26Z') +
        fin('M40 74C38 82 41 86 48 87C49 82 51 79 54 74Z') +
        p(d, F) +
        (mark === 'plain'
          ? clipTo(d, ln('M22 60Q52 66 82 60', lt(B, 0.4), 2.4))
          : marks(d, 22, 72, 24, 78)) +
        clipTo(d, p('M20 66C44 72 66 70 86 58V80H20Z', Lt, 'opacity=".75"')) +
        sheen(d, 46, 32, 18, 4, -4) +
        p('M50 52C43 45 35 46 32 52C36 60 46 60 50 52Z', Lt) +
        rays('M35 52H46M37 55.4L46 53.4', D, 1) +
        eye(69, 44, 5.8) +
        ci(84, 55, 3.2, mx(B, Lt, 0.5)) +
        ci(85, 55, 1.4, K)
    }
    if (kind === 'seahorse') {
      const d =
        'M39 29C39 19 49 14 57 17C62 19 64 23 65 27L79 30C83 31 83 37 79 37.6L64 38C60 41 57 43 58 48C64 53 66 61 62 69C59 75 55 79 53 82L42 78C43 70 37 65 37 56C37 48 43 45 45 41C41 38 39 34 39 29Z'
      const tail = 'M48 74C50 84 40 88 42 94C46 99 56 95 53 88C51 85 47 87 48.6 90'
      art =
        ln(tail, D, 6.6) +
        ln(tail, B, 4.2) +
        fin('M39 50C30 47 24 51 22 58C26 63 24 66 27 70C33 70 37 66 40 63Z') +
        rays('M26 56L37 56M27 61L38 59M30 66L39 62', lt(M, 0.4)) +
        [
          [44, 17, -26],
          [50, 14, -4],
          [56, 16, 16],
          [41, 23, -48],
        ]
          .map(([x, y, a]) => at(x!, y!, p('M-3.4 3Q-2 -4 0 -8Q2 -4 3.4 3Z', M), 1, a))
          .join('') +
        p(d, F) +
        (mark === 'plain' ? '' : marks(d, 34, 66, 42, 84)) +
        clipTo(
          d,
          ln(
            'M36 50Q48 46 60 48M36 56Q50 51 65 55M36 62Q50 57 66 62M40 68Q52 63 64 69M42 74Q52 70 60 76',
            mark === 'plain' ? M : D,
            1.7,
          ) + p('M58 44C52 52 55 64 58 78L70 72V46Z', Lt, 'opacity=".55"'),
        ) +
        sheen(d, 47, 24, 4, 8, 20) +
        eye(56, 27, 4.2) +
        ln('M80 35.4H76', K, 1.4) +
        blush(60, 35)
    }
    if (kind === 'jellyfish') {
      const d =
        'M18 47C18 24 32 12 50 12C68 12 82 24 82 47C82 53 77 54 74 50C70 56 64 56 60 51C56 57 46 57 42 51C37 56 31 56 27 50C23 54 18 53 18 47Z'
      const wv = (x: number, l: number, s: number) => {
        let q = `M${x} 50`
        for (let i = 0; i < l; i++) q += `q${(i + s) % 2 ? 5 : -5} 5 0 10`
        return q
      }
      art =
        [
          [24, 3, 0],
          [32, 4, 1],
          [68, 4, 0],
          [76, 3, 1],
          [50, 4, 1],
        ]
          .map(([x, l, s]) => ln(wv(x!, l!, s!), lt(B, 0.4), 1.7, 'opacity=".9"'))
          .join('') +
        [
          [39, 4, 1],
          [45, 5, 0],
          [55, 5, 1],
          [61, 4, 0],
        ]
          .map(([x, l, s], i) => ln(wv(x!, l!, s!), i % 2 ? Lt : M, 4.4, 'opacity=".9"'))
          .join('') +
        p('M24 50C34 60 66 60 76 50L70 44H30Z', M) +
        p(d, F) +
        marks(d, 18, 82, 16, 40) +
        clipTo(
          d,
          p('M18 43Q50 53 82 43V58H18Z', Lt, 'opacity=".55"') +
            ell(50, 38, 17, 11, Lt, 'opacity=".28"') +
            ln('M50 12V44M36 16Q30 28 31 44M64 16Q70 28 69 44', lt(B, 0.45), 1.6),
        ) +
        sheen(d, 34, 27, 6, 12, 28)
    }
    if (kind === 'octopus') {
      const d = 'M32 46C24 34 28 13 50 12C72 13 76 34 68 46C70 54 66 62 50 62C34 62 30 54 32 46Z'
      const half =
        [
          'M38 54C28 62 14 56 9 66C7 73 15 76 17 70',
          'M41 58C32 70 20 70 18 82C18 90 27 90 27 83',
          'M46 60C42 74 36 78 37 88C39 95 47 93 45 86',
        ]
          .map((a) => ln(a, D, 9) + ln(a, B, 6.6))
          .join('') +
        [
          [29, 60],
          [21, 60],
          [13, 62],
          [34, 66],
          [27, 71],
          [21, 77],
          [43, 69],
          [40, 77],
          [39, 84],
        ]
          .map(([x, y]) => ci(x!, y! + 1.6, 1.35, Lt))
          .join('')
      art =
        half +
        mir(half) +
        p(d, F) +
        marks(d, 28, 72, 10, 36) +
        sheen(d, 40, 23, 5, 10, 24) +
        eye(40, 45, 5) +
        eye(60, 45, 5) +
        ln('M46 53.4Q50 56.6 54 53.4', K, 1.8) +
        blush(33.6, 52, 3, 1.8) +
        blush(66.4, 52, 3, 1.8)
    }
    if (kind === 'ray') {
      const d =
        'M50 17C57 17 61 22 64 28C76 29 90 38 98 53C84 51 73 58 64 68C59 74 55 77 50 77C45 77 41 74 36 68C27 58 16 51 2 53C10 38 24 29 36 28C39 22 43 17 50 17Z'
      art = at(
        50,
        50,
        at(
          -50,
          -50,
          ln('M50 74C52 86 44 92 50 102', D, 3.2) +
            fin('M43 70C38 78 38 82 40 85C46 83 49 80 50 76C51 80 54 83 60 85C62 82 62 78 57 70Z') +
            p(d, F) +
            marks(d, 10, 90, 26, 72) +
            clipTo(
              d,
              p(
                'M2 53C16 51 27 58 36 68L30 72L0 60ZM98 53C84 51 73 58 64 68L70 72L100 60Z',
                Lt,
                'opacity=".6"',
              ) + ln('M50 34V74', D, 2),
            ) +
            sheen(d, 34, 38, 16, 4, -24) +
            ell(42.6, 28, 4.4, 5.4, mx(B, Lt, 0.3)) +
            ell(57.4, 28, 4.4, 5.4, mx(B, Lt, 0.3)) +
            eye(42.6, 27.6, 2.7) +
            eye(57.4, 27.6, 2.7) +
            ln('M46.6 36.4Q50 38.6 53.4 36.4', K, 1.5),
        ),
        1,
        -24,
      )
    }
    if (kind === 'turtle') {
      const d = 'M22 52C22 34 34 24 50 24C68 24 78 36 78 52C78 66 66 76 50 76C34 76 22 66 22 52Z'
      const S2 = mx(M, B, 0.12)
      const flp = (s: string, a: readonly (readonly [number, number])[]) =>
        p(s, B) + clipTo(s, a.map(([x, y]) => ci(x, y, 2.3, mx(B, Lt, 0.55))).join(''))
      const scute = (x: number, y: number) =>
        mark === 'spots'
          ? ci(x, y, 2.6, Lt)
          : mark === 'dapple'
            ? ci(x, y, 3.4, 'none', `stroke="${Lt}" stroke-width="1.7"`)
            : mark === 'bands'
              ? ln(`M${x - 3} ${y + 2}L${x + 3} ${y - 2}`, Lt, 2)
              : ln(`M${x - 3} ${y}q1.5 -3 3 0t3 0`, Lt, 1.7)
      art = at(
        50,
        50,
        at(
          -50,
          -50,
          flp('M64 32C68 18 82 8 94 10C94 22 84 36 74 42Z', [
            [74, 28],
            [80, 22],
            [86, 16],
            [80, 30],
            [72, 35],
            [88, 21],
          ]) +
            flp('M64 70C70 82 80 90 90 90C90 80 82 68 74 62Z', [
              [74, 73],
              [80, 80],
              [84, 85],
              [80, 72],
            ]) +
            flp('M28 36C20 28 12 26 6 28C8 36 16 44 24 46Z', [
              [14, 32],
              [20, 36],
              [24, 41],
            ]) +
            flp('M28 66C20 72 14 78 14 84C22 84 30 80 34 74Z', [
              [20, 79],
              [26, 75],
            ]) +
            p('M74 44C80 38 94 40 97 49C98 56 90 62 82 61C78 61 75 59 73 56Z', B) +
            p('M75 48C80 44 84 42 88 42L84 50Z', mx(B, Lt, 0.4)) +
            p(d, S2) +
            clipTo(
              d,
              p(
                'M22 52C22 34 34 24 50 24C68 24 78 36 78 52L70 50C66 36 34 36 30 50Z',
                lt(S2, 0.16),
              ) +
                ln(
                  'M40 40L50 34L60 40V60L50 66L40 60ZM40 40L28 34M60 40L72 34M40 60L28 68M60 60L72 68M50 34V22M50 66V78M40 50H20M60 50H80',
                  Lt,
                  2.6,
                ) +
                (mark === 'plain'
                  ? ''
                  : (
                      [
                        [50, 50],
                        [31, 42],
                        [31, 58],
                        [69, 42],
                        [69, 58],
                        [42, 29],
                        [58, 29],
                        [42, 71],
                        [58, 71],
                      ] as const
                    )
                      .map(([x, y]) => scute(x, y))
                      .join('')),
            ) +
            `<path d="${d}" fill="none" stroke="${dk(S2, 0.22)}" stroke-width="2.6"/>` +
            sheen(d, 42, 33, 12, 4, -20) +
            eye(88, 47, 3) +
            ln('M95.6 53Q92 56 88 55', K, 1.4),
        ),
        0.96,
        -22,
      )
    }
    if (kind === 'nautilus') {
      const d = 'M66 54C72 30 58 13 40 14C20 15 9 32 12 50C15 70 32 82 50 78C62 75 68 66 70 60Z'
      art =
        [
          'M64 60C74 60 80 54 90 56',
          'M64 64C74 66 82 60 93 65',
          'M62 68C72 72 80 68 90 74',
          'M60 72C68 78 76 76 84 83',
          'M56 75C62 82 68 82 73 89',
        ]
          .map((q, i) => ln(q, i % 2 ? M : D, 5.6) + ln(q, i % 2 ? lt(M, 0.18) : B, 3))
          .join('') +
        p(d, Lt) +
        clipTo(
          d,
          mark === 'bands'
            ? [
                'M64 40C54 40 46 44 40 50C46 32 56 24 62 20Z',
                'M54 12C48 24 42 34 38 48C34 32 34 22 38 10Z',
                'M30 10C30 24 32 36 36 50C24 40 16 30 14 20Z',
                'M8 34C18 40 28 46 36 52C24 54 14 54 6 52Z',
                'M8 62C20 60 30 58 38 54C32 66 24 74 18 78Z',
              ]
                .map((q) => p(q, B))
                .join('')
            : p(d, F) +
                (mark === 'plain'
                  ? ln(
                      'M62 34C48 22 26 26 22 46M60 28C44 14 18 22 16 46M22 46C22 62 34 72 50 70',
                      mx(B, Lt, 0.55),
                      2.6,
                    )
                  : marks(d, 8, 70, 10, 82)),
        ) +
        ln(
          'M66 57C60 42 46 38 38 46C32 54 40 62 46 57',
          mark === 'plain' || mark === 'bands' ? M : Lt,
          2.6,
        ) +
        `<path d="${d}" fill="none" stroke="${mx(B, M, 0.5)}" stroke-width="2"/>` +
        sheen(d, 30, 28, 14, 5, -40) +
        p('M48 78C46 66 54 54 68 50C76 50 76 60 72 66C66 74 58 80 48 78Z', M) +
        eye(63, 63, 4.2)
    }
    if (kind === 'cuttlefish') {
      const d = 'M12 46C16 32 36 26 56 30C66 32 72 38 74 46C74 58 66 66 54 68C34 72 16 62 12 46Z'
      let ru = 'M8 47'
      for (let i = 0; i < 9; i++)
        ru += `Q${f1(11 + i * 6.6)} ${f1(24 - (i > 1 && i < 7 ? 6 : 0) + (i < 2 ? 10 - i * 4 : 0))} ${f1(14 + i * 6)} ${f1(34 - Math.sin((i / 8) * Math.PI) * 7)}`
      ru += 'L70 50'
      for (let i = 8; i >= 0; i--)
        ru += `Q${f1(11 + i * 6.6)} ${f1(76 + (i > 1 && i < 7 ? 4 : 0) - (i < 2 ? 12 - i * 5 : 0))} ${f1(14 + i * 6)} ${f1(60 + Math.sin((i / 8) * Math.PI) * 10)}`
      art =
        [
          'M70 44C82 38 90 40 95 34',
          'M72 49C84 46 90 48 97 45',
          'M72 54C84 55 90 58 97 56',
          'M70 59C80 63 86 68 93 67',
          'M66 63C74 70 80 74 86 77',
        ]
          .map((q, i) => ln(q, D, 6) + ln(q, i % 2 ? mx(B, Lt, 0.35) : B, 3.8))
          .join('') +
        p(ru + 'Z', M, 'opacity=".9"') +
        p(d, F) +
        (mark === 'plain'
          ? clipTo(
              d,
              [20, 30, 40, 50]
                .map((x) => ln(`M${x} 26Q${x + 6} 48 ${x} 72`, mx(B, Lt, 0.45), 3))
                .join(''),
            )
          : marks(d, 10, 62, 26, 72)) +
        sheen(d, 36, 36, 18, 4, -8) +
        p('M62 32C74 32 80 42 79 50C78 60 70 66 60 64C66 56 68 42 62 32Z', mx(B, M, 0.4)) +
        eye(67, 46, 5) +
        ln('M78.6 53.6Q75.6 57.4 71.4 56.6', K, 1.6)
    }
    if (kind === 'eel') {
      const s = 'M30 104C22 90 26 76 44 71C66 66 72 56 60 47C48 39 42 28 58 22'
      const rib = 'M22 104C12 88 18 68 42 62C54 59 58 54 51 49C36 40 32 24 50 15'
      const hd = 'M50 12C62 6 80 12 88 24C90 30 84 34 76 33C70 38 58 38 52 32C46 26 44 16 50 12Z'
      const along = (c: string, w: number, x = '') =>
        `<path d="${s}" fill="none" stroke="${c}" stroke-width="${w}"${x}/>`
      art =
        ln(rib, M, 6) +
        `<path d="${rib}" fill="none" stroke="${lt(M, 0.3)}" stroke-width="8" stroke-dasharray="1.4 4.6"/>` +
        ln(s, D, 18) +
        ln(s, Bv, 16) +
        (mark === 'spots' || mark === 'dapple'
          ? [
              [20, 92],
              [24, 80],
              [36, 72],
              [50, 69],
              [63, 62],
              [62, 51],
              [52, 41],
              [50, 31],
            ]
              .map(([x, y]) =>
                mark === 'spots'
                  ? ci(x!, y!, 3, M)
                  : ci(x!, y!, 3, 'none', `stroke="${M}" stroke-width="2"`),
              )
              .join('')
          : mark === 'bands'
            ? along(M, 16, ' stroke-dasharray="4 7"')
            : mark === 'maze'
              ? along(M, 5, ' stroke-dasharray="6 5"')
              : along(Lt, 4, ' opacity=".75"')) +
        fin('M48 14C44 4 54 1 62 4C66 6 68 9 70 12Z') +
        p(hd, F) +
        sheen(hd, 62, 15, 10, 3, 10) +
        eye(70, 21, 4.4) +
        ln('M87.6 27.6Q78 31.4 69 29.6', K, 2) +
        ci(84, 21.4, 1, K) +
        blush(76, 27.6, 2.6, 1.5) +
        p('M2 104C6 90 14 84 24 88C32 82 46 86 50 92C58 92 64 98 64 104Z', near) +
        p('M10 104C12 96 20 92 28 95C36 92 44 96 46 104Z', lt(near, 0.1)) +
        coralFan(56, 101, 0.5, c1, 10) +
        tube(12, 101, 0.6, c2)
    }
    const bx = kind === 'eel' ? 20 : 84
    const fix = kind === 'eel' || kind === 'ray' || kind === 'turtle'
    const body = fix
      ? art
      : at(
          50,
          50,
          at(-50, -50, art),
          kind === 'jellyfish' || kind === 'seahorse' ? 0.96 : 0.94,
          tilt,
        )
    const all =
      bg +
      body +
      (kind === 'octopus' ||
      kind === 'ray' ||
      kind === 'turtle' ||
      kind === 'nautilus' ||
      kind === 'jellyfish'
        ? bub(10, 30, 2.4) + bub(14, 21, 1.6)
        : bub(bx, 26 - r[5]! * 6, 3.2) + bub(bx - 5, 17 - r[5]! * 6, 2) + bub(bx + 3, 12, 1.5))
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      w2,
      defs,
      flip ? mir(all) : all,
      { creature: kind, markings: mark, setting: set, scheme: sc, hue: Math.round(hue) },
      undefined,
      'circle',
    )
  },
}
