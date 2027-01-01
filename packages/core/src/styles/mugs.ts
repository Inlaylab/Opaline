import type { Style } from '../create.ts'
import { contrast } from '../color.ts'
import { box, col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, ring } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  form: ['classic', 'bowl', 'latte', 'camp', 'teacup', 'espresso', 'glass', 'tumbler'],
  glaze: [
    'plain',
    'dip',
    'stripes',
    'dots',
    'terrazzo',
    'drip',
    'waves',
    'checks',
    'daisies',
    'hills',
  ],
  drink: ['coffee', 'latte', 'matcha', 'tea', 'cocoa', 'berry', 'golden', 'milk'],
  face: ['smile', 'grin', 'asleep', 'wide', 'wink', 'bars', 'wow', 'none'],
  /** What rises from the mug: its mood. */
  extra: ['none', 'steam', 'heart', 'zzz', 'spark'],
  scheme: ['cream', 'own', 'mate', 'deep', 'pale', 'terracotta'],
} as const
export type MugsOptions = FamilyOptions<typeof PARTS>

/** Each mug: outline, centre, rim height and width, handle and its weight, face height. */
type Form = { d: string; x: number; top: number; rx: number; grip: string; w: number; y: number }
const f = (d: string, x: number, top: number, rx: number, y: number, grip = '', w = 0): Form => ({
  d,
  x,
  top,
  rx,
  y,
  grip,
  w,
})
const FORMS: Record<(typeof PARTS.form)[number], Form> = {
  classic: /* @__PURE__ */ f(
    'M17 28H75V72C75 82 68 88 58 88H34C24 88 17 82 17 72Z',
    46,
    28,
    29,
    58,
    'M75 40H82C92 40 93 48 93 54C93 64 86 70 75 70',
    6.5,
  ),
  bowl: /* @__PURE__ */ f(
    'M11 36H79C79 68 68 86 45 86C22 86 11 68 11 36Z',
    45,
    36,
    34,
    60,
    'M78 42C92 38 96 50 90 58C86 64 78 66 72 66',
    6,
  ),
  latte: /* @__PURE__ */ f(
    'M25 27H71L67 84C66 88 63 90 59 90H37C33 90 30 88 29 84Z',
    48,
    27,
    23,
    61,
    'M70 40H77C86 40 86 50 85 55C84 64 77 68 68 68',
    5.5,
  ),
  camp: /* @__PURE__ */ f(
    'M17 30H75V80C75 84 73 86 69 86H23C19 86 17 84 17 80Z',
    46,
    30,
    29,
    59,
    'M75 38H84C90 38 91 42 91 46V64C91 69 89 72 84 72H75',
    5.5,
  ),
  teacup: /* @__PURE__ */ f(
    'M15 40H77C77 62 68 78 46 78C24 78 15 62 15 40Z',
    46,
    40,
    31,
    58,
    'M76 44C90 42 92 56 84 62C80 65 75 66 72 66',
    4.6,
  ),
  espresso: /* @__PURE__ */ f(
    'M26 42H68V70C68 78 62 84 54 84H40C32 84 26 78 26 70Z',
    47,
    42,
    21,
    62,
    'M68 50H73C81 50 81 56 81 59C81 66 76 70 68 70',
    5,
  ),
  glass: /* @__PURE__ */ f(
    'M26 16H72L68 86C68 89 66 90 63 90H35C32 90 30 89 30 86Z',
    49,
    16,
    23,
    56,
  ),
  tumbler: /* @__PURE__ */ f('M28 24H70L65 92H33Z', 49, 24, 21, 64),
}
/** Each drink, and the swirl or light on it. */
const DRINKS: Record<(typeof PARTS.drink)[number], readonly [Lch, Lch]> = {
  coffee: [
    [0.34, 0.06, 48],
    [0.5, 0.09, 55],
  ],
  latte: [
    [0.66, 0.08, 62],
    [0.94, 0.03, 80],
  ],
  matcha: [
    [0.72, 0.13, 122],
    [0.88, 0.09, 118],
  ],
  tea: [
    [0.62, 0.14, 56],
    [0.76, 0.14, 66],
  ],
  cocoa: [
    [0.42, 0.07, 40],
    [0.6, 0.08, 45],
  ],
  berry: [
    [0.58, 0.18, 5],
    [0.8, 0.1, 5],
  ],
  golden: [
    [0.8, 0.15, 85],
    [0.93, 0.07, 90],
  ],
  milk: [
    [0.96, 0.015, 85],
    [0.86, 0.06, 20],
  ],
}

/** Mugs: a face painted on with one brush, and steam that carries the mood. */
export const mugs: Style<MugsOptions> = /* @__PURE__ */ family({
  name: 'mugs',
  parts: PARTS,
  rare: { extra: 0.9 },
  palettes: PRESETS.characters,
  draw({ g, p, h, m, o, deep, tone, inside, form }) {
    // Chips of terrazzo: three draws each, always taken.
    const chips = Array.from({ length: 24 }, () => [g.next(), g.next(), g.next()] as const)
    const clay: Lch = (
      {
        cream: [0.95, 0.022, 85],
        own: [0.66, 0.14, h],
        mate: [0.68, 0.12, o],
        deep: [0.36, 0.08, o],
        pale: [0.88, 0.065, m],
        terracotta: [0.62, 0.12, 42],
      } satisfies Record<string, Lch>
    )[p.scheme]
    const pale = clay[0] > 0.8
    const second: Lch = pale ? [0.6, 0.15, h] : [0.95, 0.03, 88]
    const U = col(second)
    const V = col([0.81, 0.14, h + (pale ? 150 : 70)])
    const { d, x, top, rx, grip, w, y } = FORMS[p.form]
    const [drink, swirl] = DRINKS[p.drink].map(col) as [string, string]
    const glass = p.form === 'glass'
    const tumbler = p.form === 'tumbler'
    const shift = top - 28

    const glaze = {
      plain: () => '',
      dip: () => box(0, 72, 100, 40, 0, U),
      stripes: () => [top + 12, 74, 82].map((t, i) => box(0, t, 100, 5, 0, i % 2 ? V : U)).join(''),
      dots: () =>
        [22, 44, 70, 46, 24, 72, 38, 80, 54, 80, 68, 70, 32, 38, 60, 38, 20, 58, 74, 60]
          .map((q, i, a) => (i % 2 ? '' : ci(q, a[i + 1]! + shift * 0.4, 3.4, i % 4 ? V : U)))
          .join(''),
      terrazzo: () =>
        chips
          .map(([a, b, c], i) => {
            const cx = 12 + a * 68
            const cy = top + 10 + b * (78 - top)
            // The chips keep clear of the face.
            return Math.abs(cx - x) < 18 && Math.abs(cy - y) < 13
              ? ''
              : path(
                  'M-2.6 -2L2.6 -1L1.6 3L-3.4 2Z',
                  [U, V, lch(0.5, 0.1, h + 200)][i % 3]!,
                  `transform="translate(${cx} ${cy}) rotate(${Math.round(c * 360)})"`,
                )
          })
          .join(''),
      drip: () =>
        path(
          `M0 0H100V${top + 12}C92 ${top + 12} 92 ${top + 24} 84 ${top + 24}C77 ${top + 24} 78 ${top + 13} 70 ${top + 13}C62 ${top + 13} 62 ${top + 18} 54 ${top + 18}C46 ${top + 18} 46 ${top + 12} 38 ${top + 12}C30 ${top + 12} 31 ${top + 26} 24 ${top + 26}C16 ${top + 26} 16 ${top + 14} 0 ${top + 14}Z`,
          U,
        ),
      waves: () =>
        [73, 82]
          .map((t, i) => ln(`M6 ${t}Q16 ${t - 7} 26 ${t}T46 ${t}T66 ${t}T86 ${t}`, i ? V : U, 4.4))
          .join(''),
      checks: () =>
        path(
          Array.from(
            { length: 10 },
            (_, i) => `M${i * 18 - 90 + x} 73h9v9h-9ZM${i * 18 - 81 + x} 82h9v9h-9Z`,
          ).join(''),
          U,
        ),
      daisies: () =>
        [26, 76, 66, 76, 46, 82, 70, 44 + shift * 0.5]
          .map((q, i, a) =>
            i % 2
              ? ''
              : ring(5, 4, q, a[i + 1]!)
                  .map((t) => ci(t[0], t[1], 3, i === 2 ? V : U))
                  .join('') + ci(q, a[i + 1]!, 2.3, lch(0.86, 0.15, 90)),
          )
          .join(''),
      hills: () => ell(30, 92, 30, 20, V) + ell(70, 94, 28, 18, U),
    }[p.glaze]()

    // One brush, one ink: dark where it reads, else near-white.
    const dark = lch(0.18, 0.04, h)
    const ink = contrast(dark, glass ? drink : col(clay)) >= 4.5 ? dark : lch(0.96, 0.03, h)
    const a = x - 9.5
    const b = x + 9.5
    const both = (fn: (q: number) => string) => fn(a) + fn(b)
    const dot = (q: number) => ell(q, y, 2.5, 3.2, ink)
    const brush = (s: string) => ln(s, ink, 2.7)
    const face = {
      smile: () => both(dot) + brush(`M${x - 4} ${y + 5}Q${x} ${y + 8.6} ${x + 4} ${y + 5}`),
      grin: () =>
        both((q) => brush(`M${q - 4} ${y + 1}Q${q} ${y - 4.6} ${q + 4} ${y + 1}`)) +
        path(
          `M${x - 4.6} ${y + 4.4}H${x + 4.6}Q${x + 4} ${y + 10} ${x} ${y + 10}Q${x - 4} ${y + 10} ${x - 4.6} ${y + 4.4}Z`,
          ink,
        ),
      asleep: () =>
        both((q) => brush(`M${q - 4} ${y}Q${q} ${y + 4} ${q + 4} ${y}`)) +
        ell(x, y + 7.4, 2, 2.4, ink),
      wide: () =>
        both((q) => ci(q, y - 1, 3.6, 'none', `stroke="${ink}" stroke-width="2.5"`)) +
        brush(`M${x - 3} ${y + 7}H${x + 3}`),
      wink: () =>
        dot(a) +
        brush(`M${b - 4} ${y}H${b + 4}M${x - 4} ${y + 5}Q${x + 1} ${y + 9} ${x + 5} ${y + 4}`),
      bars: () =>
        both((q) => brush(`M${q} ${y - 3.4}V${y + 2.4}`)) +
        brush(
          `M${x - 5} ${y + 6.4}Q${x - 2.4} ${y + 9.4} ${x} ${y + 6.4}Q${x + 2.4} ${y + 9.4} ${x + 5} ${y + 6.4}`,
        ),
      wow: () => both(dot) + ell(x, y + 7, 2.8, 3.4, ink),
      none: () => '',
    }[p.face]()

    const air = deep ? lch(0.94, 0.03, h) : lch(0.5, 0.1, h)
    const s = top - 9
    // Nothing rises from a cold drink.
    const cold = glass || tumbler
    if (cold) p.extra = 'none'
    const mood = {
      none: () => '',
      steam: () =>
        ln(
          [-8, 8]
            .map(
              (q) => `M${x + q} ${s}Q${x + q - 5} ${s - 5} ${x + q} ${s - 10}T${x + q} ${s - 20}`,
            )
            .join(''),
          air,
          3,
        ),
      heart: () =>
        path(
          `M${x} ${s + 1}C${x - 16} ${s - 8} ${x - 7} ${s - 18} ${x} ${s - 10}C${x + 7} ${s - 18} ${x + 16} ${s - 8} ${x} ${s + 1}Z`,
          air,
        ),
      zzz: () =>
        ln(
          `M${x - 4} ${s - 6}H${x + 4}L${x - 4} ${s + 2}H${x + 4}M${x + 9} ${s - 15}H${x + 15}L${x + 9} ${s - 9}H${x + 15}`,
          air,
          2.6,
        ),
      spark: () =>
        ln(
          `M${x} ${s + 1}V${s - 9}M${x - 11} ${s + 2}L${x - 15} ${s - 6}M${x + 11} ${s + 2}L${x + 15} ${s - 6}`,
          air,
          3,
        ),
    }[p.extra]()
    const floor =
      p.form === 'teacup'
        ? ell(46, 84, 37, 6.4, lch(clay[0] - 0.08, clay[1], clay[2]))
        : ell(x + 4, 90, rx + 4, 4, lch(tone === 'pale' ? 0.82 : deep ? 0.36 : 0.72, 0.09, h))

    const surface =
      p.drink === 'latte' || p.drink === 'milk'
        ? path(
            `M${x} ${top + 4}C${x - 8} ${top} ${x - 4} ${top - 3} ${x} ${top - 0.4}C${x + 4} ${top - 3} ${x + 8} ${top} ${x} ${top + 4}Z`,
            swirl,
          )
        : p.drink === 'cocoa'
          ? box(x - 9, top - 3.6, 7, 5.6, 1.6, '#ffffff') +
            box(x + 1, top - 2.6, 7, 5.6, 1.6, lch(0.9, 0.05, 15))
          : ell(x - 3, top + 0.4, rx * 0.34, 1.5, swirl)
    const tag =
      p.drink === 'tea'
        ? ln(`M${x + rx - 9} ${top + 4}V${top + 15}`, lch(0.97, 0.01, 85), 1.6) +
          box(x + rx - 13, top + 15, 8.6, 9, 1.6, V)
        : ''
    const rim = tumbler
      ? form('M25 14H73V25H25Z', second) + box(42, 8, 14, 7, 2.6, U) + box(27.6, 42, 43, 9, 0, V)
      : ell(x, top, rx, 6.6, lch(clay[0] - 0.1, clay[1], clay[2])) +
        ell(x, top + 0.8, rx - 4, 4.6, drink) +
        surface +
        tag
    const mug = glass
      ? path(d, lch(0.97, 0.01, h)) +
        inside(
          d,
          box(0, 28, 100, 80, 0, drink) +
            box(0, 28, 100, 11, 0, swirl) +
            [33, 52].map((q, i) => box(q, 20 + i * 2, 10, 10, 2, lch(0.93, 0.02, h))).join('') +
            (p.glaze === 'plain' ? '' : `<g opacity=".9">${inside('M0 74H100V100H0Z', glaze)}</g>`),
        ) +
        ln('M58 34L68 2', V, 5) +
        ln('M33 42L35 78', '#ffffff', 3, 'stroke-opacity=".45"')
      : form(d, clay, glaze) + rim
    return {
      main: clay,
      body:
        floor +
        mood +
        (grip && ln(grip, lch(clay[0] - 0.06, clay[1] + 0.01, clay[2]), w)) +
        mug +
        (p.form === 'camp' ? ln('M19 84H73', lch(0.34, 0.06, m), 3) : '') +
        face,
    }
  },
})
