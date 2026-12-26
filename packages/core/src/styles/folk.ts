import type { Rendered, Style } from '../create.ts'
import { known } from '../parts/known.ts'
import { bumps, pk } from '../parts/kit.ts'
import { drawSkin } from '../parts/people.ts'
import {
  PALETTES,
  pickBase,
  PRESETS,
  type NativePalette,
  type PaletteName,
} from '../parts/palette.ts'
import {
  PERSONA,
  lineStroke as stroke,
  personaFace,
  pickPersona,
  SCHEMES,
  schemeColors,
  tiled,
  wall,
  type PersonaExpression,
  type PersonaMood,
  type PersonaShape,
  type Scheme,
} from '../parts/persona.ts'
import { num } from '../svg.ts'
import { lch } from './paint.ts'

export type FolkOptions = {
  /** Long cuts may come with seeded earrings, short cuts with a seeded beard; never both. */
  hair?: FolkHair
  outfit?: FolkOutfit
  /** Seeded only with short cuts; asking for one always draws it. */
  beard?: FolkBeard
  /** Not worn over the `cool` expression's own shades. */
  glasses?: FolkGlasses
  /** Sets the clothes and the soft tint; a seed keeps its hue across styles. */
  palette?: PaletteName
  /** The colour look. Default `duotone`, in the seed's palette hue. */
  scheme?: Scheme
  mood?: PersonaMood
  expression?: PersonaExpression
  /** The tile. Default `square`; `none` draws the person alone, transparent. */
  shape?: PersonaShape
}

export type FolkHair =
  | 'short'
  | 'curly'
  | 'bob'
  | 'long'
  | 'bun'
  | 'spiky'
  | 'puffs'
  | 'buzz'
  | 'bald'
  | 'shag'
  | 'afro'
  | 'ponytail'
  | 'braids'
  | 'quiff'
  | 'pixie'
  | 'wavy'
  | 'crest'
  | 'locs'
  | 'pigtails'
  | 'mullet'
  | 'bangs'
  | 'sidepart'
  | 'curtains'
  | 'coils'
type Hair = FolkHair
export type FolkOutfit =
  | 'crew'
  | 'collar'
  | 'hoodie'
  | 'stripes'
  | 'overalls'
  | 'vneck'
  | 'turtle'
  | 'blazer'
  | 'muffler'
  | 'pocket'
export type FolkBeard = 'none' | 'beard' | 'moustache' | 'stubble' | 'goatee' | 'handlebar'
export type FolkGlasses = 'none' | 'round' | 'square' | 'cateye'
export const FOLK_HAIR: readonly FolkHair[] = [
  'short',
  'curly',
  'bob',
  'long',
  'bun',
  'spiky',
  'puffs',
  'buzz',
  'bald',
  'shag',
  'afro',
  'ponytail',
  'braids',
  'quiff',
  'pixie',
  'wavy',
  'crest',
  'locs',
  'pigtails',
  'mullet',
  'bangs',
  'sidepart',
  'curtains',
  'coils',
]
const HAIR = FOLK_HAIR
const GLASSES = { none: 1, round: 1, square: 1, cateye: 1 }
export const FOLK_OUTFITS: readonly FolkOutfit[] = [
  'crew',
  'collar',
  'hoodie',
  'stripes',
  'overalls',
  'vneck',
  'turtle',
  'blazer',
  'muffler',
  'pocket',
]
export const FOLK_BEARDS: readonly FolkBeard[] = [
  'none',
  'beard',
  'moustache',
  'stubble',
  'goatee',
  'handlebar',
]
export const FOLK_GLASSES: readonly FolkGlasses[] = ['none', 'round', 'square', 'cateye']
/** Beards and moustaches only ever go with these short styles, never with earrings. */
export const BEARDABLE: readonly Hair[] = [
  'short',
  'curly',
  'spiky',
  'buzz',
  'bald',
  'quiff',
  'afro',
  'crest',
  'locs',
  'mullet',
  'sidepart',
  'curtains',
  'coils',
]
const OUTFITS = FOLK_OUTFITS
const HANDLEBAR =
  'M49 55.4Q44 53.4 40 56.2Q38.4 58 39.8 59.2M51 55.4Q56 53.4 60 56.2Q61.6 58 60.2 59.2'
// Stubble: a fixed sprinkle over the jaw, below the mouth line.
const STUBBLE: [number, number][] = []
for (let y = 59; y <= 70; y += 2.6)
  for (let x = 31; x <= 69; x += 2.8) {
    const k = ((x - 50) / 21) ** 2 + ((y - 50) / 21) ** 2
    if (k < 1 && k > 0.5 && !(Math.abs(x - 50) < 8 && y < 63)) STUBBLE.push([x + (y % 2) * 0.8, y])
  }
const SHIRT = 'M12 101C12 84 26 76 40 75L60 75C74 76 88 84 88 101Z'
const HEAD = 'M50 22C66 22 74 34 74 48C74 62 64 72 50 72C36 72 26 62 26 48C26 34 34 22 50 22Z'
const MOUSTACHE = 'M48.8 55.4Q45.4 54.2 42 56.6M51.2 55.4Q54.6 54.2 58 56.6'
const FRONT: Partial<Record<Hair, string>> = {
  short: 'M25 47C22 27 35 17 51 18C67 19 78 29 75 47C71 37 62 31 51 31C41 31 31 36 25 47Z',
  bob: 'M26 44C26 28 37 19 50 19C63 19 74 28 74 44C66 42 58 36 55 29C49 37 38 42 26 44Z',
  long: 'M26 46C25 28 36 18 50 18C64 18 75 28 74 46C68 38 58 30 50 25C42 30 32 38 26 46Z',
  bun: 'M25 45C24 27 36 19 50 19C64 19 76 27 75 45C68 34 60 30 50 30C40 30 32 34 25 45Z',
  spiky:
    'M25 46C23 37 24 31 28 27L27 18L35 22L37 12L44 19L50 8L56 19L63 12L65 22L73 18L72 27C76 31 77 37 75 46C70 37 61 31 50 31C39 31 30 37 25 46Z',
  puffs: 'M25 45C24 27 36 19 50 19C64 19 76 27 75 45C68 36 58 31 50 31C42 31 32 36 25 45Z',
  buzz: 'M26.5 44C27 29 37 21.5 50 21.5C63 21.5 73 29 73.5 44C67 35 59 31.5 50 31.5C41 31.5 33 35 26.5 44Z',
  shag: 'M25 46C23 27 35 16 50 16C65 16 77 27 75 46L70 38L66 41L61 34L55 39L50 33L44 39L39 34L34 41L30 38Z',
  afro: 'M27 44C27 30 38 22 50 22C62 22 73 30 73 44C66 37 58 34 50 34C42 34 34 37 27 44Z',
  ponytail: 'M25 45C24 27 36 19 50 19C64 19 76 27 75 45C68 34 60 30 50 30C40 30 32 34 25 45Z',
  braids: 'M26 46C25 28 36 18 50 18C64 18 75 28 74 46C68 38 58 30 50 25C42 30 32 38 26 46Z',
  quiff: 'M25 46C22 28 32 14 50 13C62 12 74 18 76 30C70 26 64 27 58 30C48 30 34 36 25 46Z',
  pixie:
    'M25 46C23 28 35 18 50 18C64 18 76 27 75 42C71 35 65 33 60 36C55 30 45 30 39 35C33 37 28 41 25 46Z',
  wavy: 'M26 46C25 28 36 18 50 18C64 18 75 28 74 46C68 38 58 30 50 25C42 30 32 38 26 46Z',
  crest:
    'M26.5 44C27 29 37 21.5 50 21.5C63 21.5 73 29 73.5 44C67 35 59 31.5 50 31.5C41 31.5 33 35 26.5 44Z',
  locs: 'M25 46C23 28 35 18 50 18C65 18 77 28 75 46C69 36 60 31 50 31C40 31 31 36 25 46Z',
  pigtails: 'M25 45C24 27 36 19 50 19C64 19 76 27 75 45C68 36 59 32 50 26C41 32 32 36 25 45Z',
  mullet: 'M25 47C22 27 35 17 51 18C67 19 78 29 75 47C71 37 62 31 51 31C41 31 31 36 25 47Z',
  bangs: 'M25 46C23 28 35 17 50 17C65 17 77 28 75 46L74 38Q50 41 26 38Z',
  // A deep notch at the parting, then one long sweep over the brow.
  sidepart:
    'M25 46C20 30 26 19 37 18C48 10 72 13 77 29C78 36 77 42 75 47C74 41 71 38 66 38.4C53 38 43 32 37.6 24C34 31 29 38 25 46Z',
  curtains:
    'M26 46C25 28 36 18 50 18C64 18 75 28 74 46C70 38 62 33 52 31L50 26L48 31C38 33 30 38 26 46Z',
  coils: 'M28 46C28 30 38 23 50 23C62 23 72 30 72 46C66 38 58 35 50 35C42 35 34 38 28 46Z',
}

/** Human-like people, head and shoulders, in bold line with a personality face. */
export const folk: Style<FolkOptions> = {
  name: 'folk',
  defaults: { palette: 'vivid', scheme: 'duotone', shape: 'square' },
  options: {
    hair: FOLK_HAIR,
    outfit: FOLK_OUTFITS,
    beard: FOLK_BEARDS,
    glasses: FOLK_GLASSES,
    scheme: Object.keys(SCHEMES),
    // `mood` is left out: it filters `expression`, so it moves that pick by design.
    expression: Object.keys(PERSONA),
    palette: [...PRESETS.people.filter((p) => p !== 'gray'), 'electric', 'mono'],
    shape: ['circle', 'squircle', 'square', 'none'],
  },
  native: Object.keys(PALETTES) as NativePalette[],
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    const scheme = known(SCHEMES, opts.scheme) ?? 'duotone'
    const hue = pickBase(rng, palette).h
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('folk')
    const hair = pk(g, opts.hair, HAIR)
    const outfit = pk(g, opts.outfit, OUTFITS)
    const facialRoll = g.next()
    const glassesRoll = g.next()
    const extraRoll = g.next()
    const expression = pickPersona(g.fork('expr'), opts)
    const c = schemeColors(g.fork('colour'), scheme, hue, drawSkin(rng), PALETTES[palette])
    const { ink } = c
    const n = num
    const sw = 2.2
    const F = (d: string, fill: string) =>
      `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>`
    const C = (cx: number, cy: number, r: number, fill: string) =>
      `<circle cx="${n(cx)}" cy="${n(cy)}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="${sw}"/>`
    const defs: string[] = []

    // Shirt, hair behind the head, neck and neckline.
    let out = F(SHIRT, c.cloth)
    if (outfit === 'stripes') {
      defs.push(`<clipPath id="${id('sh')}"><path d="${SHIRT}"/></clipPath>`)
      out +=
        `<g clip-path="url(#${id('sh')})">${[84, 90, 96].map((y) => `<path d="M0 ${y}H100" stroke="${c.flat ? ink : c.cloth2}" stroke-width="2.6"/>`).join('')}</g>` +
        `<path d="${SHIRT}" fill="none" stroke="${ink}" stroke-width="${sw}"/>`
    }
    if (outfit === 'overalls')
      out +=
        F('M38 88H62V101H38Z', c.cloth2) +
        stroke('M37 77L39 90M63 77L61 90', ink) +
        `<circle cx="41" cy="91.5" r="1.3" fill="${ink}"/><circle cx="59" cy="91.5" r="1.3" fill="${ink}"/>`
    if (hair === 'shag')
      out += F(
        'M24 44C18 56 22 65 17 74L25 72L27 79L34 74L66 74L73 79L75 72L83 74C78 65 82 56 76 44C78 24 64 14 50 14C36 14 22 24 24 44Z',
        c.hair,
      )
    if (hair === 'long')
      out += F(
        'M21 88C12 56 20 15 50 15C80 15 88 56 79 88C74 90 70 84 70 74L30 74C30 84 26 90 21 88Z',
        c.hair,
      )
    if (hair === 'bob')
      out += F(
        'M21 66C15 36 29 15 50 15C71 15 85 36 79 66C74 68 72 62 72 56L28 56C28 62 26 68 21 66Z',
        c.hair,
      )
    if (hair === 'wavy')
      out += F(
        'M22 82Q15 72 21 62Q14 50 22 38C26 22 38 15 50 15C62 15 74 22 78 38Q86 50 79 62Q85 72 78 82Q72 86 70 74L30 74Q28 86 22 82Z',
        c.hair,
      )
    if (hair === 'locs')
      for (const k of [-1, 1])
        for (const i of [0, 1, 2])
          out += F(
            `M${n(50 + k * (17 + i * 4.6) - 2.6)} 36h5.2v${42 - i * 4}a2.6 2.6 0 0 1-5.2 0Z`,
            c.hair,
          )
    if (hair === 'pigtails')
      out +=
        F('M24 46Q12 50 13 64Q14 72 20 74Q24 62 30 52Z', c.hair) +
        F('M76 46Q88 50 87 64Q86 72 80 74Q76 62 70 52Z', c.hair)
    if (hair === 'mullet')
      out += F('M27 50C24 62 24 72 30 79L36 74L64 74L70 79C76 72 76 62 73 50Z', c.hair)
    if (hair === 'bangs')
      out += F(
        'M22 68C16 38 29 16 50 16C71 16 84 38 78 68C74 70 72 64 72 58L28 58C28 64 26 70 22 68Z',
        c.hair,
      )
    if (hair === 'puffs') out += C(27, 28, 10, c.hair) + C(73, 28, 10, c.hair)
    if (hair === 'bun') out += C(50, 15, 8, c.hair)
    if (hair === 'afro')
      out += F(bumps(50, 40, 25, 0, 337.5, 16, 5.6), c.hair) + C(50, 40, 25, c.hair)
    if (hair === 'ponytail') out += F('M66 26Q88 32 83 60Q81 70 74 72Q79 56 69 40Z', c.hair)
    if (hair === 'braids')
      for (const k of [-1, 1])
        for (let i = 0; i < 5; i++)
          out += `<ellipse cx="${n(50 + k * (23 - i * 0.4))}" cy="${n(54 + i * 7.4)}" rx="4.6" ry="4.4" fill="${c.hair}" stroke="${ink}" stroke-width="${sw}"/>`
    out += F('M43 60L43 74Q50 80 57 74L57 60Z', c.skin)
    if (outfit === 'collar')
      out += F(
        'M41.5 75.4L46 84L50 78L54 84L58.5 75.4Q50 80.5 41.5 75.4Z',
        c.flat ? c.cloth : '#fff',
      )
    if (outfit === 'hoodie')
      out += stroke('M33 78Q50 92 67 78', ink) + stroke('M45 81L44 91M55 81L56 91', ink, 1.6)
    if (outfit === 'crew') out += stroke('M41 76Q50 82 59 76', ink, 1.6)
    if (outfit === 'vneck') out += F('M41.5 75.4L50 87L58.5 75.4Q50 80 41.5 75.4Z', c.skin)
    if (outfit === 'turtle') out += F('M40 70H60V80Q50 85 40 80Z', c.cloth2)
    if (outfit === 'blazer')
      out +=
        F('M41 75L49 101H37L31 81Z', c.cloth2) +
        F('M59 75L51 101H63L69 81Z', c.cloth2) +
        F('M44 76L50 88L56 76Q50 80 44 76Z', c.flat ? c.cloth : '#fff')
    if (outfit === 'muffler')
      out +=
        F('M55 80L59 97L52.6 97.6L51 82Z', c.cloth2) +
        F('M37 73Q50 81 63 73L64 79Q50 89 36 79Z', c.cloth2)
    if (outfit === 'pocket')
      out += stroke('M41 76Q50 82 59 76', ink, 1.6) + F('M57 86H66V94Q61.5 96 57 94Z', c.cloth2)

    // Head, then hair in front.
    if (hair !== 'shag') out += C(26.5, 50, 4.6, c.skin) + C(73.5, 50, 4.6, c.skin)
    out += F(HEAD, c.skin)
    if (hair === 'crest') out += F('M45 32L43.4 15L47 18L50 5L53 18L56.6 15L55 32Z', c.hair)
    if (hair === 'coils') {
      for (let a = -180; a <= 0; a += 15) {
        const r = (a * Math.PI) / 180
        out += C(50 + 23.5 * Math.cos(r), 44 + 22 * Math.sin(r), 4.8, c.hair)
      }
      out += `<path d="M28 46C28 30 38 23 50 23C62 23 72 30 72 46C66 38 58 35 50 35C42 35 34 38 28 46Z" fill="${c.hair}"/>`
    } else if (hair === 'curly') {
      for (let a = -170; a <= -10; a += 20) {
        const r = (a * Math.PI) / 180
        out += C(50 + 24 * Math.cos(r), 43 + 23 * Math.sin(r), 7.6, c.hair)
      }
      out += `<path d="M28 46C28 30 38 23 50 23C62 23 72 30 72 46C66 38 58 34 50 34C42 34 34 38 28 46Z" fill="${c.hair}"/>`
    } else if (FRONT[hair]) out += F(FRONT[hair]!, c.hair)
    // Loose coils, so the afro reads as hair and not a disc.
    if (hair === 'afro')
      out += stroke(
        'M31 27q3-4 6 0M42 20q3-4 6 0M54 18q3-4 6 0M65 25q3-4 6 0M36 32q3-4 6 0M48 28q3-4 6 0M59 30q3-4 6 0',
        c.skin,
        1.2,
      )

    // Earrings and facial hair. Facial hair sits under the mouth line, so the mouth always shows.
    const beardable = BEARDABLE.includes(hair)
    const earrings = !beardable && hair !== 'shag' && extraRoll < 0.35
    const freckles = extraRoll > 0.82
    // Grey or white hair never comes with a seeded beard (it shows in the `natural` scheme).
    const seeded: FolkBeard =
      !beardable || c.grey
        ? 'none'
        : facialRoll < 0.1
          ? 'beard'
          : facialRoll < 0.16
            ? 'moustache'
            : facialRoll < 0.22
              ? 'stubble'
              : facialRoll < 0.27
                ? 'goatee'
                : facialRoll < 0.31
                  ? 'handlebar'
                  : 'none'
    // Asking for facial hair always draws it; the seed only gives it to short cuts.
    const facial = FOLK_BEARDS.includes(opts.beard!) ? opts.beard! : seeded
    if (earrings)
      out += `<circle cx="26" cy="56.5" r="1.8" fill="#f2c14e" stroke="${ink}" stroke-width="1"/><circle cx="74" cy="56.5" r="1.8" fill="#f2c14e" stroke="${ink}" stroke-width="1"/>`
    if (facial === 'beard')
      out += F(
        'M27 52C28 66 38 73 50 73C62 73 72 66 73 52C70 62 64 66 50 66C36 66 30 62 27 52Z',
        c.beard ?? c.hair,
      )
    if (facial === 'stubble')
      out += `<path d="${STUBBLE.map(([x, y]) => `M${n(x)} ${n(y)}h.01`).join('')}" stroke="${c.beard ?? c.hair}" stroke-width="1.1" stroke-linecap="round" opacity=".75"/>`
    if (facial === 'goatee')
      out += F('M44.5 64.5Q50 75 55.5 64.5Q50 67.5 44.5 64.5Z', c.beard ?? c.hair)
    if (facial === 'handlebar')
      out += stroke(HANDLEBAR, ink, 3.4) + (c.w ? '' : stroke(HANDLEBAR, c.hair, 1.6))
    if (facial === 'moustache')
      // Two thin strokes: one filled shape here, or a pale one on dark skin, can read as a lip.
      out += stroke(MOUSTACHE, ink, 3.4) + (c.w ? '' : stroke(MOUSTACHE, c.hair, 1.6))

    // Face.
    const s = 8.6
    const f = personaFace(expression, s, c, { blush: c.blush, browW: c.bw ?? 2.2 })
    let face = f.cheeks + f.eyes + stroke('M0.6 1.6Q-1.8 5.6 1 6.2', ink, 1.6)
    if (freckles)
      for (const k of [-1, 1])
        for (const [dx, dy] of [
          [0, 0],
          [2, 1.1],
          [-1.4, 1.6],
        ] as const)
          face += `<circle cx="${n(k * (s + 1.4) + dx)}" cy="${n(5.6 + dy)}" r=".6" fill="${ink}"/>`
    face +=
      facial === 'moustache' || facial === 'handlebar'
        ? `<g transform="translate(0 1.4)">${f.mouth}</g>`
        : f.mouth
    const seededGlasses: FolkGlasses =
      glassesRoll < 0.12
        ? 'round'
        : glassesRoll < 0.2
          ? 'square'
          : glassesRoll < 0.28
            ? 'cateye'
            : 'none'
    // Shades from the `cool` expression take the place of glasses.
    const glasses = f.shades ? 'none' : (known(GLASSES, opts.glasses) ?? seededGlasses)
    const bridge = stroke(`M${n(-s + 6)} -0.6Q0 -2.4 ${n(s - 6)} -0.6`, ink, 1.6)
    if (glasses === 'round')
      face +=
        `<circle cx="${-s}" cy="0" r="6" fill="none" stroke="${ink}" stroke-width="1.6"/><circle cx="${s}" cy="0" r="6" fill="none" stroke="${ink}" stroke-width="1.6"/>` +
        bridge
    if (glasses === 'square')
      face +=
        `<rect x="${n(-s - 6)}" y="-4.4" width="12" height="8.8" rx="2" fill="none" stroke="${ink}" stroke-width="1.6"/><rect x="${n(s - 6)}" y="-4.4" width="12" height="8.8" rx="2" fill="none" stroke="${ink}" stroke-width="1.6"/>` +
        bridge
    if (glasses === 'cateye')
      face +=
        [-1, 1]
          .map(
            (k) =>
              `<path d="M${n(k * s - k * 6.4)} -4.6Q${n(k * s)} -3 ${n(k * s + k * 7.4)} -6Q${n(k * s + k * 6.6)} 4.6 ${n(k * s)} 4.6Q${n(k * s - k * 5.8)} 4.6 ${n(k * s - k * 6.4)} -4.6Z" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>`,
          )
          .join('') + bridge
    out += `<g transform="translate(50 47)">${face}</g>`

    const shape =
      opts.shape === 'none'
        ? 'none'
        : (known({ circle: 1, squircle: 1, square: 1 }, opts.shape) ?? 'square')
    const body = tiled(
      wall(c.bg, defs, id),
      out,
      defs,
      id,
      shape,
      c.bg === null ? null : lch(0.95, 0.03, hue),
    )
    const picks: Record<string, unknown> = {
      palette,
      hue: Math.round(hue),
      hair,
      outfit,
      beard: facial,
      earrings,
      glasses,
      expression,
    }
    if (scheme !== 'duotone') picks.scheme = scheme
    if (shape !== 'square') picks.shape = shape
    // In the natural scheme, skin and hair keep their colours under a preset.
    const keep = scheme === 'natural' ? [c.skin, c.hair, ...(c.beard ? [c.beard] : [])] : []
    return { defs: defs.join(''), body, picks, keep }
  },
}
