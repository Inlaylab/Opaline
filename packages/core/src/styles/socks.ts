import type { Style } from '../create.ts'
import { box, col, family, lineOn, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, ring } from '../parts/kit.ts'
import { motion, MOTIONS, type Motion } from '../parts/motion.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  eyes: [
    'buttons',
    'googly',
    'stitch',
    'pompom',
    'lashes',
    'cyclops',
    'hearts',
    'rings',
    'specs',
    'stalks',
    'mismatch',
    'sleepy',
  ],
  mouth: ['fold', 'grin', 'zip', 'smile', 'gasp', 'tongue', 'tooth', 'moustache'],
  knit: [
    'plain',
    'stripes',
    'dots',
    'argyle',
    'zigzag',
    'fairisle',
    'patch',
    'ribbed',
    'hearts',
    'diamonds',
  ],
  top: [
    'none',
    'yarn',
    'pompom',
    'crest',
    'bow',
    'pigtails',
    'party',
    'flower',
    'antennae',
    'propeller',
    'curls',
    'crown',
    'headphones',
    'beanie',
  ],
  form: ['straight', 'snout', 'eared'],
  nose: ['none', 'pompom', 'button', 'felt'],
  wear: ['none', 'bowtie', 'muffler', 'badge'],
  scheme: ['own', 'mate', 'cream', 'deep', 'pale'],
} as const
export type SocksOptions = FamilyOptions<typeof PARTS> & {
  /** `idle`: a slow blink and a small sway. Off under reduced motion. */
  motion?: Motion
}

const FORMS = {
  straight: 'M24 106V42C24 22 34 12 50 12C66 12 76 22 76 42V106Z',
  snout: 'M20 106V46C20 24 32 12 52 12C74 12 88 24 88 44C88 62 78 72 66 74V106Z',
  eared:
    'M24 106V40C16 30 14 14 20 8C28 8 34 14 38 18C46 16 54 16 62 18C66 14 72 8 80 8C86 14 84 30 76 40V106Z',
}
const WHITE = '#ffffff'
const heart = (x: number, y: number, s: number, f: string) =>
  path(
    `M${x} ${y + 7 * s}C${x - 11 * s} ${y - s} ${x - 6 * s} ${y - 9 * s} ${x} ${y - 3 * s}C${x + 6 * s} ${y - 9 * s} ${x + 11 * s} ${y - s} ${x} ${y + 7 * s}Z`,
    f,
  )
const diamond = (x: number, y: number, r: number, f: string) =>
  path(`M${x} ${y - r}L${x + r * 0.8} ${y}L${x} ${y + r}L${x - r * 0.8} ${y}Z`, f)

/** Sock puppets: every eye is something from the sewing box. */
export const socks: Style<SocksOptions> = /* @__PURE__ */ family({
  name: 'socks',
  parts: PARTS,
  /** `idle`: a slow blink and a small sway. Off under reduced motion. */
  more: { motion: MOTIONS },
  defaults: { motion: 'none' },
  rare: { nose: 0.4, wear: 0.4 },
  palettes: PRESETS.characters,
  draw({ id, opts, g, p, h, m, o, inside, form }) {
    const mo = motion(opts.motion, id)
    // Eyes on stalks need the room a hat would take.
    if (p.eyes === 'stalks' && !PARTS.top.includes(opts.top!)) p.top = 'none'
    const yarn: Lch = (
      {
        own: [0.66, 0.15, h],
        mate: [0.64, 0.14, o],
        cream: [0.93, 0.035, 85],
        deep: [0.36, 0.09, m],
        pale: [0.86, 0.08, m],
      } satisfies Record<string, Lch>
    )[p.scheme]
    const pale = yarn[0] > 0.8
    const dark = yarn[0] < 0.5
    const sock = col(yarn)
    // The second and third yarns, always clear of the first.
    const second: Lch = pale ? [0.56, 0.15, o] : dark ? [0.84, 0.12, o] : [0.95, 0.03, 85]
    const U = col(second)
    const V = col(pale ? [0.74, 0.15, h + 60] : dark ? [0.7, 0.14, h] : [0.42, 0.1, h + 20])
    const thread = lch(0.18, 0.03, 40)
    const line = lineOn(sock)
    const spare = g.next() < 0.35
    const snout = p.form === 'snout'
    const row = (y: number, t: number, f: string) => box(0, y, 100, t, 0, f)
    const zig = (y: number, f: string) =>
      ln(
        `M6 ${y + 5}` +
          [18, 30, 42, 54, 66, 78, 90].map((x, i) => `L${x} ${i % 2 ? y + 5 : y - 3}`).join(''),
        f,
        4.4,
      )

    const knit = {
      plain: () => row(0, 24, U) + row(92, 16, U),
      stripes: () => [18, 34, 82, 96].map((y, i) => row(y, 7, i % 2 ? V : U)).join(''),
      dots: () =>
        [
          30, 24, 48, 18, 66, 24, 26, 80, 42, 86, 58, 80, 74, 86, 32, 97, 50, 99, 66, 97, 22, 60,
          80, 34,
        ]
          .map((x, i, a) => (i % 2 ? '' : ci(x, a[i + 1]!, 3.6, i % 4 ? V : U)))
          .join(''),
      argyle: () =>
        [30, 50, 70].map((x, i) => diamond(x, 91, 13, i % 2 ? V : U)).join('') +
        diamond(40, 20, 11, U) +
        diamond(60, 20, 11, U),
      zigzag: () => zig(20, U) + zig(82, V) + zig(94, U),
      fairisle: () =>
        row(78, 3, U) +
        row(97, 3, U) +
        row(17, 3, U) +
        [26, 38, 50, 62, 74].map((x) => diamond(x, 89, 6, V)).join('') +
        [30, 42, 54, 66].map((x) => ci(x, 26, 2.2, V)).join(''),
      patch: () => {
        const seam = (d: string) => ln(d, lch(0.97, 0.02, 85), 1.8, 'stroke-dasharray="3 3.4"')
        return (
          box(56, 14, 30, 26, 3, U) +
          seam('M56 40H86M56 14V40') +
          box(20, 80, 24, 26, 3, V) +
          seam('M44 80V104M20 80H44')
        )
      },
      ribbed: () =>
        ln(
          [20, 28, 36, 44, 52, 60, 68, 76, 84].map((x) => `M${x} 6V106`).join(''),
          lch(yarn[0] - 0.08, yarn[1], yarn[2]),
          2.4,
        ),
      hearts: () =>
        row(74, 2.6, V) +
        [30, 50, 70].map((x) => heart(x, 89, 0.85, U)).join('') +
        [40, 60].map((x) => heart(x, 21, 0.6, U)).join(''),
      diamonds: () =>
        [26, 42, 58, 74]
          .map((x, i) => diamond(x, 84, 7, i % 2 ? V : U) + diamond(x, 99, 7, i % 2 ? U : V))
          .join('') + [34, 50, 66].map((x) => diamond(x, 21, 5.4, V)).join(''),
    }[p.knit]()

    const pom = (x: number, y: number, r: number, f: string, k: string) =>
      ci(x, y, r, f) +
      ring(7, r * 0.82, x, y)
        .map((q) => ci(q[0], q[1], r * 0.34, f))
        .join('') +
      ring(3, r * 0.45, x, y)
        .map((q) => ci(q[0], q[1], r * 0.2, k))
        .join('')
    const strand = (d: string) => ln(d, V, 4.6)
    // `behind` is drawn before the sock, `on` after it.
    const [behind, on] = {
      none: () => ['', ''],
      yarn: () => [
        strand('M40 16Q30 8 34 1M46 14Q42 6 45 -1M54 14Q58 6 55 -1M60 16Q70 8 66 1'),
        '',
      ],
      pompom: () => ['', pom(50, 11, 9.6, V, U)],
      crest: () => [
        [36, 44, 53, 62, 69].map((x, i) => ci(x, [13, 7, 5, 8, 14][i]!, 6.8, V)).join(''),
        '',
      ],
      bow: () => ['', path('M50 15L32 5V25ZM50 15L68 5V25Z', V) + ci(50, 15, 4.8, U)],
      pigtails: () => [
        [14, 10, 13]
          .map((x, i) => ci(x, 28 + i * 10, 7, V) + ci(100 - x, 28 + i * 10, 7, V))
          .join(''),
        '',
      ],
      party: () => [
        '',
        form('M36 21L50 2L64 21Q50 26 36 21Z', second, ln('M36 17L64 7M38 26L66 15', V, 3)) +
          ci(50, 4.6, 3.6, V),
      ],
      flower: () => [
        '',
        ring(5, 6.4, 64, 16)
          .map((q) => ci(q[0], q[1], 5, lch(0.95, 0.03, 85)))
          .join('') + ci(64, 16, 4.2, lch(0.82, 0.15, 88)),
      ],
      antennae: () => [
        ln('M41 16Q38 9 33 9M59 16Q62 9 67 9', V, 3.4) + ci(32, 9, 4.6, U) + ci(68, 9, 4.6, U),
        '',
      ],
      propeller: () => [
        '',
        form('M34 19C34 7 66 7 66 19Q50 25 34 19Z', second) +
          ln('M50 11V6', thread, 2.6) +
          ell(41, 6, 9, 2.8, V) +
          ell(59, 6, 9, 2.8, lch(0.82, 0.15, 88)),
      ],
      curls: () => [
        '',
        [30, 38, 46, 54, 62, 70].map((x, i) => ci(x, [19, 13, 10, 10, 13, 19][i]!, 6, V)).join('') +
          [38, 54].map((x) => ln(`M${x - 2.6} 12Q${x} 8 ${x + 2.6} 12`, U, 1.8)).join(''),
      ],
      crown: () => [
        '',
        form('M33 21L31 4L41 11L50 1L59 11L69 4L67 21Q50 26 33 21Z', [0.84, 0.15, 88]) +
          [41, 50, 59].map((x) => ci(x, 17, 2.1, V)).join(''),
      ],
      headphones: () => [
        '',
        ln('M22 40C20 2 80 2 78 40', V, 5) + box(15, 34, 12, 20, 5, U) + box(73, 34, 12, 20, 5, U),
      ],
      beanie: () => [
        '',
        form('M25 29C25 8 36 4 50 4C64 4 75 8 75 29Z', second) +
          box(22, 24, 56, 9, 4.5, V) +
          ci(50, 6, 4.6, V),
      ],
    }[p.top]()

    const y = p.form === 'eared' ? 44 : 42
    const [a, b] = snout ? [40, 66] : [38, 62]
    const both = (f: (x: number) => string) => f(a) + f(b)
    const pop = lch(0.8, 0.14, o + 90)
    const felt = dark ? lch(0.9, 0.1, 90) : lch(0.45, 0.13, h - 60)
    const button = (x: number, f: string, r: number) =>
      ci(x, y, r, f) +
      ci(x, y, r - 2.4, 'none', 'stroke="#000000" stroke-opacity=".2" stroke-width="1.4"') +
      [-2, 2].map((d) => ci(x + d, y - 2, 1.2, thread) + ci(x + d, y + 2, 1.2, thread)).join('') +
      ci(x - 3.4, y - 4, 1.2, WHITE)
    const googly = (x: number, r: number, dx: number) =>
      ci(x, y, r, WHITE) + ci(x + dx, y + r * 0.34, r * 0.5, thread)
    const cross = (x: number) =>
      ln(`M${x - 5} ${y - 5}L${x + 5} ${y + 5}M${x + 5} ${y - 5}L${x - 5} ${y + 5}`, line, 3.6)
    const eyes = {
      buttons: () => button(a, felt, 8) + button(b, spare ? pop : felt, spare ? 6.6 : 8),
      googly: () => googly(a, 9.4, 2) + googly(b, 7.6, -1.6),
      stitch: () => both(cross),
      mismatch: () => button(a, felt, 8.4) + cross(b),
      pompom: () =>
        both(
          (x) =>
            ring(7, 7.2, x, y)
              .map((q) => ci(q[0], q[1], 3.4, lch(0.97, 0.012, 90)))
              .join('') +
            ci(x, y, 8, lch(0.97, 0.012, 90)) +
            ci(x + 1, y + 1, 4.2, thread),
        ),
      lashes: () =>
        both((x) =>
          ln(
            `M${x - 7} ${y}Q${x} ${y + 6} ${x + 7} ${y}M${x - 5} ${y + 3}L${x - 7} ${y + 7}M${x} ${y + 4}V${y + 9}M${x + 5} ${y + 3}L${x + 7} ${y + 7}`,
            line,
            2.8,
          ),
        ),
      sleepy: () =>
        both(
          (x) =>
            ci(x, y, 8.6, WHITE) +
            ci(x, y + 2.4, 4, thread) +
            path(`M${x - 9.6} ${y + 0.6}A9.6 9.6 0 0 1 ${x + 9.6} ${y + 0.6}Z`, U) +
            ln(`M${x - 9} ${y + 0.6}H${x + 9}`, thread, 2),
        ),
      cyclops: () =>
        ci(52, y - 2, 14, WHITE) +
        ci(54, y, 8, lch(0.66, 0.15, o + 20)) +
        ci(54, y, 4.4, thread) +
        ci(50.6, y - 4, 2.2, WHITE),
      hearts: () =>
        both((x) => heart(x, y, 1.1, pale || dark ? lch(0.62, 0.19, 15) : lch(0.95, 0.03, 15))),
      rings: () =>
        both(
          (x) => ci(x, y, 8.6, dark ? WHITE : thread) + ci(x, y, 5.8, pop) + ci(x, y, 2.8, thread),
        ),
      specs: () =>
        both(
          (x) =>
            ci(x, y, 9.4, WHITE, `stroke="${felt}" stroke-width="3.4"`) +
            ci(x + 1, y + 1, 3.6, thread),
        ) + ln(`M${a + 11} ${y}H${b - 11}`, felt, 3.4),
      stalks: () =>
        both(
          (x) =>
            ln(`M${x} ${y - 4}V${y - 22}`, sock, 7) +
            ci(x, y - 26, 8.6, WHITE) +
            ci(x + 1, y - 24, 4.2, thread),
        ),
    }[p.eyes]()

    const x = snout ? 58 : 50
    const inner = lch(0.3, 0.09, 15)
    const tongue = lch(0.7, 0.15, 15)
    const open = `M${x - 20} 58C${x - 10} 55 ${x + 10} 55 ${x + 20} 58C${x + 19} 71 ${x + 11} 77 ${x} 77C${x - 11} 77 ${x - 19} 71 ${x - 20} 58Z`
    const fold = (svg = '') => path(open, inner) + inside(open, ell(x, 76, 10, 6.4, tongue) + svg)
    const mouth = {
      fold: () => fold(),
      grin: () =>
        fold(
          box(x - 20, 52, 40, 9.4, 0, WHITE) +
            ln(`M${x - 9} 54V61M${x} 54V61M${x + 9} 54V61`, lch(0.86, 0.01, 80), 1),
        ),
      tooth: () => fold(box(x - 9, 53, 8, 10, 2, WHITE)),
      tongue: () =>
        fold() +
        path(`M${x - 6} 68H${x + 6}V82C${x + 6} 90 ${x - 6} 90 ${x - 6} 82Z`, tongue) +
        ln(`M${x} 70V81`, lch(0.58, 0.15, 15), 1.8),
      zip: () =>
        ln(`M${x - 18} 62H${x + 18}`, lch(0.3, 0.02, 260), 7) +
        ln(`M${x - 16} 62H${x + 16}`, lch(0.86, 0.03, 90), 4, 'stroke-dasharray="1.4 5"') +
        box(x + 14, 62, 6, 11, 3, lch(0.84, 0.13, 88)),
      smile: () => ln(`M${x - 15} 60Q${x} 75 ${x + 15} 60`, line, 3.8, 'stroke-dasharray="5 5.4"'),
      gasp: () => ell(x, 65, 7.4, 8.6, inner) + ell(x, 69.6, 4.8, 3.4, tongue),
      moustache: () =>
        path(
          `M${x} 59C${x - 5} 55 ${x - 11} 57 ${x - 14} 62C${x - 16} 65 ${x - 20} 64 ${x - 21} 61C${x - 23} 69 ${x - 8} 72 ${x} 65C${x + 8} 72 ${x + 23} 69 ${x + 21} 61C${x + 20} 64 ${x + 16} 65 ${x + 14} 62C${x + 11} 57 ${x + 5} 55 ${x} 59Z`,
          V,
        ) + ln(`M${x - 5} 73Q${x} 77 ${x + 5} 73`, line, 3),
    }[p.mouth]()
    const nose = {
      none: () => '',
      pompom: () => pom(x + 1, 51, 4.8, V, U),
      button: () =>
        ci(x + 1, 51, 4, pop) + ci(x - 0.4, 51, 0.9, thread) + ci(x + 2.4, 51, 0.9, thread),
      felt: () => path(`M${x - 4} 48.6H${x + 6}L${x + 1} 54.4Z`, V),
    }[p.nose]()
    const wear = {
      none: () => '',
      bowtie: () => path('M50 90L34 82V98ZM50 90L66 82V98Z', U) + ci(50, 90, 4, V),
      muffler: () =>
        ln('M22 87Q50 95 78 87', V, 9) + ln('M62 90V104', V, 9) + ln('M58 99H66', U, 2.4),
      badge: () => ci(63, 88, 6.4, lch(0.84, 0.15, 88)) + heart(63, 88.4, 0.44, inner),
    }[p.wear]()
    const inEar =
      p.form === 'eared'
        ? 'M23 28C19 20 20 14 22 13C26 14 30 18 32 21ZM77 28C81 20 80 14 78 13C74 14 70 18 68 21Z'
        : ''

    return {
      main: yarn,
      body: mo.g(
        'mh',
        behind +
          form(FORMS[p.form], yarn, knit) +
          (inEar && path(inEar, U)) +
          mouth +
          on +
          mo.g('mb', eyes) +
          nose +
          wear,
      ),
      css: mo.css([
        ['mb', 'blink', 5],
        ['mh', 'sway', 6, '50% 100%'],
      ]),
      picks: mo.on ? { motion: 'idle' } : {},
    }
  },
})
