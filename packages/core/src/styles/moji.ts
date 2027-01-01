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
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { starD } from '../parts/shapes.ts'
import { SHAPES } from '../parts/tile.ts'
import { lch } from './paint.ts'

export type MojiHair =
  | 'crop'
  | 'quiff'
  | 'part'
  | 'curls'
  | 'afro'
  | 'bob'
  | 'bangs'
  | 'long'
  | 'waves'
  | 'bun'
  | 'buns'
  | 'pony'
  | 'braids'
  | 'buzz'
  | 'bald'
  | 'pixie'
  | 'mullet'
  | 'undercut'
  | 'shag'
  | 'headband'
  | 'cap'
  | 'bucket'
  | 'beanie'
  | 'spiky'
  | 'curtains'
  | 'slick'
  | 'flattop'
  | 'locs'
  | 'pigtails'
  | 'halfup'
  | 'lob'
  | 'tousled'
  | 'puffs'
export type MojiOutfit =
  | 'crew'
  | 'turtle'
  | 'hoodie'
  | 'collar'
  | 'stripe'
  | 'vee'
  | 'dungaree'
  | 'polka'
  | 'block'
  | 'check'
  | 'varsity'
  | 'zip'
  | 'tiedye'
  | 'puffer'
  | 'heart'
  | 'blazer'
  | 'muffler'
  | 'pocket'
  | 'raglan'
  | 'cardigan'
  | 'bowtie'
  | 'chevron'
  | 'star'
  | 'pinstripe'
export type MojiBeard = 'none' | 'beard' | 'moustache' | 'stubble' | 'goatee' | 'handlebar'
export type MojiOptions = {
  /** Hair over the ears drops seeded headphones or earrings, and only short cuts grow a seeded beard. */
  hair?: MojiHair
  /** Skin tone; the seed picks one when unset. A seeded hair colour too close to it turns dark. */
  skin?: MojiSkin
  /** Hair colour; the seed picks one when unset. */
  haircolor?: MojiHaircolor
  outfit?: MojiOutfit
  /** Seeded only with short hair; asking always draws it. */
  beard?: MojiBeard
  palette?: PaletteName
  /** The shades expressions wear their own shades in place of any glasses. */
  expression?: CastExpression
  /** Default `circle`, which the hair may rise out of; `none` draws the person alone. */
  shape?: PersonaShape
}

/** `b` behind the head, `f` in front, `s` strands of light, `c` curls. */
type Hair = {
  b?: string
  f?: string
  s?: string
  c?: [number, number, number][]
  braid?: 1
  band?: 1
  fade?: 1
  fadeside?: 1
  /** Blunt sideburns down to the ear, so the cut has no point and no bare temple. */
  burns?: 1
  hat?: 1 | 'cap' | 'bucket'
}
const HEAD = 'M27 40C27 22 37 13 50 13C63 13 73 22 73 40L73 48C73 63 63 73 51 73C38 73 27 63 27 48Z'
const SHIRT = 'M2 104C4 88 18 80 38 76L62 76C82 80 96 88 98 104Z'
const HAIR: Record<MojiHair, Hair> = {
  crop: {
    f: 'M25 45C20 22 34 7 53 7C70 7 81 21 76 46C74 42 73 39 72 34C64 35 52 33 44 26C38 31 30 34 29 44Z',

    burns: 1,
  },
  quiff: {
    f: 'M25 46C18 30 20 18 30 14C32 5 48 1 62 3C78 4 84 16 78 26C80 34 78 42 76 46C74 42 73 38 72 33C62 34 46 33 36 25C31 30 29 38 28.5 45Z',
    s: 'M36 17C46 11 58 10 70 13',

    burns: 1,
  },
  part: {
    f: 'M24 47C19 22 32 6 52 6C71 6 82 21 76 47C74 42 74 36 72 31C58 30 46 25 41 17C37 27 30 34 28.5 46Z',
    s: 'M41 17C44 12 50 10 56 10',

    burns: 1,
  },
  curls: {
    c: [
      [26, 40, 7],
      [24, 29, 9],
      [30, 18, 10],
      [41, 11, 10],
      [53, 9, 10],
      [65, 12, 10],
      [74, 21, 9],
      [77, 32, 8],
      [74, 42, 5],
      [35, 24, 8],
      [48, 20, 9],
      [61, 21, 9],
      [69, 28, 7],
    ],
  },
  afro: {
    b: 'M50 -1C72 -1 89 14 88 36C88 50 80 58 72 58L28 58C20 58 12 50 12 36C11 14 28 -1 50 -1Z',
    f: 'M25 46C20 22 34 8 50 8C66 8 80 22 75 46C72 36 66 29 50 28C34 29 28 36 25 46Z',
  },
  bob: {
    b: 'M50 5C75 5 86 24 84 46C84 58 85 66 82 72C72 78 28 78 18 72C15 66 16 58 16 46C14 24 25 5 50 5Z',
    f: 'M25 48C20 24 32 8 50 8C68 8 80 24 75 48C75 38 70 29 62 25C54 33 36 35 30 36C27 40 26 44 25 48Z',
  },
  bangs: {
    b: 'M50 5C75 5 87 24 85 46C85 60 86 72 82 80L66 78L34 78L18 80C14 72 15 60 15 46C13 24 25 5 50 5Z',
    f: 'M24 50C19 22 32 8 50 8C68 8 81 22 76 50C75 44 74 40 73 37C60 39 40 39 27 37C26 40 25 44 24 50Z',
    s: 'M41 37L42 24M51 38L51 25M61 37L60 24',
  },
  long: {
    b: 'M50 4C76 4 88 24 86 46C85 64 90 80 92 98L64 98L36 98L8 98C10 80 15 64 14 46C12 24 24 4 50 4Z',
    f: 'M25 50C19 24 32 8 50 8C68 8 81 24 75 50C75 38 68 28 52 20C46 30 34 34 29 40C27 43 26 46 25 50Z',
  },
  waves: {
    b: 'M50 4C74 3 86 18 85 34C92 42 82 48 88 58C95 68 86 74 88 84C82 94 66 88 60 84L40 84C34 88 18 94 12 84C14 74 5 68 12 58C18 48 8 42 15 34C14 18 26 3 50 4Z',
    f: 'M25 48C18 24 32 8 50 8C69 8 82 25 75 48C76 36 70 27 60 23C52 32 34 33 29 40C27 43 26 45 25 48Z',
    s: 'M34 22C40 14 48 12 56 13',
  },
  bun: {
    b: 'M50 -2C59 -2 63 4 62 9C61 15 56 17 50 17C44 17 39 15 38 9C37 4 41 -2 50 -2Z',
    f: 'M25 47C21 24 33 10 50 10C67 10 79 24 75 47C73 36 66 27 50 25C34 27 27 36 25 47Z',
    s: 'M41 21C44 17 47 15 50 14',

    burns: 1,
  },
  buns: {
    b: 'M24 4C33 3 37 10 36 17C34 24 22 26 16 21C11 14 15 5 24 4ZM76 4C67 3 63 10 64 17C66 24 78 26 84 21C89 14 85 5 76 4Z',
    f: 'M25 47C20 24 33 9 50 9C67 9 80 24 75 47C74 37 66 30 50 18C34 30 26 37 25 47Z',

    burns: 1,
  },
  pony: {
    b: 'M66 12C88 4 100 24 93 46C90 58 93 68 97 74C82 78 74 64 78 48C80 36 76 28 66 24Z',
    f: 'M25 47C20 24 33 9 50 9C67 9 80 24 75 47C75 36 68 28 58 24C48 30 32 32 28 40Z',
    s: 'M44 19C50 14 58 13 64 15',

    burns: 1,
  },
  braids: {
    f: 'M25 48C20 24 33 9 50 9C67 9 80 24 75 48C74 38 66 30 50 20C34 30 26 38 25 48Z',
    braid: 1,

    burns: 1,
  },
  buzz: {
    f: 'M27 42C25 24 36 13 50 13C64 13 75 24 73 42C71 34 67 28 62 26C54 24 46 24 38 26C33 28 29 34 27 42Z',
    fade: 1,
  },
  bald: {},
  pixie: {
    f: 'M24 50C18 26 32 6 52 6C74 6 82 24 76 48C74 44 73 40 71 36C60 38 46 34 36 26C33 32 30 38 28.5 48L27 54Z',
    s: 'M40 18C46 13 54 12 61 15',

    burns: 1,
  },
  mullet: {
    b: 'M24 36C16 54 20 72 12 80C26 84 38 78 40 70L60 70C62 78 74 84 88 80C80 72 84 54 76 36Z',
    f: 'M25 45C20 22 34 7 53 7C70 7 81 21 76 46C74 42 73 39 72 34C64 35 52 33 44 26C38 31 30 34 29 44Z',

    burns: 1,
  },
  undercut: {
    f: 'M29 31C25 12 40 4 56 5C75 6 80 20 72.6 33C62 34 46 34 38 27C35 29 32 31 29 31Z',
    s: 'M42 15C48 11 56 10 64 14',
    fadeside: 1,
  },
  shag: {
    b: 'M50 5C74 5 86 24 83 44L88 56L82 58L86 70L76 66L24 66L14 70L18 58L12 56L17 44C14 24 26 5 50 5Z',
    f: 'M25 50C19 24 32 8 50 8C68 8 81 24 75 50C75 42 73 38 71 34L65 39L60 31L52 38L45 30L38 38L32 33C28 38 26 44 25 50Z',
  },
  headband: {
    b: 'M50 4C74 3 86 18 85 34C92 42 82 48 88 58C92 66 84 70 80 70L20 70C16 70 8 66 12 58C18 48 8 42 15 34C14 18 26 3 50 4Z',
    f: 'M25 48C18 24 32 8 50 8C69 8 82 25 75 48C76 36 70 30 62 27C50 24 38 26 32 31C28 36 26 42 25 48Z',
    band: 1,
  },
  cap: { hat: 'cap', b: 'M25 34L24 54C28 56 30 52 30 46L70 46C70 52 72 56 76 54L75 34Z' },
  bucket: { hat: 'bucket', b: 'M24 34L22 60C28 62 30 54 30 46L70 46C70 54 72 62 78 60L76 34Z' },
  beanie: { hat: 1, b: 'M24 34L23 54C27 56 30 52 30 46L70 46C70 52 73 56 77 54L76 34Z' },
  spiky: {
    f: 'M25 46C21 30 24 20 30 16L28 6L38 11L42 1L50 9L58 1L62 11L72 6L70 16C76 20 79 30 75 46C74 42 73 39 72 34C62 33 48 31 40 26C35 30 30 35 28.5 45Z',

    burns: 1,
  },
  curtains: {
    f: 'M25 48C19 24 32 8 50 8C68 8 81 24 75 48C74 40 70 33 62 30C56 28 52 24 50 18C48 24 44 28 38 30C30 33 26 40 25 48Z',
    s: 'M49 16C47 13 44 12 40 13M51 16C53 13 56 12 60 13',

    burns: 1,
  },
  slick: {
    f: 'M26 42C22 20 36 8 52 8C68 8 79 18 75 42C73 34 72 30 70 27C60 25 42 25 31 28C29 32 27 36 26 42Z',
    s: 'M34 20C44 14 58 13 68 18M36 25C46 20 58 19 67 23',

    burns: 1,
  },
  flattop: {
    f: 'M27 42V14Q27 9 32 9H68Q73 9 73 14V42C72 34 70 30 68 28C58 26 42 26 32 28C30 30 28 34 27 42Z',
    fadeside: 1,
  },
  locs: {
    b: 'M50 4C74 4 86 22 84 42L86 86Q86 90 82 90Q78 90 78 86L77 60H72V92Q72 96 68 96Q64 96 64 92V66H36V92Q36 96 32 96Q28 96 28 92V60H23L22 86Q22 90 18 90Q14 90 14 86L16 42C14 22 26 4 50 4Z',
    f: 'M25 48C20 24 32 8 50 8C68 8 80 24 75 48C75 38 70 29 62 25C54 33 36 35 30 36C27 40 26 44 25 48Z',
    s: 'M18 50V82M82 50V82',
  },
  pigtails: {
    b: 'M24 30C12 32 6 46 8 60C10 70 18 74 22 66C18 58 20 46 26 40ZM76 30C88 32 94 46 92 60C90 70 82 74 78 66C82 58 80 46 74 40Z',
    f: 'M25 48C20 24 33 9 50 9C67 9 80 24 75 48C74 38 66 30 50 20C34 30 26 38 25 48Z',

    burns: 1,
  },
  halfup: {
    b: 'M50 -4C58 -4 61 1 60 6C59 10 56 12 50 12C44 12 41 10 40 6C39 1 42 -4 50 -4ZM50 6C76 6 88 24 86 46C85 64 90 80 92 98H8C10 80 15 64 14 46C12 24 24 6 50 6Z',
    f: 'M25 50C19 24 32 9 50 9C68 9 81 24 75 50C74 38 68 26 50 22C32 26 26 38 25 50Z',
  },
  lob: {
    b: 'M50 4C75 4 86 24 85 46C85 58 88 66 86 74C70 80 30 80 14 74C12 66 15 58 15 46C14 24 25 4 50 4Z',
    f: 'M24 52C18 24 32 6 54 7C72 8 82 24 76 50C75 40 72 32 66 27C56 32 40 30 32 22C28 30 25 40 24 52Z',
  },
  tousled: {
    f: 'M25 46C20 26 28 12 38 10C40 4 50 4 54 8C60 4 70 6 72 14C80 18 80 32 76 46C74 42 72 38 71 33L66 36L62 30L56 34L50 28L44 33L38 29L33 35C30 38 29 42 28.5 45Z',

    burns: 1,
  },
  puffs: {
    b: 'M14 16A12 12 0 1 0 38 16A12 12 0 1 0 14 16ZM62 16A12 12 0 1 0 86 16A12 12 0 1 0 62 16Z',
    f: 'M25 47C20 24 33 9 50 9C67 9 80 24 75 47C74 37 66 30 50 18C34 30 26 37 25 47Z',

    burns: 1,
  },
}

const names = <K extends string>(keys: readonly K[]) =>
  Object.fromEntries(keys.map((k) => [k, true])) as Record<K, true>
const HAIR_NAMES = Object.keys(HAIR) as MojiHair[]
const OUTFITS: MojiOutfit[] = [
  'crew',
  'turtle',
  'hoodie',
  'collar',
  'stripe',
  'vee',
  'dungaree',
  'polka',
  'block',
  'check',
  'varsity',
  'zip',
  'tiedye',
  'puffer',
  'heart',
  'blazer',
  'muffler',
  'pocket',
  'raglan',
  'cardigan',
  'bowtie',
  'chevron',
  'star',
  'pinstripe',
]
export const MOJI_HAIR: Record<MojiHair, true> = names(HAIR_NAMES)
/** The expressions Moji, Inkwell and Isometric share. */
export const MOJI_EXPRESSIONS: Record<CastExpression, true> = names(
  Object.keys(CAST) as CastExpression[],
)
export const MOJI_OUTFITS: Record<MojiOutfit, true> = names(OUTFITS)
export const MOJI_BEARDS: readonly MojiBeard[] = [
  'none',
  'beard',
  'moustache',
  'stubble',
  'goatee',
  'handlebar',
]
/** Cuts a seeded beard may come with. */
export const MOJI_BEARDABLE: readonly MojiHair[] = [
  'crop',
  'quiff',
  'part',
  'curls',
  'buzz',
  'bald',
  'beanie',
  'afro',
  'spiky',
  'curtains',
  'slick',
  'flattop',
  'tousled',
]
/** Hair that a clip can sit in. */
const CLIPPABLE: MojiHair[] = ['bob', 'bangs', 'long', 'waves', 'pixie', 'shag', 'lob', 'halfup']
/** Ten skin tones, given equal weight; the last four fill the gaps between the first six. */
const SKINS = [
  [0.9, 0.05, 62],
  [0.83, 0.075, 60],
  [0.75, 0.09, 58],
  [0.65, 0.095, 55],
  [0.54, 0.085, 50],
  [0.43, 0.065, 46],
  [0.87, 0.06, 84],
  [0.79, 0.085, 42],
  [0.69, 0.1, 72],
  [0.35, 0.05, 40],
] as const
/** The `skin` option's name for each tone: the first six lightest first, then the four in between. */
export const MOJI_SKINS = [
  'ivory',
  'cream',
  'sand',
  'almond',
  'caramel',
  'cocoa',
  'wheat',
  'peach',
  'honey',
  'umber',
] as const
export type MojiSkin = (typeof MOJI_SKINS)[number]
const TONE_NAMES = ['black', 'espresso', 'brown', 'copper', 'blond', 'grey', 'pink'] as const
export type MojiHaircolor = (typeof TONE_NAMES)[number]
const TONES = [
  [0.23, 0.03, 300],
  [0.3, 0.05, 40],
  [0.42, 0.09, 45],
  [0.56, 0.14, 45],
  [0.8, 0.12, 85],
  [0.7, 0.012, 270],
  [0.64, 0.17, 355],
] as const

const GROUNDS = [
  '#ffd166',
  '#b8d8f8',
  '#ffc9b5',
  '#cdb9f5',
  '#a8e6cf',
  '#ffb3c7',
  '#f7e1a0',
  '#bfe3e0',
  '#e8e2d6',
]
const CLOTHS = [
  '#ef476f',
  '#26547c',
  '#2f5bd7',
  '#1f8a70',
  '#f2545b',
  '#37306b',
  '#ff8c61',
  '#e4572e',
  '#17bebb',
  '#f4a259',
  '#5b3a8c',
  '#ffb703',
  '#8ac6d0',
  '#f78fb3',
  '#6a994e',
  '#fff1d6',
  '#2b2d42',
  '#9b5de5',
]

/** Flat, colourful portraits with hair that rises out of the circle. */
export const moji: Style<MojiOptions> = {
  name: 'moji',
  defaults: { shape: 'circle' },
  options: {
    hair: HAIR_NAMES,
    skin: MOJI_SKINS,
    haircolor: TONE_NAMES,
    outfit: OUTFITS,
    beard: MOJI_BEARDS,
    expression: Object.keys(CAST),
    palette: PRESETS.people,
    shape: [...Object.keys(SHAPES), 'none'],
  },
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('moji')
    const hairDrawn = g.pick(HAIR_NAMES)
    const outfitDrawn = g.pick(OUTFITS)
    const ground = g.pick(GROUNDS)
    const facialRoll = g.next()
    const wearRoll = g.next()
    const expression = pickCast(g.fork('expr'), opts.expression)
    const skinDrawn = rng.fork('skin').int(0, SKINS.length - 1)
    const skinAt = MOJI_SKINS.includes(opts.skin!) ? MOJI_SKINS.indexOf(opts.skin!) : skinDrawn
    const toneDrawn = rng.fork('tone').int(0, TONES.length - 1)
    const w = rng.fork('cloth')
    const cloth = w.pick(CLOTHS)
    const third = w.pick(CLOTHS.filter((c) => c !== cloth))
    const acc = w.pick(CLOTHS.filter((c) => c !== cloth && c !== third))
    const hair = known(HAIR, opts.hair) ?? hairDrawn
    const outfit = known(MOJI_OUTFITS, opts.outfit) ?? outfitDrawn
    const H = HAIR[hair]
    const [sl, sc, sh] = SKINS[skinAt]!
    const skin = lch(sl, sc, sh)
    const shade = lch(sl - 0.07, sc + 0.025, sh - 8)
    const deep = lch(sl - 0.19, sc + 0.035, sh - 14)
    // Tones are not stored in order, so lightness decides: mid from almond down, dark from caramel down.
    const mid = sl < 0.68,
      dark = sl < 0.6
    // Hair too close to the skin gives way to a dark tone.
    const toneAt = TONE_NAMES.includes(opts.haircolor!)
      ? TONE_NAMES.indexOf(opts.haircolor!)
      : Math.abs(TONES[toneDrawn]![0] - sl) < 0.16
        ? mid
          ? 0
          : 1
        : toneDrawn
    const [tl, tc, th] = TONES[toneAt]!
    const tone = lch(tl, tc, th)
    const light = toneAt === 0 ? lch(0.36, 0.05, 300) : 'rgba(255,255,255,.28)'
    const ink = dark ? '#1b1216' : lch(0.24, 0.05, 30)
    const clip = (name: string, d: string) =>
      `<clipPath id="${id(name)}"><path d="${d}"/></clipPath>`
    let b = H.b ? path(H.b, tone) : ''
    if (H.braid)
      b += [0, 1]
        .map((k) => {
          const s =
            [48, 58, 68, 78, 87]
              .map((y, i) => ellipse(22 - i * 0.6, y, 7 - i * 0.5, 6.4, tone))
              .join('') + circle(19.2, 92, 3.4, acc)
          return k ? mirror(s) : s
        })
        .join('')
    b += path(SHIRT, cloth)
    const PATTERNS: Partial<Record<MojiOutfit, () => string>> = {
      polka: () => {
        let q = ''
        for (let y = 80, k = 0; y < 104; y += 6, k++)
          for (let x = 4 + (k % 2) * 4.5; x < 98; x += 9) q += circle(x, y, 1.9, acc)
        return q
      },
      block: () => path('M0 70H50V104H0Z', acc),
      check: () =>
        line(
          'M14 70V104M32 70V104M68 70V104M86 70V104M0 84H100M0 95H100',
          acc,
          4.4,
          'opacity=".75"',
        ) + line('M23 70V104M77 70V104M0 89.5H100', third, 1.6),
      varsity: () =>
        path('M-2 70H26L30 104H-2ZM102 70H74L70 104H102Z', acc) +
        line('M50 80V104', third, 1.8) +
        path('M62 90H70V98H62Z', third),
      zip: () => line('M50 80V104', '#fff', 2.2) + path('M0 92H100V104H0Z', acc),
      tiedye: () =>
        [34, 26, 18, 10]
          .map((r, i) => circle(66, 96, r, [acc, third, '#fff', acc][i]!, 'opacity=".75"'))
          .join(''),
      puffer: () =>
        line(
          'M0 86Q25 92 50 86Q75 92 100 86M0 95Q25 101 50 95Q75 101 100 95',
          'rgba(0,0,0,.2)',
          2,
        ) + line('M50 80V104', acc, 2.4),
      heart: () => heart(50, 94, 1.5, acc),
      blazer: () => path('M0 70H44L50 104H0ZM100 70H56L50 104H100Z', acc),
      pocket: () => path('M60 88H72V97Q66 100 60 97Z', acc),
      raglan: () => path('M0 70H30L42 76L20 104H0ZM100 70H70L58 76L80 104H100Z', acc),
      cardigan: () =>
        path('M0 70H46V104H0ZM100 70H54V104H100Z', 'rgba(0,0,0,.12)') +
        [88, 95, 102].map((y) => circle(44, y, 1.6, acc)).join(''),
      chevron: () => line('M0 84L25 94L50 84L75 94L100 84', acc, 5),
      star: () => path(starD(66, 94, 7.4), acc),
      pinstripe: () =>
        line(
          'M10 70V104M20 70V104M30 70V104M40 70V104M50 70V104M60 70V104M70 70V104M80 70V104M90 70V104',
          acc,
          1.4,
          'opacity=".7"',
        ),
    }
    const pat = PATTERNS[outfit]
    if (pat) b += `<g clip-path="url(#${id('cloth')})">${pat()}</g>`
    if (outfit === 'stripe') b += line('M0 88Q50 80 100 88M0 97Q50 89 100 97', acc, 4)
    if (outfit === 'dungaree')
      b +=
        path('M27 104L29 90Q50 94 71 90L73 104Z', acc) +
        path('M27 79L34 77L37 92L30 92ZM73 79L66 77L63 92L70 92Z', acc)
    b +=
      path('M39 60L39 77C42 85 58 85 61 77L61 60Z', skin) +
      path('M39 64C44 72 56 74 61 66L61 72C54 79 44 77 39 71Z', shade)
    const NECK: Partial<Record<MojiOutfit, string>> = {
      crew: line('M37.5 76.6C42 87 58 87 62.5 76.6', acc, 4),
      stripe: line('M37.5 76.6C42 87 58 87 62.5 76.6', acc, 4),
      turtle: path('M37 72C44 78 56 78 63 72L65 82C57 88 43 88 35 82Z', acc),
      hoodie:
        path(
          'M29 79C29 69 37 70 39 74C43 84 57 84 61 74C63 70 71 69 71 79C66 92 34 92 29 79Z',
          cloth,
        ) +
        path(
          'M29 79C29 69 37 70 39 74C43 84 57 84 61 74C63 70 71 69 71 79C66 92 34 92 29 79Z',
          'rgba(0,0,0,.16)',
        ) +
        line('M44 88L43 97M56 88L57 97', '#fff', 2),
      collar: path('M38 74L50 84L42 94L31 79Z', '#fff') + path('M62 74L50 84L58 94L69 79Z', '#fff'),
      vee: path('M37.5 75L50 94L62.5 75L59 74L50 84L41 74Z', acc),
      dungaree: line('M37.5 76.6C42 87 58 87 62.5 76.6', 'rgba(0,0,0,.2)', 2.6),
      blazer:
        path('M38 75L50 98L62 75Z', '#fff') +
        line('M38 75L44 90L40 92M62 75L56 90L60 92', 'rgba(0,0,0,.25)', 1.6),
      muffler:
        path('M34 74C42 84 58 84 66 74L68 82C58 92 42 92 32 82Z', acc) +
        path('M56 84L64 104H54L50 86Z', acc) +
        line('M54 96H63', third, 2),
      cardigan: path('M37.5 75L50 94L62.5 75Z', third),
      bowtie:
        line('M37.5 76.6C42 87 58 87 62.5 76.6', third, 3) +
        path('M43 83L50 86.5L43 90ZM57 83L50 86.5L57 90Z', acc) +
        circle(50, 86.5, 2, acc),
    }
    b +=
      NECK[outfit] ??
      (outfit === 'zip' || outfit === 'puffer'
        ? path('M36 72C43 80 57 80 64 72L66 82C57 90 43 90 34 82Z', acc)
        : line('M37.5 76.6C42 87 58 87 62.5 76.6', outfit === 'heart' ? acc : third, 4))
    const ears = ![
      'bob',
      'bangs',
      'long',
      'waves',
      'shag',
      'headband',
      'bucket',
      'locs',
      'halfup',
      'lob',
    ].includes(hair)
    if (ears)
      b +=
        ellipse(26, 49, 5, 6.2, skin) +
        ellipse(74.5, 49, 5, 6.2, skin) +
        line('M24.5 47.5C27 47.5 27 51 25.5 52', deep, 1.4) +
        line('M76 47.5C73.5 47.5 73.5 51 75 52', deep, 1.4)
    b +=
      path(HEAD, skin) +
      `<g clip-path="url(#${id('head')})">${path('M20 30C33 34 30 56 42 70L44 80L20 80Z', shade, 'opacity=".75"')}</g>`
    // Pink and grey hair grow no beard, and a pale beard never sits on dark skin. Asking always draws one.
    const facial: MojiBeard =
      (MOJI_BEARDS.includes(opts.beard!) ? opts.beard! : undefined) ??
      (MOJI_BEARDABLE.includes(hair) &&
      toneAt !== 6 &&
      toneAt !== 5 &&
      !(mid && (toneAt === 4 || toneAt === 5)) &&
      facialRoll < 0.34
        ? facialRoll < 0.12
          ? 'beard'
          : facialRoll < 0.19
            ? 'stubble'
            : facialRoll < 0.25
              ? 'moustache'
              : facialRoll < 0.3
                ? 'goatee'
                : 'handlebar'
        : 'none')
    b +=
      ellipse(36.5, 56.5, 4.6, 3, '#ff4d5e', 'opacity=".28"') +
      ellipse(67, 56.5, 4.2, 3, '#ff4d5e', 'opacity=".28"')
    const BEARD =
      'M27 46C31 48 31 56 36 58C42 54 47 56 52.5 56.5C58 56 62 54 67 58C71 56 71 49 73 46L73 50C73 66 63 77 51 77C38 77 27 66 27 50Z'
    if (facial === 'beard') b += path(BEARD, tone)
    // Stubble is a shadow on the jaw only, kept inside the face; pale hair shades with the skin.
    else if (facial === 'stubble')
      b += `<g clip-path="url(#${id('head')})">${path(
        'M27 50C31 53 32 59 37 61.4C42 58.6 47 59.4 52.5 59.8C58 59.4 62 58.6 67 61.4C71 59 71 53 73 50V80H27Z',
        toneAt > 3 ? deep : tone,
        `opacity="${toneAt > 3 ? '.5' : '.32'}"`,
      )}</g>`
    const { eyes: e, brow, mouth, mark } = CAST[expression]
    const eye = (k: CastEye, x: number) =>
      (
        ({
          arc: () => line(`M${x - 4} 49Q${x} 43 ${x + 4} 49`, ink, 2.7),
          lid: () => line(`M${x - 4} 47Q${x} 51.4 ${x + 4} 47`, ink, 2.7),
          half: () =>
            ellipse(x, 47.6, 4.6, 3.6, '#fff') +
            path(`M${x - 2.8} 47A2.8 3.6 0 0 0 ${x + 2.8} 47Z`, ink) +
            path(`M${x - 5.4} 43.4H${x + 5.4}V47.2H${x - 5.4}Z`, skin) +
            line(`M${x - 4.8} 47L${x + 4.8} 47`, ink, 2),
          wide: () =>
            circle(x, 47.2, 5.4, '#fff') +
            circle(x + 0.4, 47.4, 2.8, ink) +
            circle(x + 1.3, 46.3, 0.9, '#fff'),
          side: () => ellipse(x, 47.4, 5, 4.8, '#fff') + circle(x + 2, 47.6, 2.8, ink),
          up: () => ellipse(x, 47.4, 5, 4.8, '#fff') + circle(x + 1, 45.4, 2.7, ink),
          squint: () =>
            line(
              x < 50
                ? `M${x - 3.6} 44L${x + 3} 47.4L${x - 3.6} 50.8`
                : `M${x + 3.6} 44L${x - 3} 47.4L${x + 3.6} 50.8`,
              ink,
              2.6,
            ),
          heart: () => heart(x, 47.6, 1.25, '#e0245e'),
          star: () => circle(x, 47.4, 5, ink) + spark(x, 47.4, 0.85, '#fff'),
          dot: () => ellipse(x, 47.6, 3, 3.9, ink) + circle(x + 1, 46.1, 1.05, '#fff'),
          shades: () => '',
          wink: () => '',
        }) satisfies Record<CastEye, () => string>
      )[k]()
    if (e !== 'shades')
      b += e === 'wink' ? eye('dot', 42) + eye('arc', 62) : eye(e, 42) + eye(e, 62)
    const bc = toneAt === 4 || toneAt === 5 ? lch(0.5, 0.06, 70) : tone,
      brc = dark ? '#1b1216' : bc
    if (brow === 'worry') b += line('M37 41Q42 39.6 46 36.6M58 36.6Q62 39.6 66.6 41', brc, 2.8)
    else {
      const l = { flat: 0, up: -0.4, raise: 0, high: -2.8 }[brow],
        r = { flat: 0, up: -0.4, raise: -2.6, high: -2.8 }[brow]
      b += line(
        `M37 ${40.5 + l}Q42 ${37 + l} 46.4 ${39.4 + l}M57.6 ${39.4 + r}Q62.4 ${37 + r} 66.6 ${40.5 + r}`,
        brc,
        2.8,
      )
    }
    // On deep skin the blush is a soft rose: bright red there reads as paint.
    const flush = sl < 0.5 ? lch(0.52, 0.11, 18) : '#ff4d5e'
    if (mark === 'blush')
      b +=
        ellipse(36.5, 56.5, 5, 3.4, flush, 'opacity=".4"') +
        ellipse(67, 56.5, 4.6, 3.4, flush, 'opacity=".4"')
    b += path(
      'M52.4 47C54 51 57.4 54 55.4 56.2C53.6 57.8 50.4 57.4 49.4 56C51.4 55.4 52.4 52 52.4 47Z',
      deep,
      'opacity=".85"',
    )
    const mc =
      facial === 'beard' && toneAt < 4 ? lch(0.8, 0.07, 25) : dark ? '#2a1114' : lch(0.36, 0.09, 22)
    const MOUTHS: Record<CastMouth, () => string> = {
      flat: () => line('M46.4 63.6H59', mc, 2.8),
      side: () => line('M46.6 65L58.6 62', mc, 2.8),
      pout: () => line('M46.6 65.8Q52.6 60.6 58.6 65.4', mc, 2.8),
      cat: () => line('M43.6 61.4Q48 67.6 52.6 62.4Q57.2 67.6 61.6 61.2', mc, 2.7),
      whistle: () => circle(54.6, 64, 2.9, '#4a1420', `stroke="${mc}" stroke-width="1.6"`),
      tongue: () =>
        line('M43.5 61Q52.5 68 61.5 60.6', mc, 2.7) +
        path('M52 65.2L59.4 63C60.8 68.6 59.2 71.4 56.2 71.2C53.2 71 52 68.6 52 65.2Z', '#ef6d7a'),
      yawn: () => ellipse(52.5, 65, 4.6, 5.8, '#4a1420') + ellipse(52.5, 68.4, 3, 2.1, '#ef6d7a'),
      smile: () => line('M43.5 61.4Q52.5 69.4 61.5 61', mc, 2.8),
      soft: () => line('M47 63Q52.5 66.6 58 62.8', mc, 2.8),
      smirk: () => line('M46 63.6Q54.5 66 60.5 60', mc, 2.8),
      o: () => ellipse(52.5, 64.4, 3.4, 4, '#4a1420') + ellipse(52.5, 66.6, 2.1, 1.5, '#ef6d7a'),
      grin: () =>
        path(
          'M43 60.4Q52.5 62.4 62 60Q61.4 70.6 52.6 70.6Q43.8 70.6 43 60.4Z',
          '#fff',
          facial === 'beard' ? '' : `stroke="${mc}" stroke-width="1.5" stroke-linejoin="round"`,
        ),
      laugh: () =>
        path('M42.6 59.8Q52.5 62 62.4 59.4Q62 71.6 52.6 71.6Q43.2 71.6 42.6 59.8Z', '#4a1420') +
        path('M44 60.3Q52.5 62 61 60L60.4 63.2Q52.6 65 44.6 63.4Z', '#fff') +
        path('M46.6 69.4Q52.6 64.6 58.6 69.4Q56 71.6 52.6 71.6Q49.2 71.6 46.6 69.4Z', '#ef6d7a'),
    }
    b += MOUTHS[mouth]()
    // Two thin strokes: one filled shape here can read as a lip.
    if (facial === 'moustache')
      b += line('M51.4 58.4Q47 57 43.6 59.6M53.6 58.4Q58 57 61.4 59.6', tone, 2.6)
    else if (facial === 'goatee') b += path('M47 71Q52.5 73.6 58 71L57 75.4Q52.5 78 48 75.4Z', tone)
    else if (facial === 'handlebar')
      b += line(
        'M51.4 58.4Q46 56.6 42.4 59.2Q40.6 60.6 41.2 57.8M53.6 58.4Q59 56.6 62.6 59.2Q64.4 60.6 63.8 57.8',
        tone,
        2.4,
      )
    if (H.f) b += path(H.f, tone, H.fade ? ' opacity=".82"' : '')
    if (H.c)
      b +=
        H.c.map((c) => circle(...c, tone)).join('') +
        line(
          'M31 15C34 11 39 12 39 16M50 8C54 5 59 7 58 11M68 15C72 14 75 17 73 21M40 22C43 19 47 20 47 24M58 22C61 19 65 21 64 24',
          light,
          1.8,
        )
    if (H.burns)
      b += path(
        'M24.8 36C26 32 29 30 32.4 31C31 37 30.6 42 30.8 47Q28.6 48.4 26.4 47.2C25.6 44 25 40 24.8 36ZM75.2 36C74 32 71 30 67.6 31C69 37 69.4 42 69.2 47Q71.4 48.4 73.6 47.2C74.4 44 75 40 75.2 36Z',
        tone,
      )
    if (H.s) b += line(H.s, light, 2)
    if (H.band) b += path('M26.6 34C36 24 64 24 73.4 34L73 40C63 31 37 31 27 40Z', acc)
    if (H.fadeside)
      b += path(
        'M27 34C29 32 30 32 31 34L29 47L27 48ZM73 34C71 32 71 34 70.6 35L71.4 47L73 48Z',
        tone,
        'opacity=".5"',
      )
    if (H.hat === 'cap')
      b +=
        '<g transform="translate(0 -4)">' +
        path('M23 36C21 13 36 3 50 3C64 3 79 13 77 36Z', cloth) +
        path(
          'M22 35C34 27 66 27 78 35C82 41 77 43 72 40.6C60 36 40 36 28 40.6C23 43 18 41 22 35Z',
          acc,
        ) +
        circle(50, 3.4, 2.2, acc) +
        line('M38 8C34 14 33 22 33 29M62 8C66 14 67 22 67 29', 'rgba(0,0,0,.16)', 1.6) +
        '</g>'
    else if (H.hat === 'bucket')
      b +=
        '<g transform="translate(0 -4)">' +
        path('M27 28C27 11 38 4 50 4C62 4 73 11 73 28Z', cloth) +
        path('M27 23H73L87 40C86 46 79 44 75 42C60 36.6 40 36.6 25 42C21 44 14 46 13 40Z', cloth) +
        path(
          'M27 23H73L87 40C86 46 79 44 75 42C60 36.6 40 36.6 25 42C21 44 14 46 13 40Z',
          'rgba(0,0,0,.12)',
        ) +
        line('M27 25H73', acc, 3) +
        '</g>'
    else if (H.hat)
      b +=
        path('M22 32C20 10 34 0 50 0C66 0 80 10 78 32Z', cloth) +
        path(
          'M20 27C38 21 62 21 80 27C83 31 83 36 80 40C62 34 38 34 20 40C17 36 17 31 20 27Z',
          acc,
        ) +
        line('M34 24L34 35M50 23L50 33.6M66 24L66 35', 'rgba(0,0,0,.16)', 1.8)
    // The roll alone names the wear, so a set expression or beard never swaps it; hair that
    // hides the ears or the clip's spot only drops it.
    const worn =
      wearRoll < 0.11
        ? 'glasses'
        : wearRoll < 0.2
          ? 'specs'
          : wearRoll < 0.4
            ? ears && !H.hat && !['afro', 'bun', 'buns', 'curls', 'quiff'].includes(hair)
              ? 'headphones'
              : 'none'
            : wearRoll < 0.55
              ? ears
                ? 'earrings'
                : 'none'
              : wearRoll < 0.64
                ? 'freckles'
                : wearRoll < 0.7
                  ? 'bandaid'
                  : wearRoll < 0.76
                    ? 'mole'
                    : wearRoll < 0.84 && CLIPPABLE.includes(hair)
                      ? 'clip'
                      : 'none'
    // Shades take the place of glasses only; any other wear stays, under the shades.
    const wears = e === 'shades' && ['glasses', 'specs', 'none'].includes(worn) ? 'shades' : worn
    const shades =
      path(
        'M32.6 41.6H71.6V46C71.6 52.6 67.6 55 62.8 55C57.4 55 54.6 51.6 53.6 47.6H50.6C49.6 51.6 46.8 55 41.4 55C36.6 55 32.6 52.6 32.6 46Z',
        ink,
      ) + line('M37.6 50L41.4 45M58.4 50L62 45', 'rgba(255,255,255,.55)', 2)
    if (mark === 'sweat')
      b += path(
        'M87 24C89.4 28.4 91 30.4 91 33A4 4 0 0 1 83 33C83 30.4 84.6 28.4 87 24Z',
        '#6ec6ff',
      )
    if (wears === 'glasses')
      b += `<g fill="none" stroke="${ink}" stroke-width="2.2"><rect x="33.6" y="41" width="16" height="13.6" rx="6"/><rect x="54.4" y="41" width="16" height="13.6" rx="6"/><path d="M49.6 46.6Q52 44.8 54.4 46.6"/></g>`
    else if (wears === 'specs')
      b += `<g fill="none" stroke="${ink}" stroke-width="1.5"><circle cx="42" cy="47.6" r="6.6"/><circle cx="62" cy="47.6" r="6.6"/><path d="M48.6 47Q52 45 55.4 47"/></g>`
    else if (wears === 'bandaid')
      b += `<g transform="translate(53.2 52.4) rotate(-14) scale(.74) translate(-66 -58)">${path('M58 55.6H74Q75.6 55.6 75.6 58Q75.6 60.4 74 60.4H58Q56.4 60.4 56.4 58Q56.4 55.6 58 55.6Z', '#8fd0f2')}${path('M63.6 55.6H68.4V60.4H63.6Z', '#ffffff')}</g>`
    else if (wears === 'mole') b += circle(63.6, 60.6, 0.95, deep)
    else if (wears === 'clip')
      b += path(starD(66, 26, 4.2), acc) + circle(66, 26, 1.2, '#fff', 'opacity=".7"')
    else if (wears === 'headphones')
      b +=
        line('M25 46C18 -2 82 -2 75.5 46', '#fff', 4.6) +
        `<rect x="19" y="41" width="9.6" height="17" rx="4.8" fill="${acc}"/><rect x="71.6" y="41" width="9.6" height="17" rx="4.8" fill="${acc}"/>`
    else if (wears === 'earrings') b += circle(25.5, 58.4, 2.5, acc) + circle(75, 58.4, 2.5, acc)
    else if (wears === 'freckles')
      b += (
        [
          [33.5, 53.4],
          [37, 52.8],
          [35.6, 60],
          [65, 52.8],
          [68.6, 53.4],
          [67, 60],
        ] as const
      )
        .map(([x, y]) => circle(x, y, 0.85, deep))
        .join('')
    if (e === 'shades') b += shades
    const marks =
      mark === 'zzz'
        ? line('M78 10H87L78 20H87', ink, 2.8) + line('M90 2H95.4L90 8H95.4', ink, 2)
        : mark === 'note'
          ? line('M84 66V55L92 52.6V62', ink, 2.4) +
            ellipse(82, 66.4, 2.9, 2.3, ink) +
            ellipse(90, 62.6, 2.9, 2.3, ink)
          : ''
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'circle')
    const frame = (inner: string) => `<g transform="translate(5 7) scale(.9)">${inner}</g>`
    const defs = [clip('cloth', SHIRT), clip('head', HEAD)]
    // In the circle the shoulders follow its edge and the hair may rise out of it.
    let body: string
    if (shape === 'circle') {
      defs.push(clip('round', 'M4 53A46 46 0 0 0 96 53L96 -6L4 -6Z'))
      body = frame(
        `${circle(50, 53, 46, ground)}<g clip-path="url(#${id('round')})">${b}</g>${marks}`,
      )
    } else
      body = tiled(
        `<rect width="100" height="100" fill="${ground}"/>`,
        frame(b + marks),
        defs,
        id,
        shape,
        null,
      )
    const picks: Record<string, unknown> = {
      hair,
      outfit,
      expression,
      skin: skinAt,
      tone: TONE_NAMES[toneAt]!,
      beard: facial,
      wears,
    }
    if (shape !== 'circle') picks.shape = shape
    return {
      defs: defs.join(''),
      body: tidy(body),
      picks,
      keep: [skin, shade, deep, tone, bc],
    }
  },
}
