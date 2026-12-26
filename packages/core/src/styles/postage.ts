import type { Rendered, Style } from '../create.ts'
import { escapeXml } from '../svg.ts'
import { known } from '../parts/known.ts'
import { ci, ell, f1, framed, ln, mir, mixHex as t, p, rr, two } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import { SHAPES, type Shape } from '../parts/tile.ts'
import { FONT } from './initials.ts'

export type PostageSubject =
  | 'hills'
  | 'coast'
  | 'pines'
  | 'bird'
  | 'fish'
  | 'butterfly'
  | 'lemon'
  | 'tulip'
  | 'balloon'
  | 'snail'
  | 'pear'
  | 'dunes'
  | 'lighthouse'
  | 'whale'
  | 'cherries'
  | 'mushroom'
  | 'kite'
  | 'cactus'
export type PostageMark = 'none' | 'waves' | 'ring'
export type PostageScheme =
  | 'citrus'
  | 'marine'
  | 'blush'
  | 'meadow'
  | 'violet'
  | 'brick'
  | 'mint'
  | 'ink'
  | 'sunset'
  | 'glacier'
export type PostageOptions = {
  subject?: PostageSubject
  /** The postmark cancelling the stamp. */
  mark?: PostageMark
  scheme?: PostageScheme
  /** The face value in the corner, up to four characters. Seeded when unset. */
  value?: string | number
  palette?: PaletteName
  /** Unset: the stamp alone, slightly turned. A shape lays it on an envelope tile. */
  shape?: Shape
}

/** Main, second, third, paper, ink and, when it differs from the third, the sun. */
const SCHEMES: Record<PostageScheme, readonly string[]> = {
  citrus: ['#f6c945', '#e8663c', '#2f7f78', '#fdf3d8', '#1f3b46', '#e8663c'],
  marine: ['#7cc4d6', '#1f5f86', '#f0a04b', '#f8f1de', '#14304a'],
  blush: ['#f4b6a8', '#c9435a', '#3e7c73', '#fff1e6', '#4a1f35', '#c9435a'],
  meadow: ['#b9d08b', '#3f7f56', '#f0b340', '#fbf6df', '#1f4336'],
  violet: ['#c5b3e3', '#6a4a9c', '#f2a65a', '#faf2ea', '#2f2150'],
  brick: ['#e9a27a', '#b0412e', '#2f6a80', '#fbeeda', '#46201d', '#fbe3ba'],
  mint: ['#a9dbc6', '#22806f', '#ef7f63', '#fbf5e6', '#123f3d'],
  ink: ['#d9d3c4', '#2c3850', '#d9573a', '#fbf7ec', '#1a2133'],
  sunset: ['#f4a261', '#c8553d', '#2a6f73', '#fbf1e3', '#2b1d2e', '#f6d06b'],
  glacier: ['#a7d3e6', '#2f6d97', '#e8735a', '#f6fbfd', '#173347'],
}
export const POSTAGE_SUBJECTS: readonly PostageSubject[] = [
  'hills',
  'coast',
  'pines',
  'bird',
  'fish',
  'butterfly',
  'lemon',
  'tulip',
  'balloon',
  'snail',
  'pear',
  'dunes',
  'lighthouse',
  'whale',
  'cherries',
  'mushroom',
  'kite',
  'cactus',
]
export const POSTAGE_MARKS: readonly PostageMark[] = ['none', 'waves', 'ring']
export const POSTAGE_SCHEMES = Object.keys(SCHEMES) as readonly PostageScheme[]
const VALUES = ['1', '2', '3', '5', '7', '9', '12', '20', '25', '40', '60', '75']

const W = 82
const H = 96
/** The perforated edge: half-round bites all the way round. */
const EDGE = (() => {
  const x0 = (100 - W) / 2
  const y0 = (100 - H) / 2
  const nx = 9
  const ny = 11
  const r = 2.75
  const sx = W / nx
  const sy = H / ny
  let d = `M${x0} ${y0}`
  for (let i = 0; i < nx; i++) {
    const m = x0 + sx * (i + 0.5)
    d += `H${f1(m - r)}A${r} ${r} 0 0 0 ${f1(m + r)} ${y0}`
  }
  d += `H${x0 + W}`
  for (let i = 0; i < ny; i++) {
    const m = y0 + sy * (i + 0.5)
    d += `V${f1(m - r)}A${r} ${r} 0 0 0 ${x0 + W} ${f1(m + r)}`
  }
  d += `V${y0 + H}`
  for (let i = nx - 1; i >= 0; i--) {
    const m = x0 + sx * (i + 0.5)
    d += `H${f1(m + r)}A${r} ${r} 0 0 0 ${f1(m - r)} ${y0 + H}`
  }
  d += `H${x0}`
  for (let i = ny - 1; i >= 0; i--) {
    const m = y0 + sy * (i + 0.5)
    d += `V${f1(m + r)}A${r} ${r} 0 0 0 ${x0} ${f1(m - r)}`
  }
  return d + 'Z'
})()
const FRAME = 'M16 9H84V91H16Z'

/** Perforated stamps with a small picture, a face value and sometimes a postmark. */
export const postage: Style<PostageOptions> = {
  name: 'postage',
  options: {
    subject: POSTAGE_SUBJECTS,
    mark: POSTAGE_MARKS,
    scheme: POSTAGE_SCHEMES,
    palette: PRESETS.all,
    shape: Object.keys(SHAPES),
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('postage')
    const sjD = g.pick(POSTAGE_SUBJECTS)
    const subject = POSTAGE_SUBJECTS.includes(opts.subject as PostageSubject) ? opts.subject! : sjD
    const skD = g.pick(POSTAGE_SCHEMES)
    const scheme = POSTAGE_SCHEMES.includes(opts.scheme as PostageScheme) ? opts.scheme! : skD
    // Waves come up twice as often as a ring or none.
    const mkD = g.pick(['none', 'waves', 'ring', 'waves'] as const)
    const mark = POSTAGE_MARKS.includes(opts.mark as PostageMark) ? opts.mark! : mkD
    const valD = g.pick(VALUES)
    const rot = g.float(-7, 7)
    const flip = g.next() < 0.5
    const vr = g.next()
    const corner = g.next() < 0.5
    const env = rng.fork('postage-env').pick(['#e8d9bd', '#cfe0e4', '#ecd0c6', '#d6dcc2'])
    const [A, B, C, P, I, SU = C] = SCHEMES[scheme] as [
      string,
      string,
      string,
      string,
      string,
      string?,
    ]
    const asked = opts.value == null ? '' : String(opts.value).trim()
    const v = (asked || valD).slice(0, 4)
    const hi = t(A, '#ffffff', 0.45)
    const mid = t(A, B, 0.45)
    const sun = (x: number, y: number, r: number) => ci(x, y, r, SU)

    const S: Record<PostageSubject, () => string> = {
      hills: () =>
        p(FRAME, hi) +
        sun(62, 34, 11) +
        p('M10 58Q28 38 46 54T90 46V91H10Z', A) +
        p('M10 70Q30 52 52 66T90 60V91H10Z', mid) +
        p('M10 82Q34 64 58 78T90 74V91H10Z', B) +
        [
          [27, 66],
          [33, 63],
          [70, 70],
        ]
          .map(
            ([x, y]) => p(`M${x} ${y! - 10}q5 7 0 11q-5 -4 0 -11Z`, I) + ln(`M${x} ${y}v3`, I, 1.2),
          )
          .join(''),
      coast: () =>
        p(FRAME, hi) +
        sun(50, 42, 14) +
        p('M10 52H90V91H10Z', B) +
        [
          [52, 34],
          [58, 26],
          [65, 18],
          [73, 11],
        ]
          .map(([y, w]) => ln(`M${50 - w!} ${y! + 2}H${50 + w!}`, t(SU, '#ffffff', 0.25), 2.2))
          .join('') +
        p('M10 78Q22 70 34 77T58 77T90 74V95H10Z', P) +
        p('M10 84Q26 76 42 83T90 82V95H10Z', A),
      pines: () =>
        p(FRAME, I) +
        ci(64, 30, 10, P) +
        p('M10 66Q34 50 58 62T90 58V91H10Z', t(I, B, 0.55)) +
        [
          [28, 42, 1],
          [45, 50, 0.8],
          [72, 48, 0.86],
          [58, 58, 0.6],
        ]
          .map(
            ([x, y, s]) =>
              `<g transform="translate(${x} ${y}) scale(${s})">${p('M0 -14L8 2H4L11 16H5L13 32H-13L-5 16H-11L-4 2H-8Z', B) + p('M0 -14L8 2H4L11 16H5L13 32H0Z', t(B, I, 0.35))}</g>`,
          )
          .join('') +
        p('M10 82Q40 72 90 80V95H10Z', A) +
        [
          [24, 22],
          [36, 16],
          [48, 27],
          [78, 18],
        ]
          .map(([x, y]) => ci(x!, y!, 1, P))
          .join(''),
      bird: () =>
        p(FRAME, A) +
        ln('M14 76Q46 66 88 74', I, 3.4) +
        p('M66 71q9 -9 16 -5q-5 8 -16 5ZM30 73q-9 5 -13 0q5 -6 13 0Z', B) +
        p('M26 80L40 58C36 44 46 30 58 30C68 30 73 37 72 46C71 62 58 71 45 70L32 84Z', B) +
        p('M72 46C71 62 58 71 45 70C52 64 56 56 58 50C62 52 68 50 72 46Z', C) +
        p('M40 58C44 46 56 46 60 54C56 64 46 66 40 66Z', t(B, I, 0.4)) +
        p('M71 38L81 41.6L72 45Z', P) +
        ci(63.6, 39.6, 2.6, P) +
        ci(64.2, 39.6, 1.5, I) +
        ln('M50 70V75M56 68.6V74', I, 1.7),
      fish: () =>
        p(FRAME, mid) +
        [20, 34, 66, 80]
          .map((y, i) =>
            ln(
              `M${i % 2 ? 14 : 22} ${y}q6 -5 12 0t12 0t12 0t12 0t12 0`,
              t(A, '#ffffff', 0.3),
              1.8,
              'opacity=".7"',
            ),
          )
          .join('') +
        p('M20 50C30 34 52 32 66 48L80 37C78 46 78 54 80 63L66 52C52 68 30 66 20 50Z', C) +
        p('M20 50C30 34 52 32 66 48L80 37C78 42 77.6 46 77.4 50Z', t(C, '#ffffff', 0.28)) +
        [42, 50, 58]
          .map((x) => ln(`M${x} ${x === 58 ? 44 : 40}q5 10 0 ${x === 58 ? 12 : 20}`, P, 2))
          .join('') +
        ci(31, 47.4, 3.4, P) +
        ci(30.6, 47.4, 1.9, I) +
        ci(18, 38, 1.8, P) +
        ci(22, 30, 2.6, P),
      butterfly: () =>
        p(FRAME, P) +
        p(FRAME, A, 'opacity=".55"') +
        two(
          p('M49 50C44 30 28 22 20 28C16 40 26 54 48 54Z', B) +
            p('M49 54C36 52 26 60 29 72C36 80 47 72 49.6 58Z', C) +
            ci(30, 37, 4.4, P) +
            ci(38, 43, 2.6, A) +
            ci(37, 66, 3.4, P) +
            ln('M49.6 40Q46 30 41 27', I, 1.4) +
            ci(41, 27, 1.5, I),
        ) +
        p('M50 38C53 44 53 62 50 72C47 62 47 44 50 38Z', I),
      lemon: () => {
        const y = t(C, '#f7d84a', 0.6)
        return (
          p(FRAME, A) +
          p('M56 28C70 14 84 20 86 24C80 36 66 38 56 32Z', B) +
          ln('M57 31Q70 27 82 23', t(B, '#ffffff', 0.35), 1.4) +
          p(
            'M22 62C20 46 34 28 54 30C60 28 64 30 63 34C76 46 72 68 54 74C44 78 34 78 29 74C24 75 20 70 22 62Z',
            y,
          ) +
          p('M63 34C76 46 72 68 54 74C44 78 34 78 29 74C50 74 64 58 63 34Z', t(y, I, 0.18)) +
          [
            [36, 50],
            [44, 43],
            [42, 58],
            [33, 60],
            [52, 52],
          ]
            .map(([x, yy]) => ci(x!, yy!, 1, I, 'opacity=".35"'))
            .join('')
        )
      },
      tulip: () =>
        p(FRAME, A) +
        ln('M50 92C51 76 50 62 50 50', B, 4) +
        p('M50 88C36 82 28 66 30 52C42 58 50 70 50 88Z', B) +
        p('M51 88C62 80 72 70 71 58C60 62 52 74 51 88Z', t(B, I, 0.3)) +
        p(
          'M34 28C38 30 41 30 43 22C46 18 54 18 57 22C59 30 62 30 66 28C70 46 62 56 50 56S30 46 34 28Z',
          C,
        ) +
        p('M50 56C62 56 70 46 66 28C62 30 59 30 57 22C60 40 58 50 50 56Z', t(C, I, 0.2)) +
        ln('M43 24C42 38 45 48 50 54', t(C, '#ffffff', 0.4), 1.6),
      balloon: () =>
        p(FRAME, hi) +
        p('M14 74C18 66 28 66 31 71C38 68 44 73 43 79H14Z', P) +
        p('M60 40C63 34 71 34 73 38C79 36 84 41 88 46H60Z', P, 'opacity=".85"') +
        p('M50 18C66 18 74 29 74 40C74 52 60 60 56 68H44C40 60 26 52 26 40C26 29 34 18 50 18Z', B) +
        p('M50 18C58 18 61 29 61 40C61 52 55 60 53 68H47C45 60 39 52 39 40C39 29 42 18 50 18Z', C) +
        ln('M45 68L46.6 75M55 68L53.4 75', I, 1.2) +
        p(rr(44.6, 75, 10.8, 8, 2), I) +
        p('M10 88Q40 80 90 87V95H10Z', B),
      snail: () =>
        p(FRAME, A) +
        p('M10 76Q46 70 90 76V95H10Z', B) +
        p(
          'M20 76C22 70 32 69 42 70H60C68 70 70 60 70 50C70 42 80 42 80 50C80 66 74 78 60 78H24C20 78 19 77.6 20 76Z',
          P,
        ) +
        ln('M73 44L70 34M78 45L81 35', P, 2.4) +
        ci(70, 33, 2, I) +
        ci(81, 34, 2, I) +
        ci(44, 51, 21, C) +
        ln(
          'M44 72A21 21 0 1 1 65 51C65 64 48 68 41 60C34 52 40 42 48 44C55 46 53 55 47 54',
          t(C, I, 0.5),
          3,
        ),
      pear: () =>
        p(FRAME, hi) +
        p('M10 76H90V95H10Z', A) +
        ell(53, 78, 24, 4, I, 'opacity=".18"') +
        p(
          'M50 26C58 26 59 36 60 44C62 52 71 56 71 66C71 76 62 80 50 80S29 76 29 66C29 56 38 52 40 44C41 36 42 26 50 26Z',
          mid,
        ) +
        p(
          'M50 26C58 26 59 36 60 44C62 52 71 56 71 66C71 76 62 80 50 80C64 70 54 50 50 26Z',
          B,
          'opacity=".75"',
        ) +
        ln('M50 27C50 21 52 17 56 15', I, 2.6) +
        p('M54 21C60 12 72 13 76 17C71 26 61 27 54 21Z', C),
      dunes: () =>
        p(FRAME, A) +
        sun(36, 34, 10) +
        p('M10 60C30 44 44 46 58 58C70 50 80 50 90 56V91H10Z', P) +
        p('M58 58C50 66 52 76 62 91H90V56C80 50 70 50 58 58Z', mid) +
        p('M10 76C28 62 44 66 60 78C70 84 80 84 90 82V95H10Z', B) +
        p('M10 76C28 62 44 66 60 78C44 74 30 80 24 95H10Z', C),
      // Round 9 additions: a lighthouse, a whale, cherries, a mushroom, a kite and a cactus.
      lighthouse: () =>
        p(FRAME, hi) +
        p('M44 29L16 18V38Z', t(SU, '#ffffff', 0.35), 'opacity=".75"') +
        p('M56 29L84 18V38Z', t(SU, '#ffffff', 0.35), 'opacity=".75"') +
        ln('M24 22q3 -3 6 0q3 -3 6 0M66 46q2.4 -2.4 4.8 0q2.4 -2.4 4.8 0', I, 1.2) +
        p('M10 70Q30 64 50 70T90 68V95H10Z', B) +
        p('M28 76C30 68 38 66 46 68C54 64 64 68 66 76Z', t(I, A, 0.35)) +
        p('M43 70L46 34H54L57 70Z', P) +
        p('M44.2 58H55.8L56.4 64H43.6ZM45.2 46H54.8L55.2 52H44.8Z', C) +
        p(rr(44, 26, 12, 8, 1.5), I) +
        p('M45.6 27.6H54.4V32.4H45.6Z', SU) +
        p('M42 26L50 19L58 26Z', C) +
        p('M10 84Q30 78 50 84T90 82V95H10Z', t(B, I, 0.25)),
      whale: () =>
        p(FRAME, hi) +
        sun(70, 24, 8) +
        p('M10 58Q30 52 50 58T90 56V95H10Z', B) +
        ln('M42 40Q38 30 32 30M42 40Q46 30 52 30M42 40V33', t(B, '#ffffff', 0.25), 2) +
        p(
          'M20 62C20 48 34 42 50 44C64 46 72 54 74 58L84 50C85 58 83 63 80 66L86 73C80 74 75 71 72 68C64 74 54 76 42 75C28 74 20 70 20 62Z',
          C,
        ) +
        p('M24 66C34 71 50 72 62 68C56 73 48 75 40 75C32 74 26 71 24 66Z', P) +
        ci(32, 57, 1.8, I) +
        p('M10 82Q26 76 42 82T74 82T90 80V95H10Z', t(B, I, 0.3)),
      cherries: () =>
        p(FRAME, A) +
        p('M10 84Q40 78 90 84V95H10Z', t(A, I, 0.15)) +
        ln('M40 60Q44 36 58 26M62 62Q60 40 58 26', I, 1.8) +
        p('M58 26C66 18 78 20 80 24C72 32 64 32 58 26Z', C) +
        ln('M60 26Q70 24 78 23', t(C, '#ffffff', 0.35), 1) +
        ci(40, 64, 11, B) +
        ci(62, 66, 11, t(B, I, 0.18)) +
        ci(36, 60, 2.4, P, 'opacity=".8"') +
        ci(58, 62, 2.4, P, 'opacity=".8"'),
      mushroom: () =>
        p(FRAME, hi) +
        p('M10 78Q40 70 90 78V95H10Z', C) +
        p('M42 56C43 66 41 72 40 80H60C59 72 57 66 58 56Z', P) +
        p('M24 58C24 38 36 28 50 28S76 38 76 58C64 62 36 62 24 58Z', B) +
        ci(40, 42, 4, P) +
        ci(56, 37, 3.2, P) +
        ci(65, 50, 3.6, P) +
        ci(48, 52, 2.4, P) +
        p('M72 80C72 76 72 74 73 70H77C78 74 78 76 78 80Z', P) +
        p('M68 71C68 64 72 61 75 61S82 64 82 71C78 73 72 73 68 71Z', t(B, I, 0.2)) +
        [
          [24, 26],
          [33, 18],
          [76, 22],
        ]
          .map(([x, y]) => ci(x!, y!, 1.3, t(C, I, 0.2)))
          .join(''),
      kite: () =>
        p(FRAME, hi) +
        p('M18 76C20 70 28 70 31 73C36 70 42 73 42 78H18Z', P) +
        p('M62 30C64 25 70 25 72 28C77 26 82 30 84 34H62Z', P, 'opacity=".85"') +
        ln('M50 64Q60 80 82 92', I, 0.9) +
        ln('M50 64Q44 72 52 78T48 90', I, 1.4) +
        p('M46 72L42 70L43 75ZM50 82L54 80L53 85Z', SU) +
        p('M50 18L68 40L50 64L32 40Z', B) +
        p('M50 18L68 40H50Z', C) +
        p('M32 40H50V64Z', t(B, I, 0.25)) +
        ln('M50 18V64M32 40H68', I, 1.2),
      cactus: () =>
        p(FRAME, A) +
        sun(66, 28, 9) +
        p('M10 74Q40 66 90 74V95H10Z', P) +
        ln('M44 60H39Q35 60 35 56V48', C, 6) +
        ln('M56 54H61Q65 54 65 50V44', C, 6) +
        p('M44 80V40A6 6 0 0 1 56 40V80Z', C) +
        ln('M50 40V78', t(C, '#ffffff', 0.35), 1) +
        ci(50, 34, 2.6, B) +
        p('M22 86Q30 80 40 86ZM62 88Q70 82 80 88Z', t(P, I, 0.15)),
    }
    const art = S[subject]()
    const bx = 15.5
    const by = 9
    const bw = 69
    const bh = 82
    const vx = corner ? 22 : 78
    const marks: Record<PostageMark, string> = {
      none: '',
      waves: `<g fill="none" stroke="${I}" stroke-width="1.7" opacity=".72" stroke-linecap="round" transform="rotate(${f1(-14 + vr * 10)} 50 50)">${[0, 1, 2, 3].map((i) => `<path d="M-6 ${54 + i * 7}q7 -4.6 14 0t14 0t14 0t14 0"/>`).join('')}</g>`,
      ring: `<g fill="none" stroke="${I}" opacity=".72" transform="translate(${corner ? 70 : 30} 74)"><circle r="19" stroke-width="1.8"/><circle r="13.4" stroke-width="1"/><path d="M-13.4 -3.8H13.4M-13.4 3.8H13.4" stroke-width="1.2"/></g>`,
    }
    const txt = subject === 'pines' || subject === 'fish' ? P : I
    const K = (n: string) => id('po' + n)
    const stamp =
      `<path d="${EDGE}" fill="#fdfaf2"/>` +
      `<g clip-path="url(#${K('b')})"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${A}"/>${flip ? mir(art) : art}</g>` +
      `<text x="${vx}" y="21" font-family="${FONT}" font-size="${v.length > 2 ? 10.5 : 13}" font-weight="800" text-anchor="${corner ? 'start' : 'end'}" dominant-baseline="central" fill="${txt}" stroke="${txt === I ? t(A, '#ffffff', 0.5) : I}" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke">${escapeXml(v)}</text>` +
      `<g clip-path="url(#${K('e')})">${marks[mark]}</g>`
    const defs = [
      `<clipPath id="${K('b')}"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}"/></clipPath>`,
      `<clipPath id="${K('e')}"><path d="${EDGE}"/></clipPath>`,
    ]
    const picks: Record<string, unknown> = { subject, mark, scheme, value: v }
    const tile = known(SHAPES, opts.shape)
    if (!tile)
      return {
        defs: defs.join(''),
        body: `<path d="${EDGE}" fill="#000000" opacity=".16" transform="translate(.9 1.5)"/>${stamp}`,
        picks,
      }
    picks.shape = tile
    return framed(
      id,
      tile,
      env,
      defs,
      `<g transform="translate(50 50) rotate(${f1(rot)}) scale(.8) translate(-50 -50)"><path d="${EDGE}" fill="#000000" opacity=".2" transform="translate(1.4 2.6)"/>${stamp}</g>`,
      picks,
      undefined,
      tile,
    )
  },
}
