import type { Rendered, Style } from '../create.ts'
import { known } from '../parts/known.ts'
import { pk } from '../parts/kit.ts'
import {
  PALETTES,
  pickBase,
  PRESETS,
  type NativePalette,
  type PaletteName,
} from '../parts/palette.ts'
import {
  PERSONA,
  lineStroke as stroke,
  personaFace,
  pickPersona,
  SCHEMES,
  schemeColors,
  tiled,
  wall,
  type PersonaExpression,
  type PersonaMood,
  type PersonaShape,
  type Scheme,
} from '../parts/persona.ts'
import { num } from '../svg.ts'
import { lch } from './paint.ts'

export type DoodleNose = 'hook' | 'button' | 'line' | 'dot' | 'round' | 'curve' | 'wide'
export type DoodleExtra =
  | 'none'
  | 'glasses'
  | 'square'
  | 'freckles'
  | 'cheeks'
  | 'bandaid'
  | 'mole'
  | 'sweat'
  | 'sparkle'
  | 'monocle'
export type DoodleOptions = {
  nose?: DoodleNose
  extra?: DoodleExtra
  palette?: PaletteName
  /** The colour look. Default `natural`. */
  scheme?: Scheme
  mood?: PersonaMood
  expression?: PersonaExpression
  /** The tile. Default `square`; `none` draws the face alone, transparent. */
  shape?: PersonaShape
}

export const DOODLE_NOSES: readonly DoodleNose[] = [
  'hook',
  'button',
  'line',
  'dot',
  'round',
  'curve',
  'wide',
]
export const DOODLE_EXTRAS: readonly DoodleExtra[] = [
  'none',
  'glasses',
  'square',
  'freckles',
  'cheeks',
  'bandaid',
  'mole',
  'sweat',
  'sparkle',
  'monocle',
]
// `none` three times: about one doodle in four has no extra.
const EXTRA_DRAW: readonly DoodleExtra[] = ['none', 'none', ...DOODLE_EXTRAS]

/** Face-only line drawings with big, expressive features. */
export const doodle: Style<DoodleOptions> = {
  name: 'doodle',
  defaults: { palette: 'vivid', scheme: 'natural', shape: 'square' },
  options: {
    nose: DOODLE_NOSES,
    extra: DOODLE_EXTRAS,
    scheme: Object.keys(SCHEMES),
    // `mood` is left out: it filters `expression`, so it moves that pick by design.
    expression: Object.keys(PERSONA),
    palette: PRESETS.characters,
    shape: ['circle', 'squircle', 'square', 'none'],
  },
  native: Object.keys(PALETTES) as NativePalette[],
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    const scheme = known(SCHEMES, opts.scheme) ?? 'natural'
    const b = pickBase(rng, palette)
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('doodle')
    const nose = pk(g, opts.nose, DOODLE_NOSES)
    const drawnExtra = g.pick(EXTRA_DRAW)
    const extra = DOODLE_EXTRAS.includes(opts.extra!) ? opts.extra! : drawnExtra
    const tilt = g.float(-7, 7)
    const heavy = g.float(2.6, 3.4)
    const expression = pickPersona(g.fork('expr'), opts)
    const c0 = schemeColors(g.fork('colour'), scheme, b.h, 0, PALETTES[palette])
    // Doodle has no skin: catch-lights take the wall colour, and natural ink is a deep shade of the hue.
    const c =
      scheme === 'natural'
        ? { ...c0, ink: lch(0.28, 0.06, b.h), skin: c0.bg!, w: undefined, bw: undefined }
        : {
            ...c0,
            skin: c0.bg && c0.bg !== 'sunrise' ? c0.bg : c0.bg === 'sunrise' ? '#ffc2b8' : '#fff',
          }
    // Electric: the saturated hair colour becomes the ink, since a doodle has no hair to carry it.
    if (scheme === 'electric') c.ink = c.hair
    const defs: string[] = []

    const wallSvg = wall(c.bg, defs, id)

    const { ink } = c
    const s = 10
    const n = num
    const f = personaFace(expression, s, c, { blush: c.blush, browW: heavy })
    let face = f.cheeks + f.eyes
    face +=
      nose === 'hook'
        ? stroke('M0.6 1.4Q-2.4 6 1.2 6.4', ink, 1.6)
        : nose === 'button'
          ? stroke('M-1.8 5.6Q0 7 1.8 5.6', ink, 1.6)
          : nose === 'line'
            ? stroke('M0.4 1L-1.2 6L1.2 6', ink, 1.6)
            : nose === 'round'
              ? `<circle cx="0" cy="4.8" r="2" fill="none" stroke="${ink}" stroke-width="1.4"/>`
              : nose === 'curve'
                ? stroke('M-1 1Q2.8 4 -0.6 6.4', ink, 1.6)
                : nose === 'wide'
                  ? stroke('M-2.8 5.2Q-1.6 6.8 0 5.8Q1.6 6.8 2.8 5.2', ink, 1.6)
                  : `<circle cx="0" cy="5.4" r="1" fill="${ink}"/>`
    face += f.mouth
    if (extra === 'glasses' && !f.shades)
      face +=
        `<circle cx="${-s}" cy="0" r="6.4" fill="none" stroke="${ink}" stroke-width="1.6"/><circle cx="${s}" cy="0" r="6.4" fill="none" stroke="${ink}" stroke-width="1.6"/>` +
        stroke(`M${-s + 6.4} -0.4Q0 -2.2 ${s - 6.4} -0.4`, ink, 1.6) +
        stroke(`M${-s - 6.4} -1L${-s - 10} -2.6M${s + 6.4} -1L${s + 10} -2.6`, ink, 1.6)
    if (extra === 'square' && !f.shades)
      face +=
        `<rect x="${-s - 6.4}" y="-4.6" width="12.8" height="9.2" rx="2.4" fill="none" stroke="${ink}" stroke-width="1.8"/><rect x="${s - 6.4}" y="-4.6" width="12.8" height="9.2" rx="2.4" fill="none" stroke="${ink}" stroke-width="1.8"/>` +
        stroke(`M${-s + 6.4} -1.4L${s - 6.4} -1.4`, ink, 1.8)
    if (extra === 'freckles')
      for (const k of [-1, 1])
        for (const [dx, dy] of [
          [0, 0],
          [2.2, 1.2],
          [-1.6, 1.8],
          [1, 2.8],
        ] as const)
          face += `<circle cx="${n(k * (s + 1) + dx)}" cy="${n(6 + dy)}" r=".7" fill="${ink}"/>`
    if (extra === 'bandaid')
      face += `<g transform="rotate(-24 ${s + 3} 8)"><rect x="${s - 2}" y="6.2" width="10" height="3.8" rx="1.9" fill="#f2d3b3" stroke="${ink}" stroke-width=".9"/><path d="M${s + 1.6} 8.1h.01M${s + 4.4} 8.1h.01" stroke="${ink}" stroke-width="1" stroke-linecap="round"/></g>`
    if (extra === 'mole') face += `<circle cx="${s - 3}" cy="9.6" r=".9" fill="${ink}"/>`
    if (extra === 'sweat')
      face += `<path d="M${s + 9} -9Q${s + 6.6} -4.4 ${s + 9} -3.6Q${s + 11.4} -4.4 ${s + 9} -9Z" fill="#8fd3f4" stroke="${ink}" stroke-width=".9" stroke-linejoin="round"/>`
    if (extra === 'sparkle')
      face += stroke(
        [
          [-s - 8, -9, 2.4],
          [s + 9, -10, 2],
          [s + 12, -4, 1.4],
        ]
          .map(([x, y, r]) => `M${x! - r!} ${y}H${x! + r!}M${x} ${y! - r!}V${y! + r!}`)
          .join(''),
        ink,
        1.2,
      )
    if (extra === 'monocle' && !f.shades)
      face +=
        `<circle cx="${s}" cy="0" r="6.4" fill="none" stroke="${ink}" stroke-width="1.6"/>` +
        stroke(`M${s + 4.6} 4.4Q${s + 9} 12 ${s + 5} 18`, ink, 0.9)
    // Brush marks round the face, from their own fork so the picks above never move:
    // a tapered hair flick, an ear, and sometimes cheek hatching. `cheeks` is the hatching itself;
    // `none` keeps the face clear of it.
    const m = rng.fork('doodle-marks')
    const side = m.next() < 0.5 ? -1 : 1
    const flick = m.int(0, 2)
    const hatch =
      m.next() < 0.55 ? !['none', 'freckles', 'bandaid'].includes(extra) : extra === 'cheeks'
    // A crescent: thick in the middle, tapered at both ends, like one brush stroke.
    const brush = (
      x0: number,
      y0: number,
      cx: number,
      cy: number,
      x1: number,
      y1: number,
      w: number,
    ) =>
      `<path d="M${n(x0)} ${n(y0)}Q${n(cx)} ${n(cy)} ${n(x1)} ${n(y1)}Q${n(cx)} ${n(cy + w)} ${n(x0)} ${n(y0)}Z" fill="${ink}"/>`
    const k = side
    face +=
      flick === 0
        ? brush(-9 * k, -14, 0, -22, 9 * k, -18, 3.2)
        : flick === 1
          ? brush(-6 * k, -14.5, -2 * k, -21, 3 * k, -20, 2.4) +
            brush(1 * k, -14.5, 5 * k, -20, 10 * k, -18, 2.4)
          : stroke(
              `M${-2 * k} -14Q${-3 * k} -21 ${3 * k} -21Q${7 * k} -20 ${4.5 * k} -17`,
              ink,
              1.6,
            )
    // One ear, on the side away from the flick: an outward C with a small inner curl.
    face += stroke(
      `M${-18.8 * k} 2.4Q${-23.6 * k} 2.4 ${-22.4 * k} 6.8Q${-21.4 * k} 10.4 ${-18.6 * k} 10M${-19.6 * k} 5.2Q${-21 * k} 5.8 ${-19.8 * k} 7.6`,
      ink,
      1.5,
    )
    if (hatch)
      face += stroke(
        [-1, 1]
          .map((q) =>
            [0, 2.2, 4.4]
              .map((d) => `M${n(q * (s + 2) + d - 3)} 10L${n(q * (s + 2) + d - 1.8)} 7`)
              .join(''),
          )
          .join(''),
        ink,
        0.9,
      )
    const out = `<g transform="translate(50 46) rotate(${n(tilt)}) scale(2.05)">${face}</g>`

    const shape =
      opts.shape === 'none'
        ? 'none'
        : (known({ circle: 1, squircle: 1, square: 1 }, opts.shape) ?? 'square')
    const body = tiled(wallSvg, out, defs, id, shape, lch(0.95, 0.03, b.h))
    const picks: Record<string, unknown> = {
      palette,
      hue: Math.round(b.h),
      nose,
      extra,
      expression,
    }
    if (scheme !== 'natural') picks.scheme = scheme
    if (shape !== 'square') picks.shape = shape
    return { defs: defs.join(''), body, picks }
  },
}
