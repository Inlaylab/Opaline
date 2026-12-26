import { oklchToHex } from '../color.ts'
import type { Rng } from '../prng.ts'
import { el, num } from '../svg.ts'
import { known } from './known.ts'

export type Mood = 'happy' | 'calm' | 'surprised' | 'playful'
export type Eye =
  | 'round'
  | 'dot'
  | 'arc'
  | 'lid'
  | 'star'
  | 'heart'
  | 'squintL'
  | 'squintR'
  | 'half'
  | 'sparkle'
  | 'shadesL'
  | 'shadesR'
  // 2.0
  | 'spiral'
  | 'tall'
  | 'glance'
  | 'shine'
export type Mouth =
  | 'smile'
  | 'small'
  | 'flat'
  | 'cat'
  | 'o'
  | 'grin'
  | 'tongue'
  | 'laugh'
  | 'side'
  | 'smirk'
  | 'yawn'
  // 2.0
  | 'kiss'
  | 'buck'
  | 'blep'
  | 'wavy'
  | 'whistle'
  | 'toothy'
  | 'pout'
  | 'gasp'
export type Expression =
  | 'beam'
  | 'content'
  | 'proud'
  | 'dreamy'
  | 'hmm'
  | 'shy'
  | 'sleepy'
  | 'curious'
  | 'oh'
  | 'cheeky'
  | 'wink'
  | 'giggle'
  | 'starry'
  | 'love'
  | 'laugh'
  | 'cool'
  | 'nice'
  | 'smug'
  | 'yawn'
  | 'wow'
  // 2.0
  | 'kiss'
  | 'dizzy'
  | 'toothy'
  | 'buck'
  | 'blep'
  | 'yum'
  | 'skeptic'
  | 'whistle'
  | 'pout'
  | 'gasp'
  | 'flustered'
  | 'adore'
type Spec = {
  mood: Mood
  eyes: [Eye, Eye]
  mouth: Mouth
  blush?: number
  brow?: 'raise' | 'flat' | 'one' | 'worry'
  look?: [number, number]
}

/** Checked sets of parts. Users pick a mood or an expression, never single parts. */
export const EXPRESSIONS: Record<Expression, Spec> = {
  beam: { mood: 'happy', eyes: ['dot', 'dot'], mouth: 'grin', blush: 1 },
  content: { mood: 'happy', eyes: ['arc', 'arc'], mouth: 'smile', blush: 1 },
  proud: { mood: 'happy', eyes: ['arc', 'arc'], mouth: 'grin', brow: 'raise' },
  dreamy: { mood: 'calm', eyes: ['lid', 'lid'], mouth: 'small', blush: 1 },
  hmm: { mood: 'calm', eyes: ['dot', 'dot'], mouth: 'flat', look: [1.6, 0], brow: 'flat' },
  shy: { mood: 'calm', eyes: ['dot', 'dot'], mouth: 'small', look: [0, 1.4], blush: 1.5 },
  sleepy: { mood: 'calm', eyes: ['lid', 'lid'], mouth: 'o' },
  curious: {
    mood: 'surprised',
    eyes: ['round', 'round'],
    mouth: 'o',
    look: [1.8, -1],
    brow: 'raise',
  },
  oh: { mood: 'surprised', eyes: ['round', 'round'], mouth: 'o' },
  cheeky: { mood: 'playful', eyes: ['dot', 'arc'], mouth: 'tongue', blush: 1 },
  wink: { mood: 'playful', eyes: ['round', 'arc'], mouth: 'smile' },
  giggle: { mood: 'playful', eyes: ['arc', 'arc'], mouth: 'cat', blush: 1 },
  // 1.3, opt-in only: reachable by `expression` or a style's own `pool`, never by a free or mood pick
  // of the 1.2 styles, so every 1.2 face stays byte-identical.
  starry: { mood: 'happy', eyes: ['star', 'star'], mouth: 'grin', blush: 1 },
  love: { mood: 'happy', eyes: ['heart', 'heart'], mouth: 'smile' },
  laugh: { mood: 'happy', eyes: ['squintL', 'squintR'], mouth: 'laugh', blush: 1.2 },
  cool: { mood: 'happy', eyes: ['shadesL', 'shadesR'], mouth: 'smirk' },
  nice: { mood: 'happy', eyes: ['star', 'arc'], mouth: 'grin', brow: 'raise', blush: 0.8 },
  smug: { mood: 'playful', eyes: ['half', 'half'], mouth: 'side', look: [1.2, 0] },
  yawn: { mood: 'calm', eyes: ['lid', 'lid'], mouth: 'yawn' },
  wow: { mood: 'surprised', eyes: ['sparkle', 'sparkle'], mouth: 'o', brow: 'raise' },
  // 2.0
  kiss: { mood: 'playful', eyes: ['arc', 'arc'], mouth: 'kiss', blush: 1.3 },
  dizzy: { mood: 'playful', eyes: ['spiral', 'spiral'], mouth: 'wavy' },
  toothy: { mood: 'happy', eyes: ['tall', 'tall'], mouth: 'toothy' },
  buck: { mood: 'playful', eyes: ['round', 'round'], mouth: 'buck', brow: 'raise' },
  blep: { mood: 'playful', eyes: ['squintL', 'squintR'], mouth: 'blep', blush: 1 },
  yum: { mood: 'happy', eyes: ['arc', 'arc'], mouth: 'tongue', blush: 1 },
  skeptic: { mood: 'calm', eyes: ['glance', 'glance'], mouth: 'side', brow: 'one' },
  whistle: { mood: 'calm', eyes: ['lid', 'lid'], mouth: 'whistle', brow: 'raise' },
  pout: { mood: 'calm', eyes: ['round', 'round'], mouth: 'pout', brow: 'worry', look: [0, 1] },
  gasp: { mood: 'surprised', eyes: ['round', 'round'], mouth: 'gasp', brow: 'raise' },
  flustered: { mood: 'calm', eyes: ['shine', 'shine'], mouth: 'wavy', blush: 1.6, look: [0, 1.2] },
  adore: { mood: 'happy', eyes: ['shine', 'shine'], mouth: 'small', blush: 1.3 },
}
/** Every expression: free and mood picks draw from all of them unless a style passes its own `pool`. */
export const ALL_EXPRESSIONS = Object.keys(EXPRESSIONS) as Expression[]
/** Happy and playful only: the default pool of Critters and Cosmos. */
export const JOLLY: readonly Expression[] = [
  'beam',
  'content',
  'proud',
  'starry',
  'love',
  'laugh',
  'cool',
  'nice',
  'cheeky',
  'wink',
  'giggle',
  'toothy',
  'yum',
  'adore',
  'kiss',
  'buck',
  'blep',
]
const W = 2.6
const WHITE = '#fff'

/**
 * How a style draws the features. Every look draws all 32 expressions.
 * `ink` (default, Critters): ink dots with catch-lights. `plain` (Morph): flat dots and lines, no
 * lights. `tone` (Gradient): a deep shade of the body hue, smaller and lower. `gloss` (Plush): big
 * dark eyes with two lights. `pressed` (Clay): matte holes and grooves with a lit lower edge.
 * `glow` (Cosmos): soft ink in a faint light halo.
 */
export type Look = 'ink' | 'plain' | 'tone' | 'gloss' | 'pressed' | 'glow'
/** A style's own face draw: the salt of its expression pick (default `'face'`) and its look. */
export type Kit = { salt?: string; look?: Look }
/** The colours of one pass; `grow` widens every line (the glow halo). */
type Paint = {
  ink: string
  w: string
  tongue: string
  heart: string
  lights: boolean
  grow: number
}

const stroke = (d: string, p: Paint, width = W) =>
  el('path', {
    d,
    fill: 'none',
    stroke: p.ink,
    'stroke-width': width + p.grow,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  })

// Signature: one large and one small highlight, both toward the top-left.
const catchLights = (cx: number, cy: number, r: number, p: Paint) =>
  p.lights
    ? el('circle', { cx: cx - r * 0.32, cy: cy - r * 0.32, r: r * 0.34, fill: p.w }) +
      el('circle', { cx: cx + r * 0.18, cy: cy - r * 0.55, r: r * 0.15, fill: p.w })
    : ''

function eye(kind: Eye, x: number, [lx, ly]: [number, number], p: Paint, look: Look): string {
  const ink = p.ink
  if (kind === 'round' || kind === 'dot') {
    const round = kind === 'round'
    const cx = x + (round ? lx : lx / 2)
    const cy = round ? ly : ly / 2
    // Plush: one big dark glossy eye, no white. Clay: a small hole (its lit pass gives the edge).
    const gloss = look === 'gloss'
    const hole = look === 'pressed'
    const r = gloss
      ? round
        ? 7.2
        : 6.6
      : hole
        ? round
          ? 4
          : 3.5
        : round
          ? 4.4
          : look === 'plain'
            ? 4.6
            : 5.4
    return (
      (round && !gloss && !hole ? el('circle', { cx: x, cy: 0, r: 7.2, fill: p.w }) : '') +
      el('circle', { cx, cy, r, fill: ink }) +
      catchLights(cx, cy, r, p)
    )
  }
  if (kind === 'arc') return stroke(`M${num(x - 5)} 2.2Q${num(x)} -5.2 ${num(x + 5)} 2.2`, p)
  if (kind === 'lid') return stroke(`M${num(x - 5)} -0.5Q${num(x)} 4.5 ${num(x + 5)} -0.5`, p)
  // Starry: a big glossy eye whose catch-light is a star (reads at 24px).
  if (kind === 'star')
    return (
      el('circle', { cx: x, cy: 0, r: 6.4, fill: ink }) +
      twinkle(x - 0.6, -0.8, 4.2, p.w) +
      el('circle', { cx: x + 2.8, cy: 2.8, r: 0.9, fill: p.w })
    )
  if (kind === 'heart')
    return (
      el('path', {
        d: `M${num(x)} 6.4C${num(x - 2.4)} 4.6 ${num(x - 8.6)} 0.6 ${num(x - 7.4)} -3.6C${num(x - 6.4)} -7.4 ${num(x - 1.8)} -7.6 ${num(x)} -4C${num(x + 1.8)} -7.6 ${num(x + 6.4)} -7.4 ${num(x + 7.4)} -3.6C${num(x + 8.6)} 0.6 ${num(x + 2.4)} 4.6 ${num(x)} 6.4Z`,
        fill: p.heart,
      }) +
      el('ellipse', {
        cx: x - 3.6,
        cy: -3.4,
        rx: 1.8,
        ry: 1.2,
        transform: `rotate(-30 ${num(x - 3.6)} -3.4)`,
        fill: p.w,
        opacity: 0.9,
      })
    )
  if (kind === 'squintL')
    return stroke(`M${num(x - 4.5)} -3.5L${num(x + 3)} 0L${num(x - 4.5)} 3.5`, p)
  if (kind === 'squintR')
    return stroke(`M${num(x + 4.5)} -3.5L${num(x - 3)} 0L${num(x + 4.5)} 3.5`, p)
  if (kind === 'half') {
    const cx = x + lx * 0.5
    return (
      el('path', { d: `M${num(cx - 5.4)} 0A5.4 5.4 0 0 0 ${num(cx + 5.4)} 0Z`, fill: ink }) +
      stroke(`M${num(cx - 6)} -0.4L${num(cx + 6)} -0.4`, p) +
      el('circle', { cx: cx - 1.8, cy: 1.6, r: 1.2, fill: p.w })
    )
  }
  if (kind === 'sparkle')
    return (
      el('circle', { cx: x, cy: 0, r: 7.6, fill: p.w }) +
      el('circle', { cx: x, cy: 0.4, r: 5.2, fill: ink }) +
      sparkle(x - 1.6, -1.4, 2.6, p.w) +
      el('circle', { cx: x + 1.8, cy: 2, r: 0.9, fill: p.w })
    )
  // Dizzy: a two-turn spiral, wound the same way in both eyes.
  if (kind === 'spiral') {
    let d = ''
    for (let i = 0; i <= 24; i++) {
      const t = i / 24
      const a = t * Math.PI * 4
      const r = 0.6 + 5.4 * t
      d += `${i ? 'L' : 'M'}${num(x + r * Math.cos(a))} ${num(r * Math.sin(a))}`
    }
    return stroke(d, p, 2)
  }
  // Toothy: a tall rubber-hose eye with one catch-light.
  if (kind === 'tall')
    return (
      el('ellipse', { cx: x + lx * 0.4, cy: ly * 0.4, rx: 3.6, ry: 6.4, fill: ink }) +
      el('ellipse', { cx: x + lx * 0.4 - 1.2, cy: ly * 0.4 - 2.6, rx: 1.2, ry: 1.8, fill: p.w })
    )
  // Skeptic: a white eye under a flat lid, the pupil off to the side.
  if (kind === 'glance')
    return (
      el('path', {
        d: `M${num(x - 6.6)} -1.6H${num(x + 6.6)}A6.6 5.6 0 0 1 ${num(x - 6.6)} -1.6Z`,
        fill: p.w,
      }) +
      el('circle', { cx: x + 2.8, cy: 1.4, r: 2.9, fill: ink }) +
      stroke(`M${num(x - 7)} -1.6L${num(x + 7)} -1.6`, p, 2.2)
    )
  // Adore: a big glossy eye with two round lights, one high and one low.
  if (kind === 'shine')
    return (
      el('circle', { cx: x + lx * 0.4, cy: ly * 0.4, r: 6.8, fill: ink }) +
      el('circle', { cx: x + lx * 0.4 - 2.4, cy: ly * 0.4 - 2.4, r: 2.5, fill: p.w }) +
      el('circle', { cx: x + lx * 0.4 + 2.5, cy: ly * 0.4 + 2.4, r: 1.2, fill: p.w })
    )
  // Cool: a rounded shades lens with a glint; the left one also draws the bridge.
  return (
    el('path', {
      d: `M${num(x - 7)} -4.2H${num(x + 7)}Q${num(x + 7.4)} 3.6 ${num(x)} 4.6Q${num(x - 7.4)} 3.6 ${num(x - 7)} -4.2Z`,
      fill: ink,
    }) +
    el('path', {
      d: `M${num(x - 4.2)} 1.6L${num(x - 1)} -2.6`,
      stroke: p.w,
      'stroke-width': 1.4,
      'stroke-linecap': 'round',
      opacity: 0.8,
    }) +
    (kind === 'shadesL'
      ? el('path', {
          d: `M${num(x + 6.6)} -3.4L${num(-x - 6.6)} -3.4`,
          stroke: ink,
          'stroke-width': 2,
          'stroke-linecap': 'round',
        })
      : '')
  )
}

/** A soft four-point twinkle, used as a catch-light. */
const twinkle = (cx: number, cy: number, r: number, fill: string) =>
  el('path', {
    d: `M${num(cx)} ${num(cy - r)}Q${num(cx + r * 0.18)} ${num(cy - r * 0.18)} ${num(cx + r)} ${num(cy)}Q${num(cx + r * 0.18)} ${num(cy + r * 0.18)} ${num(cx)} ${num(cy + r)}Q${num(cx - r * 0.18)} ${num(cy + r * 0.18)} ${num(cx - r)} ${num(cy)}Q${num(cx - r * 0.18)} ${num(cy - r * 0.18)} ${num(cx)} ${num(cy - r)}Z`,
    fill,
  })
const sparkle = (cx: number, cy: number, r: number, fill: string) =>
  el('path', {
    d: `M${num(cx)} ${num(cy - r)}Q${num(cx)} ${num(cy)} ${num(cx + r)} ${num(cy)}Q${num(cx)} ${num(cy)} ${num(cx)} ${num(cy + r)}Q${num(cx)} ${num(cy)} ${num(cx - r)} ${num(cy)}Q${num(cx)} ${num(cy)} ${num(cx)} ${num(cy - r)}Z`,
    fill,
  })

function mouth(kind: Mouth, p: Paint): string {
  const { ink, tongue } = p
  switch (kind) {
    case 'smile':
      return stroke('M-5 12Q0 17.5 5 12', p)
    case 'small':
      return stroke('M-3 12.5Q0 15.5 3 12.5', p)
    case 'flat':
      return stroke('M-2 13.5L4.5 12.8', p)
    case 'cat':
      return stroke('M-5.5 11.5Q-2.8 15.5 0 12.3Q2.8 15.5 5.5 11.5', p)
    case 'o':
      return el('ellipse', { cx: 0, cy: 13.5, rx: 2.6, ry: 3.1, fill: ink })
    case 'grin':
      return (
        el('path', { d: 'M-6.5 10.5Q0 11.5 6.5 10.5Q5.5 19 0 19Q-5.5 19 -6.5 10.5Z', fill: ink }) +
        el('ellipse', { cx: 0, cy: 16.6, rx: 3.2, ry: 1.8, fill: tongue })
      )
    case 'tongue':
      return (
        stroke('M-5 12Q0 16.5 5 12', p) +
        el('path', { d: 'M0.2 14.6Q1 19.5 3.6 18.6Q5.4 17.6 4.3 13.4Z', fill: tongue })
      )
    case 'laugh':
      return (
        el('path', { d: 'M-7.5 10Q0 11.5 7.5 10Q6.5 21.5 0 21.5Q-6.5 21.5 -7.5 10Z', fill: ink }) +
        el('ellipse', { cx: 0, cy: 18.4, rx: 4, ry: 2.3, fill: tongue })
      )
    case 'side':
      return stroke('M-4.5 13.4Q0.5 15.6 5.5 11', p)
    // A lopsided open grin, higher on one side: confident, still friendly.
    case 'smirk':
      return (
        el('path', { d: 'M-5.5 12Q1.5 13.2 7 9.6Q5.8 17.6 0 17.2Q-4.2 16.4 -5.5 12Z', fill: ink }) +
        el('ellipse', { cx: 1.4, cy: 15, rx: 2.6, ry: 1.4, fill: tongue })
      )
    case 'yawn':
      return (
        el('ellipse', { cx: 0, cy: 14.6, rx: 3.6, ry: 5, fill: ink }) +
        el('ellipse', { cx: 0, cy: 17.6, rx: 2.2, ry: 1.4, fill: tongue })
      )
    case 'kiss':
      return stroke('M-1.2 9.6Q3.8 10.4 1 13Q3.8 15.6 -1.2 16.4', p, 2.2)
    // Two front teeth under a short upper lip.
    case 'buck':
      return (
        el('path', { d: 'M-6 10.5Q0 12.4 6 10.5Q5 18 0 18Q-5 18 -6 10.5Z', fill: ink }) +
        el('path', {
          d: 'M-2.7 11.6H2.7V15.2Q2.7 15.9 2 15.9H-2Q-2.7 15.9 -2.7 15.2Z',
          fill: p.w,
        }) +
        stroke('M0 11.8V15.6', p, 0.8)
      )
    // A closed smile with the tip of the tongue out.
    case 'blep':
      return (
        el('path', { d: 'M-2.6 13V16.4A2.6 2.6 0 0 0 2.6 16.4V13Z', fill: tongue }) +
        stroke('M-5.5 12.2Q0 15 5.5 12.2', p)
      )
    case 'wavy':
      return stroke('M-6 13Q-3 10.6 0 13T6 13', p, 2.2)
    case 'whistle':
      return el('circle', {
        cx: 2,
        cy: 13.6,
        r: 2.1,
        fill: 'none',
        stroke: ink,
        'stroke-width': 2,
      })
    // A wide grin with a row of top teeth.
    case 'toothy':
      return (
        el('path', { d: 'M-8 10Q0 12.2 8 10Q7 20 0 20Q-7 20 -8 10Z', fill: ink }) +
        el('path', { d: 'M-7.2 10.9Q0 12.9 7.2 10.9L6.6 13.6Q0 15.4 -6.6 13.6Z', fill: p.w }) +
        el('ellipse', { cx: 0, cy: 17.6, rx: 3.4, ry: 1.7, fill: tongue })
      )
    case 'pout':
      return stroke('M-3.4 14.6Q0 11.8 3.4 14.6', p)
    case 'gasp':
      return (
        el('ellipse', { cx: 0, cy: 15, rx: 4, ry: 5.4, fill: ink }) +
        el('ellipse', { cx: 0, cy: 18.2, rx: 2.4, ry: 1.4, fill: tongue })
      )
  }
}

export function face(
  rng: Rng,
  at: { x: number; y: number; r: number; hue: number },
  opts: {
    mood?: Mood
    expression?: Expression
    /** The free and mood pool; defaults to the 1.2 set. */
    pool?: readonly Expression[]
    /** Draw blush at 1 when the expression has none (Critters, Cosmos). */
    blush?: boolean
    /** Ink colour; default a deep shade of the hue. Light ink for a face on a dark body. */
    ink?: string
  },
  /** Extra art in the face's own frame (eyes at ±spread on y = 0), e.g. glasses. Drawn last. */
  wear?: (spread: number, ink: string) => string,
  /** The style's own salt and look, so one seed wears another face in each style. */
  kit: Kit = {},
): { svg: string; expression: Expression } {
  const style = kit.look ?? 'ink'
  const g = rng.fork(kit.salt ?? 'face')
  // A style with its own pool (new in 1.3) may take any expression of the asked mood; the 1.2 styles
  // keep their 1.2 lists, so their seeds never land on a new face.
  const names = opts.pool ?? ALL_EXPRESSIONS
  const moodSrc = ALL_EXPRESSIONS
  const moodPool = moodSrc.filter((n) => EXPRESSIONS[n].mood === opts.mood)
  const pool = moodPool.length ? moodPool : names
  // Always draw, so a forced expression keeps the spread and tilt of the free one.
  const picked = g.pick(pool)
  const expression = known(EXPRESSIONS, opts.expression) ?? picked
  const spread = 11 + g.float(-1, 1.2)
  const tilt = g.float(-7, 7)
  const E = EXPRESSIONS[expression]
  const h = at.hue
  const tone = style === 'tone'
  const pressed = style === 'pressed'
  // Gradient's tone on tone is a deep shade of the body; Clay and Cosmos a softer one than ink.
  const ink =
    opts.ink ??
    oklchToHex(
      tone
        ? { l: 0.32, c: 0.1, h }
        : pressed || style === 'glow'
          ? { l: 0.3, c: 0.06, h }
          : { l: 0.24, c: 0.035, h },
    )
  const p: Paint = {
    ink,
    // Clay is matte: its whites are a dull tint and its eyes have no lights.
    w: tone
      ? oklchToHex({ l: 0.97, c: 0.025, h })
      : pressed
        ? oklchToHex({ l: 0.9, c: 0.03, h })
        : WHITE,
    tongue: oklchToHex({ l: 0.68, c: 0.16, h: 15 }),
    heart: '#e23a6d',
    lights: style !== 'plain' && !pressed,
    grow: 0,
  }
  const look = E.look ?? [0, 0]
  let out = ''
  const blushAt = E.blush ?? (opts.blush ? 1 : 0)
  if (blushAt) {
    const blush = oklchToHex({ l: 0.72, c: 0.15, h: 8 })
    for (const k of [-1, 1])
      out += el('ellipse', {
        cx: k * (spread + 4.5),
        cy: 6.5,
        rx: 4.4,
        ry: 2.5,
        fill: blush,
        opacity: 0.5 * blushAt,
      })
  }
  const features = (q: Paint) => {
    let s = eye(E.eyes[0], -spread, look, q, style) + eye(E.eyes[1], spread, look, q, style)
    for (const k of E.brow ? [-1, 1] : []) {
      const x = k * spread
      s += stroke(
        E.brow === 'raise' || (E.brow === 'one' && k < 0)
          ? `M${num(x - 3.5)} -11Q${num(x)} -13.5 ${num(x + 3.5)} -11`
          : E.brow === 'worry'
            ? `M${num(x + 3.5 * k)} -10L${num(x - 3.5 * k)} -12.6`
            : `M${num(x - 3.5)} -10.5L${num(x + 3.5)} -10.5`,
        q,
        2,
      )
    }
    return s + mouth(E.mouth, q)
  }
  // One colour for every part: the lit edge of Clay's holes and grooves, or Cosmos's soft halo.
  const solid = (c: string, grow: number): Paint => ({
    ink: c,
    w: c,
    tongue: c,
    heart: c,
    lights: false,
    grow,
  })
  if (pressed)
    out += el(
      'g',
      { transform: 'translate(0 1.2)', opacity: 0.7 },
      features(solid(oklchToHex({ l: 0.96, c: 0.03, h }), 0)),
    )
  if (style === 'glow')
    out += el(
      'g',
      { stroke: WHITE, 'stroke-width': 2.6, 'stroke-linejoin': 'round', opacity: 0.45 },
      features(solid(WHITE, 2.6)),
    )
  out += features(p)
  if (wear) out += wear(spread, ink)
  const scale = Math.max(0.5, Math.min(1.2, at.r / 22)) * (tone ? 0.86 : 1)
  return {
    svg: el(
      'g',
      {
        // Gradient sits its smaller face a little low, under the mesh light.
        transform: `translate(${num(at.x)} ${num(at.y - at.r * (tone ? -0.04 : 0.08))}) rotate(${num(tilt)}) scale(${num(scale)})`,
      },
      out,
    ),
    expression,
  }
}
