import type { Rendered, Style } from '../create.ts'
import {
  ci,
  clip,
  ell,
  f1,
  framed,
  lch,
  ln,
  p,
  pk,
  poly,
  shapeOf,
  SHAPE_NAMES,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type MoodExpression =
  | 'grin'
  | 'joy'
  | 'love'
  | 'starry'
  | 'shy'
  | 'kiss'
  | 'tongue'
  | 'silly'
  | 'dizzy'
  | 'wow'
  | 'buck'
  | 'puff'
  | 'yum'
  | 'wink'
  | 'smug'
  | 'cool'
  | 'side'
  | 'bored'
  | 'sulk'
  | 'sleepy'
  | 'meh'
/** How the face is drawn: outlined cartoon eyes, glossy kawaii eyes, or one fine line on a pale tile. */
export type MoodVariant = 'cartoon' | 'kawaii' | 'line'
export type MoodScheme =
  'yellow' | 'red' | 'purple' | 'green' | 'pink' | 'cyan' | 'orange' | 'teal' | 'lime' | 'blue'
export type MoodOptions = {
  expression?: MoodExpression
  variant?: MoodVariant
  scheme?: MoodScheme
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

type Spec = readonly [string, string, string, string, string?]
/** [left eye, right eye, mouth, brows, extra] */
const SPEC: Record<MoodExpression, Spec> = {
  grin: ['open', 'open', 'grin', 'arch'],
  joy: ['happy', 'happy', 'laugh', ''],
  love: ['heart', 'heart', 'smile', ''],
  starry: ['star', 'star', 'open', ''],
  shy: ['closed', 'closed', 'tiny', '', 'blush'],
  kiss: ['closed', 'closed', 'kiss', '', 'heart'],
  tongue: ['open', 'open', 'tongue', 'arch'],
  silly: ['squintL', 'squintR', 'tongue', ''],
  dizzy: ['spiral', 'spiral', 'wavy', ''],
  wow: ['wide', 'wide', 'o', 'up'],
  buck: ['open', 'open', 'buck', 'arch'],
  puff: ['up', 'up', 'raspberry', '', 'cheeks'],
  yum: ['happy', 'happy', 'lick', ''],
  wink: ['wink', 'open', 'smirk', 'one'],
  smug: ['half', 'half', 'smirk', 'one'],
  cool: ['shades', 'shades', 'smirk', ''],
  side: ['side', 'side', 'side', 'one'],
  bored: ['half', 'half', 'flat', ''],
  sulk: ['down', 'down', 'frown', 'worry'],
  sleepy: ['closed', 'closed', 'o', '', 'zzz'],
  meh: ['dots', 'dots', 'wavy', ''],
}
const COLS: Record<MoodScheme, readonly [number, number, number]> = {
  yellow: [0.86, 0.16, 92],
  red: [0.64, 0.19, 28],
  purple: [0.56, 0.16, 305],
  green: [0.7, 0.16, 145],
  pink: [0.68, 0.19, 0],
  cyan: [0.74, 0.12, 220],
  orange: [0.74, 0.16, 55],
  teal: [0.64, 0.11, 185],
  lime: [0.88, 0.17, 120],
  blue: [0.62, 0.14, 255],
}
export const MOOD_EXPRESSIONS = Object.keys(SPEC) as readonly MoodExpression[]
export const MOOD_VARIANTS: readonly MoodVariant[] = ['cartoon', 'kawaii', 'line']
export const MOOD_SCHEMES = Object.keys(COLS) as readonly MoodScheme[]

const heart = (x: number, y: number, k: number, c: string) =>
  p(
    `M${f1(x)} ${f1(y + 3.6 * k)}C${f1(x - 5.6 * k)} ${f1(y - 0.4 * k)} ${f1(x - 3.6 * k)} ${f1(y - 5 * k)} ${f1(x)} ${f1(y - 2 * k)}C${f1(x + 3.6 * k)} ${f1(y - 5 * k)} ${f1(x + 5.6 * k)} ${f1(y - 0.4 * k)} ${f1(x)} ${f1(y + 3.6 * k)}Z`,
    c,
  )
const spark = (x: number, y: number, r: number, c: string) =>
  p(
    `M${f1(x)} ${f1(y - r)}Q${f1(x + r * 0.18)} ${f1(y - r * 0.18)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * 0.18)} ${f1(y + r * 0.18)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * 0.18)} ${f1(y + r * 0.18)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * 0.18)} ${f1(y - r * 0.18)} ${f1(x)} ${f1(y - r)}Z`,
    c,
  )

/** One face that is all expression, straight on a pop-colour tile with no head shape. */
export const mood: Style<MoodOptions> = {
  name: 'mood',
  defaults: { shape: 'squircle' },
  options: {
    expression: MOOD_EXPRESSIONS,
    variant: MOOD_VARIANTS,
    scheme: MOOD_SCHEMES,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('mood')
    const expression = pk(g, opts.expression, MOOD_EXPRESSIONS)
    const drawnInk = g.pick(['cartoon', 'cartoon', 'kawaii', 'line'] as const)
    const variant = MOOD_VARIANTS.includes(opts.variant!) ? opts.variant! : drawnInk
    const scheme = pk(g, opts.scheme, MOOD_SCHEMES)
    const tilt = f1(g.float(-6, 6))
    const gap = g.float(-1.6, 1.6)
    const dy = g.float(-2, 2)
    const blushOn = g.next() < 0.4
    const [l, c, h] = COLS[scheme]
    const line = variant === 'line'
    const kaw = variant === 'kawaii'
    const cart = variant === 'cartoon'
    // The signature: the face sits on a chunky cut-paper card, a few straight scissor cuts,
    // pressed into a darker tile with a soft inner shadow under its top edge.
    const k = rng.fork('mood-cut')
    const n = k.int(9, 12)
    const a0 = k.float(0, 360)
    const card = poly(
      Array.from({ length: n }, (_, i) => {
        const a = ((a0 + ((i + k.float(-0.2, 0.2)) * 360) / n) * Math.PI) / 180
        const r = k.float(39, 43)
        return [50 + r * Math.cos(a), 53 + r * Math.sin(a) * 0.96] as const
      }),
    )
    const bg = line ? lch(0.86, 0.06, h) : lch(l - 0.13, c, h)
    const paper = line ? lch(0.97, 0.03, h) : lch(l, c, h)
    const ink = line ? lch(0.28, 0.07, h) : lch(0.18, 0.03, h)
    const TG = lch(0.66, 0.17, 15)
    const RD = lch(0.6, 0.21, 20)
    const W = '#fff'
    const [E1, E2, MO, BR, EX] = SPEC[expression]
    const ex0 = line ? 40 : kaw ? 35 : 37.5
    const ey = (kaw ? 50 : 44) + dy
    const xs = [ex0 - gap, 100 - ex0 + gap] as const
    const my = (kaw ? 63 : 66) + dy
    const sw = line ? 1.8 : kaw ? 2.6 : 2.8
    const S = (d: string, w = sw) => ln(d, ink, f1(w))
    const eye = (k: string, x: number, side: number): string => {
      const y = ey
      if (k === 'open' || k === 'up' || k === 'down' || k === 'side') {
        const lx = k === 'side' ? 3.2 : 0
        const ly = k === 'up' ? -3 : k === 'down' ? 2.6 : 0
        if (cart)
          return (
            ci(x, y, 9, W, `stroke="${ink}" stroke-width="2.2"`) +
            ci(x + lx, y + ly, 4.4, ink) +
            ci(x + lx - 1.5, y + ly - 1.6, 1.5, W)
          )
        if (kaw)
          return (
            ell(x + lx * 0.4, y + ly * 0.4, 6, 7, ink) +
            ci(x + lx * 0.4 - 2.2, y + ly * 0.4 - 2.6, 2.4, W) +
            ci(x + lx * 0.4 + 2.2, y + ly * 0.4 + 2.6, 1.1, W)
          )
        return ci(x + lx * 0.5, y + ly * 0.5, 2.8, ink)
      }
      if (k === 'wide') {
        if (cart)
          return ci(x, y, 10.5, W, `stroke="${ink}" stroke-width="2.2"`) + ci(x, y, 2.6, ink)
        if (kaw)
          return (
            ell(x, y, 6.6, 7.6, ink) + ci(x - 2.4, y - 2.8, 2.8, W) + ci(x + 2.4, y + 2.8, 1.3, W)
          )
        return ci(x, y, 4.6, 'none', `stroke="${ink}" stroke-width="${sw}"`) + ci(x, y, 1.4, ink)
      }
      if (k === 'dots') return ci(x, y + 1, line ? 2.2 : 2.8, ink)
      if (k === 'happy')
        return S(`M${f1(x - 6)} ${f1(y + 2)}Q${f1(x)} ${f1(y - 6)} ${f1(x + 6)} ${f1(y + 2)}`)
      if (k === 'closed')
        return S(`M${f1(x - 6)} ${f1(y - 1)}Q${f1(x)} ${f1(y + 5)} ${f1(x + 6)} ${f1(y - 1)}`)
      if (k === 'wink')
        return S(`M${f1(x - 6)} ${f1(y - 3)}L${f1(x + 5)} ${f1(y + 0.6)}L${f1(x - 6)} ${f1(y + 4)}`)
      if (k === 'squintL')
        return S(`M${f1(x - 5)} ${f1(y - 5)}L${f1(x + 4)} ${f1(y)}L${f1(x - 5)} ${f1(y + 5)}`)
      if (k === 'squintR')
        return S(`M${f1(x + 5)} ${f1(y - 5)}L${f1(x - 4)} ${f1(y)}L${f1(x + 5)} ${f1(y + 5)}`)
      if (k === 'spiral') {
        let d = ''
        for (let i = 0; i <= 28; i++) {
          const t = i / 28
          const a = t * Math.PI * 4 * side
          const r = 0.6 + 6.4 * t
          d += (i ? 'L' : 'M') + f1(x + r * Math.cos(a)) + ' ' + f1(y + r * Math.sin(a))
        }
        return S(d, sw * 0.75)
      }
      if (k === 'heart')
        return (
          heart(x, y + 1, kaw ? 1.25 : 1.55, RD) +
          ell(x - 3.4, y - 2.6, 1.6, 1.1, W, 'opacity=".8"')
        )
      if (k === 'star')
        return (
          ell(x, y, line ? 4.6 : 6.8, line ? 5 : 7.4, ink) +
          spark(x - 1.2, y - 1.4, line ? 2.8 : 3.8, W) +
          ci(x + 2.4, y + 3, 1, W)
        )
      // half
      if (cart)
        return (
          p(
            `M${f1(x - 9)} ${f1(y)}A9 9 0 0 0 ${f1(x + 9)} ${f1(y)}Z`,
            W,
            `stroke="${ink}" stroke-width="2.2"`,
          ) +
          ci(x + 2.6, y + 3.6, 3.4, ink) +
          S(`M${f1(x - 10)} ${f1(y)}H${f1(x + 10)}`)
        )
      if (kaw)
        return (
          p(`M${f1(x - 6.4)} ${f1(y)}A6.4 6.4 0 0 0 ${f1(x + 6.4)} ${f1(y)}Z`, ink) +
          S(`M${f1(x - 7.4)} ${f1(y)}H${f1(x + 7.4)}`) +
          ci(x - 1.8, y + 2.6, 1.3, W)
        )
      return S(`M${f1(x - 5)} ${f1(y)}H${f1(x + 5)}`) + ci(x + 1.6, y + 2.6, 2, ink)
    }
    let s = ''
    if (kaw || EX === 'blush' || (blushOn && cart))
      s += [0, 1]
        .map((i) =>
          ell(
            xs[i]! + (i ? 3 : -3),
            ey + (kaw ? 9 : 12),
            kaw ? 6 : 7,
            kaw ? 3.4 : 3.6,
            lch(0.74, 0.14, 12),
            'opacity=".6"',
          ),
        )
        .join('')
    const [x0, x1] = xs
    if (E1 === 'shades') {
      const y = ey - 4
      s +=
        p(
          `M${f1(x0 - 11)} ${f1(y)}H${f1(x0 + 10)}Q${f1(x0 + 10)} ${f1(y + 12)} ${f1(x0)} ${f1(y + 12)}Q${f1(x0 - 11)} ${f1(y + 12)} ${f1(x0 - 11)} ${f1(y)}Z` +
            `M${f1(x1 - 10)} ${f1(y)}H${f1(x1 + 11)}Q${f1(x1 + 11)} ${f1(y + 12)} ${f1(x1)} ${f1(y + 12)}Q${f1(x1 - 10)} ${f1(y + 12)} ${f1(x1 - 10)} ${f1(y)}Z`,
          ink,
        ) +
        S(`M${f1(x0 + 10)} ${f1(y + 1.4)}H${f1(x1 - 10)}`, 2.4) +
        ln(
          `M${f1(x0 - 6)} ${f1(y + 7)}L${f1(x0 - 2)} ${f1(y + 2.6)}M${f1(x1 - 5)} ${f1(y + 7)}L${f1(x1 - 1)} ${f1(y + 2.6)}`,
          W,
          1.4,
          'opacity=".7"',
        )
    } else s += eye(E1, x0, -1) + eye(E2, x1, 1)
    const bo = cart ? (E1 === 'wide' ? 14.5 : 13.5) : kaw ? 11.5 : 8
    const bw = sw * 0.8
    if (BR === 'arch' || BR === 'up')
      s += xs
        .map((x) =>
          S(
            `M${f1(x - 6)} ${f1(ey - bo - (BR === 'up' ? 3 : 0))}Q${f1(x)} ${f1(ey - bo - (BR === 'up' ? 7 : 4))} ${f1(x + 6)} ${f1(ey - bo - (BR === 'up' ? 3 : 0))}`,
            bw,
          ),
        )
        .join('')
    if (BR === 'one')
      s +=
        S(
          `M${f1(x0 - 6)} ${f1(ey - bo - 2)}Q${f1(x0)} ${f1(ey - bo - 7)} ${f1(x0 + 6)} ${f1(ey - bo - 2)}`,
          bw,
        ) + S(`M${f1(x1 - 6)} ${f1(ey - bo + 0.6)}H${f1(x1 + 6)}`, bw)
    if (BR === 'worry')
      s += S(
        `M${f1(x0 - 6)} ${f1(ey - bo + 1)}L${f1(x0 + 6)} ${f1(ey - bo - 3)}M${f1(x1 - 6)} ${f1(ey - bo - 3)}L${f1(x1 + 6)} ${f1(ey - bo + 1)}`,
        bw,
      )
    const km = cart ? 1 : kaw ? 0.62 : 0.82
    const ms = sw / km
    const M = (d: string, w = ms) => ln(d, ink, f1(w))
    const tg = `stroke="${ink}" stroke-width="${f1(ms * 0.55)}"`
    const mouth = (): string => {
      switch (MO) {
        case 'smile':
          return M('M-12 -2Q0 9 12 -2')
        case 'grin':
          return (
            p('M-14 -3Q0 1 14 -3Q12 12 0 12Q-12 12 -14 -3Z', ink) +
            p('M-12.6 -1.8Q0 1.8 12.6 -1.8L11.8 1.4Q0 4.8 -11.8 1.4Z', W) +
            ell(0, 8.4, 6, 2.6, TG)
          )
        case 'laugh':
          return p('M-15 -4Q0 0 15 -4Q14 15 0 15Q-14 15 -15 -4Z', ink) + ell(0, 10, 7, 3.6, TG)
        case 'open':
          return p('M-8 -2Q0 0 8 -2Q7 8 0 8Q-7 8 -8 -2Z', ink) + ell(0, 5, 4, 1.9, TG)
        case 'tiny':
          return kaw ? M('M-6 -1Q-3 3 0 0Q3 3 6 -1') : M('M-4 0Q0 4 4 0')
        case 'kiss':
          return M('M-2 -6Q5 -5 1 -1Q5 3 -2 4')
        case 'tongue':
          return (
            M('M-13 -2Q0 7 13 -2') +
            p('M-5 2V8.6A5 5 0 0 0 5 8.6V2Z', TG, tg) +
            ln('M0 3V7.6', lch(0.5, 0.15, 15), f1(ms * 0.4))
          )
        case 'buck':
          return (
            p('M-12 -2Q0 2 12 -2Q11 9 0 9Q-11 9 -12 -2Z', ink) +
            p(
              'M-4.6 -.4H-.4V5Q-.4 6 -1.4 6H-3.6Q-4.6 6 -4.6 5ZM.4 -.4H4.6V5Q4.6 6 3.6 6H1.4Q.4 6 .4 5Z',
              W,
            )
          )
        case 'raspberry':
          return p('M-5.5 -.6Q-5.5 9 0 9Q5.5 9 5.5 -.6Z', TG, tg) + M('M-9 0Q0 -3 9 0')
        case 'lick':
          return M('M-12 -2Q0 8 12 -2') + p('M5 2Q12 -1 12.5 5Q11 10 6 6.5Z', TG, tg)
        case 'smirk':
          return M('M-9 3Q2 6 11 -3') + M('M10 -5.5L12.6 -1.4', ms * 0.6)
        case 'side':
          return M('M-8 3Q0 4 9 0')
        case 'flat':
          return M('M-7 2H7')
        case 'frown':
          return M('M-7 4Q0 -2 7 4')
        case 'wavy':
          return M('M-10 1Q-7.5 -2 -5 1T0 1T5 1T10 1')
        default:
          return ell(0, 2, 4, 5, ink)
      }
    }
    s += `<g transform="translate(50 ${f1(my)}) scale(${km})">${mouth()}</g>`
    if (EX === 'cheeks')
      s += S(
        `M${f1(x0 - 9)} ${f1(my - 11)}Q${f1(x0 - 15)} ${f1(my - 4)} ${f1(x0 - 9)} ${f1(my + 3)}M${f1(x1 + 9)} ${f1(my - 11)}Q${f1(x1 + 15)} ${f1(my - 4)} ${f1(x1 + 9)} ${f1(my + 3)}`,
        sw * 0.7,
      )
    if (EX === 'heart') s += heart(66, my - 8, 0.9, RD)
    if (EX === 'zzz') s += ln('M70 16H77L70 23H77M80 8H85L80 13H85', ink, line ? 1.4 : 1.8)
    const shade = lch(0.2, 0.06, h)
    const cut =
      p(card, shade, 'opacity=".22" transform="translate(1 2)"') +
      p(card, paper) +
      // The clip sits outside the shift, so the shadow moves and the card's edge does not.
      `<g clip-path="url(#${id('cut')})"><g fill="none" stroke="${shade}" transform="translate(0 2.6)">` +
      p(card, 'none', 'stroke-width="9" opacity=".08"') +
      p(card, 'none', 'stroke-width="4" opacity=".12"') +
      '</g></g>'
    return framed(
      id,
      shapeOf(opts.shape),
      bg,
      [clip(id('cut'), card)],
      `${cut}<g transform="rotate(${tilt} 50 54)">${s}</g>`,
      {
        expression,
        variant,
        scheme,
      },
    )
  },
}
