import type { Rendered, Style } from '../create.ts'
import type { Rng } from '../prng.ts'
import { ci, ell, f1, framed, ln, mixHex, p, rr, shapeOf, SHAPE_NAMES, two } from '../parts/kit.ts'
import { motion, MOTIONS, type Motion } from '../parts/motion.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'

export type SocksEyes =
  | 'googly'
  | 'buttons'
  | 'pompom'
  | 'sleepy'
  | 'mismatch'
  | 'dizzy'
  | 'glasses'
  | 'cyclops'
  | 'lashes'
  | 'stalks'
export type SocksTop =
  | 'yarn'
  | 'crest'
  | 'pigtails'
  | 'bow'
  | 'party'
  | 'bobble'
  | 'none'
  | 'propeller'
  | 'flower'
  | 'curls'
  | 'antennae'
  | 'crown'
  | 'headphones'
export type SocksKnit =
  | 'stripes'
  | 'dots'
  | 'argyle'
  | 'ribbed'
  | 'plain'
  | 'hearts'
  | 'zigzag'
  | 'patchwork'
  | 'diamonds'
export type SocksMouth = 'grin' | 'tongue' | 'gasp' | 'tooth' | 'zip' | 'bubble' | 'moustache'
export type SocksNose = 'none' | 'pompom' | 'button' | 'felt'
export type SocksWear = 'none' | 'bowtie' | 'muffler' | 'badge'
export type SocksScheme =
  | 'mustard'
  | 'teal'
  | 'red'
  | 'lilac'
  | 'oat'
  | 'pink'
  | 'green'
  | 'navy'
  | 'grey'
  | 'mint'
  | 'plum'
  | 'lime'
  | 'coral'
  | 'cream'
export type SocksOptions = {
  eyes?: SocksEyes
  top?: SocksTop
  knit?: SocksKnit
  mouth?: SocksMouth
  nose?: SocksNose
  wear?: SocksWear
  scheme?: SocksScheme
  palette?: PaletteName
  shape?: Shape | 'none'
  /** `idle`: a slow blink and a small sway. Off under reduced motion. */
  motion?: Motion
}

/** Background, sock, second yarn, third yarn. */
const SCHEMES: Record<SocksScheme, readonly [string, string, string, string]> = {
  mustard: ['#7fc4c0', '#f0b93a', '#d9582f', '#fff3d6'],
  teal: ['#f8c0a4', '#2f9c95', '#f7d25c', '#fdf5e6'],
  red: ['#f7d774', '#d9433f', '#fdf0dd', '#2f4a7a'],
  lilac: ['#c8e6a4', '#a886dd', '#fbe06a', '#fff7ff'],
  oat: ['#6f8fdc', '#e3d2b4', '#c9553f', '#5b4a3c'],
  pink: ['#8fd3ee', '#f084ac', '#fff0f2', '#7a3fa0'],
  green: ['#f4a7b9', '#5fae5a', '#fbe9a8', '#2d5a3f'],
  navy: ['#f6b04e', '#3a4f91', '#f4f0e2', '#e8604c'],
  grey: ['#f3d3ea', '#8f95a6', '#f6c84c', '#fdfdfd'],
  mint: ['#f7b7a3', '#8fdcc0', '#ef6a5b', '#fffbe9'],
  plum: ['#f6d36b', '#7a3f86', '#f59ab5', '#c9ecd8'],
  lime: ['#b9a4f0', '#b7d63f', '#3f6fb5', '#fdf6d8'],
  coral: ['#a7dfe3', '#fb7d62', '#fde3b0', '#274f6b'],
  cream: ['#e88aa0', '#faf0d8', '#4aa39a', '#ef8b3f'],
}
export const SOCKS_EYES: readonly SocksEyes[] = [
  'googly',
  'buttons',
  'pompom',
  'sleepy',
  'mismatch',
  'dizzy',
  'glasses',
  'cyclops',
  'lashes',
  'stalks',
]
export const SOCKS_TOPS: readonly SocksTop[] = [
  'yarn',
  'crest',
  'pigtails',
  'bow',
  'party',
  'bobble',
  'none',
  'propeller',
  'flower',
  'curls',
  'antennae',
  'crown',
  'headphones',
]
export const SOCKS_KNITS: readonly SocksKnit[] = [
  'stripes',
  'dots',
  'argyle',
  'ribbed',
  'plain',
  'hearts',
  'zigzag',
  'patchwork',
  'diamonds',
]
export const SOCKS_MOUTHS: readonly SocksMouth[] = [
  'grin',
  'tongue',
  'gasp',
  'tooth',
  'zip',
  'bubble',
  'moustache',
]
export const SOCKS_NOSES: readonly SocksNose[] = ['none', 'pompom', 'button', 'felt']
export const SOCKS_WEARS: readonly SocksWear[] = ['none', 'bowtie', 'muffler', 'badge']
export const SOCKS_SCHEMES = Object.keys(SCHEMES) as readonly SocksScheme[]

/** Draws from a weighted list; an asked value from `all` wins. */
const pw = <T>(g: Rng, asked: unknown, weighted: readonly T[], all: readonly T[]): T => {
  const v = g.pick(weighted)
  return all.includes(asked as T) ? (asked as T) : v
}
const dk = (c: string, t: number) => mixHex(c, '#14121c', t)
const lt = (c: string, t: number) => mixHex(c, '#ffffff', t)
const G = (t: string, s: string) => `<g transform="${t}">${s}</g>`
/** A line with square ends, for dashed yarn and zip teeth. */
const lnb = (d: string, c: string, w: number, x = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"${x ? ' ' + x : ''}/>`

const SOCK =
  'M33 104C35 88 34 76 30 66C20 62 15 52 17 42C20 26 34 18 50 18S80 26 83 42C85 52 80 62 70 66C66 76 65 88 67 104Z'
const MOUTH = 'M22 50C30 46 40 45 50 45S70 46 78 50C78 62 66 69.6 50 69.6S22 62 22 50Z'
const LIP = 'M22 50C30 46 40 45 50 45S70 46 78 50'

/** Silly sock puppets: googly eyes, yarn hair and a knit of their own. */
export const socks: Style<SocksOptions> = {
  name: 'socks',
  defaults: { motion: 'none' },
  options: {
    eyes: SOCKS_EYES,
    top: SOCKS_TOPS,
    knit: SOCKS_KNITS,
    mouth: SOCKS_MOUTHS,
    nose: SOCKS_NOSES,
    wear: SOCKS_WEARS,
    scheme: SOCKS_SCHEMES,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
    motion: MOTIONS,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('socks')
    const ey = pw(
      g,
      opts.eyes,
      ['googly', 'googly', 'googly', ...SOCKS_EYES.slice(1)] as const,
      SOCKS_EYES,
    )
    const ns = pw(g, opts.nose, ['none', 'none', 'pompom', 'button', 'felt'] as const, SOCKS_NOSES)
    const wr = pw(
      g,
      opts.wear,
      ['none', 'none', 'bowtie', 'muffler', 'badge'] as const,
      SOCKS_WEARS,
    )
    const top = pw(g, opts.top, SOCKS_TOPS, SOCKS_TOPS)
    const kn = pw(g, opts.knit, SOCKS_KNITS, SOCKS_KNITS)
    const mo = pw(g, opts.mouth, SOCKS_MOUTHS, SOCKS_MOUTHS)
    const sk = pw(g, opts.scheme, SOCKS_SCHEMES, SOCKS_SCHEMES)
    const [BG, A, B, C] = SCHEMES[sk]
    const lean = g.float(-9, 9)
    const e1 = g.float(0, 6.28)
    const e2 = g.float(0, 6.28)
    const r1 = g.float(8.6, 12)
    const r2 = g.float(8.6, 12)
    const brow = g.int(0, 2)
    const patch = g.next() < 0.4
    const hair = g.pick([B, C, '#e8743b', '#6b3f2a', '#f2d13c', '#5fb7e0'])
    const dx = g.float(-1.5, 1.5)
    const KS = id('so')
    const KM = id('som')

    const KNIT: Record<SocksKnit, () => string> = {
      stripes: () =>
        [24, 68, 78, 88, 98]
          .map(
            (y, i) =>
              `<path d="M0 ${y}Q50 ${y + (i ? 5 : -7)} 100 ${y}V${y + 5}Q50 ${y + (i ? 10 : -2)} 0 ${y + 5}Z" fill="${i % 2 ? C : B}"/>`,
          )
          .join(''),
      dots: () =>
        [
          [27, 32],
          [40, 24],
          [62, 24],
          [75, 34],
          [40, 78],
          [52, 84],
          [62, 76],
          [44, 94],
          [58, 96],
          [22, 46],
          [79, 48],
        ]
          .map(([x, y]) => ci(x!, y!, 2.7, B))
          .join(''),
      argyle: () =>
        [
          [42, 78],
          [58, 78],
          [50, 90],
          [34, 90],
          [66, 90],
          [42, 102],
          [58, 102],
        ]
          .map(([x, y], i) => p(`M${x} ${y! - 12}l8 12l-8 12l-8 -12Z`, i % 2 ? C : B))
          .join('') + p('M36 20l7 9l-7 9l-7 -9ZM64 20l7 9l-7 9l-7 -9Z', B),
      ribbed: () =>
        Array.from({ length: 13 }, (_, i) => ln(`M${20 + i * 5} 14V104`, dk(A, 0.14), 1.4)).join(
          '',
        ) + p('M0 88H100V104H0Z', B),
      plain: () => p('M0 80H100V104H0Z', B) + p('M0 86H100V90H0Z', C),
      hearts: () =>
        [
          [25, 34],
          [75, 34],
          [42, 78],
          [58, 78],
          [50, 88],
          [38, 96],
          [62, 96],
        ]
          .map(([x, y], i) =>
            p(
              `M${x} ${y! + 4.4}C${x! - 8} ${y! - 1} ${x! - 4} ${y! - 6} ${x} ${y! - 2.4}C${x! + 4} ${y! - 6} ${x! + 8} ${y! - 1} ${x} ${y! + 4.4}Z`,
              i % 2 ? C : B,
            ),
          )
          .join(''),
      zigzag: () =>
        [22, 74, 84, 94]
          .map((y, i) =>
            ln(
              `M12 ${y}l6 5l6 -5l6 5l6 -5l6 5l6 -5l6 5l6 -5l6 5l6 -5l6 5l6 -5l6 5`,
              i % 2 ? C : B,
              3.6,
            ),
          )
          .join(''),
      patchwork: () =>
        (
          [
            [0, 14, 34, 52, B],
            [66, 14, 34, 30, C],
            [34, 72, 18, 16, C],
            [52, 72, 20, 14, B],
            [30, 88, 20, 18, B],
            [50, 86, 22, 20, C],
          ] as const
        )
          .map(
            ([x, y, w, h, c]) =>
              p(`M${x} ${y}h${w}v${h}h${-w}Z`, c) +
              ln(
                `M${x} ${y}h${w}v${h}h${-w}Z`,
                '#ffffff',
                1.1,
                'stroke-dasharray="2 2.2" opacity=".7"',
              ),
          )
          .join(''),
      diamonds: () =>
        p('M0 72H100V96H0Z', B) +
        [36, 44, 52, 60, 68]
          .map((x) => p(`M${x - 2} 76l3 3l-3 3l-3 -3ZM${x - 2} 86l3 3l-3 3l-3 -3Z`, C))
          .join('') +
        ln('M0 73H100M0 95H100', C, 1.8) +
        ln('M14 26H86', B, 3, 'stroke-dasharray="3 4"'),
    }
    const knit = `<g stroke="#14121c" stroke-opacity=".1" stroke-width="1" stroke-dasharray="2.4 1.8">${Array.from(
      { length: 15 },
      (_, i) =>
        `<path d="M14 ${f1(21 + i * 5.6)}Q50 ${f1(17 + i * 5.6)} 86 ${f1(21 + i * 5.6)}" fill="none"/>`,
    ).join('')}</g>`

    const mouth =
      mo === 'zip'
        ? ln('M24 53Q50 63 76 53', dk(A, 0.45), 7) +
          lnb('M24 53Q50 63 76 53', '#e9edf3', 4.4, 'stroke-dasharray="2 1.7"') +
          G(
            'translate(75 54) rotate(24)',
            p(rr(-2.6, -3, 5.2, 6, 1.6), '#c4ccd8') + p(rr(-1.8, 3, 3.6, 8.6, 1.8), '#f6c84c'),
          )
        : p(MOUTH, '#6e1f35') +
          `<g clip-path="url(#${KM})">${mo === 'tongue' || mo === 'bubble' ? '' : ell(50, 69, 15, 8, '#ea6f80')}${
            mo === 'tooth'
              ? p('M41 44H48.6V53.4H41ZM51.4 44H59V53.4H51.4Z', '#fffdf4')
              : mo === 'grin'
                ? p('M20 44H80V51.6Q50 48 20 51.6Z', '#fffdf4')
                : ''
          }</g>` +
          (mo === 'tongue'
            ? p('M41 58C41 55 59 55 59 58V76C59 84 41 84 41 76Z', '#ea6f80') +
              ln('M50 60V74', '#bf4a5e', 1.6)
            : mo === 'gasp'
              ? ell(50, 58, 6, 5, '#4b1023')
              : mo === 'bubble'
                ? ci(50, 60, 12.6, '#ff9fc6') +
                  ci(50, 60, 12.6, '#ffffff', 'opacity=".12"') +
                  ln('M42.6 56.6Q44 52.6 48 51.4', '#ffffff', 2.4, 'opacity=".9"')
                : '') +
          ln(LIP, dk(A, 0.32), 2.4) +
          (mo === 'moustache'
            ? p(
                'M50 47C44 40 36 43 32 47C28 51 22 49 20 45C20 54 30 58 38 55C44 53 48 51 50 49C52 51 56 53 62 55C70 58 80 54 80 45C78 49 72 51 68 47C64 43 56 40 50 47Z',
                dk(hair, 0.3),
              )
            : '')

    const goo = (x: number, r: number, a: number) =>
      ci(x, 30, r, '#ffffff') +
      `<circle cx="${f1(x)}" cy="30" r="${f1(r)}" fill="none" stroke="#14121c" stroke-opacity=".28"/>` +
      ci(x + Math.cos(a) * r * 0.42, 30 + Math.sin(a) * r * 0.42, r * 0.5, '#1c1a22') +
      ci(
        x + Math.cos(a) * r * 0.42 - r * 0.16,
        30 + Math.sin(a) * r * 0.42 - r * 0.18,
        r * 0.15,
        '#ffffff',
      )
    const btn = (x: number, c: string) =>
      ci(x, 31, 7.4, dk(c, 0.2)) +
      ci(x, 30, 7.4, c) +
      `<circle cx="${f1(x)}" cy="30" r="5" fill="none" stroke="${dk(c, 0.3)}" stroke-width="1"/>` +
      [
        [-1.7, -1.7],
        [1.7, -1.7],
        [-1.7, 1.7],
        [1.7, 1.7],
      ]
        .map(([a, b]) => ci(x + a!, 30 + b!, 0.95, dk(c, 0.65)))
        .join('')
    const pom = (x: number, c: string) =>
      Array.from({ length: 10 }, (_, i) =>
        ci(
          x + 6.4 * Math.cos(i * 0.628),
          30 + 6.4 * Math.sin(i * 0.628),
          2.9,
          i % 2 ? c : lt(c, 0.2),
        ),
      ).join('') +
      ci(x, 30, 6.6, lt(c, 0.1)) +
      ci(x, 30, 3.2, '#1c1a22') +
      ci(x - 1, 29, 1, '#ffffff')
    const xl = f1(37 + dx)
    const xr = f1(63 + dx)
    const bc = A === '#d9433f' ? '#2f4a7a' : '#e2503f'
    const EYES: Record<SocksEyes, () => string> = {
      googly: () => goo(xl, r1, e1) + goo(xr, r2, e2),
      buttons: () => btn(xl, bc) + btn(xr, bc),
      pompom: () => pom(xl, C) + pom(xr, C),
      sleepy: () =>
        goo(xl, 10, 1.57) +
        goo(xr, 10, 1.57) +
        p(
          `M${f1(xl - 11)} 31A11 11 0 0 1 ${f1(xl + 11)} 31ZM${f1(xr - 11)} 31A11 11 0 0 1 ${f1(xr + 11)} 31Z`,
          dk(A, 0.12),
        ) +
        ln(
          `M${f1(xl - 10.6)} 31H${f1(xl + 10.6)}M${f1(xr - 10.6)} 31H${f1(xr + 10.6)}`,
          dk(A, 0.45),
          1.5,
        ),
      mismatch: () => goo(xl, 11.6, e1) + btn(xr, bc),
      dizzy: () =>
        [xl, xr]
          .map(
            (x, i) =>
              ci(x, 30, 10.6, '#ffffff') +
              ln(
                `M${x} 30a1.6 1.6 0 0 1 3.2 0a3.6 3.6 0 0 1 -7 0a5.4 5.4 0 0 1 10.8 0a7.2 7.2 0 0 1 -14 1.6`,
                i ? '#7a4fc4' : '#1c1a22',
                1.8,
              ),
          )
          .join(''),
      glasses: () =>
        goo(xl, 8.4, e1) +
        goo(xr, 8.4, e2) +
        [xl, xr]
          .map(
            (x) =>
              `<circle cx="${x}" cy="30" r="11" fill="#ffffff" fill-opacity=".18" stroke="${bc}" stroke-width="3.2"/>`,
          )
          .join('') +
        ln(`M${f1(xl + 11)} 29Q50 25.6 ${f1(xr - 11)} 29`, bc, 3),
      cyclops: () => goo(50 + dx, 14.6, e1),
      lashes: () =>
        goo(xl, 10, e1) +
        goo(xr, 10, e1) +
        ln(
          `M${f1(xl - 9)} 24l-4.4 -3.6M${f1(xl - 4.6)} 20.6l-2.6 -5M${f1(xl + 1)} 19.6v-5.4M${f1(xr + 9)} 24l4.4 -3.6M${f1(xr + 4.6)} 20.6l2.6 -5M${f1(xr - 1)} 19.6v-5.4`,
          '#1c1a22',
          2,
        ) +
        p(
          `M${f1(xl - 10)} 28A10 10 0 0 1 ${f1(xl + 10)} 28ZM${f1(xr - 10)} 28A10 10 0 0 1 ${f1(xr + 10)} 28Z`,
          lt(C, 0.1),
        ),
      stalks: () => {
        const d = `M${f1(xl + 3)} 28L${f1(xl - 3)} 12M${f1(xr - 3)} 28L${f1(xr + 3)} 12`
        return (
          ln(d, A, 6.4) +
          lnb(d, B, 6.4, 'stroke-dasharray="3 4"') +
          G('translate(-4 -20)', goo(xl, 9.4, e1)) +
          G('translate(4 -20)', goo(xr, 9.4, e2))
        )
      },
    }
    const brows =
      brow && !['sleepy', 'cyclops', 'stalks', 'lashes', 'glasses'].includes(ey)
        ? ln(
            brow === 1
              ? `M${f1(xl - 7)} 16.6Q${xl} 12 ${f1(xl + 6)} 15.6M${f1(xr - 6)} 12.6Q${xr} 8.6 ${f1(xr + 7)} 13`
              : `M${f1(xl - 6)} 14.4Q${xl} 11 ${f1(xl + 6)} 14.4M${f1(xr - 6)} 14.4Q${xr} 11 ${f1(xr + 6)} 14.4`,
            dk(hair, 0.35),
            3,
          )
        : ''

    const TOP: Record<SocksTop, () => string> = {
      none: () => '',
      yarn: () =>
        [-58, -40, -22, -4, 14, 32, 52]
          .map((a, i) =>
            G(
              `translate(50 22) rotate(${a})`,
              ln(
                `M0 0C-5 -5 5 -9 0 -14S4 -20 ${i % 2 ? 3 : -3} -20`,
                i % 2 ? hair : lt(hair, 0.25),
                3.4,
              ),
            ),
          )
          .join(''),
      crest: () =>
        [0, 1, 2, 3, 4]
          .map((i) =>
            p(
              `M${38 + i * 5} 22L${36 + i * 6} ${[9, 3, 0, 3, 9][i]}L${44 + i * 5} 22Z`,
              i % 2 ? hair : lt(hair, 0.25),
            ),
          )
          .join(''),
      pigtails: () =>
        two(
          ln('M22 27C8 24 6 38 10 48', hair, 6.4) +
            ln('M22 27C8 24 6 38 10 48', lt(hair, 0.3), 1.6, 'stroke-dasharray="2.4 3"') +
            ci(21, 27, 3.6, C === A ? B : C),
        ),
      bow: () =>
        p('M50 15C40 4 32 6 33 15S42 24 50 15C60 4 68 6 67 15S58 24 50 15Z', B) +
        ci(50, 15, 3.8, dk(B, 0.2)),
      party: () =>
        p('M37 21L52 -5L63 20Q50 15 37 21Z', B) +
        p('M41.6 13L47 4L56.6 8L59 13Q50 9 41.6 13Z', C) +
        ci(52, -3, 4, hair),
      bobble: () =>
        p('M22 30C22 12 36 6 50 6S78 12 78 30Q50 20 22 30Z', B) +
        p('M20 31Q50 19 80 31V24Q50 12 20 24Z', C) +
        Array.from({ length: 8 }, (_, i) =>
          ci(
            50 + 4 * Math.cos(i * 0.785),
            4 + 4 * Math.sin(i * 0.785),
            3.2,
            i % 2 ? C : lt(C, 0.25),
          ),
        ).join(''),
      propeller: () =>
        p('M26 25C26 10 38 7 50 7S74 10 74 25Q50 17 26 25Z', B) +
        p('M50 7C44 9 42 15 42 20Q50 18.6 58 20C58 15 56 9 50 7Z', C) +
        p('M24 26Q50 15 76 26L78 29Q50 19 22 29Z', dk(B, 0.2)) +
        ln('M50 7V1', dk(B, 0.5), 2) +
        ell(41, 0, 9.6, 2.9, '#e2503f') +
        ell(59, 0, 9.6, 2.9, '#4a8fe0') +
        ci(50, 0, 2.3, '#f6c84c'),
      flower: () =>
        ln('M50 22C52 15 46 12 50 4', '#4f9a5b', 2.8) +
        Array.from({ length: 7 }, (_, i) =>
          G(
            `translate(50 2) rotate(${f1(i * 51.4)})`,
            ell(0, -6.4, 3.4, 5, i % 2 ? C : lt(C, 0.2)),
          ),
        ).join('') +
        ci(50, 2, 4, '#f6c84c') +
        p('M50 15C56 9 62 11 63 15C58 18 53 18 50 15Z', '#69ad6a'),
      curls: () =>
        [
          [24, 30, 6.4],
          [28, 21, 7],
          [36, 14.6, 7.4],
          [46, 11.4, 7.6],
          [56, 11.6, 7.6],
          [65, 15, 7.2],
          [72, 21.6, 7],
          [76, 31, 6.4],
        ]
          .map(
            ([x, y, k], i) =>
              ci(x!, y!, k!, i % 2 ? hair : lt(hair, 0.16)) +
              `<circle cx="${x}" cy="${y}" r="${f1(k! * 0.45)}" fill="none" stroke="${dk(hair, 0.28)}" stroke-width="1.2"/>`,
          )
          .join(''),
      antennae: () =>
        ln('M42 22C40 12 34 8 30 4M58 22C60 12 66 8 70 4', dk(A, 0.3), 2.8) +
        [
          [29, 3],
          [71, 3],
        ]
          .map(
            ([x, y]) =>
              Array.from({ length: 7 }, (_, i) =>
                ci(
                  x! + 3.6 * Math.cos(i * 0.9),
                  y! + 3.6 * Math.sin(i * 0.9),
                  2.4,
                  i % 2 ? B : lt(B, 0.25),
                ),
              ).join('') + ci(x!, y!, 3.4, B),
          )
          .join(''),
      crown: () =>
        p(
          'M33 22L30 5L40 12.6L50 1L60 12.6L70 5L67 22Q50 15.6 33 22Z',
          '#f6c84c',
          'stroke="#a8691c" stroke-width="1.5" stroke-linejoin="round"',
        ) +
        p('M33 22L32 17Q50 10.6 68 17L67 22Q50 15.6 33 22Z', '#dc9a2c') +
        [
          [30, 4],
          [50, 0],
          [70, 4],
        ]
          .map(([x, y]) => ci(x!, y!, 2.6, bc))
          .join(''),
      headphones: () =>
        ln('M20 42C14 8 86 8 80 42', dk(B, 0.35), 5.4) +
        ln('M20 42C14 8 86 8 80 42', B, 2.4) +
        p(rr(12, 33, 10.4, 20, 5), B) +
        p(rr(77.6, 33, 10.4, 20, 5), B) +
        p(rr(17.6, 34.6, 5, 17, 2.4), dk(B, 0.4)) +
        p(rr(77.4, 34.6, 5, 17, 2.4), dk(B, 0.4)),
    }
    const T = TOP[top]()
    const behind = ['yarn', 'crest', 'pigtails', 'curls', 'antennae', 'flower'].includes(top)
    const nx = 50 + dx
    const nose =
      ns === 'none'
        ? ''
        : ns === 'pompom'
          ? Array.from({ length: 9 }, (_, i) =>
              ci(
                nx + 3.4 * Math.cos(i * 0.7),
                41.6 + 3.4 * Math.sin(i * 0.7),
                2.3,
                i % 2 ? bc : lt(bc, 0.25),
              ),
            ).join('') + ci(nx, 41.6, 3.6, bc)
          : ns === 'button'
            ? ci(nx, 42.4, 4.6, dk(C, 0.3)) +
              ci(nx, 41.6, 4.6, C) +
              ci(nx - 1.4, 41.6, 0.9, dk(C, 0.7)) +
              ci(nx + 1.4, 41.6, 0.9, dk(C, 0.7))
            : p(
                `M${f1(nx - 6)} 38.6Q${f1(nx)} 35.6 ${f1(nx + 6)} 38.6Q${f1(nx + 4)} 45 ${f1(nx)} 46Q${f1(nx - 4)} 45 ${f1(nx - 6)} 38.6Z`,
                dk(hair, 0.15),
              )
    const worn =
      wr === 'none'
        ? ''
        : wr === 'bowtie'
          ? p('M50 76L37 69.6Q35 76 37 83ZM50 76L63 69.6Q65 76 63 83Z', bc) +
            p(rr(46.6, 72.4, 6.8, 7.6, 2.6), dk(bc, 0.22))
          : wr === 'muffler'
            ? p('M56 76L65 75L68 98H57Z', dk(hair, 0.18)) +
              p('M30 69Q50 79 70 69L70 77Q50 88 30 77Z', hair) +
              ln('M38 73.6V80M46 76V83M54 76V83M62 73.6V80', '#ffffff', 1.6, 'opacity=".6"')
            : G(
                'translate(58 84) rotate(8)',
                p(rr(-9, -6, 18, 12, 2.4), '#ffffff') +
                  p('M-9 -3.6A2.4 2.4 0 0 1 -6.6 -6H6.6A2.4 2.4 0 0 1 9 -3.6V-2H-9Z', bc) +
                  ln('M-5 2.4Q-2.4 -.6 0 2.4T5 2', dk(A, 0.5), 1.4),
              )
    const am = motion(opts.motion, id)
    const body =
      ell(50, 60, 43, 40, lt(BG, 0.22)) +
      G(
        `rotate(${f1(lean)} 50 100) translate(50 56) scale(.92) translate(-50 -50)`,
        am.g(
          'mh',
          (behind ? T : '') +
            p(SOCK, A) +
            `<g clip-path="url(#${KS})">${KNIT[kn]()}${knit}${p('M66 14C88 30 88 60 66 70V104H72V72L96 50V20Z', '#14121c', 'opacity=".12"')}</g>` +
            (patch && wr === 'none'
              ? G(
                  'translate(42 84) rotate(-12)',
                  p(rr(-6, -6, 12, 12, 2), C) +
                    `<path d="${rr(-4.8, -4.8, 9.6, 9.6, 1.4)}" fill="none" stroke="${dk(C, 0.4)}" stroke-width="1" stroke-dasharray="1.8 1.6"/>`,
                )
              : '') +
            worn +
            mouth +
            (behind
              ? ''
              : G(`translate(0 ${top === 'bobble' ? -9 : top === 'bow' ? -7 : -4})`, T)) +
            brows +
            am.g('mb', EYES[ey]()) +
            nose,
        ),
      )
    const picks: Record<string, unknown> = {
      eyes: ey,
      top,
      knit: kn,
      mouth: mo,
      nose: ns,
      wear: wr,
      scheme: sk,
    }
    if (am.on) picks.motion = 'idle'
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      BG,
      [
        `<clipPath id="${KS}"><path d="${SOCK}"/></clipPath>`,
        `<clipPath id="${KM}"><path d="${MOUTH}"/></clipPath>`,
        am.css([
          ['mb', 'blink', 5.4],
          ['mh', 'sway', 4.4, '50% 100%'],
        ]),
      ],
      body,
      picks,
      undefined,
      'circle',
    )
  },
}
