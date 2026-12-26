import type { Rendered, Style } from '../create.ts'
import { circle, ellipse, line, mirror, path, tidy } from '../parts/draw.ts'
import { drawOr, known } from '../parts/known.ts'
import { motion, MOTIONS, type Anim, type Motion } from '../parts/motion.ts'
import { pickBase, PRESETS, type PaletteName } from '../parts/palette.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { heartD, linear, radial, rr, starD, stop } from '../parts/shapes.ts'
import { SHAPES } from '../parts/tile.ts'
import { lch } from './paint.ts'

export type AutomataHead =
  | 'capsule'
  | 'round'
  | 'square'
  | 'dome'
  | 'tv'
  | 'pebble'
  | 'hex'
  | 'bubble'
  | 'helmet'
  | 'catear'
  | 'tall'
  | 'trapezoid'
  | 'drum'
  | 'oval'
  | 'bell'
  | 'octagon'
  | 'flat'
  | 'tri'
  | 'bulb'
  | 'cloud'
export type AutomataEyes =
  | 'pill'
  | 'dot'
  | 'ring'
  | 'arc'
  | 'line'
  | 'slit'
  | 'square'
  | 'visor'
  | 'toy'
  | 'heart'
  | 'scanner'
  | 'star'
  | 'wide'
  | 'half'
  | 'diamond'
  | 'pixel'
  | 'plus'
  | 'caret'
export type AutomataMouth =
  | 'smile'
  | 'open'
  | 'line'
  | 'grin'
  | 'wave'
  | 'cat'
  | 'grille'
  | 'zigzag'
  | 'ring'
  | 'smirk'
  | 'wide'
  | 'none'
export type AutomataAntenna =
  | 'rod'
  | 'twin'
  | 'coil'
  | 'fin'
  | 'loop'
  | 'bulb'
  | 'dish'
  | 'star'
  | 'prong'
  | 'sprout'
  | 'horns'
  | 'none'
export type AutomataEars =
  'disc' | 'cup' | 'bolt' | 'fin' | 'headset' | 'bar' | 'gear' | 'lamp' | 'wing' | 'ring' | 'none'
export type AutomataBody = 'none' | 'bust' | 'arms'
/** What the agent is doing: changes only the colour of the face and the status lamp. */
export type AutomataState = 'idle' | 'thinking' | 'working' | 'done' | 'alert' | 'offline'
export type AutomataTone = 'friendly' | 'pro'
export type AutomataMaterial = 'gloss' | 'metal' | 'matte'
export type AutomataOptions = {
  head?: AutomataHead
  eyes?: AutomataEyes
  mouth?: AutomataMouth
  antenna?: AutomataAntenna
  ears?: AutomataEars
  body?: AutomataBody
  state?: AutomataState
  /** `friendly` is bright and toylike; `pro` is calm metal. Sets which eyes, mouths and materials can come up. */
  tone?: AutomataTone
  material?: AutomataMaterial
  palette?: PaletteName
  shape?: PersonaShape
  /** `idle`: a slow blink and a small movement that fits the `state`. Off under reduced motion. */
  motion?: Motion
}

/** `s` is the screen: x, y, width, height, radius. `t` is the top edge, where the antenna sits. */
type Head = {
  d: string
  s: [number, number, number, number, number]
  t: number
  tv?: 1
  join?: 1
  drum?: 1
}
const HEADS: Record<AutomataHead, Head> = {
  capsule: { d: rr(12, 22, 76, 62, 31), s: [20, 32, 60, 40, 20], t: 22 },
  round: { d: 'M50 14A38 38 0 1 1 50 90A38 38 0 1 1 50 14Z', s: [22, 34, 56, 36, 18], t: 14 },
  square: { d: rr(13, 19, 74, 68, 15), s: [20, 28, 60, 46, 10], t: 19 },
  dome: {
    d: 'M11 72C11 36 27 17 50 17C73 17 89 36 89 72Q89 86 75 86H25Q11 86 11 72Z',
    s: [19, 40, 62, 34, 15],
    t: 17,
  },
  tv: { d: rr(9, 25, 82, 60, 13), s: [16, 32, 56, 46, 9], t: 25, tv: 1 },
  pebble: {
    d: 'M50 18C77 18 90 34 90 54C90 75 75 88 50 88C25 88 10 75 10 54C10 34 23 18 50 18Z',
    s: [20, 34, 60, 38, 19],
    t: 18,
  },
  hex: { d: 'M50 13L84 32V72L50 91L16 72V32Z', s: [24, 36, 52, 32, 12], t: 13, join: 1 },
  bubble: {
    d: 'M38 20H62C78 20 88 30 88 46V52C88 68 78 78 62 78H40L24 90L28 75.6C17.6 71.6 12 63 12 52V46C12 30 22 20 38 20Z',
    s: [21, 30, 58, 38, 17],
    t: 20,
  },
  helmet: {
    d: 'M50 12C73 12 88 28 88 52V70Q88 86 72 86H28Q12 86 12 70V52C12 28 27 12 50 12Z',
    s: [16, 36, 68, 28, 14],
    t: 12,
  },
  catear: {
    d: 'M20 40L17 13L37 25.6C41 24.4 45.4 24 50 24C54.6 24 59 24.4 63 25.6L83 13L80 40C85.6 47 88 55 88 62C88 80 72 90 50 90C28 90 12 80 12 62C12 55 14.4 47 20 40Z',
    s: [22, 42, 56, 32, 16],
    t: 24,
  },
  tall: { d: rr(22, 9, 56, 82, 15), s: [28, 22, 44, 48, 11], t: 9 },
  trapezoid: {
    d: 'M10 22Q10 16 16 16H84Q90 16 90 22L80 82Q79 88 73 88H27Q21 88 20 82Z',
    s: [20, 28, 60, 40, 10],
    t: 16,
  },
  drum: {
    d: 'M14 28C14 20 31 15 50 15C69 15 86 20 86 28V76C86 84 69 89 50 89C31 89 14 84 14 76Z',
    s: [22, 38, 56, 34, 16],
    t: 15,
    drum: 1,
  },
  oval: { d: 'M50 22A40 32 0 1 1 50 86A40 32 0 1 1 50 22Z', s: [20, 36, 60, 34, 17], t: 22 },
  bell: {
    d: 'M24 20Q25 15 30 15H70Q75 15 76 20L88 80Q89 87 82 87H18Q11 87 12 80Z',
    s: [21, 36, 58, 38, 12],
    t: 15,
  },
  octagon: { d: 'M36 14H64L86 36V68L64 90H36L14 68V36Z', s: [24, 36, 52, 34, 12], t: 14, join: 1 },
  flat: { d: rr(8, 30, 84, 50, 16), s: [15, 38, 70, 32, 12], t: 30 },
  tri: {
    d: 'M50 12Q55 12 58 17L90 76Q93 86 82 86H18Q7 86 10 76L42 17Q45 12 50 12Z',
    s: [26, 48, 48, 28, 12],
    t: 12,
  },
  bulb: {
    d: 'M50 12C71 12 86 27 86 46C86 60 78 68 72 74V84Q72 88 68 88H32Q28 88 28 84V74C22 68 14 60 14 46C14 27 29 12 50 12Z',
    s: [22, 30, 56, 34, 17],
    t: 12,
  },
  cloud: {
    d: 'M30 86C17 86 10 77 12 67C8 60 10 48 20 45C20 30 32 22 44 25C50 16 66 16 72 27C84 28 90 40 87 50C92 58 90 72 80 76C78 83 72 86 66 86Z',
    s: [22, 40, 56, 32, 15],
    t: 20,
  },
}
export const AUTOMATA_HEADS = Object.keys(HEADS) as AutomataHead[]
const FRIENDLY_EYES: AutomataEyes[] = [
  'pill',
  'dot',
  'ring',
  'arc',
  'square',
  'toy',
  'heart',
  'star',
  'wide',
  'diamond',
  'pixel',
  'caret',
]
const PRO_EYES: AutomataEyes[] = ['line', 'slit', 'visor', 'dot', 'ring', 'scanner', 'half', 'plus']
export const AUTOMATA_EYES: readonly AutomataEyes[] = [
  'pill',
  'dot',
  'ring',
  'arc',
  'line',
  'slit',
  'square',
  'visor',
  'toy',
  'heart',
  'scanner',
  'star',
  'wide',
  'half',
  'diamond',
  'pixel',
  'plus',
  'caret',
]
export const AUTOMATA_MOUTHS: readonly AutomataMouth[] = [
  'smile',
  'open',
  'line',
  'grin',
  'wave',
  'cat',
  'grille',
  'zigzag',
  'ring',
  'smirk',
  'wide',
  'none',
]
export const AUTOMATA_ANTENNAS: readonly AutomataAntenna[] = [
  'rod',
  'twin',
  'coil',
  'fin',
  'loop',
  'bulb',
  'dish',
  'star',
  'prong',
  'sprout',
  'horns',
  'none',
]
export const AUTOMATA_EARS: readonly AutomataEars[] = [
  'disc',
  'cup',
  'bolt',
  'fin',
  'headset',
  'bar',
  'gear',
  'lamp',
  'wing',
  'ring',
  'none',
]
export const AUTOMATA_BODIES: readonly AutomataBody[] = ['none', 'bust', 'arms']
export const AUTOMATA_STATES: Record<AutomataState, [number, number, number] | null> = {
  idle: null,
  thinking: [0.82, 0.15, 85],
  working: [0.72, 0.14, 240],
  done: [0.76, 0.17, 150],
  alert: [0.66, 0.2, 25],
  offline: [0.6, 0, 0],
}
export const AUTOMATA_TONES: readonly AutomataTone[] = ['friendly', 'pro']
export const AUTOMATA_MATERIALS: readonly AutomataMaterial[] = ['gloss', 'metal', 'matte']

function eye(k: AutomataEyes, x: number, y: number, s: number, c: string, ball = '#fff'): string {
  const sw = `stroke="${c}" stroke-width="${2.6 * s}" stroke-linecap="round" fill="none"`
  const rect = (rx: number, ry: number, w: number, h: number, r: number, extra = '') =>
    `<rect x="${rx}" y="${ry}" width="${w}" height="${h}" rx="${r}" fill="${c}"${extra}/>`
  switch (k) {
    case 'pill':
      return rect(x - 3 * s, y - 5.4 * s, 6 * s, 10.8 * s, 3 * s)
    case 'dot':
      return circle(x, y, 3.8 * s, c)
    case 'ring':
      return circle(x, y, 3.6 * s, 'none', `stroke="${c}" stroke-width="${2.4 * s}"`)
    case 'arc':
      return `<path d="M${x - 4.6 * s} ${y + 1.8 * s}Q${x} ${y - 5 * s} ${x + 4.6 * s} ${y + 1.8 * s}" ${sw}/>`
    case 'line':
      return rect(x - 5 * s, y - 1.4 * s, 10 * s, 2.8 * s, 1.4 * s)
    case 'slit':
      return rect(
        x - 5.2 * s,
        y - 2.2 * s,
        10.4 * s,
        4.4 * s,
        2.2 * s,
        ` transform="rotate(${x < 50 ? 7 : -7} ${x} ${y})"`,
      )
    case 'square':
      return rect(x - 3.6 * s, y - 3.6 * s, 7.2 * s, 7.2 * s, 1.6 * s)
    case 'toy':
      return (
        circle(x, y, 5.6 * s, ball) +
        circle(x + 0.5 * s, y + 0.7 * s, 3.5 * s, '#16141c') +
        circle(x + 1.9 * s, y - 0.9 * s, 1.3 * s, '#fff') +
        circle(x - 0.7 * s, y + 2.4 * s, 0.6 * s, '#fff', 'opacity=".8"')
      )
    case 'heart':
      return path(heartD(x, y, 4.2 * s), c)
    case 'star':
      return path(starD(x, y, 5 * s, 0.45), c)
    case 'wide':
      return circle(x, y, 5.4 * s, c, 'opacity=".35"') + circle(x, y, 2.6 * s, c)
    case 'half':
      return path(
        `M${x - 4.6 * s} ${y + 1.6 * s}A${4.6 * s} ${4.6 * s} 0 0 1 ${x + 4.6 * s} ${y + 1.6 * s}Z`,
        c,
      )
    case 'diamond':
      return path(`M${x} ${y - 5 * s}L${x + 4 * s} ${y}L${x} ${y + 5 * s}L${x - 4 * s} ${y}Z`, c)
    case 'pixel':
      return [-1, 1]
        .flatMap((i) =>
          [-1, 1].map((j) =>
            rect(x + (i < 0 ? -3.4 : 0.4) * s, y + (j < 0 ? -3.4 : 0.4) * s, 3 * s, 3 * s, 0.5 * s),
          ),
        )
        .join('')
    case 'plus':
      return `<path d="M${x - 3.6 * s} ${y}H${x + 3.6 * s}M${x} ${y - 3.6 * s}V${y + 3.6 * s}" ${sw}/>`
    case 'caret':
      return `<path d="M${x - 4 * s} ${y + 2 * s}L${x} ${y - 2.6 * s}L${x + 4 * s} ${y + 2 * s}" ${sw} stroke-linejoin="round"/>`
    default:
      // visor and scanner span both eyes and are drawn by the caller.
      return ''
  }
}

// The seed draws from the tone's own set; an asked value may come from any set.
const or = <T>(all: readonly T[], asked: unknown, drawn: T): T =>
  all.includes(asked as T) ? (asked as T) : drawn

/** Robots and AI agents, with a `state` for what the agent is doing. */
export const automata: Style<AutomataOptions> = {
  name: 'automata',
  defaults: { shape: 'squircle', motion: 'none' },
  options: {
    head: AUTOMATA_HEADS,
    eyes: AUTOMATA_EYES,
    mouth: AUTOMATA_MOUTHS,
    antenna: AUTOMATA_ANTENNAS,
    ears: AUTOMATA_EARS,
    body: AUTOMATA_BODIES,
    state: Object.keys(AUTOMATA_STATES),
    tone: AUTOMATA_TONES,
    material: AUTOMATA_MATERIALS,
    palette: PRESETS.characters,
    shape: [...Object.keys(SHAPES), 'none'],
    motion: MOTIONS,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('automata')
    const h = pickBase(rng, 'vivid').h
    const tone = drawOr(g, opts.tone, AUTOMATA_TONES)
    const fr = tone === 'friendly'
    const head = drawOr(g, opts.head, AUTOMATA_HEADS)
    const eyes = or(AUTOMATA_EYES, opts.eyes, g.pick(fr ? FRIENDLY_EYES : PRO_EYES))
    const ant = drawOr(g, opts.antenna, AUTOMATA_ANTENNAS)
    const ears = drawOr(g, opts.ears, AUTOMATA_EARS)
    const mat = or(
      AUTOMATA_MATERIALS,
      opts.material,
      g.pick<AutomataMaterial>(fr ? ['gloss', 'gloss', 'matte'] : ['metal', 'matte', 'gloss']),
    )
    const mouth = or(
      AUTOMATA_MOUTHS,
      opts.mouth,
      g.pick<AutomataMouth>(
        fr
          ? ['smile', 'smile', 'open', 'grin', 'cat', 'wide', 'ring', 'smirk', 'none']
          : ['line', 'wave', 'grille', 'zigzag', 'none', 'none'],
      ),
    )
    const gh = g.pick([195, 160, 85, 320, 270])
    const bodyK = drawOr<AutomataBody>(g, opts.body, ['none', 'none', 'bust', 'arms'])
    const state = known(AUTOMATA_STATES, opts.state) ?? 'idle'

    const H = HEADS[head]
    const base: [number, number, number] = fr
      ? [mat === 'matte' ? 0.84 : 0.8, 0.12, h]
      : mat === 'metal'
        ? [0.82, 0.028, h]
        : // Olive and brown greys read muddy, so those hues turn to a clean slate.
          [mat === 'matte' ? 0.6 : 0.52, 0.045, h > 50 && h < 170 ? h + 110 : h]
    const L = (d: number, cm = 1) => lch(base[0] + d, base[1] * cm, base[2])
    const acc = fr ? lch(0.62, 0.15, h + 35) : lch(0.72, 0.13, h)
    const sc = AUTOMATA_STATES[state]
    // Saturated glow in a seeded hue for both tones, so faces still differ at 32px.
    let glow = fr ? lch(0.86, 0.17, gh) : lch(0.86, 0.15, gh)
    if (sc) glow = lch(sc[0] + 0.1, sc[1], sc[2])
    if (state === 'offline') glow = lch(0.62, 0.01, h)
    const lamp = sc ? lch(sc[0], sc[1], sc[2]) : glow
    const grad =
      mat === 'metal'
        ? linear(
            id('as'),
            1,
            0.3,
            stop(0, L(-0.12)) +
              stop(0.28, L(0.1)) +
              stop(0.5, L(-0.05)) +
              stop(0.78, L(0.08)) +
              stop(1, L(-0.14)),
          )
        : radial(
            id('as'),
            0.34,
            0.26,
            0.85,
            stop(0, L(mat === 'matte' ? 0.03 : 0.1)) + stop(0.55, L(0)) + stop(1, L(-0.15)),
          )
    const [sx, sy, sw, sh, sr] = H.s
    const cx = sx + sw / 2
    const ey = sy + sh * 0.44
    const k = sh / 27
    const dx = sw * 0.22
    const defs = [
      grad +
        linear(id('ascr'), 0, 1, stop(0, lch(0.26, 0.03, h)) + stop(1, lch(0.14, 0.025, h))) +
        radial(id('ag'), 0.5, 0.5, 0.5, stop(0, glow, 0.6) + stop(1, glow, 0)) +
        radial(id('al'), 0.5, 0.5, 0.5, stop(0, lamp, 0.9) + stop(1, lamp, 0)),
    ]
    const T = H.t
    const shell = `url(#${id('as')})`
    const tip = (x: number, y: number, r: number) =>
      circle(x, y, r * 2.2, `url(#${id('al')})`) +
      circle(x, y, r, lamp) +
      circle(x - r * 0.35, y - r * 0.35, r * 0.35, '#fff', 'opacity=".7"')
    const antenna: Record<AutomataAntenna, () => string> = {
      rod: () => line(`M50 ${T + 3}V${T - 8}`, acc, 3) + tip(50, T - 11, 3.8),
      twin: () =>
        line(`M43 ${T + 4}L36 ${T - 7}`, acc, 2.8) +
        tip(35.5, T - 9, 3.2) +
        line(`M57 ${T + 4}L64 ${T - 7}`, acc, 2.8) +
        tip(64.5, T - 9, 3.2),
      coil: () =>
        line(`M50 ${T + 3}l3.4 -2.6l-6.8 -2.6l6.8 -2.6l-6.8 -2.6l3.4 -2`, acc, 2.2) +
        tip(50, T - 13, 3.4),
      fin: () =>
        path(
          `M42 ${T + 4}C42 ${T - 9} 51 ${T - 15} 59 ${T - 14}C57 ${T - 6} 58 ${T - 1} 59.5 ${T + 4}Z`,
          acc,
        ) + tip(58, T - 13, 2.6),
      loop: () =>
        line(`M50 ${T + 3}V${T - 4}`, acc, 2.6) +
        circle(50, T - 9.5, 5.2, 'none', `stroke="${acc}" stroke-width="2.8"`) +
        tip(50, T - 9.5, 2.2),
      bulb: () =>
        path(rr(46, T - 5, 8, 8, 2), acc) +
        circle(50, T - 10, 6.4, `url(#${id('al')})`) +
        circle(50, T - 10, 4.6, lamp, 'opacity=".9"') +
        circle(48.4, T - 11.6, 1.4, '#fff', 'opacity=".8"'),
      dish: () =>
        line(`M50 ${T + 3}V${T - 5}`, acc, 2.4) +
        path(`M40 ${T - 12}Q50 ${T - 2} 60 ${T - 12}Q50 ${T - 7} 40 ${T - 12}Z`, acc) +
        tip(50, T - 10, 1.8),
      star: () =>
        line(`M50 ${T + 3}V${T - 7}`, acc, 2.6) +
        circle(50, T - 12, 7, `url(#${id('al')})`) +
        path(starD(50, T - 12, 6, 0.45), lamp),
      prong: () =>
        line(`M40 ${T + 4}V${T - 4}M50 ${T + 3}V${T - 8}M60 ${T + 4}V${T - 4}`, acc, 2.6) +
        tip(40, T - 6, 2) +
        tip(50, T - 10, 2.4) +
        tip(60, T - 6, 2),
      sprout: () =>
        line(`M50 ${T + 3}Q49 ${T - 4} 50 ${T - 8}`, acc, 2.4) +
        path(
          `M50 ${T - 7}Q42 ${T - 16} 35 ${T - 11}Q42 ${T - 4} 50 ${T - 7}Z`,
          lch(0.72, 0.15, 145),
        ) +
        path(
          `M50 ${T - 8}Q57 ${T - 18} 65 ${T - 14}Q59 ${T - 5} 50 ${T - 8}Z`,
          lch(0.66, 0.15, 150),
        ),
      horns: () =>
        path(`M36 ${T + 5}Q30 ${T - 4} 33 ${T - 10}Q38 ${T - 4} 43 ${T + 3}Z`, acc) +
        path(`M64 ${T + 5}Q70 ${T - 4} 67 ${T - 10}Q62 ${T - 4} 57 ${T + 3}Z`, acc),
      none: () => '',
    }
    // How far each antenna reaches above the head top `T`.
    const reach: Record<AutomataAntenna, number> = {
      rod: 14.8,
      twin: 12.2,
      coil: 16.4,
      fin: 15.6,
      loop: 16.1,
      bulb: 14.6,
      dish: 12,
      star: 18,
      prong: 12.4,
      sprout: 15,
      horns: 10,
      none: 0,
    }
    const l = 50 - (head === 'tv' ? 41 : head === 'hex' ? 34 : head === 'tall' ? 28 : 38)
    const ex = ey
    const ear: Record<AutomataEars, () => string> = {
      disc: () =>
        path(rr(l - 6, ex - 10, 10, 20, 4.5), acc) +
        path(rr(l - 4, ex - 6, 3, 12, 1.5), '#fff', 'opacity=".3"'),
      cup: () => path(`M${l + 2} ${ex - 11}A11 11 0 0 0 ${l + 2} ${ex + 11}Z`, acc),
      bolt: () => circle(l - 1, ex, 6.2, acc) + circle(l - 1, ex, 2.6, L(-0.2)),
      fin: () =>
        path(
          `M${l + 2} ${ex - 9}L${l - 8} ${ex - 3}Q${l - 10} ${ex} ${l - 8} ${ex + 3}L${l + 2} ${ex + 9}Z`,
          acc,
        ),
      headset: () =>
        path(rr(l - 7, ex - 9, 11, 18, 5.5), acc) +
        line(`M${l - 3} ${ex + 7}Q${l - 3} ${ex + 18} ${l + 12} ${ex + 19}`, acc, 2) +
        circle(l + 13, ex + 19, 2.4, acc),
      bar: () =>
        path(rr(l - 4, ex - 13, 7, 26, 3.5), acc) +
        [-6, 0, 6].map((d) => path(rr(l - 2.4, ex + d - 1, 3.8, 2, 1), L(-0.25))).join(''),
      gear: () =>
        path(
          'M' +
            // A cog with eight flat-topped teeth, never a pointed star.
            Array.from({ length: 32 }, (_, i) => {
              const a = (Math.floor(i / 4) * Math.PI) / 4 + [-0.32, -0.2, 0.2, 0.32][i % 4]!
              const r = i % 4 === 0 || i % 4 === 3 ? 6.4 : 8.6
              return `${(l - 1 + r * Math.cos(a)).toFixed(1)} ${(ex + r * Math.sin(a)).toFixed(1)}`
            }).join('L') +
            'Z',
          acc,
          `stroke="${acc}" stroke-width="1.6" stroke-linejoin="round"`,
        ) + circle(l - 1, ex, 2.8, L(-0.2)),
      lamp: () =>
        path(rr(l - 3, ex - 4, 6, 8, 2), acc) +
        circle(l - 4, ex, 6.4, `url(#${id('al')})`) +
        circle(l - 4, ex, 3.4, lamp),
      wing: () =>
        path(
          `M${l + 2} ${ex - 4}L${l - 10} ${ex - 14}Q${l - 13} ${ex - 2} ${l - 6} ${ex + 6}L${l + 2} ${ex + 6}Z`,
          acc,
        ) +
        line(
          `M${l - 1} ${ex - 3}L${l - 8} ${ex - 9}M${l - 1} ${ex + 2}L${l - 9} ${ex - 2}`,
          L(-0.2),
          1.1,
        ),
      ring: () => circle(l - 1, ex, 6.4, 'none', `stroke="${acc}" stroke-width="3.2"`),
      none: () => '',
    }
    const earL = ear[ears]()
    let face = ''
    const halo = (x: number) => ellipse(x, ey, 9 * k, 8 * k, `url(#${id('ag')})`)
    if (eyes === 'visor')
      face +=
        ellipse(cx, ey, sw * 0.45, 8 * k, `url(#${id('ag')})`) +
        `<rect x="${cx - sw * 0.34}" y="${ey - 2.6 * k}" width="${sw * 0.68}" height="${5.2 * k}" rx="${2.6 * k}" fill="${glow}"/>`
    else if (eyes === 'scanner')
      face +=
        `<rect x="${cx - sw * 0.36}" y="${ey - 1.6 * k}" width="${sw * 0.72}" height="${3.2 * k}" rx="${1.6 * k}" fill="${glow}" opacity=".3"/>` +
        ellipse(cx + sw * 0.12, ey, 9 * k, 6 * k, `url(#${id('ag')})`) +
        ellipse(cx + sw * 0.12, ey, 4.6 * k, 2.6 * k, glow)
    else
      face +=
        (eyes === 'toy' ? '' : halo(cx - dx) + halo(cx + dx)) +
        // Toy eyes have no glow of their own, so a state tints their whites.
        eye(eyes, cx - dx, ey, k, glow, sc ? glow : '#fff') +
        eye(eyes, cx + dx, ey, k, glow, sc ? glow : '#fff')
    const mo = motion(opts.motion, id)
    face = mo.g('me', mo.g('mb', face))
    const m0 = face.length
    const my = sy + sh * 0.78
    if (mouth === 'smile')
      face += path(
        `M${cx - 5 * k} ${my - 1.2 * k}Q${cx} ${my + 6 * k} ${cx + 5 * k} ${my - 1.2 * k}Q${cx} ${my + 0.8 * k} ${cx - 5 * k} ${my - 1.2 * k}Z`,
        glow,
      )
    if (mouth === 'open') face += ellipse(cx, my, 3 * k, 2.4 * k, glow)
    if (mouth === 'line')
      face += `<rect x="${cx - 5 * k}" y="${my - 0.8 * k}" width="${10 * k}" height="${1.6 * k}" rx="${0.8 * k}" fill="${glow}" opacity=".75"/>`
    // A broad glowing grin: one bright crescent, never a bar of teeth split by lines.
    if (mouth === 'grin')
      face += path(
        `M${cx - 6.6 * k} ${my - 2 * k}Q${cx} ${my + 7 * k} ${cx + 6.6 * k} ${my - 2 * k}Q${cx} ${my + 2.2 * k} ${cx - 6.6 * k} ${my - 2 * k}Z`,
        glow,
      )
    if (mouth === 'wave')
      face += line(
        `M${cx - 6 * k} ${my}q${1.5 * k} ${-2 * k} ${3 * k} 0t${3 * k} 0t${3 * k} 0t${3 * k} 0`,
        glow,
        1.6 * k,
      )
    if (mouth === 'cat')
      face += line(
        `M${cx - 4.6 * k} ${my - 1 * k}Q${cx - 2.3 * k} ${my + 2.4 * k} ${cx} ${my - 0.2 * k}Q${cx + 2.3 * k} ${my + 2.4 * k} ${cx + 4.6 * k} ${my - 1 * k}`,
        glow,
        1.6 * k,
      )
    if (mouth === 'grille')
      face +=
        path(rr(cx - 7 * k, my - 2.4 * k, 14 * k, 4.8 * k, 1.4 * k), glow, 'opacity=".3"') +
        [-4.5, -1.5, 1.5, 4.5]
          .map((d) => path(rr(cx + (d - 0.6) * k, my - 1.8 * k, 1.2 * k, 3.6 * k, 0.6 * k), glow))
          .join('')
    if (mouth === 'zigzag')
      face += line(
        `M${cx - 6 * k} ${my}l${2 * k} ${-1.6 * k}l${2 * k} ${3.2 * k}l${2 * k} ${-3.2 * k}l${2 * k} ${3.2 * k}l${2 * k} ${-3.2 * k}l${2 * k} ${1.6 * k}`,
        glow,
        1.4 * k,
      )
    if (mouth === 'ring')
      face += circle(cx, my, 2.4 * k, 'none', `stroke="${glow}" stroke-width="${1.6 * k}"`)
    if (mouth === 'smirk')
      face += line(
        `M${cx - 4.4 * k} ${my + 0.6 * k}Q${cx + 1 * k} ${my + 3 * k} ${cx + 4.6 * k} ${my - 2 * k}`,
        glow,
        1.6 * k,
      )
    if (mouth === 'wide')
      face += path(
        `M${cx - 7 * k} ${my - 2 * k}H${cx + 7 * k}Q${cx + 6.6 * k} ${my + 5 * k} ${cx} ${my + 5 * k}Q${cx - 6.6 * k} ${my + 5 * k} ${cx - 7 * k} ${my - 2 * k}Z`,
        glow,
      )
    face = face.slice(0, m0) + mo.g('mm', face.slice(m0))
    if (fr && eyes !== 'visor' && eyes !== 'toy' && eyes !== 'scanner') {
      const blush = state === 'offline' ? glow : lch(0.75, 0.16, 15)
      face +=
        ellipse(cx - dx - 3 * k, ey + 7 * k, 3.2 * k, 1.6 * k, blush, 'opacity=".55"') +
        ellipse(cx + dx + 3 * k, ey + 7 * k, 3.2 * k, 1.6 * k, blush, 'opacity=".55"')
    }
    const headS = mo.g(
      'mh',
      antenna[ant]() +
        earL +
        mirror(ears === 'headset' ? ear.cup() : earL) +
        path(
          H.d,
          shell,
          H.join ? `stroke="${shell}" stroke-width="8" stroke-linejoin="round"` : '',
        ) +
        (H.drum
          ? ellipse(50, 24, 33, 7, L(0.1), 'opacity=".55"') +
            line('M14 72C14 80 31 85 50 85C69 85 86 80 86 72', L(-0.2), 1.4, 'opacity=".6"')
          : '') +
        (head === 'catear'
          ? path('M22 34L21 19L32 27Z', L(-0.15)) + path('M78 34L79 19L68 27Z', L(-0.15))
          : '') +
        (mat !== 'matte'
          ? ellipse(
              32,
              T + 11,
              11,
              4.6,
              '#fff',
              `opacity="${fr ? 0.55 : 0.3}" transform="rotate(-24 32 ${T + 11})"`,
            )
          : '') +
        (H.tv
          ? circle(81, 44, 3.4, acc) +
            circle(81, 56, 3.4, acc) +
            line('M78 67h6M78 71h6', L(-0.25), 1.4)
          : '') +
        path(rr(sx - 1.5, sy - 1.5, sw + 3, sh + 3, sr + 1.5), L(-0.2), 'opacity=".5"') +
        path(rr(sx, sy, sw, sh, sr), `url(#${id('ascr')})`) +
        ellipse(sx + sw * 0.74, sy + sh * 0.2, sw * 0.16, sh * 0.1, '#fff', 'opacity=".12"') +
        face,
    )
    // An antenna that would poke past the tile top shrinks the head about its chin instead.
    const lim = bodyK === 'none' ? 3 : 1.7
    const top = T - reach[ant]
    const headF =
      top < lim
        ? `<g transform="translate(50 90) scale(${+((90 - lim) / (90 - top)).toFixed(3)}) translate(-50 -90)">${headS}</g>`
        : headS
    // Each state moves in its own way: thinking pulses its mouth, working scans, alert and offline glow.
    const blink: Anim = ['mb', 'blink', 5]
    const anims: Record<AutomataState, Anim[]> = {
      idle: [blink, ['mh', 'bob', 4]],
      thinking: [blink, ['mm', 'pulse', 3]],
      working: [blink, ['me', 'scan', 3]],
      done: [blink, ['mh', 'nod', 4, '50% 100%']],
      alert: [['me', 'pulse', 3]],
      offline: [['me', 'pulse', 5]],
    }
    if (mo.on) defs.push(mo.css(anims[state]))
    let fig: string
    if (bodyK === 'none')
      fig =
        path('M12 104C14 94 28 89 50 89C72 89 86 94 88 104Z', L(-0.12)) +
        path('M30 104C32 97 40 94 50 94C60 94 68 97 70 104Z', L(-0.2)) +
        circle(50, 98, 2.2, lamp) +
        headF
    else {
      const arm =
        path(rr(10, 76, 11, 22, 5.5), shell) +
        circle(21, 79, 3.4, L(-0.2)) +
        path(rr(10, 94, 11, 6, 3), L(-0.15))
      fig =
        (bodyK === 'arms' ? arm + mirror(arm) : '') +
        path(rr(42, 62, 16, 12, 3), L(-0.18)) +
        path(rr(21, 70, 58, 40, 17), shell) +
        (mat !== 'matte'
          ? ellipse(33, 77, 8, 3, '#fff', 'opacity=".35" transform="rotate(-16 33 77)"')
          : '') +
        path(rr(37, 79, 26, 13, 4), `url(#${id('ascr')})`) +
        [0, 1, 2]
          .map((i) =>
            path(
              rr(40.4 + i * 7, 84, 4.6, 3, 1.5),
              i === 0 ? lamp : glow,
              `opacity="${i === 0 ? 1 : 0.55}"`,
            ),
          )
          .join('') +
        `<g transform="translate(50 6) scale(.7) translate(-50 -6)">${headF}</g>`
    }
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'squircle')
    const ground = fr ? lch(0.88, 0.085, h + 18) : lch(0.84, 0.05, h)
    const body = tiled(
      `<rect width="100" height="100" fill="${ground}"/>`,
      fig,
      defs,
      id,
      shape,
      null,
    )
    const picks: Record<string, unknown> = {
      tone,
      head,
      eyes,
      mouth,
      antenna: ant,
      ears,
      material: mat,
      body: bodyK,
      state,
    }
    if (shape !== 'squircle') picks.shape = shape
    if (mo.on) picks.motion = 'idle'
    return { defs: defs.join(''), body: tidy(body), picks }
  },
}
