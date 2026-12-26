import type { Rng } from '../prng.ts'
import { bumps, f1, hairOf, lch, pk, rr } from './kit.ts'
import type { Hair } from './kit.ts'
import { HAIR_NAMES, hairTone, type HairName } from './people.ts'

/**
 * The editorial bust shared by Studio, Halftone, Vapor, Offset, Sketch and Crew: one head, neck
 * and shoulders, twelve cuts for women and twelve for men, four outfits and four mouths. Each style
 * paints these paths its own way.
 */
export type BustVariant = 'women' | 'men'
export type BustWomenHair =
  | 'long'
  | 'bob'
  | 'bun'
  | 'curly'
  | 'afro'
  | 'waves'
  | 'ponytail'
  | 'curtains'
  | 'wolf'
  | 'braids'
  | 'puff'
  | 'bulky'
export type BustMenHair =
  | 'short'
  | 'buzz'
  | 'swept'
  | 'fade'
  | 'hightop'
  | 'crop'
  | 'curlytop'
  | 'quiff'
  | 'mullet'
  | 'locs'
  | 'spiky'
  | 'bald'
export type BustHair = BustWomenHair | BustMenHair
export type BustOutfit = 'blazer' | 'crew' | 'turtle' | 'shirt'
export type BustMouth = 'smile' | 'grin' | 'smirk' | 'calm'
export type BustGlasses = 'none' | 'round' | 'square'
export type BustBeard = 'none' | 'stubble' | 'short'
export type BustOptions = {
  /** Which set of haircuts the seed draws from. Either can wear any cut when `hair` is set. */
  variant?: BustVariant
  hair?: BustHair
  outfit?: BustOutfit
  mouth?: BustMouth
  glasses?: BustGlasses
  /** Never seeded on the women's set or with grey or white hair; set it to have one anyway. */
  beard?: BustBeard
}

export const BUST_VARIANTS: readonly BustVariant[] = ['women', 'men']
export const BUST_WOMEN: readonly BustWomenHair[] = [
  'long',
  'bob',
  'bun',
  'curly',
  'afro',
  'waves',
  'ponytail',
  'curtains',
  'wolf',
  'braids',
  'puff',
  'bulky',
]
export const BUST_MEN: readonly BustMenHair[] = [
  'short',
  'buzz',
  'swept',
  'fade',
  'hightop',
  'crop',
  'curlytop',
  'quiff',
  'mullet',
  'locs',
  'spiky',
  'bald',
]
export const BUST_HAIR: readonly BustHair[] = [...BUST_MEN, ...BUST_WOMEN]
export const BUST_OUTFITS: readonly BustOutfit[] = ['blazer', 'crew', 'turtle', 'shirt']
export const BUST_MOUTHS: readonly BustMouth[] = ['smile', 'grin', 'smirk', 'calm']
export const BUST_GLASSES: readonly BustGlasses[] = ['none', 'round', 'square']
export const BUST_BEARDS: readonly BustBeard[] = ['none', 'stubble', 'short']
/** The option lists every bust style shares, for `Style.options`. */
export const BUST_OPTIONS = {
  variant: BUST_VARIANTS,
  hair: BUST_HAIR,
  outfit: BUST_OUTFITS,
  mouth: BUST_MOUTHS,
  glasses: BUST_GLASSES,
  beard: BUST_BEARDS,
} as const

/**
 * `hairOf`, except `grey` stays the seed's own natural hair: the respect rule (no seeded beard on
 * grey or white hair) looks only at the seed, so setting `haircolor` never takes a beard away.
 */
export function seedHair(g: Rng, asked?: unknown): Hair {
  const seed = hairOf(g)
  const i = HAIR_NAMES.indexOf(asked as HairName)
  return i < 0 ? seed : { ...hairTone(i), i, grey: seed.grey }
}

/**
 * Beard, moustache and brows: a shade of the hair a touch deeper than it, at least 0.25 lightness
 * from the skin (paler than the hair when that is nearer). Deepened blonds turn golden brown, never
 * olive.
 */
export function hairShade(t: { l: number; c: number; h: number }, sk: { l: number }): string {
  const L0 = t.l - 0.07
  const dark = Math.max(0.14, sk.l - 0.25)
  const light = sk.l + 0.25
  // Too close to the skin: the side nearer the hair's own lightness. Only greys and whites may go
  // much paler than the hair; a pale blond beard would read as white.
  const cap = t.c < 0.04 ? 0.95 : Math.min(0.95, t.l + 0.1)
  const L =
    Math.abs(L0 - sk.l) >= 0.25 ? L0 : light <= cap && light - t.l < t.l - dark ? light : dark
  const k = Math.min(1, Math.max(0, t.l - L) * 3)
  return lch(L, t.c, t.h > 60 && t.h < 110 ? t.h + (60 - t.h) * k : t.h)
}

export const BU = {
  head: 'M33 46C33 32 40 24 50 24C60 24 67 32 67 46C67 58 61 68 50 70C39 68 33 58 33 46Z',
  neck: 'M43.4 62H56.6V79Q50 83 43.4 79Z',
  body: 'M12 104C13 88 25 80 40 78Q50 84 60 78C75 80 87 88 88 104Z',
}
/** Per cut: behind the head, in front, and (fades) a faint side shade. */
export const BUST_HAIR_PATHS: Record<BustHair, readonly string[]> = {
  short: [
    '',
    'M32 45C30 28 40 20 51 20C62 20 70 28 68 45C66 37 62 32 57 30C51 34 42 34 36 35C34 38 33 41 32 45Z',
  ],
  long: [
    'M30 44C28 26 40 18 50 18C62 18 72 26 70 44C71 60 72 74 70 86C62 88 38 88 30 86C28 74 29 60 30 44Z',
    'M32 47C31 29 40 21 51 21C62 21 69 29 68 47C65 35 57 29 46 30C41 35 36 41 32 47Z',
  ],
  bob: [
    'M29 44C28 26 40 19 50 19C61 19 72 26 71 44C71 56 71 63 69 68H31C29 63 29 56 29 44Z',
    'M32 45C31 29 40 21 51 21C62 21 69 29 68 45C66 38 62 33 57 31C56 36 50 38 44 36C39 38 35 41 32 45Z',
  ],
  bun: [
    'M43 14A7.4 7.4 0 1 1 57 14A7.4 7.4 0 1 1 43 14Z',
    'M32 44C31 29 40 21 50 21C60 21 69 29 68 44C66 35 59 30 50 30C41 30 34 35 32 44Z',
  ],
  curly: [bumps(50, 40, 19, 170, 370, 11, 6.2), bumps(50, 40, 15, 205, 335, 6, 4.6)],
  afro: [
    'M24 38C24 22 36 13 50 13C64 13 76 22 76 38C76 50 72 58 67 60C67 46 62 36 50 36C38 36 33 46 33 60C28 58 24 50 24 38Z',
    'M32.4 43C31.6 29 40 22.4 50 22.4C60 22.4 68.4 29 67.6 43C63 36 57 34 50 34C43 34 37 36 32.4 43Z',
  ],
  buzz: [
    '',
    'M33.4 42C33.4 29 40.4 23 50 23C59.6 23 66.6 29 66.6 42C64 34.6 58 31 50 31C42 31 36 34.6 33.4 42Z',
  ],
  waves: [
    'M29 44C27 26 40 18 50 18C62 18 73 26 71 44C74 56 68 64 72 74C74 82 66 88 60 86H40C34 88 26 82 28 74C32 64 26 56 29 44Z',
    'M32 46C31 29 40 21 51 21C62 21 69 29 68 46C64 38 60 33 54 31C48 34 44 38 40 37C37 40 34 42 32 46Z',
  ],
  swept: [
    '',
    'M32 44C30 27 41 18 53 19C63 20 70 27 68 42C64 33 58 28 50 30C44 30 38 34 34 40C34 41 33 42 32 44Z',
  ],
  ponytail: [
    'M60 26C72 26 78 36 76 50C75 58 72 64 68 68C70 56 70 44 62 34Z',
    'M32 44C31 29 40 21 50 21C60 21 69 29 68 44C66 35 59 30 50 30C41 30 34 35 32 44Z',
  ],
  fade: [
    '',
    'M33.6 40C34 29 41 22.4 50 22.4C59 22.4 66 29 66.4 40C62 33 56 30.6 50 30.6C44 30.6 38 33 33.6 40Z',
    'M33.2 40C33 46 33.4 50 34.6 53.6L37 40.6ZM66.8 40C67 46 66.6 50 65.4 53.6L63 40.6Z',
  ],
  hightop: [
    '',
    'M34 40V17Q34 13.4 37.4 13.4H62.6Q66 13.4 66 17V40C62 34 56 32 50 32C44 32 38 34 34 40Z',
    'M33.2 40C33 46 33.4 50 34.6 53.6L37 40.6ZM66.8 40C67 46 66.6 50 65.4 53.6L63 40.6Z',
  ],
  crop: [
    '',
    'M33 42C33 28 40 21 50 21C60 21 67 28 67 42C66 38 64 37 62 38.6L60 36.4L57 38.6L54 36.2L51 38.6L48 36.2L45 38.6L42 36.4L39 38.6Q36 37 33 42Z',
    'M33.2 40C33 46 33.4 50 34.6 53.6L37 40.6ZM66.8 40C67 46 66.6 50 65.4 53.6L63 40.6Z',
  ],
  curlytop: [
    '',
    bumps(50, 27, 12, 190, 350, 7, 5) +
      'M32.8 42C32.4 29 40 22.4 50 22.4C60 22.4 67.6 29 67.2 42C62 35 56 33 50 33C44 33 38 35 32.8 42Z',
    'M33.2 40C33 46 33.4 50 34.6 53.6L37 40.6ZM66.8 40C67 46 66.6 50 65.4 53.6L63 40.6Z',
  ],
  quiff: [
    '',
    'M33 42C32 28 40 18 52 14C62 12 70 18 68 28C68 34 67 38 66.6 42C63 34 57 30 50 30C42 31 36 35 33 42Z',
  ],
  mullet: [
    'M31 46L30 70Q35 74 41 71L42 62H58L59 71Q65 74 70 70L69 46Z',
    'M33 43C33 28 40 21 50 21C60 21 67 28 67 43C64 35 58 31 50 31C42 31 36 35 33 43Z',
  ],
  locs: [
    rr(28.6, 38, 5, 48, 2.5) +
      rr(34.4, 44, 4.6, 44, 2.3) +
      rr(61, 44, 4.6, 44, 2.3) +
      rr(66.4, 38, 5, 48, 2.5),
    'M32 46C31 29 40 20 50 20C60 20 69 29 68 46C66 36 60 30 50 30C40 30 34 36 32 46Z',
  ],
  spiky: [
    '',
    'M33 43C32 33 34 27 37 23L38 15L43 21L46 12L50 19L54 12L57 21L62 15L63 23C66 27 68 33 67 43C63 35 57 31 50 31C43 31 37 35 33 43Z',
  ],
  curtains: [
    'M30 46C29 28 40 19 50 19C60 19 71 28 70 46L70 62H30Z',
    'M32 52C31 30 40 21 50 21C60 21 69 30 68 52C67 41 62 33 54 31Q51 30 50 34Q49 30 46 31C38 33 33 41 32 52Z',
  ],
  wolf: [
    'M28 44C27 26 39 17 50 17C61 17 73 26 72 44L74 58L69 56L71 70L64 64H36L29 70L31 56L26 58Z',
    'M32 48C30 30 40 20 50 20C60 20 70 30 68 48L65 40L62 44L59 37L55 41L52 35L48 41L44 36L41 43L37 39L35 45Z',
  ],
  braids: [
    Array.from({ length: 9 }, (_, i) =>
      [31, 69].map((x) => `M${x - 3} ${44 + i * 5.4}a3 3.2 0 1 0 6 0a3 3.2 0 1 0-6 0Z`).join(''),
    ).join(''),
    'M32 46C31 29 40 20 50 20C60 20 69 29 68 46C64 34 56 30 50 30Q50 33 49 30C42 31 35 36 32 46Z',
  ],
  puff: [
    'M30 20a20 15 0 1 0 40 0a20 15 0 1 0-40 0Z',
    'M32.4 43C31.6 29 40 22.4 50 22.4C60 22.4 68.4 29 67.6 43C63 35 57 32 50 32C43 32 37 35 32.4 43Z',
  ],
  bulky: [
    'M19 44C17 22 33 9 50 9C67 9 83 22 81 44C81 58 77 68 71 72C71 54 65 40 50 40C35 40 29 54 29 72C23 68 19 58 19 44Z',
    'M32 44C31 29 40 22.4 50 22.4C60 22.4 69 29 68 44C63 36 57 33 50 33C43 33 37 36 32 44Z',
  ],
  bald: ['', ''],
}

export const BUST_MOUTH_PATHS: Record<BustMouth, readonly [line: string, lips: string]> = {
  smile: ['M44.6 60.4Q50 64.6 55.4 60.4', 'M44.6 60.4Q50 61.6 55.4 60.4Q50 64.6 44.6 60.4Z'],
  grin: ['M44 60Q50 66 56 60', 'M44 60Q50 60.8 56 60Q50 66 44 60Z'],
  smirk: ['M45.6 61.4Q51 62.6 55.6 59.4', 'M45.6 61.4Q51 62.6 55.6 59.4Q51 63.6 45.6 61.4Z'],
  calm: ['M45.6 61Q50 61.8 54.4 61', 'M45.6 61Q50 61.8 54.4 61Q50 63 45.6 61Z'],
}
export type BustCloth = { base: string; over: string; line: string }
export const BUST_CLOTHES: Record<BustOutfit, BustCloth> = {
  blazer: {
    base: BU.body,
    over: 'M40 78L50 104L60 78C64 79 66 80 68 81L58 104H42L32 81C34 80 36 79 40 78Z',
    line: 'M40 78L46 92L43 96L50 104M60 78L54 92L57 96L50 104',
  },
  crew: { base: BU.body, over: '', line: 'M41 78.6Q50 86 59 78.6' },
  turtle: {
    base: BU.body,
    over: 'M42 70H58V82Q50 86 42 82Z',
    line: 'M42 75.4Q50 78 58 75.4M42 79Q50 81.6 58 79',
  },
  shirt: { base: BU.body, over: '', line: 'M40.6 78.4L45 86L50 82.6L55 86L59.4 78.4M50 82.6V104' },
}
export const BUST_BEARD_PATHS: Record<BustBeard, string> = {
  none: '',
  short:
    'M35 52C36 62 42 70 50 70C58 70 64 62 65 52C63 58 59 59 56 58.4Q50 57 44 58.4C41 59 37 58 35 52ZM44 59.6Q50 66 56 59.6Q50 64 44 59.6Z',
  stubble: 'M36 55C38 63 43 69 50 69C57 69 62 63 64 55C62 61 58 66 50 66.4C42 66 38 61 36 55Z',
}

export type Bust = {
  variant: BustVariant
  hair: BustHair
  out: BustOutfit
  mouth: BustMouth
  gl: BustGlasses
  beard: BustBeard
  /** Hair behind the head, in front of it, and a faint fade at the sides. */
  hb: string
  hf: string
  hx: string
  eyes: string
  iris: readonly (readonly [number, number])[]
  brows: string
  nose: string
  /** The mouth line and the lips. */
  M: readonly [string, string]
  OUT: BustCloth
  beardD: string
}

/**
 * Draws the bust's parts from `g`, always in the same order. `skip` takes cuts a style cannot draw
 * out of the seeded pool (they still work when asked for).
 */
export function bustParts(g: Rng, o: BustOptions, t: Hair, skip: readonly BustHair[] = []): Bust {
  const variant = pk(g, o.variant, BUST_VARIANTS)
  const pool = (variant === 'men' ? BUST_MEN : BUST_WOMEN).filter((x) => !skip.includes(x))
  const drawn = g.pick(pool)
  const hair = BUST_HAIR.includes(o.hair as BustHair) ? (o.hair as BustHair) : drawn
  const out = pk(g, o.outfit, BUST_OUTFITS)
  const mouth = pk(g, o.mouth, BUST_MOUTHS)
  const gl = pk(g, o.glasses, ['none', 'none', 'none', 'round', 'square'] as const)
  const asked = BUST_BEARDS.includes(o.beard as BustBeard)
  let beard = pk(g, o.beard, ['none', 'stubble', 'short', 'short'] as const)
  // Respect: no seeded beard with the longer cuts or with grey or white hair.
  if ((t.grey || (BUST_WOMEN as readonly string[]).includes(hair)) && !asked) beard = 'none'
  const [hb = '', hf = '', hx = ''] = BUST_HAIR_PATHS[hair]
  return {
    variant,
    hair,
    out,
    mouth,
    gl,
    beard,
    hb,
    hf,
    hx,
    eyes: 'M40 47.4Q43 45 46 47.4Q43 49.2 40 47.4ZM54 47.4Q57 45 60 47.4Q57 49.2 54 47.4Z',
    iris: [
      [43, 47.2],
      [57, 47.2],
    ],
    brows: 'M39.4 42.6Q43 40.6 46.6 42M53.4 42Q57 40.6 60.6 42.6',
    nose: 'M50.6 49L49.2 55.6Q50 56.8 52 56.2',
    M: BUST_MOUTH_PATHS[mouth],
    OUT: BUST_CLOTHES[out],
    beardD: BUST_BEARD_PATHS[beard],
  }
}
