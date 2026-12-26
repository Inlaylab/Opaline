import type { Rendered, Style } from '../create.ts'
import {
  ci,
  clip,
  ell,
  f1,
  framed,
  hairOf,
  keepOf,
  lch,
  ln,
  p,
  pk,
  rr,
  shapeOf,
  skinOf,
  smooth,
  SHAPE_NAMES,
  SKIN_OPTION,
  type SkinName,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type MonolineVariant = 'women' | 'men'
export type MonolineWomenHair =
  'bob' | 'long' | 'ponytail' | 'braids' | 'afro' | 'bangs' | 'flick' | 'waves' | 'pixie' | 'shag'
export type MonolineMenHair =
  | 'crop'
  | 'spiky'
  | 'slick'
  | 'buzz'
  | 'bald'
  | 'fringe'
  | 'flattop'
  | 'wavy'
  | 'bedhead'
  | 'undercut'
export type MonolineHair = MonolineWomenHair | MonolineMenHair
export type MonolineScheme = 'cobalt' | 'plum' | 'forest' | 'brick'
export type MonolineBeard = 'none' | 'stubble' | 'full' | 'moustache' | 'goatee'
export type MonolineExtra =
  'headphones' | 'glasses' | 'earring' | 'cap' | 'beanie' | 'freckles' | 'none'
export type MonolineOutfit =
  'tee' | 'collar' | 'turtle' | 'jacket' | 'tank' | 'hoodie' | 'stripe' | 'overalls'
export type MonolineEyes = 'open' | 'shut' | 'happy' | 'wink' | 'look'
export type MonolineMouth = 'smile' | 'grin' | 'smirk' | 'calm' | 'laugh' | 'o'
export type MonolineOptions = {
  /** The one ink for hair and line. */
  scheme?: MonolineScheme
  hair?: MonolineHair
  /** Skin tone; the seed picks one when unset. */
  skin?: SkinName
  /** Seeded only for men with men's cuts and no grey hair; asking for one always draws it. */
  beard?: MonolineBeard
  extra?: MonolineExtra
  outfit?: MonolineOutfit
  eyes?: MonolineEyes
  mouth?: MonolineMouth
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

export const MONOLINE_VARIANTS: readonly MonolineVariant[] = ['women', 'men']
const W_HAIR: readonly MonolineWomenHair[] = [
  'bob',
  'long',
  'ponytail',
  'braids',
  'afro',
  'bangs',
  'flick',
  'waves',
  'pixie',
  'shag',
]
const M_HAIR: readonly MonolineMenHair[] = [
  'crop',
  'spiky',
  'slick',
  'buzz',
  'bald',
  'fringe',
  'flattop',
  'wavy',
  'bedhead',
  'undercut',
]
export const MONOLINE_HAIR: readonly MonolineHair[] = [...M_HAIR, ...W_HAIR]
const INK: Record<MonolineScheme, readonly [number, number, number]> = {
  cobalt: [0.4, 0.2, 266],
  plum: [0.38, 0.14, 330],
  forest: [0.4, 0.09, 160],
  brick: [0.46, 0.15, 32],
}
export const MONOLINE_SCHEMES = Object.keys(INK) as readonly MonolineScheme[]
export const MONOLINE_BEARDS: readonly MonolineBeard[] = [
  'none',
  'stubble',
  'full',
  'moustache',
  'goatee',
]
export const MONOLINE_EXTRAS: readonly MonolineExtra[] = [
  'headphones',
  'glasses',
  'earring',
  'cap',
  'beanie',
  'freckles',
  'none',
]
export const MONOLINE_OUTFITS: readonly MonolineOutfit[] = [
  'tee',
  'collar',
  'turtle',
  'jacket',
  'tank',
  'hoodie',
  'stripe',
  'overalls',
]
export const MONOLINE_EYES: readonly MonolineEyes[] = ['open', 'shut', 'happy', 'wink', 'look']
export const MONOLINE_MOUTHS: readonly MonolineMouth[] = [
  'smile',
  'grin',
  'smirk',
  'calm',
  'laugh',
  'o',
]

// The three-quarter head, turned to the viewer's right (the lab's Q3 set, kept here alone).
const HEAD =
  'M33 44C33 30 41 21 52 21C62 21 68 28 68.6 40C68.8 44 68.4 47 69.6 51.4C70 53 68.6 54 67.4 54.4C67.6 56 67 58 66.6 59.6C66 64 62 69.4 55 70.4C47 71 39 66 36 58C34 54 33 49 33 44Z'
const EAR = 'M32.4 49a3.4 5 0 1 0 6.8 0a3.4 5 0 1 0-6.8 0Z'
const NECK = 'M41 62L57 66L56 82Q48 85 41 81Z'
const BODY = 'M12 104C13 88 25 80 40 78Q48 82 57 79C72 81 86 89 88 104Z'
const NOSE = 'M63.2 47.4Q66.6 52.4 63.6 55.2'
const BROWS = 'M41.4 41.4Q46 39.2 50.4 40.8M57.4 40.4Q60.6 39 63.6 40.4'
/** Line, then the lip fill under it. */
const MOUTH: Record<MonolineMouth, readonly [string, string]> = {
  smile: ['M53 59.2Q57.4 63.2 61.8 58.8', 'M53 59.2Q57.4 60.4 61.8 58.8Q57.4 63.2 53 59.2Z'],
  grin: ['M52.8 58.8Q57.6 64.8 62.2 58.4', 'M52.8 58.8Q57.6 59.8 62.2 58.4Q57.6 64.8 52.8 58.8Z'],
  smirk: ['M53.6 60.6Q58 61.4 62 58', 'M53.6 60.6Q58 61.4 62 58Q58.4 62.8 53.6 60.6Z'],
  calm: ['M54 60.4Q57.6 61.2 61.2 60.2', 'M54 60.4Q57.6 61.2 61.2 60.2Q57.6 62.4 54 60.4Z'],
  laugh: [
    'M53.2 58.8Q57.6 59.6 61.8 58.2Q60.8 64.4 57.2 64.8Q54 64.4 53.2 58.8Z',
    'M53.2 58.8Q57.6 59.6 61.8 58.2Q60.8 64.4 57.2 64.8Q54 64.4 53.2 58.8Z',
  ],
  o: [
    'M55.4 61.2a2.2 2.6 0 1 0 4.4 0a2.2 2.6 0 1 0-4.4 0Z',
    'M55.4 61.2a2.2 2.6 0 1 0 4.4 0a2.2 2.6 0 1 0-4.4 0Z',
  ],
}
/** Under the jaw, on the neck. */
const JAW_SHADE = 'M41 62L57 66L56.7 71Q49 73.4 41 68Z'
const FRECKLES = [
  [39.6, 52.4],
  [42.2, 53.8],
  [39.2, 55.4],
  [56.2, 53.6],
  [58.8, 52.8],
  [60.6, 54.8],
] as const
const FADE = 'M33.2 41C33 47 33.6 51 35 54.4L37.8 42Z'
const BEARD: Record<Exclude<MonolineBeard, 'none'>, string> = {
  stubble:
    'M35.6 52C36 60 41 68 49 70.6C56 71.6 62 68 65.6 61C66.4 59 66.6 57.6 66.8 56C64 58.6 61.6 59.6 58.6 59.2C55.6 58.8 52.4 59.4 50 60.4C46 60 41 58 37.6 52.6Z',
  full: 'M35 50C35 60 40 69 49 71.6C57 72.6 63.6 68.6 66.6 61C67.4 58.6 67.6 56.6 67.8 54.6C65 58 61.6 59.4 58.6 59C55.6 58.6 52.4 59.2 50 60.2C46 59.8 40.6 57 37.4 50.6Z',
  moustache: 'M52.4 58.6Q57.6 55.6 63 57.6Q62.4 59.6 57.6 58.8Q55 59 52.4 59.8Z',
  goatee: 'M53.4 63Q57.6 62 61.6 62.6Q61 68.4 57.4 69.4Q54 68.4 53.4 63Z',
}
/** A row of round curls along an arc. */
const bumps = (cx: number, cy: number, r: number, a0: number, a1: number, n: number, br: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180
    const x = cx + r * Math.cos(a)
    const y = cy + r * Math.sin(a)
    return `M${f1(x - br)} ${f1(y)}a${br} ${br} 0 1 1 ${2 * br} 0a${br} ${br} 0 1 1 ${-2 * br} 0Z`
  }).join('')
const CAP_W = 'M32 45C31 29 41 20 52 20C62 20 69 27 69 38C63 32 56 29 49 30C41 31 35 37 32 45Z'
const SLICK =
  'M33 43C27 34 29 22 40 16.6C52 11 68 15.6 70 29L69.2 36C66 29 60 25 54 25C45 25 38 31 33 43Z'
const PART =
  'M32 46C30 28 42 18 54 19C64 20 70 28 69 40C66 34 62 31 58 30C54 34 46 35 40 34C36 37 34 41 32 46Z'
/** Hair behind the head, hair in front, and an optional faded side. */
const HAIR: Record<MonolineHair, readonly [string, string, string?]> = {
  pixie: [
    '',
    'M32 46C30 28 42 18 54 19C64 20 70 28 69 38C64 32 58 30 52 32C46 34 40 32 36 38C35 41 34 43 32 46Z',
  ],
  bob: ['M30 44C28 26 40 17 53 18C65 19 72 28 71 42C71 54 70 62 68 66H34C30 62 30 54 30 44Z', PART],
  waves: [
    'M29 44C27 26 40 16 53 17C66 18 73 28 71 44C74 56 69 64 73 74C75 84 66 90 58 88H40C30 90 24 82 28 72C32 62 26 56 29 44Z',
    PART,
  ],
  ponytail: ['M60 22C74 18 84 30 82 46C81 58 76 66 70 70C74 56 73 42 64 32Z', CAP_W],
  afro: [
    'M23 40C22 22 36 12 51 12C67 12 78 22 77 38C76 50 71 58 66 60C68 46 62 34 50 34C40 34 34 44 35 60C27 56 23 50 23 40Z',
    'M33 42C33 27 42 19.6 52 19.6C62 19.6 68.6 27 69 40C64 35 57 33 50 33C43 33 37 36 33 42Z',
  ],
  undercut: ['', 'M34 40C34 26 44 17 56 18C67 19 72 28 70 38C64 30 54 28 46 30C40 32 36 35 34 40Z'],
  long: [
    'M30 44C28 26 40 17 53 18C66 19 72 28 71 44C72 60 72 76 70 92H32C30 76 30 60 30 44Z',
    'M32 47C30 29 41 19 53 19C64 19 70 27 69 40C65 33 59 30 53 31C47 35 41 39 32 47Z',
  ],
  braids: [
    Array.from(
      { length: 10 },
      (_, i) => `M${f1(30.4 - i * 0.4)} ${45 + i * 5}a3.2 3 0 1 0 6.4 0a3.2 3 0 1 0-6.4 0Z`,
    ).join(''),
    CAP_W,
  ],
  crop: [
    '',
    'M32.6 44C31 29 41 19 53 19C63 19 69.4 26 69 36L66.6 34.4L64 36L61 33.6L58 35.6L55 33L52 35.4L49 33L46 35.6L43 33.6L40 36.4L37 35Q34 38 32.6 44Z',
    FADE,
  ],
  spiky: [
    '',
    'M33 44C31 34 33 26 37 22L38 15L43 20L46 12L50 18L55 11L57 18L63 14L63 21L69 20L67 28Q69.4 32 69 37C64 31 57 29.6 51 30.4C43 31.4 37 36 33 44Z',
  ],
  slick: ['', SLICK],
  buzz: [
    '',
    'M34 40C34 28 42 21 52.4 21C62 21 68 27 68.6 36C64 31 58 29 52 29C44 29 38 33 34 40Z',
    FADE,
  ],
  bangs: [
    'M30 44C28 26 40 17 53 18C66 19 72 28 71 44C73 58 74 70 72 82H31C29 70 29 58 30 44Z',
    'M31.6 50C29 29 41 18.6 53 18.6C64 18.6 71 27 70 41.6Q56 36.6 40.6 41C38 43.6 37.4 48 37 54Z',
  ],
  flick: [
    'M30 44C28 26 40 17 53 18C65 19 72 28 71 42C71.6 52 74 58 79 60.6C72 66 66 64 64 60H38C35 65 28 66 22 60.6C29 58 30 52 30 44Z',
    'M32 46C30 28 42 18 54 19C64 20 70 28 69 40C66 34 62 31 58 30C54 34 46 35 40 34C36 37 34 41 32 46Z',
  ],
  fringe: [
    '',
    'M33 45C31 29 41 18.6 53 18.6C64 18.6 71 27 69.6 40.6C66 36 62 35.6 58 38.6C55 41 51 41.8 47.6 40.8C49 39 49.2 37.6 48.6 36C44 40 37 40.6 33 45Z',
    FADE,
  ],
  wavy: [
    '',
    'M33 43C30 36 32 28 37 25.6C36 19 44 14.6 49 17.6C53 12.6 62 13.6 63.6 18.6C70 18.6 73 26 70 31C71 34 70 37 69 39C66.6 35 63 34.6 60 36C57 32.6 52 33 50 36C46 33.6 42 35 40.6 38.6C37 38 35 40 33 43Z',
    FADE,
  ],
  bedhead: [
    '',
    'M33 45L29.6 38L32.6 35L28.6 28L35 27L34 18.6L41.6 20.6L45 13L50.6 17.6L56 11.6L60 17.6L67 14.6L67 21.6L74 22.6L70.6 28.6L74 33.6L69.4 39L66 34.6L62 38L58 33L53 37.6L48.6 33L44 38.6L40 35Z',
  ],
  flattop: [
    '',
    'M33.6 42L35 20Q36 15.6 41 15.4L66 14.4Q70 15 70 19L69 37C64 31.6 58 30.4 51 31C44 31.6 37 35 33.6 42Z',
    FADE,
  ],
  // Drawn for the core, so women's and men's cuts are as many.
  shag: [
    'M30 44C28 26 40 17 53 18C65 19 72 28 71 42C72 50 75 56 73 62L75 68L69 67L68 72L63 68L60 66H38L36 70L32 66L27 68L29 62C27 56 30 50 30 44Z',
    'M32 46C30 28 42 18 54 19C64 20 70 28 69 40L66 36L64 39L61 34L58 37L55 33L51 36L47 33L43 36L40 34C36 37 34 41 32 46Z',
  ],
  bald: ['', ''],
}

/** One coloured ink for hair and line over a soft blob, three-quarter view; the skin keeps its true tone. */
export const monoline: Style<MonolineOptions> = {
  name: 'monoline',
  defaults: { shape: 'circle' },
  options: {
    scheme: MONOLINE_SCHEMES,
    hair: MONOLINE_HAIR,
    skin: SKIN_OPTION,
    beard: MONOLINE_BEARDS,
    extra: MONOLINE_EXTRAS,
    outfit: MONOLINE_OUTFITS,
    eyes: MONOLINE_EYES,
    mouth: MONOLINE_MOUTHS,
    palette: PRESETS.people,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('monoline')
    const sk = skinOf(rng, opts.skin)
    const t = hairOf(g, undefined)
    const variant = pk(g, undefined, ['women', 'men'] as const)
    const men = variant === 'men'
    const drawnHair = g.pick<MonolineHair>(men ? M_HAIR : W_HAIR)
    const hair = MONOLINE_HAIR.includes(opts.hair as MonolineHair) ? opts.hair! : drawnHair
    const scheme = pk(g, opts.scheme, MONOLINE_SCHEMES)
    const mouth = pk(g, opts.mouth, MONOLINE_MOUTHS)
    const drawnEyes = g.pick<MonolineEyes>([
      'open',
      'open',
      'open',
      'shut',
      'happy',
      'wink',
      'look',
    ])
    const eyes = MONOLINE_EYES.includes(opts.eyes as MonolineEyes) ? opts.eyes! : drawnEyes
    const drawnExtra = g.pick<MonolineExtra>(
      men
        ? ['headphones', 'glasses', 'cap', 'beanie', 'freckles', 'none', 'none', 'none']
        : ['headphones', 'glasses', 'earring', 'beanie', 'freckles', 'none', 'none', 'none'],
    )
    const extra = MONOLINE_EXTRAS.includes(opts.extra as MonolineExtra) ? opts.extra! : drawnExtra
    const outfit = pk(g, opts.outfit, MONOLINE_OUTFITS)
    const askedBeard = MONOLINE_BEARDS.includes(opts.beard as MonolineBeard)
    let beard = pk(g, opts.beard, [
      'none',
      'stubble',
      'full',
      'full',
      'moustache',
      'goatee',
    ] as const)
    // No seeded beard on women, women's cuts, or grey or white hair.
    if ((t.grey || !men || (W_HAIR as string[]).includes(hair)) && !askedBeard) beard = 'none'

    const I = INK[scheme]
    const ink = lch(I[0], I[1], I[2])
    const fink = lch(Math.min(I[0], sk.l - 0.18), I[1], I[2])
    // On the two deepest skins no ink is dark enough to read: the lines are printed pale instead.
    const seen = sk.l < 0.45 ? lch(sk.l + 0.32, 0.075, sk.h) : fink
    const paper = '#fffdfa'
    const blob = lch(0.9, 0.06, (I[2] + 40) % 360)
    const tint = lch(0.92, I[1] * 0.3, I[2])
    const lit = lch(Math.min(I[0] + 0.2, 0.7), I[1], I[2])
    const hatted = extra === 'cap' || extra === 'beanie'
    const [hb, hf0, hx] = HAIR[hair]
    // A hat hides the fringe; hair around it still shows.
    const hf = hatted ? '' : hf0
    const [hbc, hfc, hdc, bdc] = [id('hb'), id('hf'), id('hd'), id('bd')]
    /** Hair with a lit top-left edge. */
    const hairOn = (d: string, c: string) =>
      `<g clip-path="url(#${c})">${p(d, lit)}${p(d, ink, 'transform="translate(.8 1.4)"')}</g>`
    const L = (d: string, w = 1.3) => ln(d, ink, w)
    let s = p(
      smooth(
        (
          [
            [16, 40],
            [24, 18],
            [50, 12],
            [78, 20],
            [88, 46],
            [80, 74],
            [56, 84],
            [28, 80],
            [12, 62],
          ] as const
        ).map(([x, y]) => [x + g.float(-4, 4), y + g.float(-4, 4)] as const),
      ),
      blob,
    )
    const blush = g.next() < 0.55
    if (hb) s += hairOn(hb, hbc)
    s +=
      p(NECK, sk.b) +
      p(JAW_SHADE, fink, 'opacity=".2"') +
      L(NECK.replace('Z', ''), 1.1) +
      p(BODY, outfit === 'tank' ? sk.b : outfit === 'tee' || outfit === 'hoodie' ? tint : paper) +
      L(BODY, 1.2)
    s += {
      hoodie: () =>
        p('M34 80C36 74 42 72 44 74Q49 84 56 76C60 74 66 76 66 82Q58 92 49 92Q40 92 34 80Z', tint) +
        L(
          'M34 80C36 74 42 72 44 74Q49 84 56 76C60 74 66 76 66 82Q58 92 49 92Q40 92 34 80ZM46 88V98M52 88V97',
          1,
        ) +
        ci(46, 98.6, 1, ink) +
        ci(52, 97.6, 1, ink),
      tee: () => L('M41 79Q48 86 57 79.4', 1) + L('M24 92Q26 98 25 104M74 92Q72 98 73 104', 0.8),
      collar: () =>
        p('M40 78L46 88L49 81ZM57 79L53 89L50 81Z', tint) +
        L('M40 78L46 88L49 81M57 79L53 89L50 81M49 81V104', 1) +
        ci(51, 91, 0.9, ink) +
        ci(51, 97, 0.9, ink),
      turtle: () =>
        p(BODY, tint) +
        L(BODY, 1.2) +
        p('M41 70L57 72V84Q49 87 41 83Z', tint) +
        L('M41 70L57 72V84Q49 87 41 83ZM41 76Q49 79 57 77.6', 1) +
        L('M44 72.6V84.6M48 73.2V85.4M52 73.8V85.6', 0.6),
      jacket: () =>
        p('M12 104C13 88 25 80 40 78L43 81L46 104ZM56 80L58 78C72 81 86 89 88 104H53Z', ink) +
        L('M42 80Q49 86 56 80', 1) +
        ln('M41 80L45 90L43 92M57 80L54 90L56 92', lit, 1) +
        ln('M22 96H30', paper, 0.8),
      tank: () =>
        p('M30 104L33 83L38 82.4Q49 92 60 83.4L65 84L69 104Z', tint) +
        L('M30 104L33 83L38 82.4Q49 92 60 83.4L65 84L69 104', 1),
      stripe: () =>
        `<g clip-path="url(#${bdc})">${[85, 90.4, 95.8, 101.2].map((y) => ln(`M10 ${y}H90`, ink, 2.2, 'opacity=".75"')).join('')}</g>` +
        L(BODY, 1.2) +
        L('M41 79Q48 86 57 79.4', 1),
      overalls: () =>
        L('M41 79Q48 86 57 79.4', 1) +
        p('M37 104V91Q49 93 62 91V104Z', tint) +
        L('M37 104V91Q49 93 62 91V104M38 91L35 80M61 91L64 81M44 96H55V101', 1) +
        ci(38.4, 92.6, 1, ink) +
        ci(60.6, 92.6, 1, ink),
    }[outfit]()
    s += p(EAR, sk.b) + L(EAR, 1) + p(HEAD, sk.b)
    // The fringe casts a soft shadow on the brow.
    if (hf)
      s += `<g clip-path="url(#${hdc})">${p(hf, fink, 'opacity=".16" transform="translate(.6 2.4)"')}</g>`
    if (blush)
      s +=
        ell(41.4, 54.4, 3.2, 1.9, sk.lip, 'opacity=".35"') +
        ell(58.6, 54.6, 2.8, 1.7, sk.lip, 'opacity=".35"')
    s += L(HEAD, 1.3)
    if (hx) s += p(hx, ink, 'opacity=".35"')
    if (beard !== 'none') s += p(BEARD[beard], fink, beard === 'stubble' ? 'opacity=".4"' : '')
    if (hf)
      s +=
        hairOn(hf, hfc) +
        ln(
          // Slick hair shows the comb's tracks, front to back.
          hair === 'slick'
            ? 'M36 34Q38 23 52 18M41 29Q46 21.6 60 19.4M48 25.4Q54 21.6 66 24'
            : 'M42 28Q50 23 60 25',
          paper,
          0.7,
          'opacity=".7"',
        )
    const open = (dx: number, dy: number, right = true) =>
      p('M42.6 46.4Q46.6 43.4 50.8 46.2Q46.8 48.6 42.6 46.4Z', paper) +
      ci(48 + dx, 46.2 + dy, 1.7, fink) +
      ci(48.5 + dx, 45.6 + dy, 0.5, '#fff') +
      ln('M42.4 46.2Q46.6 42.8 51 46', fink, 1) +
      (right
        ? p('M57.6 45.8Q60.6 43.6 63.2 45.6Q60.6 47.6 57.6 45.8Z', paper) +
          ci(61.4 + dx * 0.7, 45.8 + dy, 1.3, fink) +
          ln('M57.4 45.6Q60.6 43.2 63.4 45.4', fink, 1)
        : '')
    s += {
      open: () => open(0, 0),
      look: () => open(1.4, -0.3),
      shut: () => ln('M42.6 46.6Q46.8 49 50.8 46.4M57.6 46Q60.6 47.8 63.2 45.8', seen, 1.1),
      happy: () => ln('M42.8 47.4Q46.8 43.2 50.8 47M57.8 46.8Q60.6 43.6 63.2 46.4', seen, 1.2),
      wink: () => open(0, 0, false) + ln('M57.8 46.8Q60.6 43.6 63.2 46.4', seen, 1.2),
    }[eyes]()
    const shout = mouth === 'laugh' || mouth === 'o'
    s +=
      ln(BROWS, seen, 1.2) +
      ln(NOSE, seen, 1) +
      p(MOUTH[mouth][1], shout ? fink : mouth === 'grin' ? paper : sk.lip) +
      (mouth === 'laugh'
        ? p('M53.8 59.4Q57.6 60.2 61.4 58.9L61.1 60.5Q57.4 61.6 54 60.9Z', paper) +
          p('M55 63.6Q57.4 61.8 59.8 63.4Q58.6 64.7 57.2 64.8Q55.8 64.6 55 63.6Z', sk.lip)
        : '') +
      ln(MOUTH[mouth][0], seen, 1)
    if (extra === 'freckles')
      s += FRECKLES.map(([x, y]) => ci(x, y, 0.6, seen, 'opacity=".7"')).join('')
    if (extra === 'glasses')
      s += ln(
        'M41.4 46.4a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0-11.2 0ZM56.6 46a4 5.2 0 1 0 8 0a4 5.2 0 1 0-8 0ZM52.6 46Q54.6 45 56.6 45.6M41 45L36 46.6',
        sk.l < 0.45 ? seen : ink,
        1.1,
      )
    if (extra === 'earring')
      s += ln('M33.8 56.2a2 2 0 1 0 4 0a2 2 0 1 0-4 0Z', ink, 1) + ci(35.8, 58.2, 0.9, ink)
    if (extra === 'headphones')
      s +=
        ln('M33.4 44C32 26 42 16.6 53 16.6C62 16.6 68.6 22.6 69.6 32', ink, 2.6) +
        p(rr(31, 42.4, 8.6, 13, 3.6), paper) +
        ln(rr(31, 42.4, 8.6, 13, 3.6), ink, 1.3) +
        ln('M33.4 45.4V53.4', ink, 0.8, 'opacity=".5"')
    const CAP = 'M32 37C32 25 42 18 53 18C63 18 70 25 70 33Z'
    const BEANIE = 'M31.6 37C31 24 40 16.6 51 16.6C62 16.6 70.4 24 70.4 37Z'
    if (extra === 'cap')
      s +=
        hairOn(CAP, hfc) +
        p('M60 32.4H82Q82 37.4 74 37.4H60Z', paper) +
        ln('M60 32.4H82Q82 37.4 74 37.4H60Z', ink, 1.2) +
        ci(52, 19.4, 1.2, lit)
    if (extra === 'beanie')
      s +=
        ci(51, 14.4, 4.4, tint) +
        ln('M46.6 14.4a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0-8.8 0Z', ink, 1.1) +
        hairOn(BEANIE, hfc) +
        p(rr(30.4, 31, 41, 8, 3.4), tint) +
        ln(rr(30.4, 31, 41, 8, 3.4), ink, 1.1) +
        [35, 39.5, 44, 48.5, 53, 57.5, 62, 66.5]
          .map((x) => ln(`M${x} 32.6V37.4`, ink, 0.6, 'opacity=".6"'))
          .join('')
    const top = extra === 'cap' ? CAP : extra === 'beanie' ? BEANIE : hf
    const picks = {
      variant: variant,
      scheme,
      hair,
      beard,
      extra,
      outfit,
      eyes,
      mouth,
      skin: sk.i,
    }
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      paper,
      [
        hb && clip(hbc, hb),
        top && clip(hfc, top),
        hf && clip(hdc, HEAD),
        outfit === 'stripe' && clip(bdc, BODY),
      ].filter((d): d is string => !!d),
      `<g transform="translate(50 60) scale(1.16) translate(-50 -60)">${s}</g>`,
      picks,
      keepOf(sk),
      'circle',
    )
  },
}
