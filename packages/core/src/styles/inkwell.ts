import type { Rendered, Style } from '../create.ts'
import {
  CAST,
  heart,
  pickCast,
  spark,
  type CastExpression,
  type CastEye,
  type CastMouth,
} from '../parts/cast.ts'
import { circle, ellipse, line, mirror, path, tidy } from '../parts/draw.ts'
import { known } from '../parts/known.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { SHAPES } from '../parts/tile.ts'

export type InkHair =
  | 'crop'
  | 'sweep'
  | 'curls'
  | 'afro'
  | 'bob'
  | 'fringe'
  | 'long'
  | 'waves'
  | 'topknot'
  | 'ponytail'
  | 'spiky'
  | 'buzz'
  | 'bald'
  | 'pixie'
  | 'mullet'
  | 'undercut'
  | 'slick'
  | 'shag'
  | 'flip'
  | 'spacebuns'
  | 'puff'
  | 'sidebraid'
  | 'headband'
  | 'cap'
  | 'bucket'
  | 'beanie'
  | 'bun'
  | 'quiff'
  | 'flattop'
  | 'crest'
  | 'tousled'
  | 'curtains'
  | 'sidepart'
  | 'coils'
  | 'locs'
  | 'halfup'
  | 'lob'
  | 'chignon'
  | 'highpony'
  | 'wavy'
  | 'bowl'
export type InkGlasses =
  | 'none'
  | 'round'
  | 'square'
  | 'cateye'
  | 'aviator'
  | 'half'
  | 'tiny'
  | 'shield'
  | 'oval'
  | 'chunky'
  | 'wire'
  | 'hex'
export type InkMouth =
  | 'smile'
  | 'dimple'
  | 'wide'
  | 'soft'
  | 'small'
  | 'bubble'
  | 'flat'
  | 'wiggle'
  | 'grin'
  | 'bigteeth'
  | 'open'
  | 'laugh'
  | 'laughtongue'
  | 'o'
  | 'gum'
  | 'smirk'
  | 'smirk2'
  | 'tongue'
  | 'whistle'
  | 'side'
  | 'pout'
  | 'yawn'
  | 'teeth'
export type InkProp =
  | 'none'
  | 'mug'
  | 'boba'
  | 'book'
  | 'laptop'
  | 'phone'
  | 'camera'
  | 'plant'
  | 'flower'
  | 'cat'
  | 'bird'
  | 'brush'
  | 'ball'
  | 'balloon'
  | 'gamepad'
  | 'phones'
  | 'pencil'
  | 'donut'
  | 'icecream'
  | 'cupcake'
  | 'mic'
  | 'trophy'
  | 'plane'
  | 'apple'
  | 'dog'
  | 'umbrella'
export type InkBeard = 'none' | 'beard' | 'moustache' | 'stubble' | 'goatee' | 'handlebar'
export type InkwellOptions = {
  /** Hair over the ears or a hat drops a seeded headphones or pencil, and only short cuts grow a seeded beard. */
  hair?: InkHair
  /** Not worn over an expression's own shades. */
  glasses?: InkGlasses
  /** Unset: one of the expression's mouths. A moustache keeps its own. */
  mouth?: InkMouth
  /** A set prop always draws, even over the ears or a hat. */
  prop?: InkProp
  /** Seeded only with short hair; asking always draws it. A moustache keeps its own mouth. */
  beard?: InkBeard
  expression?: CastExpression
  /** The tile. Default `square`; `none` draws the person alone, transparent. */
  shape?: PersonaShape
}

const I = '#17161c'
const W = '#fffefb'
/** `b` behind the head, `f` in front, `s` strands of light, `c` curls, `br` a braid. */
type Hair = {
  b?: string
  f?: string
  s?: string
  c?: [number, number, number][]
  br?: [number, number, number][]
  dots?: 1
  side?: 1
  band?: 1
  hat?: 1 | 'cap' | 'bucket'
}
const HAIR: Record<InkHair, Hair> = {
  crop: {
    f: 'M35 47C29 25 42 10 58 11C71 11 78 20 75 33C70 27 63 27 56 30C50 33 45 33 43.5 40L41.5 47C39 43 37 43 35 47Z',
  },
  sweep: {
    f: 'M34 46C26 24 40 5 63 7C78 8 83 20 76 31C74 24 66 23 60 28C52 34 45 31 43 41L41.5 47C39 42 36 42 34 46Z',
    s: 'M45 24C50 16 60 13 70 16M41 31C44 25 48 22 53 20',
  },
  curls: {
    c: [
      [36, 40, 6],
      [35, 31, 8],
      [40, 21, 9],
      [50, 14, 9.5],
      [61, 13, 9],
      [70, 18, 8],
      [75, 27, 5],
      [60, 23, 7],
      [50, 26, 8],
      [42, 34, 6],
    ],
  },
  afro: {
    b: 'M54 3C72 3 85 15 84 32C84 42 80 47 76 48L36 60C26 56 22 44 23 32C24 14 36 3 54 3Z',
    f: 'M36 50C32 30 44 15 58 16C72 15 79 26 77.5 37L74.5 35C68 29 60 28 54 31C47 34 44 40 42.5 50Z',
  },
  bob: {
    f: 'M31 66C23 50 24 8 58 9C76 9 83 24 78 43C76 36 71 29 63 25C58 34 49 38 46 45C45 54 48 60 46 67C42 71 34 71 31 66Z',
    s: 'M36 60C33 44 35 28 46 20',
  },
  fringe: {
    f: 'M31 68C23 50 24 9 57 9C76 9 82 22 78.5 45L75.5 36C66 38 54 38 46 36C46 48 49 60 46 68C42 72 34 72 31 68Z',
    s: 'M52 34L53 22M60 35L61 23M68 34L68 24',
  },
  long: {
    f: 'M28 92C22 62 22 9 58 9C76 9 83 24 78 44C76 36 70 29 62 25C57 35 48 39 46 47C44 62 52 78 47 92C41 97 33 97 28 92Z',
    s: 'M34 86C30 62 32 36 44 22M40 88C38 74 40 62 40 56',
  },
  waves: {
    f: 'M27 84C19 78 27 70 23 62C18 54 26 48 25 38C26 18 40 8 58 9C76 10 83 24 78 44C75 34 69 28 60 26C58 36 48 38 46 46C50 54 43 60 48 68C52 76 45 82 46 88C38 92 32 90 27 84Z',
    s: 'M33 78C29 68 34 60 31 52C30 42 34 30 44 22',
  },
  topknot: {
    b: 'M50 -1C57 -1 61 4 60 9C59 14 54 16 49 15C43 15 39 11 40 6C41 1 45 -1 50 -1Z',
    f: 'M35 47C30 26 42 12 57 13C70 13 77 22 75 33C69 27 62 25 55 27C48 30 44 36 42 47C39 43 37 43 35 47Z',
    s: 'M46 24C50 19 54 17 58 17',
  },
  ponytail: {
    b: 'M38 22C22 16 10 30 15 48C18 59 14 66 7 69C21 75 32 62 29 48C28 40 32 36 40 34Z',
    f: 'M35 47C29 26 41 11 58 12C71 12 78 21 75.5 33C69 27 61 26 54 28C47 31 44 37 42 47C39 43 37 43 35 47Z',
    s: 'M44 26C49 19 56 17 62 18',
  },
  spiky: {
    f: 'M35 48L27 39L34 34L26 24L37 22L35 10L46 14L51 3L59 12L69 5L70 14L81 14L75 22L79 32C72 25 63 28 56 31C49 34 45 37 42 48Z',
  },
  buzz: { dots: 1 },
  bald: {},
  pixie: {
    f: 'M34 50C29 30 38 10 58 10C73 10 80 22 76 36C72 30 66 28 60 30C52 34 46 32 44 40L42 52C39 48 36 48 34 50Z',
    s: 'M46 22C51 16 59 14 66 17',
  },
  mullet: {
    b: 'M36 30C27 44 28 60 20 71C32 76 44 72 45 60L46 40Z',
    f: 'M35 47C29 25 42 10 58 11C71 11 78 20 75 33C70 27 63 27 56 30C50 33 45 33 43.5 40L41.5 47C39 43 37 43 35 47Z',
    s: 'M30 66C35 60 35 54 36 50',
  },
  undercut: {
    f: 'M39 29C37 14 50 6 62 8C76 9 82 20 75 32C70 26 62 25 55 28C50 30 45 32 39 29Z',
    s: 'M48 20C54 14 62 13 69 16',
    side: 1,
  },
  slick: {
    f: 'M35 46C30 26 40 9 58 9C72 10 78 20 75.5 32C70 23 62 19 54 21C46 23 43 32 42 46C39 42 37 42 35 46Z',
    s: 'M44 22C49 14 56 12 62 13M40 32C42 24 46 19 50 17',
  },
  shag: {
    f: 'M30 64L33 54L27 52L31 42C26 24 40 8 58 9C76 10 84 26 78 46L75 40L73 34L68 38L65 30L59 36L55 29L50 38L46 36C45 46 48 52 45 60L41 56L38 66L34 60Z',
    s: 'M44 20C48 15 54 13 60 14',
  },
  flip: {
    f: 'M22 66C30 65 30 54 30 44C27 22 38 9 58 9C76 9 83 24 78 43C76 36 71 29 63 25C58 34 49 38 46 45C45 54 46 60 52 66C44 73 31 73 22 66Z',
    s: 'M34 62C36 48 36 30 46 20',
  },
  spacebuns: {
    b: 'M34 5C42 4 46 10 44 17C42 24 32 25 28 19C25 13 28 6 34 5ZM72 3C79 4 82 10 80 16C77 21 68 20 66 14C65 8 67 3 72 3Z',
    f: 'M35 47C29 26 41 11 58 12C71 12 78 21 75.5 33C70 28 64 25 58 18C53 28 46 32 43 38L42 47C39 43 37 43 35 47Z',
  },
  puff: {
    b: 'M52 -4C64 -4 70 4 68 11C66 18 40 18 38 11C36 3 42 -4 52 -4Z',
    f: 'M35 47C30 26 42 12 57 13C70 13 77 22 75 33C69 27 62 25 55 27C48 30 44 36 42 47C39 43 37 43 35 47Z',
  },
  sidebraid: {
    f: 'M34 46C26 24 40 5 63 7C78 8 83 20 76 31C74 24 66 23 60 28C52 34 45 31 43 41L41.5 47C39 42 36 42 34 46Z',
    s: 'M45 24C50 16 60 13 70 16',
    br: [
      [38, 58, 5],
      [37, 66, 4.8],
      [38, 74, 4.5],
      [40, 81.4, 4],
      [42, 88, 3.4],
    ],
  },
  headband: {
    c: [
      [35, 40, 6],
      [33, 31, 8],
      [38, 21, 9],
      [48, 14, 10],
      [60, 12, 10],
      [71, 17, 8.5],
      [76, 26, 6],
      [42, 34, 6],
    ],
    band: 1,
  },
  cap: { hat: 'cap', b: 'M34 38L32 54C36 56 40 52 42 46Z' },
  bucket: { hat: 'bucket', b: 'M34 38L31 58C36 60 41 54 43 46Z' },
  beanie: { hat: 1, b: 'M34 40L32 54C36 56 40 52 42 46Z' },
  bun: {
    b: 'M31 15C39 15 43 22 41 29C39 36 30 37 25 33C20 28 22 16 31 15Z',
    f: 'M35 47C29 26 41 11 58 12C71 12 78 21 75.5 33C70 28 66 25 62 24C60 32 50 34 46 36C43 40 43 43 42 47C39 43 37 43 35 47Z',
    s: 'M41 33C44 24 50 19 58 18',
  },
  quiff: {
    f: 'M35 47C29 25 38 12 50 9C56 2 70 1 78 8C82 14 80 22 75 33C70 27 63 27 56 30C50 33 45 33 43.5 40L41.5 47C39 43 37 43 35 47Z',
    s: 'M52 10C60 5 70 5 76 10',
  },
  flattop: {
    f: 'M36 47L35 16Q35 12 39 12H72Q76 12 76 16L75.5 33C70 27 63 27 56 30C50 33 45 33 43.5 40L41.5 47C39 43 37.5 43 36 47Z',
  },
  crest: { f: 'M47 24C46 14 52 4 62 2C66 8 70 14 70 24C64 21 54 21 47 24Z', side: 1 },
  tousled: {
    f: 'M35 47C29 28 34 14 44 11C46 5 56 4 60 8C66 4 76 8 76 16C82 20 80 28 75 33L71 30L68 34L64 29L59 33L55 28L50 34L46 31C44 36 43 40 41.5 47C39 43 37 43 35 47Z',
  },
  curtains: {
    f: 'M35 47C29 25 42 10 58 11C71 11 78 20 76 36C73 30 70 28 66 28C64 24 62 20 60 18C57 24 52 30 46 32C44 36 43 40 41.5 47C39 43 37 43 35 47Z',
    s: 'M60 18C62 15 66 14 70 15M58 19C54 17 49 18 46 21',
  },
  sidepart: {
    f: 'M35 47C29 25 42 10 58 11C71 11 78 20 75 33C68 30 58 24 52 17C49 26 45 32 43.5 40L41.5 47C39 43 37 43 35 47Z',
    s: 'M52 17C58 13 66 13 72 17',
  },
  coils: {
    c: [
      [48, 15, 5.2],
      [56, 13, 5.2],
      [64, 14, 5.2],
      [42, 20, 5.2],
      [50, 20, 5.2],
      [58, 19, 5.2],
      [66, 19, 5.2],
      [72, 22, 5],
      [38, 26, 5.2],
      [46, 26, 5.2],
      [54, 25, 5],
      [62, 25, 5],
      [70, 27, 4.6],
      [37, 33, 5.2],
      [43, 32, 4.6],
      [37, 40, 4.6],
      [38, 46, 3.6],
    ],
  },
  locs: {
    b: 'M38 22C24 26 20 40 22 56L22 86Q22 90 25.5 90Q29 90 29 86L30 60H33V92Q33 96 36.5 96Q40 96 40 92V60L44 52Z',
    f: 'M35 47C29 25 42 10 58 11C71 11 78 20 75 33C70 27 63 27 56 30C50 33 45 33 43.5 40L41.5 47C39 43 37 43 35 47Z',
    s: 'M25.5 62V84M36.5 64V90',
  },
  halfup: {
    b: 'M50 -1C57 -1 61 4 60 9C59 14 54 16 49 15C43 15 39 11 40 6C41 1 45 -1 50 -1Z',
    f: 'M28 92C22 62 22 9 58 9C76 9 83 24 78 44C76 36 70 29 62 25C57 35 48 39 46 47C44 62 52 78 47 92C41 97 33 97 28 92Z',
    s: 'M34 86C30 62 32 36 44 22',
  },
  lob: {
    f: 'M30 72C22 54 24 9 58 9C76 9 83 24 78 42C74 32 66 26 56 22C52 32 46 36 45 46C44 56 48 64 46 72C41 76 34 76 30 72Z',
    s: 'M35 66C32 50 34 32 46 20',
  },
  chignon: {
    b: 'M31 50C23 50 19 58 23 64C27 70 36 68 38 60Z',
    f: 'M35 46C30 26 40 9 58 9C72 10 78 20 75.5 32C70 23 62 19 54 21C46 23 43 32 42 46C39 42 37 42 35 46Z',
    s: 'M44 22C49 14 56 12 62 13',
  },
  highpony: {
    b: 'M44 12C36 2 24 4 20 14C16 26 20 40 14 52C26 54 32 40 30 28C30 22 36 18 44 18Z',
    f: 'M35 46C30 26 40 9 58 9C72 10 78 20 75.5 32C70 23 62 19 54 21C46 23 43 32 42 46C39 42 37 42 35 46Z',
    s: 'M24 16C22 24 24 34 20 44',
  },
  wavy: {
    f: 'M35 47C28 40 32 34 30 28C30 18 40 10 52 10C60 6 70 8 74 14C80 18 78 26 76 32C72 28 68 30 64 28C60 32 56 30 52 33C48 32 46 36 44 40L41.5 47C39 43 37 43 35 47Z',
    s: 'M42 22C46 16 52 14 58 14',
  },
  bowl: {
    f: 'M34 50C28 26 40 10 58 10C72 10 80 20 78 40L76 40C70 38 60 38 50 40L44 40L42 50C39 46 37 46 34 50Z',
    s: 'M46 18C52 14 60 13 66 15',
  },
}

const names = <K extends string>(keys: readonly K[]) =>
  Object.fromEntries(keys.map((k) => [k, true])) as Record<K, true>
const HAIR_NAMES = Object.keys(HAIR) as InkHair[]
const GLASSES_NAMES: InkGlasses[] = [
  'none',
  'round',
  'square',
  'cateye',
  'aviator',
  'half',
  'tiny',
  'shield',
  'oval',
  'chunky',
  'wire',
  'hex',
]
const PROP_NAMES: InkProp[] = [
  'none',
  'mug',
  'boba',
  'book',
  'laptop',
  'phone',
  'camera',
  'plant',
  'flower',
  'cat',
  'bird',
  'brush',
  'ball',
  'balloon',
  'gamepad',
  'phones',
  'pencil',
  'donut',
  'icecream',
  'cupcake',
  'mic',
  'trophy',
  'plane',
  'apple',
  'dog',
  'umbrella',
]
export const INK_HAIR: Record<InkHair, true> = names(HAIR_NAMES)
export const INK_GLASSES: Record<InkGlasses, true> = names(GLASSES_NAMES)
export const INK_MOUTHS: Record<InkMouth, true> = names<InkMouth>([
  'smile',
  'dimple',
  'wide',
  'soft',
  'small',
  'bubble',
  'flat',
  'wiggle',
  'grin',
  'bigteeth',
  'open',
  'laugh',
  'laughtongue',
  'o',
  'gum',
  'smirk',
  'smirk2',
  'tongue',
  'whistle',
  'side',
  'pout',
  'yawn',
  'teeth',
])
export const INK_PROPS: Record<InkProp, true> = names(PROP_NAMES)
export const INK_BEARDS: readonly InkBeard[] = [
  'none',
  'beard',
  'moustache',
  'stubble',
  'goatee',
  'handlebar',
]
/** Cuts a seeded beard may come with. */
export const INK_BEARDABLE: readonly InkHair[] = [
  'crop',
  'sweep',
  'curls',
  'spiky',
  'buzz',
  'bald',
  'afro',
  'undercut',
  'slick',
  'mullet',
  'cap',
  'beanie',
  'quiff',
  'flattop',
  'crest',
  'tousled',
  'curtains',
  'sidepart',
  'coils',
  'wavy',
]
const CLOTHES = [
  'tee',
  'hoodie',
  'stripe',
  'shirt',
  'turtle',
  'jacket',
  'dots',
  'dungaree',
  'vneck',
  'polo',
  'check',
  'zip',
  'tie',
  'cable',
] as const
const HAIR_OVER_EARS: InkHair[] = [
  'bob',
  'fringe',
  'long',
  'waves',
  'shag',
  'flip',
  'halfup',
  'lob',
]
const NO_PHONES: InkHair[] = [
  'afro',
  'topknot',
  'curls',
  'spiky',
  'headband',
  'puff',
  'spacebuns',
  'crest',
  'quiff',
  'highpony',
  'flattop',
]
/** Each expression's mouth can be drawn several ways. */
const VARIANTS: Record<CastMouth, readonly InkMouth[]> = {
  smile: ['smile', 'dimple', 'wide'],
  soft: ['soft', 'small', 'bubble'],
  flat: ['flat', 'wiggle', 'small'],
  grin: ['grin', 'bigteeth', 'open'],
  laugh: ['laugh', 'open', 'laughtongue'],
  o: ['o', 'gum'],
  smirk: ['smirk', 'smirk2'],
  cat: ['dimple', 'wide'],
  tongue: ['tongue'],
  whistle: ['whistle'],
  side: ['side'],
  pout: ['pout'],
  yawn: ['yawn'],
}
const BODY = 'M8 102C9 86 20 79 41 73C45 80 55 81 61 73C77 77 88 85 90 102Z'
const r1 = (v: number) => Math.round(v * 10) / 10
const r2 = (v: number) => Math.round(v * 100) / 100

/** Three-quarter portraits in solid black ink, some with a prop. */
export const inkwell: Style<InkwellOptions> = {
  name: 'inkwell',
  defaults: { shape: 'square' },
  options: {
    hair: HAIR_NAMES,
    glasses: GLASSES_NAMES,
    mouth: Object.keys(INK_MOUTHS),
    prop: PROP_NAMES,
    beard: INK_BEARDS,
    expression: Object.keys(CAST),
    shape: [...Object.keys(SHAPES), 'none'],
  },
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('inkwell')
    const hairDrawn = g.pick(HAIR_NAMES)
    const clothes = g.pick(CLOTHES)
    const nose = g.int(0, 3)
    const facialRoll = g.next()
    const wear = g.next()
    // Two portraits in eighteen, plus props that do not fit the hair, have none.
    const propDrawn = g.pick<InkProp>(['none', ...PROP_NAMES])
    const flip = g.next() < 0.5
    const glassesDrawn = g.pick<InkGlasses>(['none', 'none', ...GLASSES_NAMES])
    const mouthRoll = g.next()
    // A slight lean, as a hand would draw it.
    const lean = r2(g.float(-2, 2))
    const expression = pickCast(g.fork('expr'), opts.expression)
    const hair = known(HAIR, opts.hair) ?? hairDrawn
    const H = HAIR[hair]
    const spec = CAST[expression]
    const { eyes: eye, brow, mark } = spec
    const ears = !HAIR_OVER_EARS.includes(hair)
    const asked = known(INK_PROPS, opts.prop) ?? propDrawn
    // A set prop always draws; the ear and hat checks only gate a seeded one.
    const fits =
      opts.prop === asked
        ? true
        : asked === 'phones'
          ? ears && !H.hat && !NO_PHONES.includes(hair)
          : asked === 'pencil'
            ? ears && !H.hat
            : true
    const prop = fits ? asked : 'none'
    // uneven brush line: an ink copy pushed down-right under a paper copy
    const brush = (d: string, fill = W, w = 1.7) =>
      `<path d="${d}" fill="${I}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" transform="translate(.55 .75)"/><path d="${d}" fill="${fill}" stroke="${I}" stroke-width="${w * 0.55}" stroke-linejoin="round"/>`
    let b = H.b ? path(H.b, I) : ''
    b += brush(BODY, clothes === 'turtle' ? I : W)
    let cl = ''
    if (clothes === 'stripe')
      cl = [82, 88, 94, 100]
        .map((y) => line(`M4 ${y + 2}Q50 ${y - 5} 96 ${y + 2}`, I, 2.6))
        .join('')
    if (clothes === 'dots')
      for (let y = 80, k = 0; y < 102; y += 6, k++)
        for (let x = 8 + (k % 2) * 4; x < 96; x += 8) cl += circle(x, y, 1.35, I)
    if (clothes === 'dungaree')
      cl =
        path('M26 102L28 90Q50 94 72 90L74 102Z', I) +
        path('M27 76L34 74L36 92L29 92ZM66 75L73 77L71 92L64 92Z', I) +
        circle(32.5, 91, 1.6, W) +
        circle(67.5, 91, 1.6, W)
    if (clothes === 'jacket')
      cl =
        path('M4 102L6 82L41 72L46 102Z', I) +
        path('M96 102L92 82L61 72L60 102Z', I) +
        line('M36 76L41 92M66 76L64 90', W, 1.2)
    if (clothes === 'shirt')
      cl = line('M51 80L52 102', I, 1.4) + circle(54.5, 88, 1, I) + circle(55, 96, 1, I)
    if (clothes === 'check')
      cl =
        line('M20 76V102M36 74V102M66 74V102M82 78V102', I, 1.6) +
        line('M4 88H96M4 96H96', I, 1.6) +
        line('M28 75V102M74 76V102M4 92H96', I, 0.7)
    if (clothes === 'zip')
      cl =
        line('M51 80V102', I, 1.6) +
        line('M49.4 84H52.6M49.4 88H52.6M49.4 92H52.6M49.4 96H52.6', I, 1) +
        path('M4 96L5 92H96L97 96V102H4Z', I)
    if (clothes === 'tie') cl = path('M49 80L53 80L54.6 95L51 99.4L47.4 95Z', I)
    if (clothes === 'cable')
      cl = [24, 51, 78]
        .map((x) =>
          line(
            `M${x} 74Q${x - 3} 79 ${x} 84Q${x + 3} 89 ${x} 94Q${x - 3} 99 ${x} 104M${x} 74Q${x + 3} 79 ${x} 84Q${x - 3} 89 ${x} 94Q${x + 3} 99 ${x} 104`,
            I,
            1.2,
          ),
        )
        .join('')
    if (clothes === 'hoodie') cl = line('M45 84C44 90 46 92 44 97M57 84C58 90 56 93 58 98', I, 1.7)
    b += `<g clip-path="url(#${id('body')})">${cl}</g>`
    b +=
      brush('M43 54L42.5 73C45 80 56 80 59.5 73L58 62Z') +
      path('M44 57C48 65 54 68 59 67.5L59 72C51 72 46 67 44 60Z', I)
    if (clothes === 'turtle')
      b +=
        path('M40 68C46 74 56 74 61.5 68L62.5 77C56 83 46 83 39.5 77Z', I) +
        line('M43 73.5C48 78 55 78 59 73.5', W, 1.1)
    if (clothes === 'shirt')
      b += brush('M41 72L50 81L44 88L36 75Z') + brush('M60 72L52 81L59 88L66 75Z')
    if (clothes === 'hoodie')
      b += brush('M36 74C34 66 42 66 43 70C46 78 56 78 59 70C61 66 69 67 66 75C60 86 43 86 36 74Z')
    if (['tee', 'stripe', 'dots', 'check', 'cable'].includes(clothes))
      b += line('M41 73C45 81 56 81 61 73', I, clothes === 'cable' ? 3.4 : 2.4)
    if (clothes === 'vneck') b += line('M41 73L51 87L61 73', I, 2.2)
    if (clothes === 'polo')
      b +=
        brush('M41 72L50 80L45 85L37 75Z') +
        brush('M61 72L52 80L57 85L65 75Z') +
        circle(51, 86, 1, I) +
        circle(51, 91, 1, I)
    if (clothes === 'zip') b += brush('M40 68C46 74 56 74 61.5 68L62.5 77C56 83 46 83 39.5 77Z')
    if (clothes === 'tie')
      b +=
        brush('M41 72L50 80L45 84L37 75Z') +
        brush('M61 72L52 80L57 84L65 75Z') +
        path('M48.6 79.4H53.4L52.6 82.4H49.4Z', I)
    b += brush(
      'M36 40C35 25 45 16.5 57 17C69 18 74.5 27 73.5 38C73.5 41 75 43 74.6 46C75.5 53 73 60 69 64C65.5 68 60 69.5 55 67C48 64.5 43 60 40 54C37 51 36 46 36 40Z',
    )
    if (ears)
      b +=
        brush('M41 43C36 39 32.5 43 34 48C35 53 39 55 42 53Z') +
        line('M37 46C39 46 39 49 38 50', I, 1.2)
    const by = 43.5
    const eyeAt = (k: CastEye, x: number) =>
      (
        ({
          dot: () => ellipse(x, by, 1.9, 2.6, I),
          arc: () => line(`M${x - 3} ${by + 1}Q${x} ${by - 3.6} ${x + 3} ${by + 1}`, I, 1.9),
          lid: () => line(`M${x - 3} ${by}Q${x} ${by + 2.8} ${x + 3} ${by}`, I, 1.9),
          half: () =>
            path(`M${x - 2.5} ${by}A2.5 2.7 0 0 0 ${x + 2.5} ${by}Z`, I) +
            line(`M${x - 3.2} ${by - 0.3}L${x + 3.2} ${by - 0.3}`, I, 1.5),
          wide: () =>
            circle(x, by, 3.2, W, `stroke="${I}" stroke-width="1.4"`) +
            circle(x + 0.4, by, 1.35, I),
          side: () =>
            circle(x, by, 3, W, `stroke="${I}" stroke-width="1.3"`) +
            circle(x + 1.2, by + 0.2, 1.5, I),
          up: () =>
            circle(x, by, 3, W, `stroke="${I}" stroke-width="1.3"`) +
            circle(x + 0.6, by - 1.3, 1.5, I),
          squint: () =>
            line(
              x < 60
                ? `M${x - 2.6} ${by - 2.4}L${x + 2.6} ${by}L${x - 2.6} ${by + 2.4}`
                : `M${x + 2.4} ${by - 2.4}L${x - 2.4} ${by}L${x + 2.4} ${by + 2.4}`,
              I,
              1.8,
            ),
          heart: () => heart(x, by, 0.82, I),
          star: () => spark(x, by, 0.82, I),
          shades: () => '',
          wink: () => '',
        }) satisfies Record<CastEye, () => string>
      )[k]()
    if (eye === 'shades')
      b +=
        path(
          'M49 40.4L75 40.4C75.4 46 73.4 49.4 69.6 49.4C66.4 49.4 64.6 47 64 44.4L61.8 44.4C61 47.6 59 49.4 55.6 49.4C51 49.4 48.6 46 49 40.4Z',
          I,
        ) +
        line('M52 46L55 42.4M67.6 46.4L70 43', W, 1.2) +
        line(`M49.6 41.4L${hair === 'bald' || hair === 'buzz' ? 40 : 43} 43`, I, 1.8)
    else
      b +=
        eye === 'wink' ? eyeAt('dot', 55.5) + eyeAt('arc', 69) : eyeAt(eye, 55.5) + eyeAt(eye, 69)
    if (brow === 'worry') b += line('M51.5 39.2Q55 38 59 35.8M66 36Q69 37.4 72.4 39.2', I, 2.1)
    else if (eye !== 'shades') {
      const br = { flat: [0, 0], up: [-0.6, 0], raise: [-2.4, 0.4], high: [-2.4, -2] }[brow] as [
        number,
        number,
      ]
      b += path(
        `M51.5 ${38.4 + br[0]}Q55 ${35.4 + br[0]} 59.5 ${37.4 + br[0]}Q55 ${36.8 + br[0]} 51.5 ${38.4 + br[0]}Z`,
        I,
        `stroke="${I}" stroke-width="1.3" stroke-linejoin="round"`,
      )
      b += path(
        `M66 ${37.4 + br[1]}Q69.5 ${35.6 + br[1]} 72.4 ${38 + br[1]}Q69 ${36.8 + br[1]} 66 ${37.4 + br[1]}Z`,
        I,
        `stroke="${I}" stroke-width="1.3" stroke-linejoin="round"`,
      )
    }
    if (mark === 'blush')
      b += line('M49.5 54.5L51 52M52.5 54.8L54 52.3M70.4 54.4L71.4 52.4', I, 1.1)
    if (mark === 'sweat')
      b += brush(
        'M81 30C82.6 33 83.8 34.4 83.8 36.4A2.8 2.8 0 0 1 78.2 36.4C78.2 34.4 79.4 33 81 30Z',
      )
    if (mark === 'note') {
      const note =
        line('M84 58V49L90 47V55', I, 1.7) +
        ellipse(82.4, 58.4, 2.3, 1.8, I) +
        ellipse(88.4, 55.4, 2.3, 1.8, I)
      b += flip ? `<g transform="translate(174 0) scale(-1 1)">${note}</g>` : note
    }
    if (mark === 'zzz') {
      const z = line('M0 0H7L0 8H7', I, 2)
      b +=
        '<g transform="translate(82 22)' +
        (flip ? ' translate(7 0) scale(-1 1)' : '') +
        '">' +
        z +
        '</g><g transform="translate(90 12) scale(.6)' +
        (flip ? ' translate(7 0) scale(-1 1)' : '') +
        '">' +
        z +
        '</g>'
    }
    b += line(
      [
        'M64 43C65 47 69.5 50 67.5 52.4C66.5 53.4 64.5 53 63.5 52.2',
        'M64.5 45C67 48 68.6 50.6 66.6 52.2L63.8 52.4',
        'M64 44C64.5 48 69 49 68 52C67 54 64 53.5 63 51.5',
        'M66.8 49.8C68.4 51.6 66.6 53.4 63.8 52.4',
      ][nose]!,
      I,
      1.6,
    )
    // Asking always draws one; seeded only with short hair.
    const facial: InkBeard = INK_BEARDS.includes(opts.beard!)
      ? opts.beard!
      : INK_BEARDABLE.includes(hair) && facialRoll < 0.28
        ? facialRoll < 0.09
          ? 'beard'
          : facialRoll < 0.14
            ? 'stubble'
            : facialRoll < 0.21
              ? 'moustache'
              : facialRoll < 0.25
                ? 'goatee'
                : 'handlebar'
        : 'none'
    const BEARD =
      'M40 50C44 50 45 56 50 56.5C54 57 58 54 62 55.5C66 54.5 70 55 74.6 52C75 61 71 72 60 73C49 73 42 64 40 50Z'
    if (facial === 'beard') b += path(BEARD, I)
    if (facial === 'stubble') {
      let d = ''
      for (let y = 51, k = 0; y < 74; y += 2.2, k++)
        for (let x = 40 + (k % 2) * 1.2; x < 76; x += 2.4) d += circle(r1(x), r1(y), 0.55, I)
      b += `<g clip-path="url(#${id('beard')})">${d}</g>`
    }
    const mc = facial === 'beard' ? W : I,
      variants = VARIANTS[spec.mouth] as readonly InkMouth[],
      mouth =
        facial === 'moustache'
          ? undefined
          : (known(INK_MOUTHS, opts.mouth) ?? variants[Math.floor(mouthRoll * variants.length)]!)
    const MOUTHS: Record<InkMouth, () => string> = {
      dimple: () =>
        line('M58 59C61 62.6 66.4 62.6 69.4 58.8', mc, 1.9) +
        line('M56.4 57.4Q57 59 56.4 60', mc, 1.2),
      wide: () => line('M54.6 57.6C58 64.4 68 64.6 71.4 57.4', mc, 1.9),
      small: () => line('M62.4 60C63.6 61 65.4 61 66.6 59.8', mc, 1.9),
      bubble: () => line('M61 60.4C63 61.6 66 61.4 67.4 60M63 63.4H66', mc, 1.5),
      wiggle: () => line('M59.6 60.4Q61.4 58.4 63.2 60.2Q65 62 66.8 60Q68 58.8 69 59.4', mc, 1.8),
      // An open grin with the top teeth only, never a clenched row.
      bigteeth: () =>
        path('M56.6 57.4L71 56.8C71 63 68 65.6 64 65.4C60 65.2 57 62.4 56.6 57.4Z', mc) +
        path('M57.4 57.8L70.2 57.3L69.9 60.2C66 61.4 61.6 61.4 57.9 60.4Z', W) +
        line('M63.8 57.6V60.8', I, 0.9),
      open: () =>
        path(
          'M57 57.6C62 58.8 67 58.6 70.8 57C70.8 63.4 67.6 66 64 65.8C60.4 65.6 57.4 62.4 57 57.6Z',
          mc,
        ),
      laughtongue: () =>
        path(
          'M57 57.2C62 58.6 67 58.4 70.8 56.6C71 64.6 67.6 67 64 66.8C60.2 66.6 57.2 62.6 57 57.2Z',
          mc,
        ) + (facial === 'beard' ? '' : ellipse(64.4, 64, 3.2, 2, W)),
      gum: () =>
        circle(68, 61, 4.6, W, `stroke="${I}" stroke-width="1.5"`) +
        line('M66 59.4Q66.4 58 67.8 57.8', I, 1),
      smirk2: () => line('M60 60.4C63.4 61.6 67.4 60 69.4 57M69.8 56.2L70.6 58.2', mc, 1.8),
      tongue: () =>
        line('M57 58.6C60 61.8 67 62 70 58', mc, 1.8) +
        path(
          'M63 61.2L68.2 60.2C69.6 63.6 68.6 66 66.6 66C64.4 66 63.2 64 63 61.2Z',
          W,
          `stroke="${I}" stroke-width="1.4" stroke-linejoin="round"`,
        ),
      whistle: () => circle(66.4, 60.2, 2, 'none', `stroke="${mc}" stroke-width="1.7"`),
      side: () => line('M60.4 61.2L68.4 58.6', mc, 1.9),
      pout: () => line('M59.6 61.6C62 59 66.4 58.8 68.4 60.8', mc, 1.9),
      yawn: () => ellipse(64.6, 61, 3.1, 4.1, mc),
      teeth: () =>
        path('M58 57.8L70.4 57.4C70.6 61.6 68 63.4 64.2 63.4C60.4 63.4 58 61.4 58 57.8Z', mc) +
        path('M58.6 58.1L69.8 57.8L69.6 59.6C66 60.4 62 60.4 58.9 59.8Z', W),
      smile: () => line('M57 58.6C60 62.4 67 62.6 70 58', mc, 1.9),
      soft: () => line('M60 60C62 61.8 65.6 61.8 67.6 59.8', mc, 1.9),
      flat: () => line('M60 60.4L67.5 59.6', mc, 1.9),
      smirk: () => line('M59.5 60.6C63 61.6 67 60.6 69 57.6', mc, 1.9),
      o: () => ellipse(64.6, 60.6, 2.1, 2.6, mc),
      grin: () =>
        path(
          'M57.5 57.8C62 59 67 58.8 70.4 57.2C70 62.6 67 64.6 64 64.4C60.6 64.2 58 61.6 57.5 57.8Z',
          W,
          `stroke="${I}" stroke-width="1.5" stroke-linejoin="round"`,
        ),
      laugh: () =>
        path(
          'M57.5 57.6C62 58.8 67 58.6 70.4 57C70 64 67 66 64 65.8C60.6 65.6 58 62 57.5 57.6Z',
          mc,
        ) +
        (facial === 'beard'
          ? ''
          : path('M59 58.4C63 59.4 66.4 59 69 58.2L68.6 60C65 61 61.6 61 59.4 60Z', W)),
    }
    // A moustache always sits over its own small smile, so the two can never read as lips.
    b += mouth ? MOUTHS[mouth]() : line('M60.6 60.8C62.6 63.4 66.6 63.4 68.6 60.6', I, 1.6)
    if (facial === 'moustache')
      b += line('M64 56.6C61.6 55.8 59.6 57.4 56.8 57M66 56.6C68 55.8 69.6 57.2 71.6 56.6', I, 2.3)
    // A chin patch over the mouth's lower edge, ringed in paper so an open mouth stays apart from it.
    if (facial === 'goatee')
      b += path(
        'M57.4 64.8C61 66.2 65.8 66 69.2 63.8C70 68.6 66.8 74 62.6 75.6C59 73 57 69.2 57.4 64.8Z',
        I,
        `stroke="${W}" stroke-width="1.2"`,
      )
    if (facial === 'handlebar')
      b += line(
        'M64 56.4C61 55.4 58.6 57.4 56.4 56.8Q54.6 56 55.4 54.4M66 56.4C67.8 55.6 69.2 56.6 70.6 56Q72 55.2 71.4 53.6',
        I,
        2,
      )
    if (H.f) b += path(H.f, I) + (hair === 'afro' ? line('M66 18C73 22 77 30 77 38', I, 5) : '')
    if (H.c)
      b +=
        H.c.map((c) => circle(...c, I)).join('') +
        line(
          'M40 22C43 18 47 19 47 23M55 14C59 11 63 13 62 17M47 29C50 26 54 28 53 31M67 20C70 19 72 21 71 24',
          W,
          1.1,
        )
    if (H.s) b += line(H.s, W, 1.15)
    if (H.dots)
      for (let y = 18.5, k = 0; y < 40; y += 2.8, k++)
        for (let x = 37 + (k % 2) * 1.5; x < 73; x += 3)
          if (
            ((x - 55.5) / 18.5) ** 2 + ((y - 38) / 20) ** 2 < 0.98 &&
            (y < 29 || x < 46 - (y - 29) * 0.5)
          )
            b += circle(r1(x), r1(y), 0.8, I)
    if (H.side)
      for (let y = 33; y < 47; y += 2.6)
        for (let x = 36.6 + (y % 2); x < 42 - (y - 33) * 0.1; x += 2.5)
          b += circle(r1(x), r1(y), 0.75, I)
    if (H.br)
      b +=
        H.br.map((c) => circle(...c, I)).join('') +
        line('M35 62L41 60M34 70L41 68.4M36 77.6L42 76', W, 1.1) +
        circle(43.4, 92.4, 2, W, `stroke="${I}" stroke-width="1.4"`)
    if (H.band)
      b +=
        path(
          'M35.6 37C42 25.4 60 21 74.4 25.4L74.6 31.6C60 27.6 46 31 38.4 42Z',
          W,
          `stroke="${I}" stroke-width="1.5" stroke-linejoin="round"`,
        ) + line('M44 31L46 34M54 26.4L55.4 30M65 25L65.6 28.6', I, 1.2)
    if (H.hat === 'cap')
      b +=
        '<g transform="translate(0 -3)">' +
        brush('M34 35C32.6 16 45 7.6 57.6 8.6C70 9.6 77.6 20 76.6 32C62 27 48 29 34 35Z', I) +
        brush('M58 29.6C68 25.6 84 27 93 33.4C94.4 36.6 91 38.6 87 37.4C78 34 68 33.4 60 35Z') +
        circle(57.4, 8.6, 2, I) +
        line('M56 10C50 14 46 22 46 30', W, 1.2) +
        '</g>'
    else if (H.hat === 'bucket')
      b +=
        '<g transform="translate(0 -4)">' +
        brush('M39 27C40 14 48 7.6 58 8C69 8.4 75 16 76 25.4Z') +
        brush(
          'M27 37C36 25.6 70 20 86 30.6C89 36.6 86 41 81.4 40.4C68 33.4 46 35.4 32 42.4C27 43 25.4 39.6 27 37Z',
          I,
        ) +
        line('M40 24C50 19.6 66 18.6 75.4 22', I, 2.4) +
        '</g>'
    else if (H.hat)
      b +=
        '<g transform="translate(-.5 -5)">' +
        brush('M34 33C33 17 45 9 57 9.6C70 10 78 19 77.5 31Z') +
        brush(
          'M32.5 30C46 36 66 35 78.5 28C81 33 80.6 36 79 38C66 44 46 44 33.5 40C31.5 37 31.5 33 32.5 30Z',
          I,
        ) +
        line('M44 34.5L45 41M55 35L55.5 42M66 34L66.5 40.5', W, 1.1) +
        line('M43 28C43 22 46 17 49 14M55 29C55 22 56 18 57 14M68 28C68 22 66 18 63 15', I, 1.3) +
        '</g>'
    const worn = eye === 'shades' ? 'none' : (known(INK_GLASSES, opts.glasses) ?? glassesDrawn),
      rim = `stroke="${I}" stroke-width="1.7" stroke-linejoin="round"`,
      ga = `fill="none" ${rim}`,
      arm = line(`M61.4 42.6Q63 41.4 64.8 42.6M49.6 42.6L${ears ? 41 : 46} 43.6`, I, 1.6)
    if (worn !== 'none') {
      const GLASSES: Record<Exclude<InkGlasses, 'none'>, string> = {
        round:
          circle(55.5, by + 0.3, 5.9, 'none', rim) +
          `<ellipse cx="69.6" cy="${by + 0.3}" rx="4.6" ry="5.8" ${ga}/>`,
        square: `<rect x="49.6" y="38.8" width="11.6" height="9.8" rx="2" ${ga}/><rect x="65" y="38.8" width="9.4" height="9.8" rx="2" ${ga}/>`,
        cateye: path(
          'M48 38C53 39.4 58 39 61.4 40.4C62 46 59 49 55.4 49C51.4 49 49.6 45 48 38ZM65 40.4C68 39 72 39.4 76.4 37.6C75.8 45 73.4 49 69.8 49C66.4 49 64.6 46 65 40.4Z',
          'none',
          rim,
        ),
        aviator:
          path(
            'M49.4 39.4H61.4C61.6 46 59.6 50.4 55.6 50.4C51.4 50.4 49 46 49.4 39.4ZM65 39.4H75C75.2 46 73.6 50.2 70 50.2C66.6 50.2 64.8 46 65 39.4Z',
            'none',
            rim,
          ) + line('M60.6 38.6H66', I, 1.4),
        half:
          line('M49.6 39.6H61.4M65 39.6H74.6', I, 2.6) +
          path(
            'M49.6 40C49.8 49 61.2 49 61.4 40M65 40C65.2 49 74.4 49 74.6 40',
            'none',
            `stroke="${I}" stroke-width=".9"`,
          ),
        tiny: `<ellipse cx="55.6" cy="46" rx="4.4" ry="3" ${ga}/><ellipse cx="69.6" cy="46" rx="3.6" ry="3" ${ga}/>`,
        oval:
          `<ellipse cx="55.5" cy="${by + 0.6}" rx="6" ry="4.4" ${ga}/>` +
          `<ellipse cx="69.6" cy="${by + 0.6}" rx="4.8" ry="4.4" ${ga}/>`,
        chunky:
          circle(55.5, by + 0.3, 5.6, 'none', `stroke="${I}" stroke-width="2.8"`) +
          `<ellipse cx="69.6" cy="${by + 0.3}" rx="4.4" ry="5.6" fill="none" stroke="${I}" stroke-width="2.8"/>`,
        wire:
          circle(55.5, by + 0.3, 5.2, 'none', `stroke="${I}" stroke-width="1"`) +
          `<ellipse cx="69.6" cy="${by + 0.3}" rx="4" ry="5.2" fill="none" stroke="${I}" stroke-width="1"/>`,
        hex: path(
          'M61.5 43.8L58.5 49H52.5L49.5 43.8L52.5 38.6H58.5ZM74.4 43.8L72 49H67.2L64.8 43.8L67.2 38.6H72Z',
          'none',
          rim,
        ),
        shield:
          path('M48.6 38.6H75.6L74.6 47.6C70 50 66.4 49 63.6 46C60 49.4 53 50 49.6 47.6Z', I) +
          line('M52.4 46L55.6 41M67 46L69.6 41.6', W, 1.2),
      }
      b += GLASSES[worn] + (worn === 'shield' ? line(`M49 40L${ears ? 41 : 46} 43`, I, 1.8) : arm)
    } else if (ears && wear > 0.82)
      b += circle(37.6, 55.4, 1.9, W, `stroke="${I}" stroke-width="1.3"`)
    if (prop === 'phones')
      b +=
        line('M38 45C30 22 42 6.5 57 6.5C66 6.5 72 10 75 16', I, 5) +
        line('M38 45C30 22 42 6.5 57 6.5C66 6.5 72 10 75 16', W, 2) +
        brush('M33 40C38 37 43 41 43.5 48C44 54 40 58 35 56C30 54 29 43 33 40Z')
    if (prop === 'pencil')
      b += `<g transform="translate(-9 -1) rotate(-20 42 38)">${brush('M28 36.5L50 36.5L54 38.4L50 40.4L28 40.4Z')}${path('M51.6 37.4L54 38.4L51.6 39.4Z', I)}</g>`
    if (prop === 'mug')
      b +=
        brush('M66 78L84 78L83 102L67 102Z') +
        line('M84 83C91 82 91 92 83.5 92', I, 2) +
        line('M71 73C69 70 73 68 71 65M78 73C76 70 80 68 78 65', I, 1.4) +
        path(
          'M75 92C70 88.6 70 84.4 72.6 84.4C74 84.4 75 86 75 86C75 86 76 84.4 77.4 84.4C80 84.4 80 88.6 75 92Z',
          I,
        )
    if (prop === 'book')
      b +=
        brush('M62 80L80 76L88 97L70 102Z', I) +
        line('M67 84L77 81.6M69 88.6L76 87', W, 1.5) +
        brush('M64 92C62 88 66 86 70 88L74 91C76 94 72 98 68 97Z')
    if (prop === 'boba')
      b +=
        line('M78 80L82 62', I, 2.6) +
        brush('M66 76L86 76L83 102L69 102Z') +
        line('M65 76H87', I, 3) +
        (
          [
            [72, 97],
            [77, 98],
            [80.4, 93.6],
            [74.6, 93],
            [70.4, 92],
          ] as const
        )
          .map(([x, y]) => circle(x, y, 1.7, I))
          .join('') +
        line('M67.4 86Q76 83 84.8 86', I, 1.2)
    if (prop === 'laptop') b += brush('M54 78L92 78L95 102L51 102Z', I) + heart(73, 90, 1.1, W)
    if (prop === 'phone')
      b +=
        brush('M72 64L86 66L83 92L69 90Z', I) +
        circle(75.4, 68, 1.6, W) +
        brush('M66 84C64 80 70 78 74 81L77 85C79 90 76 102 70 102L64 102Z')
    if (prop === 'camera')
      b +=
        brush('M58 80L64 80L67 75L79 75L82 80L90 80L90 100L58 100Z', I) +
        circle(74, 89.4, 7, W) +
        circle(74, 89.4, 4, I) +
        circle(72.6, 88, 1.2, W) +
        circle(86, 84, 1.3, W) +
        line('M58 82C52 80 44 78 40 76M90 82C92 80 92 78 88 78', I, 1.5)
    if (prop === 'flower')
      b +=
        line('M78 102C80 92 79 84 78 78M79 92C84 92 87 88 88 85', I, 1.8) +
        [0, 72, 144, 216, 288]
          .map(
            (a) =>
              '<g transform="rotate(' +
              a +
              ' 78 70)">' +
              brush('M78 70C73 66 74 59 78 59C82 59 83 66 78 70Z') +
              '</g>',
          )
          .join('') +
        circle(78, 70, 3.2, I)
    if (prop === 'cat')
      b +=
        brush(
          'M62 102C61 90 62 84 66 80L64 70L71 75Q76 73.6 81 75L88 70L86 80C90 84 92 92 91 102Z',
          I,
        ) +
        circle(72, 82, 1.7, W) +
        circle(80.4, 82, 1.7, W) +
        path('M74.6 85.6H77.8L76.2 87.4Z', W) +
        line('M69 87L62.5 86M69 89L63 90.4M83.4 87L90 86M83.4 89L89.4 90.4', W, 0.9)
    if (prop === 'bird')
      b +=
        path('M66 81L58 90L70 86Z', I) +
        brush(
          'M64 78C64 70 72 66 78 68C82 69 84 72 84 75L89 77L84 79C83 84 78 87 73 86C68 85 64 83 64 78Z',
        ) +
        path('M66 78C68 74 74 75 76 80C73 83 68 83 66 78Z', I) +
        circle(79.6, 73.2, 1.3, I) +
        line('M72 86L72 90M76 86L76 89.6', I, 1.4)
    if (prop === 'brush')
      b +=
        line('M74 98L84 70', I, 3) +
        path('M82.4 70C80 64 84 60 88.6 56C89.6 62 89.6 67 86.6 71.4Z', I) +
        brush('M66 95C64 89 70 86 75 88L80 91C82 96 78 102 72 102L68 102Z')
    if (prop === 'ball')
      b +=
        brush('M76 72A15 15 0 1 1 76 102A15 15 0 1 1 76 72Z') +
        line('M61 87H91M76 72V102M66 76C72 82 72 92 66 98M86 76C80 82 80 92 86 98', I, 1.6)
    if (prop === 'balloon')
      b +=
        line('M89 60C87 74 92 84 84 98', I, 1.4) +
        '<g transform="translate(24 10) scale(.76)">' +
        brush(
          'M86 34C94 34 98 41 97 48C96 56 91 61 86 62C81 61 76 56 75 48C74 41 78 34 86 34Z',
          I,
        ) +
        line('M80 44C80.4 41 82 39 84 38.4', W, 1.6) +
        path('M84 64.4L88 64.4L86 61Z', I) +
        '</g>'
    if (prop === 'gamepad')
      b +=
        brush(
          'M60 84C62 79 68 80 71 82L81 82C84 80 90 79 92 84C95 92 95 100 90 100C86 100 84 94 81 94L71 94C68 94 66 100 62 100C57 100 57 92 60 84Z',
          I,
        ) +
        line('M67 85V90M64.5 87.5H69.5', W, 1.6) +
        circle(84, 86, 1.3, W) +
        circle(87, 89, 1.3, W) +
        circle(81.4, 89.4, 1.3, W)
    if (prop === 'plant')
      b +=
        path(
          'M76 84C64 80 64 70 66 67C74 69 77 76 76 84ZM76 84C78 72 86 68 91 69C91 78 84 84 76 84ZM76 82C70 72 74 62 78 60C82 66 81 76 76 82Z',
          I,
        ) + brush('M66 83L86 83L83 102L69 102Z')
    if (prop === 'donut')
      b +=
        brush('M76 74A13 13 0 1 1 76 100A13 13 0 1 1 76 74Z') +
        path(
          'M65 84C66 77 72 75 76 75C82 75 87 78 87.6 84C85 86 84 83 82 85C80 88 78 84 76 86C74 89 71 85 69 87C67 89 65 87 65 84Z',
          I,
        ) +
        line('M70 80L72 79M80 79L82 80.4M75 78.4L76.6 77.8', W, 1) +
        circle(76, 87, 4, W, `stroke="${I}" stroke-width="1.4"`)
    if (prop === 'icecream')
      b +=
        brush('M70 82L82 82L76 102Z') +
        line('M72 86L79 92M80 86L73 92', I, 1) +
        brush('M68 82C66 74 70 68 76 68C82 68 86 74 84 82Z', I) +
        line('M71 76C71 73 73 71 75 70.6', W, 1.3)
    if (prop === 'cupcake')
      b +=
        brush('M67 86L85 86L82 102L70 102Z') +
        line('M71 88L72 100M76 88V101M81 88L80 100', I, 1.2) +
        brush(
          'M65 86C64 80 68 78 70 78C70 74 74 72 76 72C78 72 82 74 82 78C84 78 88 80 87 86Z',
          I,
        ) +
        circle(76, 70, 2.4, I)
    if (prop === 'mic')
      b +=
        line('M76 102L79 82', I, 4) +
        brush('M73 72A8 8 0 1 0 89 72A8 8 0 1 0 73 72Z', I) +
        line('M75 69H87M74 73H88M76 77H86', W, 0.9) +
        brush('M68 92C66 86 72 84 76 86L80 88C82 94 78 102 72 102L68 102Z')
    if (prop === 'trophy')
      b +=
        brush('M68 70H86V76C86 84 82 88 77 88C72 88 68 84 68 76Z') +
        line('M68 73C62 73 62 81 69 81M86 73C92 73 92 81 85 81', I, 1.8) +
        path('M75 88H79V94H75Z', I) +
        brush('M69 94H85V100H69Z', I) +
        spark(77, 78, 0.6, I)
    if (prop === 'plane')
      b +=
        brush('M60 86L92 70L80 96L74 86Z') +
        line('M74 86L92 70', I, 1.2) +
        path('M74 86L76 94L80 90Z', I)
    if (prop === 'apple')
      b +=
        brush(
          'M76 78C70 72 62 76 62 86C62 96 70 102 76 99C82 102 90 96 90 86C90 76 82 72 76 78Z',
          I,
        ) +
        line('M76 78C76 74 77 71 79 69', I, 1.8) +
        path('M78 72C80 67 86 66 88 68C86 72 82 73 78 72Z', I) +
        line('M68 82C67 85 67 88 68 90', W, 1.3)
    if (prop === 'dog')
      b +=
        brush('M64 102C63 90 66 84 76 82C86 84 89 90 88 102Z') +
        brush('M66 76C66 68 70 64 76 64C82 64 86 68 86 76C86 82 82 86 76 86C70 86 66 82 66 76Z') +
        path(
          'M67 68C62 68 60 76 63 82C66 80 68 76 68 72ZM85 68C90 68 92 76 89 82C86 80 84 76 84 72Z',
          I,
        ) +
        circle(72.4, 74, 1.4, I) +
        circle(79.6, 74, 1.4, I) +
        ellipse(76, 79, 2, 1.4, I) +
        line('M74 82Q76 83.6 78 82', I, 1.1)
    if (prop === 'umbrella')
      b +=
        line('M80 64V96Q80 100 76.6 100Q73.4 100 73.4 97', I, 1.8) +
        brush(
          'M62 66C64 53 96 53 98 66C95 63 92 63 89 66C86 63 83 63 80 66C77 63 74 63 71 66C68 63 65 63 62 66Z',
          I,
        )
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'square')
    const defs = [`<clipPath id="${id('body')}"><path d="${BODY}"/></clipPath>`]
    if (facial === 'stubble')
      defs.push(`<clipPath id="${id('beard')}"><path d="${BEARD}"/></clipPath>`)
    const body = tiled(
      `<rect width="100" height="100" fill="#f3f0e8"/>`,
      `<g transform="translate(3 6) scale(.94) rotate(${lean} 50 100)">${flip ? mirror(b) : b}</g>`,
      defs,
      id,
      shape,
      null,
    )
    const picks: Record<string, unknown> = {
      hair,
      clothes,
      glasses: worn,
      prop,
      expression,
      beard: facial,
      facing: flip ? 'left' : 'right',
    }
    if (mouth) picks.mouth = mouth
    if (shape !== 'square') picks.shape = shape
    return { defs: defs.join(''), body: tidy(body), picks }
  },
}
