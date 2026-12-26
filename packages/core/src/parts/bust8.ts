/**
 * The Round 8 bust parts: heads, eye shapes, brows, noses, mouths, beards and clothes, and the cast
 * that draws them for each people style. Every head shares the bust's skull line (x 33 to 67,
 * y 24 to 70, eyes on y 47), so any cut fits any head. Each style owns its own mix; no haircut
 * belongs to two of Studio, Sketch, Halftone and Crew.
 */
import type { Rng } from '../prng.ts'
import {
  BU,
  BUST_BEARD_PATHS,
  BUST_CLOTHES,
  BUST_HAIR_PATHS,
  BUST_MOUTH_PATHS,
  BUST_WOMEN,
  type BustCloth,
  type BustHair,
} from './bust.ts'
import { f1 } from './kit.ts'

/** A haircut: behind the head, over the skull, faded sides, on top of everything, a band or tie, strand lines. */
export type Cut = {
  b: string
  f: string
  x?: string
  t?: string
  a?: string
  l?: string
  /** Rises out of the frame, so the bust stands back a little. */
  tall?: boolean
  /** Women wear it too, so a seed never puts a beard under it. */
  w?: boolean
}
export type Head8 = 'egg' | 'round' | 'long' | 'square' | 'heart' | 'soft' | 'kid' | 'diamond'
export type Eye8 = 'almond' | 'round' | 'cat' | 'soft' | 'narrow' | 'tall' | 'kid' | 'hooded'
export type Brow8 = 'arch' | 'flat' | 'soft' | 'high' | 'one' | 'short'
export type Nose8 = 'line' | 'button' | 'hook' | 'long' | 'wide' | 'dots' | 'wedge'
export type Mouth8 =
  'smile' | 'beam' | 'dimple' | 'full' | 'ooh' | 'lopsided' | 'laugh' | 'tiny' | 'flat' | 'side'
export type Beard8 =
  'none' | 'stubble' | 'boxed' | 'long' | 'goatee' | 'moustache' | 'circle' | 'curled'
export type Outfit8 =
  | 'hoodie'
  | 'zip'
  | 'overalls'
  | 'scoop'
  | 'boat'
  | 'henley'
  | 'puffer'
  | 'varsity'
  | 'cowl'
  | 'doublebreast'
  | 'ruffle'
  | 'shawl'
  | 'denim'
  | 'muffler'
  | 'bibcollar'
  | 'colour'

const HEADS: Record<Head8, string> = {
  egg: 'M33 46C33 32 40 24 50 24C60 24 67 32 67 46C67 58 61 68 50 70C39 68 33 58 33 46Z',
  round:
    'M33 46C33 32 40 24 50 24C60 24 67 32 67 46C67.8 59 60 67.4 50 67.4C40 67.4 32.2 59 33 46Z',
  long: 'M33 46C33 32 40 24 50 24C60 24 67 32 67 46C67 60 60 73 50 73.4C40 73 33 60 33 46Z',
  square:
    'M33 46C33 32 40 24 50 24C60 24 67 32 67 46L66.4 57C65.8 65 58 70.8 54 71H46C42 70.8 34.2 65 33.6 57Z',
  heart: 'M33 46C33 32 40 24 50 24C60 24 67 32 67 46C67 55 57 69.6 50 71.6C43 69.6 33 55 33 46Z',
  soft: 'M33 46C33 32 40 24 50 24C60 24 67 32 67 46C69 57 65 68.6 50 69.4C35 68.6 31 57 33 46Z',
  kid: 'M33 46C33 32 40 24 50 24C60 24 67 32 67 46C68.6 58 60.6 66 50 66C39.4 66 31.4 58 33 46Z',
  diamond:
    'M33 46C33 32 40 24 50 24C60 24 67 32 67 46C68.4 53 60 64 54.4 70.4Q50 72.8 45.6 70.4C40 64 31.6 53 33 46Z',
}
/** Outer corner, top curve, inner corner, bottom curve of the left eye; the right one is mirrored. */
const EYES: Record<Eye8, readonly number[]> = {
  almond: [39.4, 47.6, 43, 44.4, 46.5, 47.6, 43, 49.6],
  round: [39.8, 47.4, 43, 42.8, 46.2, 47.4, 43, 51.6],
  cat: [39, 45.8, 42.6, 44.2, 46.6, 48.2, 42.4, 50.2],
  soft: [39.2, 48.6, 43.4, 43.8, 46.4, 47, 43, 50.4],
  narrow: [39.2, 47.3, 43, 45.6, 46.7, 47.3, 43, 48.9],
  tall: [40.2, 47.6, 43, 42, 45.8, 47.6, 43, 51],
  kid: [39.2, 48, 43, 41.4, 46.8, 48, 43, 53.6],
  hooded: [39.2, 46.8, 43, 45.6, 46.7, 46.8, 43, 51],
}
/** Never sloping inward and down. */
const BROWS: Record<Brow8, string> = {
  arch: 'M39 42.8Q42.6 38.8 47 41.4M53 41.4Q57.4 38.8 61 42.8',
  flat: 'M39 41.8H46.8M53.2 41.8H61',
  soft: 'M39.4 42.4Q43 40.8 46.4 41.6M53.6 41.6Q57 40.8 60.6 42.4',
  high: 'M39.4 40.4Q43 37 46.8 39.2M53.2 39.2Q57 37 60.6 40.4',
  one: 'M39.4 42.4Q43 41 46.6 41.8M53.2 39.6Q57.4 36.6 61 40.4',
  short: 'M41 41.6Q43 40.4 45.6 41.2M54.4 41.2Q57 40.4 59 41.6',
}
const NOSES: Record<Nose8, string> = {
  line: 'M50.6 49L49.2 55.6Q50 56.8 52 56.2',
  button: 'M48 55.4Q50 57.4 52 55.4',
  hook: 'M50.8 48.6C50.4 52 52.4 54 52 55.4Q50.6 57 48.8 56.2',
  long: 'M49 45.6Q48.6 52 48 55.8Q49.8 57.8 52.2 56.6',
  wide: 'M47 55.2Q47.6 57 50 56.6Q52.4 57 53 55.2',
  dots: 'M48.6 56h.01M51.4 56h.01',
  wedge: 'M51 50L52.6 55.6L49 56.4',
}
/** Line, filled lips, teeth. */
const MOUTHS: Record<Mouth8, readonly [string, string, string]> = {
  smile: ['M44.6 60.4Q50 64.6 55.4 60.4', 'M44.6 60.4Q50 61.6 55.4 60.4Q50 64.6 44.6 60.4Z', ''],
  beam: [
    'M43 59.6Q50 60.8 57 59.6Q56 66.6 50 66.6Q44 66.6 43 59.6Z',
    'M43 59.6Q50 60.8 57 59.6Q56 66.6 50 66.6Q44 66.6 43 59.6Z',
    'M44 60.4Q50 61.4 56 60.4L55.4 62.6Q50 63.4 44.6 62.6Z',
  ],
  dimple: [
    'M45 60.8Q50 63.6 55 60.8M44.2 59.8Q44 61 45 61.6M55.8 59.8Q56 61 55 61.6',
    'M46 61Q50 62.2 54 61Q50 64.4 46 61Z',
    '',
  ],
  full: ['M45.4 61Q50 62 54.6 61', 'M45 61Q47.6 58.8 50 59.8Q52.4 58.8 55 61Q50 65.2 45 61Z', ''],
  ooh: ['M50 59.6a2 2.6 0 1 0 .1 0', 'M50 59.6a2 2.6 0 1 0 .1 0Z', ''],
  lopsided: ['M45 61.8Q50 63.6 56 58.6', 'M46 61.8Q51 63 55 59.6Q51.6 64.4 46 61.8Z', ''],
  laugh: [
    'M43.6 59.8Q50 58.6 56.4 59.8Q56 67.6 50 67.6Q44 67.6 43.6 59.8Z',
    'M43.6 59.8Q50 58.6 56.4 59.8Q56 67.6 50 67.6Q44 67.6 43.6 59.8Z',
    'M45 60.2Q50 59.4 55 60.2L54.6 61.8Q50 61.2 45.4 61.8Z',
  ],
  tiny: ['M48 61.2Q50 62.4 52 61.2', 'M48 61.2Q50 62.4 52 61.2Z', ''],
  flat: ['M45.6 61.4H54.4', 'M46.4 61.2H53.6Q50 63.2 46.4 61.2Z', ''],
  side: ['M47 61.8Q51 62 54.6 60', 'M47.6 61.8Q51 62 54 60.4Q51 63.6 47.6 61.8Z', ''],
}
const BEARDS: Record<Beard8, string> = {
  none: '',
  stubble: 'M36 55C38 63 43 69 50 69C57 69 62 63 64 55C62 61 58 66 50 66.4C42 66 38 61 36 55Z',
  boxed:
    'M34.4 51C35 63 41 71.4 50 71.4C59 71.4 65 63 65.6 51C63 57.6 59.6 58.4 56.4 57.8Q50 56.4 43.6 57.8C40.4 58.4 37 57.6 34.4 51ZM44 59.6Q50 57.8 56 59.6Q55 64.6 50 64.6Q45 64.6 44 59.6Z',
  long: 'M34.4 51C33 66 40 82 50 84C60 82 67 66 65.6 51C63 57.6 59.6 58.4 56.4 57.8Q50 56.4 43.6 57.8C40.4 58.4 37 57.6 34.4 51ZM44 59.6Q50 57.8 56 59.6Q55 64.6 50 64.6Q45 64.6 44 59.6Z',
  goatee: 'M46 66Q50 64.8 54 66Q54.4 72.4 50 73.6Q45.6 72.4 46 66Z',
  moustache: 'M42.6 59Q46 56 50 57.8Q54 56 57.4 59Q54.6 60.6 50 59.6Q45.4 60.6 42.6 59Z',
  circle:
    'M43.4 59.4Q46.4 56.4 50 57.8Q53.6 56.4 56.6 59.4L56 68Q50 73.6 44 68ZM45.4 60.2Q50 58.6 54.6 60.2Q54 65 50 65Q46 65 45.4 60.2Z',
  curled:
    'M50 57.6Q53.6 56 56.4 58.4Q58.6 59.4 60.6 56.8Q60.4 60.8 56.6 60.8Q53 60.8 50 59.2Q47 60.8 43.4 60.8Q39.6 60.8 39.4 56.8Q41.4 59.4 43.6 58.4Q46.4 56 50 57.6Z',
}
/** A second colour over the shoulders, and detail lines. */
const OUTS: Record<Outfit8, readonly [string, string]> = {
  hoodie: [
    'M33 81C35 74 40 72 43 73Q46 84 50 86Q54 84 57 73C60 72 65 74 67 81Q60 91 50 92Q40 91 33 81Z',
    'M45 91V99M55 91V99',
  ],
  zip: ['M41 74L50 82L59 74L62 80Q50 90 38 80Z', 'M50 82V104M52 88V91'],
  overalls: [
    'M36 104V88H64V104ZM36 90L33 79.4L38 78.4L41 90ZM64 90L67 79.4L62 78.4L59 90Z',
    'M41 78.6Q50 86 59 78.6M38 90H40M60 90H62M45 94H55V99Q50 101 45 99Z',
  ],
  scoop: ['', 'M37 79Q50 97 63 79'],
  boat: ['', 'M36 79.6Q50 84.6 64 79.6M35 81.6Q50 86.8 65 81.6'],
  henley: ['', 'M41 78.6Q50 85 59 78.6M50 82.4V93M50 85h.01M50 88.4h.01M50 91.4h.01'],
  puffer: [
    'M40 72H60V81Q50 86 40 81Z',
    'M16 90Q50 98 84 90M14 98Q50 106 86 98M50 84V104M40 76.6Q50 80 60 76.6',
  ],
  varsity: [
    'M12 104C13 88 25 80 33 79L31 104ZM88 104C87 88 75 80 67 79L69 104Z',
    'M41 78.4Q50 85 59 78.4M42 81Q50 87.6 58 81M50 87V104M54 92h.01M54 98h.01',
  ],
  cowl: [
    'M40 72Q50 80 60 72L64 80Q58 92 50 92Q42 92 36 80Z',
    'M40 78Q50 88 60 78M39 82Q50 93 61 82',
  ],
  doublebreast: [
    'M40 78L54 96L52 104H42L31 81ZM60 78L46 96L48 104H58L69 81Z',
    'M44 98h.01M56 98h.01M40 78L54 96M60 78L46 96',
  ],
  ruffle: [
    'M39 78Q42 83 45 81Q48 86 50 83Q52 86 55 81Q58 83 61 78L63 84Q59 90 55.6 87Q52 92 50 88.6Q48 92 44.4 87Q41 90 37 84Z',
    'M50 90V104',
  ],
  shawl: [
    'M41 77C44 90 48 97 50 104H40C34 96 34 86 34 80ZM59 77C56 90 52 97 50 104H60C66 96 66 86 66 80Z',
    'M41 77C44 90 48 97 50 104M59 77C56 90 52 97 50 104',
  ],
  denim: [
    'M40 77L50 86L44 91L33 82ZM60 77L50 86L56 91L67 82Z',
    'M50 86V104M29 92H40V99H29ZM60 92H71V99H60Z',
  ],
  muffler: [
    'M36 74Q50 84 64 74Q68 82 60 85L63 102H54L53 86Q40 87 36 80Z',
    'M39 79Q50 86 61 79M56 97V102M59.6 97V102',
  ],
  bibcollar: ['M40 78Q50 84 60 78Q66 84 60 90Q52 91 50 86Q48 91 40 90Q34 84 40 78Z', 'M50 88V104'],
  colour: ['M12 104C13 94 18 88 25 84H75C82 88 87 94 88 104Z', 'M41 78.6Q50 86 59 78.6M25 84H75'],
}

export const MOUTH8 = Object.keys(MOUTHS) as readonly Mouth8[]
export const BEARD8 = Object.keys(BEARDS) as readonly Beard8[]
export const OUTFIT8 = Object.keys(OUTS) as readonly Outfit8[]
const SEEDED_BEARDS: readonly Beard8[] = [
  'none',
  'none',
  'none',
  'stubble',
  'boxed',
  'goatee',
  'moustache',
  'circle',
  'curled',
]

/** Which parts a style owns: cuts for women and men, and its mix of the rest. */
export type CastSpec = {
  /** The fork the cast draws from, so the style's own draws keep their places. */
  key: string
  /** The Round 8 cuts the style draws; the rest of its pools are bust cuts. */
  cuts: Readonly<Record<string, Cut>>
  w: readonly string[]
  m: readonly string[]
  heads: readonly Head8[]
  eyes: readonly Eye8[]
  brows: readonly Brow8[]
  noses: readonly Nose8[]
  /** Unset: every Round 8 mouth. */
  mouths?: readonly Mouth8[]
  outs: readonly Outfit8[]
}
/** Every cut a style offers, women's first. */
export const cutsOf = (S: CastSpec): string[] => [...new Set([...S.w, ...S.m])]

export type Cast = {
  hair: string
  head: string
  /** Hair behind the head, over the skull, faded sides, on top, a band, strand lines. */
  hb: string
  hf: string
  hx: string
  ht: string
  ha: string
  hl: string
  tall: boolean
  /** Both eye whites, both upper lids, the two iris centres. */
  eyes: string
  lid: string
  iris: readonly (readonly [number, number])[]
  brows: string
  nose: string
  mouth: string
  /** The mouth line and the lips. */
  M: readonly [string, string]
  teeth: string
  out: string
  OUT: BustCloth
  beard: string
  beardD: string
}

const eye8 = (e: Eye8) => {
  const a = EYES[e]
  const m = a.map((v, i) => (i % 2 ? v : 100 - v))
  const d = (q: readonly number[]) =>
    `M${f1(q[0]!)} ${f1(q[1]!)}Q${f1(q[2]!)} ${f1(q[3]!)} ${f1(q[4]!)} ${f1(q[5]!)}Q${f1(q[6]!)} ${f1(q[7]!)} ${f1(q[0]!)} ${f1(q[1]!)}Z`
  const u = (q: readonly number[]) =>
    `M${f1(q[0]!)} ${f1(q[1]!)}Q${f1(q[2]!)} ${f1(q[3]!)} ${f1(q[4]!)} ${f1(q[5]!)}`
  return { eyes: d(a) + d(m), lid: u(a) + u(m) }
}

/** A seed never puts a beard under a cut that women also wear, even when the cut was asked for. */
export const noBeard = (S: CastSpec, hair: string): boolean => {
  const c = S.cuts[hair]
  return c ? !!c.w : (BUST_WOMEN as readonly string[]).includes(hair)
}

/**
 * The style's cast, drawn from its own fork, always in this order. `all` holds the values each option
 * accepts; `men` picks the pools.
 */
export function cast8(
  rng: Rng,
  S: CastSpec,
  o: { hair?: unknown; mouth?: unknown; outfit?: unknown; beard?: unknown },
  all: { mouth: readonly string[]; outfit: readonly string[]; beard: readonly string[] },
  men: boolean,
  grey: boolean,
): Cast {
  const g = rng.fork(S.key)
  const any = <T>(list: readonly T[], asked: unknown, drawn: T): T =>
    list.includes(asked as T) ? (asked as T) : drawn
  const hair = any(cutsOf(S), o.hair, g.pick(men ? S.m : S.w))
  const head = g.pick<Head8>(S.heads)
  const eye = g.pick<Eye8>(S.eyes)
  const brow = g.pick<Brow8>(S.brows)
  const nose = g.pick<Nose8>(S.noses)
  const mouth = any(all.mouth, o.mouth, g.pick(S.mouths ?? MOUTH8) as string)
  const out = any(all.outfit, o.outfit, g.pick(S.outs) as string)
  const asked = all.beard.includes(o.beard as string)
  let beard = any(all.beard, o.beard, g.pick(SEEDED_BEARDS) as string)
  if (!asked && (noBeard(S, hair) || !men || grey)) beard = 'none'
  const c = S.cuts[hair]
  const [hb = '', hf = '', hx = ''] = c
    ? [c.b, c.f, c.x]
    : (BUST_HAIR_PATHS[hair as BustHair] ?? [])
  const m8 = MOUTHS[mouth as Mouth8]
  const o8 = OUTS[out as Outfit8]
  const base = BU.body
  return {
    hair,
    head: HEADS[head],
    hb,
    hf,
    hx,
    ht: c?.t ?? '',
    ha: c?.a ?? '',
    hl: c?.l ?? '',
    tall: c ? !!c.tall : hair === 'hightop',
    ...eye8(eye),
    iris: [
      [43, 47.4],
      [57, 47.4],
    ],
    brows: BROWS[brow],
    nose: NOSES[nose],
    mouth,
    M: m8 ? [m8[0], m8[1]] : (BUST_MOUTH_PATHS[mouth as 'smile'] ?? MOUTHS.smile.slice(0, 2)),
    teeth: m8?.[2] ?? '',
    out,
    OUT: o8
      ? { base, over: o8[0], line: o8[1] }
      : { ...(BUST_CLOTHES[out as 'crew'] ?? { over: '', line: '' }), base },
    beard,
    beardD: BEARDS[beard as Beard8] ?? BUST_BEARD_PATHS[beard as 'short'] ?? '',
  }
}

/** The bust in its frame; tall cuts stand back a little so nothing is cut off. */
export const frame8 = (C: Cast, k: number): string =>
  C.tall
    ? 'translate(50 64) scale(1.1) translate(-50 -60)'
    : `translate(50 60) scale(${k}) translate(-50 -60)`
