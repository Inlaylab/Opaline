import type { Rendered, Style } from '../create.ts'
import { circle, ellipse, line, mirror, path, tidy } from '../parts/draw.ts'
import { drawOr, known } from '../parts/known.ts'
import { pickBase } from '../parts/palette.ts'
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
export type AutomataMouth = 'smile' | 'open' | 'line' | 'grin' | 'wave' | 'cat' | 'none'
export type AutomataAntenna = 'rod' | 'twin' | 'coil' | 'fin' | 'loop' | 'bulb' | 'dish' | 'none'
export type AutomataEars = 'disc' | 'cup' | 'bolt' | 'fin' | 'headset' | 'bar' | 'none'
export type AutomataBody = 'none' | 'bust' | 'arms'
/** What the agent is doing: changes only eyes, mouth and the status lamp. */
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
  shape?: PersonaShape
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
]
const PRO_EYES: AutomataEyes[] = ['line', 'slit', 'visor', 'dot', 'ring', 'scanner']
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
]
export const AUTOMATA_MOUTHS: readonly AutomataMouth[] = [
  'smile',
  'open',
  'line',
  'grin',
  'wave',
  'cat',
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
  'none',
]
export const AUTOMATA_EARS: readonly AutomataEars[] = [
  'disc',
  'cup',
  'bolt',
  'fin',
  'headset',
  'bar',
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

type FaceEye = AutomataEyes | 'up' | 'x' | 'bang'
function eye(k: FaceEye, x: number, y: number, s: number, c: string): string {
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
        circle(x, y, 5.6 * s, '#fff') +
        circle(x + 0.5 * s, y + 0.7 * s, 3.5 * s, '#16141c') +
        circle(x + 1.9 * s, y - 0.9 * s, 1.3 * s, '#fff') +
        circle(x - 0.7 * s, y + 2.4 * s, 0.6 * s, '#fff', 'opacity=".8"')
      )
    case 'heart':
      return path(heartD(x, y, 4.2 * s), c)
    case 'star':
      return path(starD(x, y, 5 * s, 0.45), c)
    case 'up':
      return circle(x + 1.4 * s, y - 1.8 * s, 3.4 * s, c)
    case 'x':
      return `<path d="M${x - 3 * s} ${y - 3 * s}L${x + 3 * s} ${y + 3 * s}M${x + 3 * s} ${y - 3 * s}L${x - 3 * s} ${y + 3 * s}" ${sw}/>`
    case 'bang':
      return (
        rect(x - 1.5 * s, y - 5.4 * s, 3 * s, 7 * s, 1.5 * s) + circle(x, y + 4.4 * s, 1.6 * s, c)
      )
    default:
      // visor and scanner span both eyes and are drawn by the caller.
      return ''
  }
}

/** Robots and AI agents, with a `state` for what the agent is doing. */
export const automata: Style<AutomataOptions> = {
  name: 'automata',
  defaults: { shape: 'squircle' },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('automata')
    const h = pickBase(rng, 'vivid').h
    const tone = drawOr(g, opts.tone, AUTOMATA_TONES)
    const fr = tone === 'friendly'
    const head = drawOr(g, opts.head, AUTOMATA_HEADS)
    const eyes0 = drawOr(g, opts.eyes, fr ? FRIENDLY_EYES : PRO_EYES)
    const ant = drawOr(g, opts.antenna, AUTOMATA_ANTENNAS)
    const ears = drawOr(g, opts.ears, AUTOMATA_EARS)
    const mat = drawOr<AutomataMaterial>(
      g,
      opts.material,
      fr ? ['gloss', 'gloss', 'matte'] : ['metal', 'matte', 'gloss'],
    )
    const mouth0 = drawOr<AutomataMouth>(
      g,
      opts.mouth,
      fr ? ['smile', 'smile', 'open', 'grin', 'cat', 'none'] : ['line', 'wave', 'none', 'none'],
    )
    const gh = g.pick([195, 160, 85, 320, 270])
    const bodyK = drawOr<AutomataBody>(g, opts.body, ['none', 'none', 'bust', 'arms'])
    const state = known(AUTOMATA_STATES, opts.state) ?? 'idle'

    const H = HEADS[head]
    const base: [number, number, number] = fr
      ? [mat === 'matte' ? 0.84 : 0.8, 0.12, h]
      : mat === 'metal'
        ? [0.8, 0.012, h]
        : [mat === 'matte' ? 0.56 : 0.46, 0.03, h]
    const L = (d: number, cm = 1) => lch(base[0] + d, base[1] * cm, base[2])
    const acc = fr ? lch(0.62, 0.15, h + 35) : lch(0.72, 0.13, h)
    const sc = AUTOMATA_STATES[state]
    let glow = fr ? lch(0.9, 0.14, gh) : lch(0.9, 0.12, h)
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
    const k = sh / 32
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
      none: () => '',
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
      none: () => '',
    }
    const earL = ear[ears]()
    // The state replaces the face; the picked eyes and mouth stay in the picks.
    let eyes: FaceEye = eyes0
    let mouth: AutomataMouth | 'dots' | 'bar' = mouth0
    if (state === 'thinking') [eyes, mouth] = ['up', 'dots']
    if (state === 'working')
      [eyes, mouth] = [eyes0 === 'visor' || eyes0 === 'scanner' ? eyes0 : 'line', 'bar']
    if (state === 'done') [eyes, mouth] = ['arc', 'smile']
    if (state === 'alert') [eyes, mouth] = ['bang', 'open']
    if (state === 'offline') [eyes, mouth] = ['line', 'none']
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
        (state === 'offline' || eyes === 'toy' ? '' : halo(cx - dx) + halo(cx + dx)) +
        eye(eyes, cx - dx, ey, k, glow) +
        eye(eyes, cx + dx, ey, k, glow)
    const my = sy + sh * 0.78
    if (mouth === 'smile')
      face += path(
        `M${cx - 5 * k} ${my - 1.2 * k}Q${cx} ${my + 6 * k} ${cx + 5 * k} ${my - 1.2 * k}Q${cx} ${my + 0.8 * k} ${cx - 5 * k} ${my - 1.2 * k}Z`,
        glow,
      )
    if (mouth === 'open') face += ellipse(cx, my, 3 * k, 2.4 * k, glow)
    if (mouth === 'line')
      face += `<rect x="${cx - 5 * k}" y="${my - 0.8 * k}" width="${10 * k}" height="${1.6 * k}" rx="${0.8 * k}" fill="${glow}" opacity=".75"/>`
    if (mouth === 'grin')
      face +=
        path(rr(cx - 6 * k, my - 2 * k, 12 * k, 4.4 * k, 2 * k), glow) +
        [-2, 2]
          .map(
            (d) =>
              `<rect x="${cx + d * k - 0.35 * k}" y="${my - 2 * k}" width="${0.7 * k}" height="${4.4 * k}" fill="${lch(0.2, 0.03, h)}"/>`,
          )
          .join('')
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
    if (mouth === 'dots')
      face += [-4, 0, 4]
        .map((d, i) => circle(cx + d * k, my, 1.3 * k, glow, `opacity="${0.45 + i * 0.25}"`))
        .join('')
    if (mouth === 'bar')
      face += `<rect x="${cx - 9 * k}" y="${my - 1.3 * k}" width="${18 * k}" height="${2.6 * k}" rx="${1.3 * k}" fill="${glow}" opacity=".25"/><rect x="${cx - 9 * k}" y="${my - 1.3 * k}" width="${11 * k}" height="${2.6 * k}" rx="${1.3 * k}" fill="${glow}"/>`
    if (fr && eyes !== 'visor' && eyes !== 'toy' && eyes !== 'scanner' && state !== 'offline') {
      const blush = lch(0.75, 0.16, 15)
      face +=
        ellipse(cx - dx - 3 * k, ey + 7 * k, 3.2 * k, 1.6 * k, blush, 'opacity=".55"') +
        ellipse(cx + dx + 3 * k, ey + 7 * k, 3.2 * k, 1.6 * k, blush, 'opacity=".55"')
    }
    const headS =
      antenna[ant]() +
      earL +
      mirror(ears === 'headset' ? ear.cup() : earL) +
      path(H.d, shell, H.join ? `stroke="${shell}" stroke-width="8" stroke-linejoin="round"` : '') +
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
      face
    let fig: string
    if (bodyK === 'none')
      fig =
        path('M12 104C14 94 28 89 50 89C72 89 86 94 88 104Z', L(-0.12)) +
        path('M30 104C32 97 40 94 50 94C60 94 68 97 70 104Z', L(-0.2)) +
        circle(50, 98, 2.2, lamp) +
        headS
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
        `<g transform="translate(50 6) scale(.7) translate(-50 -6)">${headS}</g>`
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
      eyes: eyes0,
      mouth: mouth0,
      antenna: ant,
      ears,
      material: mat,
      body: bodyK,
      state,
    }
    if (shape !== 'squircle') picks.shape = shape
    return { defs: defs.join(''), body: tidy(body), picks }
  },
}
