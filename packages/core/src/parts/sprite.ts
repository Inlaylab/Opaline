/**
 * The 16×16 sprite Pixel draws (the lab's `pxSprite`): one seeded grid of colour
 * keys, drawn as pixels. Grid: hair from row 0, face rows 3..11 × 3..12, eyes
 * row 7, mouth rows 10..11, neck 12..13, shirt 13..15.
 */
import type { Rng } from '../prng.ts'
import { f1, hairOf, hueOf, lch, pk, skinOf, type Hair, type Skin } from './kit.ts'
import { HAIR_NAMES, hairTone, SKIN_NAMES, type HairName, type SkinName } from './people.ts'

/**
 * `hairOf`, except `grey` stays the seed's own natural hair: the respect rule (no seeded beard on
 * grey or white hair) looks only at the seed, so setting `haircolor` never takes a beard away.
 */
function seedHair(g: Rng, asked?: unknown): Hair {
  const seed = hairOf(g)
  const i = HAIR_NAMES.indexOf(asked as HairName)
  return i < 0 ? seed : { ...hairTone(i), i, grey: seed.grey }
}

/**
 * Beard, moustache and brows: a shade of the hair a touch deeper than it, at least 0.25 lightness
 * from the skin (paler than the hair when that is nearer). Deepened blonds turn golden brown, never
 * olive.
 */
function hairShade(t: { l: number; c: number; h: number }, sk: { l: number }): string {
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

type Box = readonly [number, number, number, number]
type Cell = readonly [number, number]
type HairDef = {
  c: readonly Box[]
  s?: readonly Box[]
  hi?: readonly Cell[]
  tone?: 's'
  hide?: 1
  shine?: 1
  hat?: 'cap' | 'beanie'
}
const SIDES: readonly Box[] = [
  [3, 5, 3, 6],
  [12, 5, 12, 6],
]
const PX_HAIR = {
  short: {
    c: [
      [5, 1, 10, 1],
      [3, 2, 12, 3],
      [3, 4, 7, 4],
      [3, 5, 3, 6],
      [12, 4, 12, 6],
    ],
    hi: [
      [6, 2],
      [7, 2],
    ],
  },
  side: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [8, 4, 12, 4],
      [12, 5, 12, 6],
      [3, 4, 3, 5],
    ],
    hi: [
      [9, 2],
      [10, 2],
    ],
  },
  spiky: {
    c: [
      [4, 0, 4, 0],
      [7, 0, 7, 0],
      [10, 0, 10, 0],
      [3, 1, 12, 1],
      [3, 2, 12, 3],
      [3, 4, 3, 4],
      [5, 4, 5, 4],
      [7, 4, 7, 4],
      [9, 4, 9, 4],
      [11, 4, 12, 4],
      [3, 5, 3, 6],
      [12, 5, 12, 6],
    ],
    hi: [
      [4, 1],
      [7, 1],
      [10, 1],
    ],
  },
  buzz: {
    c: [
      [5, 1, 10, 1],
      [3, 2, 12, 3],
    ],
    tone: 's',
  },
  crest: {
    c: [
      [7, 0, 8, 3],
      [7, 4, 8, 4],
    ],
    s: [
      [3, 2, 6, 3],
      [9, 2, 12, 3],
    ],
    hi: [[7, 1]],
  },
  curly: {
    c: [
      [3, 1, 4, 1],
      [6, 1, 7, 1],
      [9, 1, 10, 1],
      [12, 1, 12, 1],
      [2, 2, 13, 4],
      [2, 5, 3, 7],
      [12, 5, 13, 7],
    ],
    hi: [
      [4, 2],
      [8, 2],
      [11, 2],
    ],
    hide: 1,
  },
  afro: {
    c: [
      [4, 0, 11, 0],
      [2, 1, 13, 1],
      [1, 2, 14, 4],
      [1, 5, 2, 9],
      [13, 5, 14, 9],
    ],
    hi: [
      [5, 1],
      [9, 1],
      [3, 2],
    ],
    hide: 1,
  },
  bob: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 4],
      [2, 4, 3, 10],
      [12, 4, 13, 10],
    ],
    hi: [
      [5, 2],
      [6, 2],
    ],
    hide: 1,
  },
  long: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 6, 4],
      [9, 4, 12, 4],
      [2, 4, 3, 13],
      [12, 4, 13, 13],
    ],
    hi: [
      [5, 2],
      [10, 2],
    ],
    hide: 1,
  },
  pigtails: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 4],
      [2, 4, 2, 7],
      [13, 4, 13, 7],
      [0, 7, 1, 10],
      [14, 7, 15, 10],
    ],
    hi: [[6, 2]],
  },
  braids: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 4],
      [2, 5, 2, 14],
      [13, 5, 13, 14],
    ],
    s: [
      [2, 7, 2, 7],
      [2, 10, 2, 10],
      [2, 13, 2, 13],
      [13, 7, 13, 7],
      [13, 10, 13, 10],
      [13, 13, 13, 13],
    ],
    hide: 1,
  },
  fringe: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 10, 4],
      [3, 5, 6, 5],
      [12, 4, 12, 6],
    ],
    hi: [
      [6, 2],
      [7, 2],
    ],
  },
  curtain: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 2],
      [2, 3, 6, 3],
      [9, 3, 13, 3],
      [2, 4, 4, 4],
      [11, 4, 13, 4],
      [2, 5, 3, 7],
      [12, 5, 13, 7],
    ],
    hi: [
      [5, 2],
      [10, 2],
    ],
    hide: 1,
  },
  flattop: {
    c: [
      [3, 0, 12, 2],
      [3, 3, 12, 3],
    ],
    s: [
      [3, 4, 3, 5],
      [12, 4, 12, 5],
    ],
    hi: [
      [4, 0],
      [5, 0],
    ],
  },
  curltop: {
    c: [
      [4, 0, 5, 0],
      [7, 0, 8, 0],
      [10, 0, 11, 0],
      [3, 1, 12, 3],
      [4, 4, 5, 4],
      [7, 4, 8, 4],
      [10, 4, 11, 4],
    ],
    s: [
      [3, 4, 3, 5],
      [12, 4, 12, 5],
    ],
    hi: [
      [4, 1],
      [7, 1],
      [10, 1],
    ],
  },
  waves: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 5, 4],
      [10, 4, 12, 4],
      [2, 4, 3, 6],
      [1, 7, 3, 8],
      [2, 9, 3, 10],
      [1, 11, 3, 12],
      [12, 4, 13, 6],
      [12, 7, 14, 8],
      [12, 9, 13, 10],
      [12, 11, 14, 12],
    ],
    hi: [
      [5, 2],
      [10, 2],
    ],
    hide: 1,
  },
  undercut: {
    c: [
      [5, 0, 12, 0],
      [4, 1, 13, 2],
      [7, 3, 13, 3],
      [11, 4, 13, 5],
    ],
    s: [
      [3, 2, 3, 5],
      [4, 3, 6, 3],
    ],
    hi: [
      [8, 0],
      [9, 0],
    ],
  },
  // Drawn for the core, not taken from the lab: they give Pixel as many women's cuts as men's.
  ponytail: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 5, 4],
      [3, 5, 3, 6],
      [12, 4, 12, 6],
      [13, 3, 14, 4],
      [14, 5, 15, 9],
      [14, 10, 14, 11],
    ],
    s: [[13, 2, 13, 2]],
    hi: [
      [6, 2],
      [7, 2],
    ],
  },
  pixie: {
    c: [
      [5, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 9, 4],
      [3, 5, 5, 5],
      [2, 5, 3, 8],
      [12, 4, 13, 8],
    ],
    s: [
      [2, 9, 2, 9],
      [13, 9, 13, 9],
    ],
    hide: 1,
    hi: [
      [8, 2],
      [9, 2],
    ],
  },
  bangs: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 4],
      [2, 3, 3, 12],
      [12, 3, 13, 12],
    ],
    s: [[4, 4, 11, 4]],
    hi: [
      [5, 2],
      [6, 2],
    ],
    hide: 1,
  },
  sweep: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 9, 4],
      [3, 5, 5, 5],
      [2, 4, 3, 9],
      [12, 4, 13, 13],
      [14, 8, 14, 12],
    ],
    hi: [
      [9, 2],
      [10, 2],
    ],
    hide: 1,
  },
  sidepony: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 6, 4],
      [3, 5, 3, 6],
      [12, 4, 13, 7],
      [13, 9, 14, 13],
    ],
    s: [[13, 8, 14, 8]],
    hi: [
      [5, 2],
      [6, 2],
    ],
  },
  longcurl: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 4, 4],
      [11, 4, 12, 4],
      [2, 3, 3, 12],
      [12, 3, 13, 12],
      [1, 5, 1, 6],
      [1, 9, 1, 10],
      [14, 5, 14, 6],
      [14, 9, 14, 10],
      [2, 13, 3, 13],
      [12, 13, 13, 13],
    ],
    hi: [
      [5, 2],
      [10, 2],
      [2, 7],
      [13, 11],
    ],
    hide: 1,
  },
  lob: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 5, 4],
      [10, 4, 12, 4],
      [2, 3, 3, 10],
      [12, 3, 13, 10],
      [1, 10, 2, 11],
      [13, 10, 14, 11],
    ],
    s: [[7, 1, 7, 3]],
    hi: [
      [5, 2],
      [10, 2],
    ],
    hide: 1,
  },
  shag: {
    c: [
      [4, 1, 11, 1],
      [3, 2, 12, 3],
      [3, 4, 4, 4],
      [6, 4, 7, 4],
      [10, 4, 12, 4],
      [2, 4, 3, 9],
      [12, 4, 13, 9],
      [1, 7, 1, 8],
      [14, 7, 14, 8],
      [2, 10, 2, 11],
      [13, 10, 13, 11],
    ],
    hi: [
      [6, 2],
      [9, 2],
    ],
    hide: 1,
  },
  bald: { c: SIDES, shine: 1 },
  cap: { c: SIDES, hat: 'cap' },
  beanie: { c: SIDES, hat: 'beanie' },
} satisfies Record<string, HairDef>

export type PxHair = keyof typeof PX_HAIR
export type PxOutfit = 'tee' | 'collar' | 'hoodie' | 'stripe' | 'zip' | 'jersey'
export type PxMouth = 'smile' | 'grin' | 'smirk' | 'laugh' | 'flat'
export type PxGlasses = 'shades' | 'specs' | 'visor' | 'none'
export type PxBeard = 'full' | 'moustache' | 'goatee' | 'stubble' | 'none'
export type PxExtra = 'headphones' | 'none'
export type PxVariant = '16bit' | '8bit'
export type SpriteOptions = {
  hair?: PxHair
  outfit?: PxOutfit
  mouth?: PxMouth
  glasses?: PxGlasses
  beard?: PxBeard
  extra?: PxExtra
  variant?: PxVariant
  skin?: SkinName
  haircolor?: HairName
}

export const PX_HAIRS = /* @__PURE__ */ Object.keys(PX_HAIR) as readonly PxHair[]
/** The cuts Pixel seeds. */
export const PIXEL_CUTS = [
  'spiky',
  'crest',
  'buzz',
  'afro',
  'bob',
  'pigtails',
  'flattop',
  'curltop',
  'undercut',
  'cap',
  'bald',
  'ponytail',
  'pixie',
  'bangs',
  'sweep',
  'sidepony',
  'longcurl',
  'lob',
] as const satisfies readonly PxHair[]
/** Cuts a seeded beard may come with. */
export const PX_BEARDY: ReadonlySet<PxHair> = /* @__PURE__ */ new Set([
  'short',
  'side',
  'spiky',
  'buzz',
  'crest',
  'curly',
  'afro',
  'bald',
  'cap',
  'beanie',
  'fringe',
  'flattop',
  'curltop',
  'undercut',
])
export const PX_MOUTHS: readonly PxMouth[] = ['smile', 'grin', 'smirk', 'laugh', 'flat']
export const PX_OUTFITS: readonly PxOutfit[] = [
  'tee',
  'collar',
  'hoodie',
  'stripe',
  'zip',
  'jersey',
]
export const PX_GLASSES: readonly PxGlasses[] = ['shades', 'specs', 'visor', 'none']
export const PX_BEARDS: readonly PxBeard[] = ['full', 'moustache', 'goatee', 'stubble', 'none']
export const PX_EXTRAS: readonly PxExtra[] = ['headphones', 'none']
export const PX_VARIANTS: readonly PxVariant[] = ['16bit', '8bit']
const none = (n: number) => Array<'none'>(n).fill('none')
const GLASSES_DRAW: readonly PxGlasses[] = /* @__PURE__ */ (
  ['shades', 'specs', 'visor'] as PxGlasses[]
).concat(none(8))
const BEARD_DRAW: readonly PxBeard[] = /* @__PURE__ */ (
  ['full', 'moustache', 'goatee', 'stubble'] as PxBeard[]
).concat(none(9))
const EXTRA_DRAW: readonly PxExtra[] = /* @__PURE__ */ (['headphones'] as PxExtra[]).concat(none(7))

export type SpriteColor = string
export type Sprite = {
  /** 16 rows of 16 colour keys (`null` is empty). */
  G: (SpriteColor | null)[][]
  C: Record<SpriteColor, string>
  sk: Skin
  t: Hair
  picks: Record<string, unknown>
  lo: boolean
}

/** Draws from `seeded` always; `asked` wins when `allowed` has it. */
const pick2 = <T>(g: Rng, asked: unknown, seeded: readonly T[], allowed: readonly T[]): T => {
  const drawn = g.pick(seeded)
  return allowed.includes(asked as T) ? (asked as T) : drawn
}

/** `pool` is the style's own cuts: the seed draws from it, and `hair` must be one of them. */
export function pxSprite(rng: Rng, o: SpriteOptions, pool: readonly PxHair[]): Sprite {
  const g = rng.fork('pixel')
  const h = hueOf(rng)
  const sk = skinOf(rng, o.skin)
  const hairDrawn = g.pick(pool)
  const hair = pool.includes(o.hair as PxHair) ? o.hair! : hairDrawn
  let t = seedHair(g, o.haircolor)
  const hairAsked = (HAIR_NAMES as readonly string[]).includes(o.haircolor as string)
  const out = pk(g, o.outfit, PX_OUTFITS)
  const oc = g.int(0, 5)
  const mouth = pk(g, o.mouth, PX_MOUTHS)
  const gl = pick2(g, o.glasses, GLASSES_DRAW, PX_GLASSES)
  const beardAsked = PX_BEARDS.includes(o.beard as PxBeard)
  const bd0 = pick2(g, o.beard, BEARD_DRAW, PX_BEARDS)
  const brows = g.next() < 0.6
  const blush = g.next() < 0.35
  const ear = g.next() < 0.25
  const phones = pick2(g, o.extra, EXTRA_DRAW, PX_EXTRAS)
  const lo = o.variant === '8bit'
  const ii = g.int(0, 3)
  const H: HairDef = PX_HAIR[hair]
  // Gated on the seed's own cut (lab: the final cut), so setting `hair` never moves the beard.
  let beard: PxBeard = !beardAsked && !PX_BEARDY.has(hairDrawn) ? 'none' : bd0
  if (t.grey && beard !== 'none') {
    // A set haircolor always wins; only a seeded grey head darkens for a set beard.
    if (beardAsked) {
      if (!hairAsked) t = { ...t, b: lch(0.29, 0.045, 50) }
    } else beard = 'none'
  }
  const L = [0.55, 0.62, 0.45, 0.7, 0.5, 0.4][oc]!
  const sh = (h + [150, 180, 120, 210, 30, 250][oc]!) % 360
  const shirt = lch(L, 0.15, sh)
  const shirtD = lch(L - 0.12, 0.14, sh)
  const EY: readonly (readonly [number, number, number])[] = [
    [0.3, 0.04, 250],
    [0.42, 0.08, 60],
    [0.5, 0.1, 150],
    [0.55, 0.1, 240],
  ]
  const C: Record<string, string> = {
    bg: lch(0.68, 0.13, h),
    sk: sk.b,
    ss: lo ? sk.b : sk.s,
    sd: sk.d,
    sh: sk.hi,
    hb: t.b,
    hs: lo ? t.b : t.s,
    hh: lo ? t.b : t.hi,
    ey: lch(...EY[ii]!),
    wh: '#ffffff',
    mo: sk.mouth,
    li: sk.line,
    bl: sk.blush,
    bd: hairShade(t, sk),
    sh1: shirt,
    sh2: lo ? shirt : shirtD,
    lt: '#f4f1ea',
    gold: lch(0.82, 0.12, 85),
    gd: '#1d1a22',
    cy: lch(0.82, 0.13, 195),
    hat: lch(0.6, 0.16, (h + 200) % 360),
    hatd: lch(0.48, 0.15, (h + 200) % 360),
    ph: lch(0.32, 0.02, h),
  }
  const G: (string | null)[][] = Array.from({ length: 16 }, () =>
    Array<string | null>(16).fill(null),
  )
  const set = (x: number, y: number, c: string) => {
    if (x >= 0 && x < 16 && y >= 0 && y < 16) G[y]![x] = c
  }
  const box = (x0: number, y0: number, x1: number, y1: number, c: string) => {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c)
  }
  // body
  box(2, 13, 5, 13, 'sh1')
  box(10, 13, 13, 13, 'sh1')
  box(1, 14, 14, 15, 'sh1')
  box(11, 13, 13, 13, 'sh2')
  box(12, 14, 14, 15, 'sh2')
  box(6, 12, 9, 13, 'sk')
  set(9, 12, 'ss')
  set(9, 13, 'ss')
  box(6, 12, 9, 12, 'ss')
  if (out === 'collar') {
    set(5, 13, 'lt')
    set(6, 14, 'lt')
    set(10, 13, 'lt')
    set(9, 14, 'lt')
    set(7, 15, 'sh2')
  } else if (out === 'hoodie') {
    box(4, 13, 11, 13, 'sh2')
    box(6, 12, 9, 12, 'sh2')
    set(6, 15, 'lt')
    set(9, 15, 'lt')
  } else if (out === 'stripe') box(1, 15, 14, 15, 'lt')
  else if (out === 'zip') {
    box(7, 14, 8, 15, 'sh2')
    set(7, 14, 'gold')
  } else if (out === 'jersey') {
    box(5, 14, 6, 15, 'lt')
    box(9, 14, 10, 15, 'lt')
  }
  // head
  box(3, 3, 12, 11, 'sk')
  box(4, 12, 11, 12, 'sk')
  box(12, 3, 12, 11, 'ss')
  set(11, 12, 'ss')
  if (!H.hide) {
    box(2, 6, 2, 8, 'sk')
    box(13, 6, 13, 8, 'ss')
  }
  if (H.shine) set(5, 3, 'sh')
  // eyes, brows, nose, cheeks
  set(5, 7, 'wh')
  set(6, 7, 'ey')
  set(9, 7, 'ey')
  set(10, 7, 'wh')
  if (brows) {
    box(5, 5, 6, 5, 'hs')
    box(9, 5, 10, 5, 'hs')
  }
  set(8, 9, 'ss')
  set(7, 9, 'sk')
  if (blush && !lo) {
    set(4, 9, 'bl')
    set(11, 9, 'bl')
  }
  // facial hair, never paler than the skin
  if (beard === 'full') {
    box(3, 9, 12, 12, 'bd')
    box(4, 12, 11, 12, 'bd')
    box(5, 13, 10, 13, 'bd')
  }
  if (beard === 'stubble')
    for (let y = 10; y <= 12; y++)
      for (let x = 3; x <= 12; x++)
        if ((x + y) % 2 && !(y === 12 && (x < 4 || x > 11))) set(x, y, 'bd')
  if (beard === 'goatee') box(6, 12, 9, 13, 'bd')
  if (beard === 'full' || beard === 'moustache' || beard === 'goatee') box(5, 9, 10, 9, 'bd')
  // mouth: always darker than the skin
  if (mouth === 'smile') {
    box(6, 11, 9, 11, 'mo')
    set(5, 10, 'mo')
    set(10, 10, 'mo')
  }
  if (mouth === 'grin') {
    box(6, 10, 9, 10, 'wh')
    box(6, 11, 9, 11, 'mo')
    set(5, 10, 'mo')
    set(10, 10, 'mo')
  }
  if (mouth === 'smirk') {
    box(6, 11, 8, 11, 'mo')
    set(9, 10, 'mo')
  }
  if (mouth === 'laugh') {
    box(5, 10, 10, 10, 'mo')
    box(6, 10, 9, 10, 'wh')
    box(6, 11, 9, 11, 'mo')
    box(7, 11, 8, 11, 'li')
  }
  if (mouth === 'flat') box(6, 11, 9, 11, 'li')
  // hair
  for (const r of H.c) box(...r, H.tone ? 'hs' : 'hb')
  for (const r of H.s ?? []) box(...r, 'hs')
  if (!lo) for (const q of H.hi ?? []) set(q[0], q[1], 'hh')
  if (H.hat === 'cap') {
    box(3, 1, 12, 3, 'hat')
    box(8, 4, 14, 4, 'hatd')
    box(3, 4, 7, 4, 'hatd')
    set(7, 0, 'hatd')
  }
  if (H.hat === 'beanie') {
    box(3, 1, 12, 3, 'hat')
    box(3, 4, 12, 4, 'hatd')
    box(7, 0, 8, 0, 'lt')
    for (let x = 4; x < 12; x += 2) set(x, 2, 'hatd')
  }
  if (ear && !H.hide) set(2, 9, 'gold')
  if (gl === 'shades') {
    box(4, 7, 7, 7, 'gd')
    box(8, 7, 11, 7, 'gd')
    box(4, 6, 6, 6, 'gd')
    box(9, 6, 11, 6, 'gd')
    if (!lo) {
      set(5, 6, 'cy')
      set(10, 6, 'cy')
    }
  }
  if (gl === 'specs')
    for (const x0 of [4, 8]) {
      box(x0, 6, x0 + 3, 6, 'gd')
      box(x0, 8, x0 + 3, 8, 'gd')
      set(x0, 7, 'gd')
      set(x0 + 3, 7, 'gd')
    }
  if (gl === 'visor') {
    box(3, 6, 12, 7, 'cy')
    if (!lo) box(4, 6, 11, 6, 'wh')
    set(3, 6, 'gd')
    set(12, 7, 'gd')
  }
  if (phones === 'headphones') {
    // The band rests on the first full row of hair, hat or skull and runs down both sides to the
    // cups, so no ground shows through it.
    const rest = G.findIndex((r) => r.slice(5, 11).every(Boolean))
    const by = Math.max(0, rest - 1)
    box(4, by, 11, by, 'ph')
    box(3, by + 1, 3, by + 1, 'ph')
    box(12, by + 1, 12, by + 1, 'ph')
    box(2, by + 1, 2, 5, 'ph')
    box(13, by + 1, 13, 5, 'ph')
    box(1, 6, 2, 9, 'ph')
    box(13, 6, 14, 9, 'ph')
    if (!lo) {
      set(1, 7, 'cy')
      set(14, 7, 'cy')
    }
  }
  return {
    G,
    C,
    sk,
    t,
    lo,
    picks: {
      hair,
      outfit: out,
      mouth,
      glasses: gl,
      beard,
      extra: phones,
      // Only a set option adds its key, so unset picks stay as they were.
      ...(o.skin === SKIN_NAMES[sk.i] && { skin: sk.i }),
      ...(o.haircolor === HAIR_NAMES[t.i] && { haircolor: o.haircolor }),
    },
  }
}

/** The sprite as pixels: one path per colour, runs of a row merged. */
export function pxRects(
  G: Sprite['G'],
  C: Sprite['C'],
  ox: number,
  oy: number,
  cs: number,
): string {
  const byC = new Map<string, string[]>()
  for (let y = 0; y < 16; y++) {
    let x = 0
    while (x < 16) {
      const c = G[y]![x]
      if (!c) {
        x++
        continue
      }
      let e = x
      while (e + 1 < 16 && G[y]![e + 1] === c) e++
      const w = f1((e - x + 1) * cs)
      if (!byC.has(c)) byC.set(c, [])
      byC.get(c)!.push(`M${f1(ox + x * cs)} ${f1(oy + y * cs)}h${w}v${f1(cs)}h${-w}z`)
      x = e + 1
    }
  }
  let s = ''
  for (const [c, ds] of byC) s += `<path d="${ds.join('')}" fill="${C[c]}"/>`
  return s
}
