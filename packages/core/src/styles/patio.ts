import type { Rendered, Style } from '../create.ts'
import { ci, f1, framed, ln, mir, mixHex, p, pk, shapeOf, SHAPE_NAMES } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'

export type PatioView =
  | 'stairs'
  | 'arch'
  | 'pool'
  | 'tower'
  | 'courtyard'
  | 'arcade'
  | 'balcony'
  | 'door'
  | 'rooftop'
  | 'windows'
  | 'zigzag'
  | 'pergola'
  | 'bridge'
  | 'portal'
export type PatioPlant = 'cactus' | 'palm' | 'agave' | 'olive' | 'none'
export type PatioScheme = 'coral' | 'white' | 'ochre' | 'pink' | 'sage' | 'cobalt' | 'lilac'
export type PatioOptions = {
  view?: PatioView
  plant?: PatioPlant
  scheme?: PatioScheme
  palette?: PaletteName
  shape?: Shape | 'none'
}

/** Sky, lit wall, shaded wall, second wall, second shade, ground, and water or an accent. */
type Scheme = readonly [string, string, string, string, string, string, string]
const SCHEMES: Record<PatioScheme, Scheme> = {
  coral: ['#8fd0e8', '#f58a72', '#c9544e', '#f9c7a9', '#e09a80', '#f6dcc0', '#2fa3b5'],
  white: ['#4f9be0', '#f8f3ea', '#c5cde0', '#e8dccb', '#bfae9d', '#e6cfae', '#2f7fc4'],
  ochre: ['#a9dbe0', '#eeb04a', '#bf7a2a', '#f7e0b2', '#d9b57e', '#d98d5a', '#247f86'],
  pink: ['#ffd9a0', '#f29ab8', '#c25f8c', '#f9d3dd', '#dc9db4', '#b7628a', '#5fc0c8'],
  sage: ['#f6d7b8', '#a8c2a0', '#6d8f74', '#e8ead2', '#b9c3a4', '#d6b98c', '#e2704e'],
  cobalt: ['#f7c873', '#3f64d8', '#25399a', '#8fb0f5', '#5f7fd6', '#f0e2cc', '#f0704a'],
  lilac: ['#bfe3f2', '#b7a3e8', '#7f68bd', '#e6dcf8', '#b9a6dd', '#f2d3b8', '#ef8f7a'],
}
export const PATIO_VIEWS: readonly PatioView[] = [
  'stairs',
  'arch',
  'pool',
  'tower',
  'courtyard',
  'arcade',
  'balcony',
  'door',
  'rooftop',
  'windows',
  'zigzag',
  'pergola',
  'bridge',
  'portal',
]
export const PATIO_PLANTS: readonly PatioPlant[] = ['cactus', 'palm', 'agave', 'olive', 'none']
export const PATIO_SCHEMES = Object.keys(SCHEMES) as readonly PatioScheme[]

const INK = '#14121c'
const dk = (c: string, t: number) => mixHex(c, INK, t)
const lt = (c: string, t: number) => mixHex(c, '#ffffff', t)
const G = (t: string, s: string) => `<g transform="${t}">${s}</g>`
const R = (x: number, y: number, w: number, h: number, c: string, k = '') =>
  p(`M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z`, c, k)
const shade = (d: string, o = '.14') => p(d, INK, `opacity="${o}"`)

/** Sunlit modern architecture: walls, stairs and arches in hard shadow. */
export const patio: Style<PatioOptions> = {
  name: 'patio',
  options: {
    view: PATIO_VIEWS,
    plant: PATIO_PLANTS,
    scheme: PATIO_SCHEMES,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('patio')
    const view = pk(g, opts.view, PATIO_VIEWS)
    const scheme = pk(g, opts.scheme, PATIO_SCHEMES)
    const plantName = pk(g, opts.plant, PATIO_PLANTS)
    const flip = g.next() < 0.5
    const sx = g.float(18, 40)
    const sy = g.float(15, 26)
    const v = g.float(-4, 4)
    const h = g.float(-4, 4)
    const cl = g.next() < 0.5
    const [S, A, AS, B, BS, E, W] = SCHEMES[scheme]
    const Y = '#fff3cf'
    const leaf = '#3f8a5a'
    const leaf2 = '#69ad6a'
    const none = plantName === 'none'

    const PL: Record<PatioPlant, string> = {
      none: '',
      cactus: G(
        'scale(1.05)',
        p('M-4 0V-27A4 4 0 0 1 4 -27V0Z', leaf) +
          p('M.6 0V-31A4 4 0 0 1 4 -27V0Z', dk(leaf, 0.25)) +
          ln('M-4 -11H-7.4Q-9.4 -11 -9.4 -13V-18M4 -9H7.4Q10 -9 10 -12V-20', leaf, 4),
      ),
      palm:
        ln('M0 0Q3 -18 -1 -34', dk(E, 0.45), 2.6) +
        [-150, -118, -84, -52, -22, 12]
          .map((a, i) =>
            G(
              `translate(-1 -34) rotate(${a})`,
              p('M0 0C7 -7 17 -6 22 2C15 0 8 1 0 0Z', i % 2 ? leaf : leaf2),
            ),
          )
          .join(''),
      agave: [-70, -44, -20, 4, 28, 52, 76]
        .map((a, i) =>
          G(`rotate(${a})`, p('M-3 0C-4 -9 -2 -17 0 -21C2 -17 4 -9 3 0Z', i % 2 ? leaf : leaf2)),
        )
        .join(''),
      olive:
        p('M-6 0H6L4.6 -8H-4.6Z', W) +
        ln('M0 -8V-20', '#7a5a44', 2.2) +
        ci(0, -28, 11, leaf) +
        ci(-4, -31, 7, leaf2) +
        ci(6, -23, 5.4, dk(leaf, 0.2)),
    }
    const pot = PL[plantName]
    const plant = (x: number, y: number, k = 1) =>
      none
        ? ''
        : shade(
            `M${x} ${y}L${x + 24 * k} ${y - 5 * k}L${x + 27 * k} ${y - 2 * k}L${x + 3} ${y + 1}Z`,
            '.16',
          ) + G(`translate(${x} ${y}) scale(${k})`, pot)
    const sun =
      ci(sx, sy, 8.4, Y) +
      (cl
        ? p(
            'M56 22h22a4.6 4.6 0 0 0 0 -9a8 8 0 0 0 -14 -2a5.6 5.6 0 0 0 -8 11Z',
            '#ffffff',
            'opacity=".75"',
          )
        : '')

    const V: Record<PatioView, () => string> = {
      stairs: () => {
        const x0 = 22
        const y0 = 88
        const w = 9.4
        const q = 8.2
        let up = ''
        for (let i = 0; i < 7; i++) {
          const x = x0 + i * w
          const y = y0 - i * q
          up +=
            R(x, y - q, 100 - x, q + 0.4, i % 2 ? B : lt(B, 0.12)) +
            R(x, y - q, w, 2, lt(B, 0.45)) +
            R(x, y - q, 2.4, q, BS)
        }
        return (
          sun +
          R(66 + h, -2, 40, 50, A) +
          p(`M${f1(66 + h)} -2h40v18L${f1(66 + h)} 40Z`, AS) +
          R(80 + h, 14, 10, 18, dk(AS, 0.45)) +
          R(0, 56 + v, 34, 34, A) +
          p(`M0 ${f1(56 + v)}H34L10 88H0Z`, AS, 'opacity=".75"') +
          R(0, 86, 100, 14, E) +
          up +
          plant(12, 90, 1)
        )
      },
      arch: () =>
        sun +
        R(0, 52, 100, 20, W) +
        R(0, 52, 100, 1.4, '#ffffff', 'opacity=".7"') +
        R(18, 60, 14, 1, '#ffffff', 'opacity=".5"') +
        p(
          `M0 0H100V100H0ZM${f1(26 + h)} 82V48A24 24 0 0 1 ${f1(74 + h)} 48V82Z`,
          A,
          'fill-rule="evenodd"',
        ) +
        p(
          `M${f1(26 + h)} 82V48A24 24 0 0 1 ${f1(50 + h)} 24A30 30 0 0 0 ${f1(35 + h)} 50V82Z`,
          AS,
        ) +
        p('M100 0V76L58 0Z', AS, 'opacity=".6"') +
        R(0, 82, 100, 18, E) +
        p(`M${f1(26 + h)} 82H${f1(74 + h)}L${f1(88 + h)} 100H${f1(40 + h)}Z`, lt(E, 0.4)) +
        plant(87, 86, 1.05),
      pool: () =>
        sun +
        R(0, 34 + v, 62, 40, A) +
        p(`M0 ${f1(34 + v)}H62L30 74H0Z`, AS) +
        R(62, 20 + v, 40, 54, B) +
        p(`M62 ${f1(20 + v)}H102V${f1(34 + v)}L62 64Z`, BS) +
        R(74, 44, 14, 30, dk(BS, 0.4)) +
        R(0, 70, 100, 30, E) +
        p('M8 78H80L92 100H-4Z', W) +
        p('M8 78H80L82 81.6H6Z', dk(W, 0.35)) +
        ln('M16 88q5 -3 10 0t10 0M46 94q5 -3 10 0t10 0M52 85.6q4 -2.4 8 0t8 0', lt(W, 0.55), 1.6) +
        ln('M66 88V74Q66 70.6 69 70.6M74 88V74Q74 70.6 77 70.6M66 80H74', '#ffffff', 1.8) +
        plant(20, 75, 0.95),
      tower: () =>
        sun +
        R(52 + h, 14, 34, 80, A) +
        p(`M${f1(70 + h)} 14H${f1(86 + h)}V94H${f1(70 + h)}Z`, AS) +
        R(20 + h, 40 + v, 40, 54, B) +
        p(`M${f1(20 + h)} ${f1(40 + v)}h40v9L${f1(20 + h)} ${f1(66 + v)}Z`, BS) +
        [22, 37, 52].map((y, i) => R(57 + h, y, 8, 9, i === 1 ? Y : dk(AS, 0.5))).join('') +
        p(`M${f1(30 + h)} 94V${f1(74 + v)}a8 8 0 0 1 16 0V94Z`, W) +
        p(`M${f1(38 + h)} ${f1(66 + v)}a8 8 0 0 1 8 8V94h-8Z`, dk(W, 0.25)) +
        R(8 + h, 60, 14, 34, AS) +
        R(16 + h, 37 + v, 48, 4, lt(B, 0.35)) +
        R(49 + h, 11, 40, 4, lt(A, 0.3)) +
        R(0, 90, 100, 10, E) +
        plant(12, 93, 0.95),
      courtyard: () => {
        const cx = 56 + h
        const cy = 40 + v
        return (
          R(0, 0, 100, 100, A) +
          p('M0 0H64L0 74Z', AS) +
          ci(cx, cy, 24, S) +
          p(
            `M${f1(33.6 + h)} ${f1(49 + v)}H${f1(78.4 + h)}A24 24 0 0 1 ${f1(33.6 + h)} ${f1(49 + v)}Z`,
            W,
          ) +
          p(`M${f1(cx)} ${f1(cy - 24)}a24 24 0 0 0 0 48a28 28 0 0 1 0 -48Z`, dk(AS, 0.2)) +
          p(`M${f1(48 + h)} ${f1(49 + v)}a9 9 0 0 1 18 0Z`, Y) +
          ln(`M${f1(cx)} ${f1(54 + v)}h9M${f1(52 + h)} ${f1(58.4 + v)}h8`, lt(W, 0.5), 1.3) +
          R(0, 76, 100, 24, E) +
          R(8, 66, 54, 11, B) +
          R(8, 66, 54, 3, lt(B, 0.5)) +
          shade('M8 77h54l12 6H20Z') +
          plant(80, 84, 1.25)
        )
      },
      arcade: () =>
        sun +
        R(0, 30, 100, 54, A) +
        R(0, 26, 100, 5, lt(A, 0.35)) +
        [0, 1, 2]
          .map((i) => {
            const x = 8 + i * 29 + h * 0.4
            return (
              p(`M${f1(x)} 84V52a11.5 11.5 0 0 1 23 0V84Z`, dk(AS, 0.34)) +
              p(`M${f1(x)} 84V52a11.5 11.5 0 0 1 11.5 -11.5a16 16 0 0 0 -6 12V84Z`, AS) +
              p(`M${f1(x + 23)} 84V70L${f1(x + 8)} 84Z`, i === 1 ? W : Y, 'opacity=".9"')
            )
          })
          .join('') +
        R(0, 84, 100, 16, E) +
        [0, 1, 2].map((i) => shade(`M${30 + i * 29} 84h6l12 16h-9Z`, '.13')).join('') +
        plant(50, 95, 0.9),
      balcony: () =>
        R(0, 0, 100, 100, A) +
        p('M0 0H70L0 62Z', AS) +
        R(34 + h, 12 + v, 34, 50, dk(AS, 0.42)) +
        R(34 + h, 12 + v, 15, 50, W) +
        R(36.6 + h, 16 + v, 10, 18, lt(W, 0.35)) +
        R(36.6 + h, 38 + v, 10, 20, lt(W, 0.2)) +
        R(18, 62 + v, 68, 6, lt(B, 0.4)) +
        p(`M22 ${f1(68 + v)}h60l-7 9H29Z`, BS) +
        p(`M22 ${f1(77 + v)}L82 ${f1(77 + v)}L98 100H38Z`, AS, 'opacity=".6"') +
        ln(
          Array.from(
            { length: 11 },
            (_, i) => `M${f1(21 + i * 6.2)} ${f1(43 + v)}V${f1(62 + v)}`,
          ).join(''),
          dk(AS, 0.55),
          1.7,
        ) +
        R(18, 41 + v, 68, 3, dk(AS, 0.55)) +
        (none
          ? ''
          : R(68 + h * 0.2, 55 + v, 12, 8, W) +
            G(`translate(${f1(74 + h * 0.2)} ${f1(55 + v)}) scale(.72)`, pot)),
      door: () =>
        R(0, 0, 100, 100, A) +
        p('M100 0V70L22 0Z', AS, 'opacity=".8"') +
        p(`M${f1(30 + h)} 84V46A20 20 0 0 1 ${f1(70 + h)} 46V84Z`, lt(B, 0.35)) +
        p(`M${f1(35 + h)} 84V47A15 15 0 0 1 ${f1(65 + h)} 47V84Z`, W) +
        p(`M${f1(50 + h)} 32A15 15 0 0 1 ${f1(65 + h)} 47V84H${f1(50 + h)}Z`, dk(W, 0.22)) +
        [
          [40, 50],
          [40, 66],
          [55, 50],
          [55, 66],
        ]
          .map(([x, y]) => R(x! + h, y!, 6, 11, lt(W, 0.22)))
          .join('') +
        ci(48 + h, 65, 1.5, Y) +
        R(0, 84, 100, 16, E) +
        R(24 + h, 82, 52, 5, lt(B, 0.5)) +
        R(18 + h, 87, 64, 5, B) +
        shade(`M${f1(76 + h)} 82L${f1(92 + h)} 92H${f1(82 + h)}V87H${f1(76 + h)}Z`) +
        R(78 + h, 38, 5, 9, Y) +
        R(77 + h, 36, 7, 2.4, dk(AS, 0.5)) +
        plant(14, 94, 1.15),
      rooftop: () =>
        sun +
        R(0, 48 + v, 100, 20, W) +
        R(0, 48 + v, 100, 1.3, '#ffffff', 'opacity=".7"') +
        R(66, 34 + v, 34, 40, A) +
        R(84, 34 + v, 16, 40, AS) +
        R(72, 44 + v, 7, 9, dk(AS, 0.45)) +
        R(0, 56 + v, 28, 24, B) +
        R(14, 56 + v, 14, 24, BS) +
        R(0, 66, 100, 8, lt(A, 0.3)) +
        R(0, 74, 100, 26, E) +
        shade('M30 86H86L96 91H42Z') +
        ln('M54 86V40', '#ffffff', 2) +
        p('M32 48Q54 22 76 48Q71 45 65 48Q59 45 54 48Q48 45 43 48Q37 45 32 48Z', A) +
        p('M43 48Q45 34 54 35Q63 34 65 48Q59 45 54 48Q48 45 43 48Z', '#fffaf0') +
        p('M58 85L62 78H78L88 70L91 72L82 85Z', '#fffaf0') +
        p('M62 78H78L76.6 81H60.4Z', W) +
        plant(16, 92, 1),
      windows: () =>
        R(0, 0, 100, 100, A) +
        p('M0 0H44L0 100Z', AS, 'opacity=".55"') +
        [
          [14, 12],
          [58, 12],
          [14, 54],
          [58, 54],
        ]
          .map(([x0, y0], i) => {
            const x = x0! + h * 0.4
            const y = y0! + v * 0.4
            const open = (i + (cl ? 1 : 0)) % 3 !== 0
            return (
              R(x, y, 28, 30, lt(B, 0.45)) +
              R(x + 3, y + 3, 22, 24, dk(AS, 0.5)) +
              (open
                ? R(x - 5, y + 3, 9, 24, W) +
                  R(x + 24, y + 3, 9, 24, dk(W, 0.2)) +
                  R(x + 10, y + 3, 8, 24, Y, 'opacity=".28"')
                : R(x + 3, y + 3, 11, 24, W) + R(x + 14, y + 3, 11, 24, dk(W, 0.2))) +
              Array.from({ length: 4 }, (_, k) =>
                R(x + (open ? -3.6 : 4.4), y + 7 + k * 5, open ? 6.2 : 8.2, 1.5, dk(W, 0.3)),
              ).join('') +
              R(x - 2, y + 30, 32, 3.4, lt(B, 0.6)) +
              (!none && i % 3 === 1
                ? [4, 11, 18, 25]
                    .map(
                      (k) => ci(x + k, y + 28, 4, k % 2 ? leaf : leaf2) + ci(x + k, y + 26, 1.5, Y),
                    )
                    .join('')
                : '')
            )
          })
          .join(''),
      zigzag: () => {
        const flight = (x: number, y: number, d: number) =>
          Array.from({ length: 7 }, (_, i) =>
            R(
              d > 0 ? x + i * 8 : x - i * 8 - 8,
              y - i * 3.6 - 3.6,
              8.2,
              3.8,
              i % 2 ? B : lt(B, 0.18),
            ),
          ).join('') +
          p(
            d > 0
              ? `M${x} ${y}L${x + 56} ${f1(y - 25.2)}V${f1(y - 19)}L${x + 8} ${y + 3}Z`
              : `M${x} ${y}L${x - 56} ${f1(y - 25.2)}V${f1(y - 19)}L${x - 8} ${y + 3}Z`,
            BS,
          )
        const x = 12 + h * 0.4
        return (
          sun +
          R(x, -2, 88, 104, A) +
          p(`M${f1(x)} -2H60L${f1(x)} 40Z`, AS, 'opacity=".7"') +
          R(80, 8, 10, 15, dk(AS, 0.45)) +
          R(18 + h * 0.4, 33, 10, 15, dk(AS, 0.45)) +
          p('M30 92L86 66V80L52 100H30ZM80 62L24 38V48L70 68Z', AS, 'opacity=".55"') +
          R(76, 62, 24, 4, lt(B, 0.5)) +
          R(x, 37, 20, 4, lt(B, 0.5)) +
          flight(24, 90, 1) +
          flight(80, 64.6, -1) +
          flight(26, 39, 1) +
          R(0, 90, 100, 12, E) +
          plant(12, 94, 1.05)
        )
      },
      pergola: () =>
        sun +
        R(0, 30, 100, 46, A) +
        R(0, 74, 100, 26, E) +
        Array.from(
          { length: 7 },
          (_, i) =>
            p(`M${4 + i * 15} 30h6l-16 46h-6Z`, AS, 'opacity=".55"') +
            shade(`M${-6 + i * 15} 76h6l-15 24h-6Z`, '.13'),
        ).join('') +
        R(24, 60, 46, 5, lt(B, 0.5)) +
        R(28, 65, 5, 11, BS) +
        R(61, 65, 5, 11, BS) +
        [0, 1, 2].map((i) => R(28 + i * 13, 52, 11, 8, i % 2 ? W : Y)).join('') +
        R(8 + h * 0.4, 20, 6, 66, B) +
        R(12 + h * 0.4, 20, 2.4, 66, BS) +
        R(84 + h * 0.4, 20, 6, 66, B) +
        R(88 + h * 0.4, 20, 2.4, 66, BS) +
        R(0, 18, 100, 5.4, lt(B, 0.35)) +
        Array.from({ length: 9 }, (_, i) => R(2 + i * 12, 11, 5, 12, i % 2 ? B : lt(B, 0.2))).join(
          '',
        ) +
        plant(76, 88, 1),
      bridge: () =>
        sun +
        R(0, 68, 100, 16, W) +
        ln('M20 74h12M60 78h14M40 80h8', lt(W, 0.5), 1.5) +
        R(-2, 16 + v, 30, 86, A) +
        R(16, 16 + v, 12, 86, AS) +
        R(74, 6 - v, 30, 96, B) +
        R(74, 6 - v, 11, 96, BS) +
        R(-2, 12 + v, 33, 5, lt(A, 0.35)) +
        R(71, 2 - v, 33, 5, lt(B, 0.4)) +
        [28, 46].map((y) => p(`M4 ${f1(y + 12 + v)}v-8a4 4 0 0 1 8 0v8Z`, dk(AS, 0.45))).join('') +
        p('M88 34v-8a4 4 0 0 1 8 0v8Z', dk(BS, 0.5)) +
        p('M26 44H76V58H70A20 20 0 0 0 32 58H26Z', A) +
        p('M32 58A20 20 0 0 1 70 58L70 62A20 17 0 0 0 32 62Z', AS) +
        R(26, 40, 50, 4.4, lt(A, 0.35)) +
        R(0, 84, 100, 16, E) +
        shade('M28 84h22l12 16H36Z', '.12') +
        plant(60, 93, 1.05),
      portal: () => {
        const frames: [number, string][] = [
          [0, A],
          [13, AS],
          [24, B],
          [33, BS],
        ]
        const x = 39 + h
        const w = 22
        const a = f1(h * 0.3)
        const b = f1(h * 0.6)
        return (
          frames
            .map(([d, c], i) =>
              p(
                `M${f1(d + h * i * 0.3)} ${f1(d * 0.9)}H${f1(100 - d + h * i * 0.3)}V${f1(92 - d * 0.42)}H${f1(d + h * i * 0.3)}Z`,
                c,
              ),
            )
            .join('') +
          R(x, 34, w, 43, S) +
          R(x, 58, w, 19, W) +
          ci(x + w * 0.5, 52, 5.4, Y) +
          R(x, 57.6, w, 1.2, '#ffffff', 'opacity=".7"') +
          p(`M0 92L${f1(13 + a)} 86.6H${f1(87 + a)}L100 92V100H0Z`, E) +
          p(`M${f1(13 + a)} 86.6L${f1(24 + b)} 82H${f1(76 + b)}L${f1(87 + a)} 86.6Z`, lt(E, 0.2)) +
          p(`M${f1(24 + b)} 82L${f1(x)} 77H${f1(x + w)}L${f1(76 + b)} 82Z`, lt(E, 0.4)) +
          p(`M${f1(x)} 77H${f1(x + w)}L${f1(x + w + 18)} 100H${f1(x + 4)}Z`, Y, 'opacity=".6"') +
          p('M0 0H40L0 70Z', '#ffffff', 'opacity=".16"') +
          plant(84, 93, 1.1)
        )
      },
    }
    const art = V[view]()
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      S,
      [],
      flip ? mir(art) : art,
      { view, scheme, plant: plantName },
      undefined,
      'circle',
    )
  },
}
