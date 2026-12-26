import type { Rendered, Style } from '../create.ts'
import { escapeXml } from '../svg.ts'
import { known } from '../parts/known.ts'
import { framed, f1, mixHex, rr } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import { SHAPES, type Shape } from '../parts/tile.ts'

export type PatchesForm = 'round' | 'shield' | 'arch' | 'square' | 'oval' | 'pennant'
export type PatchesMotif =
  | 'peaks'
  | 'tent'
  | 'wave'
  | 'rocket'
  | 'mushroom'
  | 'book'
  | 'camera'
  | 'rainbow'
  | 'cactus'
  | 'boat'
  | 'bulb'
  | 'fern'
  | 'cup'
  | 'bike'
  | 'campfire'
  | 'compass'
  | 'planet'
  | 'whale'
  | 'kite'
  | 'acorn'
  | 'letters'
export type PatchesScheme =
  | 'trail'
  | 'lake'
  | 'dusk'
  | 'brick'
  | 'sand'
  | 'night'
  | 'rose'
  | 'moss'
  | 'citrus'
  | 'glacier'
  | 'berry'
export type PatchesOptions = {
  form?: PatchesForm
  /** The seed never draws `letters`; ask for it to stitch initials from `text` or the seed. */
  motif?: PatchesMotif
  scheme?: PatchesScheme
  /** The letters for `motif: 'letters'`: one word shows its first letter, two words their initials. */
  text?: string
  palette?: PaletteName
  /** Unset: the patch alone, slightly turned. A shape lays it on a cloth tile. */
  shape?: Shape
}

/** Ground, edge, light, second accent, dark. */
const SCHEMES: Record<PatchesScheme, readonly [string, string, string, string, string]> = {
  trail: ['#2f5d50', '#f0b63f', '#f4ead2', '#d9572f', '#17352d'],
  lake: ['#235a86', '#f3c64e', '#f5efe0', '#ea6a4b', '#123450'],
  dusk: ['#5a3d7a', '#f39a5b', '#f8e9d2', '#e4567a', '#34214c'],
  brick: ['#b2402f', '#f2bd4a', '#f9ecd4', '#2b6b77', '#5f1d17'],
  sand: ['#e9d3a4', '#c9552f', '#fffaf0', '#2d6a6a', '#5b3a22'],
  night: ['#23283f', '#f0c24b', '#f3efe2', '#5fb3b0', '#0f1222'],
  rose: ['#e39aa4', '#a9324f', '#fff3ea', '#2f6d64', '#6d1f35'],
  moss: ['#7b8b3d', '#f5d67a', '#faf3dc', '#b4472c', '#3b4519'],
  citrus: ['#f4b942', '#e05a2f', '#fff7e6', '#2f8a5f', '#4a2a12'],
  glacier: ['#7fb7d4', '#f6d36b', '#f7fbfd', '#2f5f8f', '#16324a'],
  berry: ['#8a2f5c', '#f5c35b', '#fdeef0', '#3f8f7a', '#3a0f26'],
}
export const PATCHES_FORMS: readonly PatchesForm[] = [
  'round',
  'shield',
  'arch',
  'square',
  'oval',
  'pennant',
]
/** What the seed draws from: every motif but `letters`. */
const DRAWN: readonly PatchesMotif[] = [
  'peaks',
  'tent',
  'wave',
  'rocket',
  'mushroom',
  'book',
  'camera',
  'rainbow',
  'cactus',
  'boat',
  'bulb',
  'fern',
  'cup',
  'bike',
  'campfire',
  'compass',
  'planet',
  'whale',
  'kite',
  'acorn',
]
export const PATCHES_MOTIFS: readonly PatchesMotif[] = [...DRAWN, 'letters']
export const PATCHES_SCHEMES = Object.keys(SCHEMES) as readonly PatchesScheme[]

const FORM_D: Record<PatchesForm, string> = {
  round: 'M50 7A43 43 0 1 1 50 93A43 43 0 1 1 50 7Z',
  shield: 'M50 6C62 12 75 14 87 13C90 48 80 78 50 94C20 78 10 48 13 13C25 14 38 12 50 6Z',
  arch: 'M12 91V48A38 38 0 0 1 88 48V91Z',
  square: rr(9.5, 9.5, 81, 81, 15),
  oval: 'M50 14C76 14 94 30 94 50S76 86 50 86S6 70 6 50S24 14 50 14Z',
  pennant: 'M12 9H88V74L50 93L12 74Z',
}
/** Where the motif sits inside each form. */
const FIT: Record<PatchesForm, string> = {
  round: 'translate(50 50) scale(.84) translate(-50 -49)',
  shield: 'translate(50 47) scale(.8) translate(-50 -51)',
  arch: 'translate(50 54) scale(.86) translate(-50 -51)',
  square: 'translate(50 50) scale(.9) translate(-50 -50)',
  oval: 'translate(50 50) scale(.74) translate(-50 -50)',
  pennant: 'translate(50 45) scale(.8) translate(-50 -51)',
}
const LETTER_Y: Record<PatchesForm, number> = {
  round: 51,
  shield: 49,
  arch: 55,
  square: 51,
  oval: 51,
  pennant: 46,
}
const SLAB = "Rockwell,'Roboto Slab','Sitka Text',Georgia,serif"
const disc = (x: number, y: number, r: number) =>
  `M${x} ${y - r}A${r} ${r} 0 1 1 ${x} ${y + r}A${r} ${r} 0 1 1 ${x} ${y - r}Z`

/** The letters a `letters` patch shows. */
function initialsOf(seed: string, text?: string): string {
  const src = (typeof text === 'string' && text.trim()) || seed
  const words = src
    .trim()
    .split(/[\s._@-]+/)
    .filter(Boolean)
  const first = (w: string | undefined) => [...(w ?? '')].find((c) => /[\p{L}\p{N}]/u.test(c)) ?? ''
  const s =
    typeof text === 'string' && text.trim() && words.length > 1
      ? first(words[0]) + first(words[1])
      : first(words[0])
  return (s || 'A').toUpperCase()
}

/** Embroidered badges: satin-stitched motifs inside a merrowed, stitched edge. */
export const patches: Style<PatchesOptions> = {
  name: 'patches',
  options: {
    motif: PATCHES_MOTIFS,
    form: PATCHES_FORMS,
    scheme: PATCHES_SCHEMES,
    palette: PRESETS.all,
    shape: Object.keys(SHAPES),
  },
  render({ rng, id, seed }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('patches')
    const formD = g.pick(PATCHES_FORMS)
    const form = PATCHES_FORMS.includes(opts.form as PatchesForm) ? opts.form! : formD
    const motifD = g.pick(DRAWN)
    const motif = PATCHES_MOTIFS.includes(opts.motif as PatchesMotif) ? opts.motif! : motifD
    const schemeD = g.pick(PATCHES_SCHEMES)
    const scheme = PATCHES_SCHEMES.includes(opts.scheme as PatchesScheme) ? opts.scheme! : schemeD
    const rot = g.float(-5, 5)
    const swap = g.next() < 0.35
    const cloth = rng.fork('patches-cloth').pick(['#ece3d2', '#dde4ec', '#dfe8dc', '#efdcd6'])
    const [A, B, C, D, E] = SCHEMES[scheme]
    const edge = swap ? D : B
    const edgeD = mixHex(edge, '#000000', 0.3)
    const K = (n: string) => id('pt' + n)

    // Thread texture: light and dark rows at an angle, one angle per stitch direction.
    const pat = (n: string, a: number, w: number, x: number) =>
      `<pattern id="${K(n)}" width="${w}" height="${w}" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><path d="M0 ${f1(w / 4)}H${w}" stroke="#ffffff" stroke-width="${f1(w / 2.6)}" opacity="${x}"/><path d="M0 ${f1(w * 0.75)}H${w}" stroke="#000000" stroke-width="${f1(w / 2.6)}" opacity="${f1(x * 0.72)}"/></pattern>`
    const defs = [
      pat('a', 18, 2.3, 0.3),
      pat('b', -62, 2.3, 0.27),
      pat('c', 88, 2.3, 0.27),
      pat('t', 45, 2.9, 0.13),
      `<clipPath id="${K('k')}"><path d="${FORM_D[form]}"/></clipPath>`,
    ]
    /** A satin-stitched shape: a raised shadow, flat colour and thread lines. */
    const sat = (d: string, c: string, a = 'a') =>
      `<path d="${d}" fill="${mixHex(c, '#000000', 0.45)}" opacity=".5" transform="translate(.7 1.1)"/><path d="${d}" fill="${c}"/><path d="${d}" fill="url(#${K(a)})"/>`
    /** A running stitch line. */
    const line = (d: string, c: string, w: number) =>
      `<path d="${d}" fill="none" stroke="${mixHex(c, '#000000', 0.4)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".45" transform="translate(.6 1)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${mixHex(c, '#000000', 0.32)}" stroke-width="${w}" stroke-dasharray=".7 1.3" opacity=".7"/>`
    const sky = (x: number, y: number, r: number) => sat(disc(x, y, r), B, 'c')
    const hill = (c: string) => sat('M0 78Q30 70 56 77T100 74V100H0Z', c, 'c')

    const M: Record<Exclude<PatchesMotif, 'letters'>, () => string> = {
      peaks: () =>
        sat(disc(63, 36, 11), B, 'c') +
        sat('M4 84L36 34L68 84Z', D) +
        sat('M36 34L27.4 47.4L32.6 45L36.4 50L41 45.6L44.8 47.8Z', C, 'c') +
        sat('M40 88L66 50L96 88Z', E, 'b') +
        sat('M66 50L59 60.4L64 59L67.6 63L73.4 60Z', C, 'c') +
        sat('M0 80Q30 72 52 80T100 78V100H0Z', mixHex(A, '#ffffff', 0.22), 'c'),
      tent: () =>
        sat(disc(69, 31, 8), C, 'c') +
        sat('M0 72Q26 64 50 71T100 69V100H0Z', E, 'c') +
        sat('M22 74L50 32L78 74Z', B) +
        sat('M50 32L41 74H59Z', E, 'c') +
        line('M50 32L46 25M50 32L54 25', C, 2.4) +
        sat('M16 74L22 56L28 74ZM12 78L20 62L27 78Z', mixHex(A, '#000000', 0.32), 'b'),
      wave: () =>
        sat(disc(66, 34, 11), B, 'c') +
        sat(
          'M0 70C10 40 34 28 52 38C64 46 58 58 49 56C54 50 44 44 38 52C32 62 46 72 62 70C78 68 88 60 100 62V100H0Z',
          C,
          'b',
        ) +
        sat('M0 76C16 58 26 66 36 74C50 84 76 80 100 70V100H0Z', D) +
        sat('M0 86Q18 78 34 85T68 86T100 82V100H0Z', E, 'c'),
      rocket: () =>
        [
          [26, 30],
          [74, 36],
          [30, 66],
          [73, 66],
        ]
          .map((q) => sat(disc(q[0]!, q[1]!, 2.2), C, 'c'))
          .join('') +
        sat('M42 66C42 80 50 86 50 86S58 80 58 66Z', B, 'c') +
        sat('M40 50L28 66L41 66ZM60 50L72 66L59 66Z', D, 'b') +
        sat('M50 16C62 28 63 50 59 68H41C37 50 38 28 50 16Z', C) +
        sat('M50 16C55.6 21.6 58.8 29 60 35.6H40C41.2 29 44.4 21.6 50 16Z', D, 'c') +
        sat(disc(50, 46, 5.6), E, 'b'),
      mushroom: () =>
        sat('M0 78Q30 70 56 77T100 74V100H0Z', E, 'c') +
        sat('M42 50C43 62 40 72 38 80H62C60 72 57 62 58 50Z', C, 'c') +
        sat('M21 54C21 32 35 21 50 21S79 32 79 54C68 60 32 60 21 54Z', D) +
        sat(disc(38, 40, 5), C, 'c') +
        sat(disc(57, 33, 4.2), C, 'c') +
        sat(disc(65, 47, 4.6), C, 'c') +
        sat(disc(48, 49, 3), C, 'c'),
      book: () =>
        line('M50 30V18M36 32L28 22M64 32L72 22', B, 3.2) +
        sat('M50 42C40 34 27 34 17 37V72C27 69 40 69 50 77Z', C) +
        sat('M50 42C60 34 73 34 83 37V72C73 69 60 69 50 77Z', mixHex(C, E, 0.14), 'b') +
        line('M50 42V77', E, 2.2) +
        line(
          'M25 46Q34 44.4 42 48M25 54Q34 52.4 42 56M25 62Q34 60.4 42 64M75 46Q66 44.4 58 48M75 54Q66 52.4 58 56M75 62Q66 60.4 58 64',
          D,
          1.9,
        ),
      camera: () =>
        sat('M38 36L42 27H58L62 36Z', E, 'c') +
        sat(rr(19, 35, 62, 39, 7), C, 'c') +
        sat('M19 47H81V60H19Z', D) +
        sat(disc(50, 54, 15), E) +
        sat(disc(50, 54, 10), mixHex(D, '#ffffff', 0.25), 'b') +
        sat(disc(50, 54, 5), E, 'c') +
        sat(disc(72, 41.4, 2.6), B, 'c'),
      rainbow: () =>
        (
          [
            [31, D],
            [24.4, B],
            [17.8, C],
          ] as const
        )
          .map(([r, c]) => line(`M${f1(50 - r)} 68A${r} ${r} 0 0 1 ${f1(50 + r)} 68`, c, 6.4))
          .join('') +
        sat(
          'M8 74C8 66 16 64 19 66C21 59 31 59 33 66C39 65 41 74 36 76H13C10 76 8 76 8 74Z',
          C,
          'c',
        ) +
        sat(
          'M64 74C61 68 66 64 69 66C71 59 81 59 83 66C90 65 93 74 88 76H67C65 76 64 75 64 74Z',
          C,
          'c',
        ),
      cactus: () =>
        sky(68, 34, 10) +
        sat('M0 78Q26 71 52 77T100 75V100H0Z', C, 'c') +
        line('M35 46V52Q35 60 44 60H48', E, 8) +
        line('M66 42V48Q66 55 58 55H53', E, 8) +
        sat('M41 80V32A9 9 0 0 1 59 32V80Z', E, 'b') +
        line('M50 32V72', mixHex(E, '#ffffff', 0.4), 1.5) +
        sat(disc(50, 24, 4), D, 'c'),
      boat: () =>
        sat(disc(28, 34, 8), B, 'c') +
        sat('M52 20C66 30 72 48 71 62H52Z', C) +
        sat('M47 28C38 38 33 50 31 62H47Z', D, 'b') +
        line('M49.6 18V66', E, 2.4) +
        sat('M22 66H80C77 76 70 80 62 80H38C30 80 25 75 22 66Z', E, 'c') +
        sat('M0 80Q12 74 25 80T50 80T75 80T100 80V100H0Z', mixHex(A, '#ffffff', 0.3), 'c'),
      bulb: () =>
        line('M50 13V8.5M24 24L20.6 20.6M76 24L79.4 20.6M16.6 46H12M83.4 46H88', C, 3) +
        sat(
          'M50 19C66 19 75 30 75 43C75 55 63 60 62 70H38C37 60 25 55 25 43C25 30 34 19 50 19Z',
          B,
        ) +
        line('M43 68V52L50 58L57 52V68', D, 2.6) +
        sat(rr(39, 70, 22, 6, 3), C, 'c') +
        sat(rr(41.5, 77, 17, 6, 3), mixHex(C, E, 0.25), 'c'),
      fern: () =>
        line('M50 86C50 64 50 40 50 20', E, 3) +
        [0, 1, 2, 3, 4]
          .map((i) => {
            const y = f1(74 - i * 11.6)
            const w = 27 - i * 4.4
            const c = i % 2 ? B : C
            return (
              sat(
                `M50 ${y}C${f1(50 - w * 0.4)} ${f1(y - 13)} ${f1(50 - w)} ${f1(y - 11)} ${f1(50 - w - 3)} ${f1(y - 7)}C${f1(50 - w * 0.7)} ${f1(y + 3)} ${f1(50 - w * 0.3)} ${f1(y + 3)} 50 ${y}Z`,
                c,
              ) +
              sat(
                `M50 ${y}C${f1(50 + w * 0.4)} ${f1(y - 13)} ${f1(50 + w)} ${f1(y - 11)} ${f1(50 + w + 3)} ${f1(y - 7)}C${f1(50 + w * 0.7)} ${f1(y + 3)} ${f1(50 + w * 0.3)} ${f1(y + 3)} 50 ${y}Z`,
                c,
                'b',
              )
            )
          })
          .join('') +
        sat('M50 24C44 18 46 12 50 9C54 12 56 18 50 24Z', C, 'c'),
      cup: () =>
        line('M40 32Q36 26 40 21T40 12M52 32Q48 26 52 21T52 12', C, 3) +
        line('M70 46Q84 44 82 54T67 64', C, 5) +
        sat('M23 40H71C71 60 66 74 56 76H38C28 74 23 60 23 40Z', C) +
        sat('M23 40H71C71 45 70.6 49 70 52.6H24C23.4 49 23 45 23 40Z', D, 'c') +
        sat('M18 78H76Q74 84 67 84H27Q20 84 18 78Z', B, 'c'),
      bike: () =>
        line(disc(29, 62, 14.6), C, 4) +
        line(disc(71, 62, 14.6), C, 4) +
        line('M29 62L42 41H63L50 62ZM50 62L39.6 36M71 62L61 34H69', B, 3.6) +
        line('M34.6 35H44.6', D, 4.6) +
        sat(disc(50, 62, 3.4), D, 'c') +
        line('M15 80H85', E, 3.4),
      // Round 9 additions: a campfire, a compass, a ringed planet, a whale, a kite and an acorn.
      campfire: () =>
        [
          [24, 26],
          [76, 22],
          [70, 40],
        ]
          .map((q) => sat(disc(q[0]!, q[1]!, 1.8), C, 'c'))
          .join('') +
        hill(E) +
        line('M28 80L72 66M28 66L72 80', mixHex(D, E, 0.55), 7) +
        sat('M50 20C60 34 70 42 66 56C64 64 58 70 50 70S36 64 34 56C30 44 42 38 50 20Z', D) +
        sat('M50 38C56 46 60 52 58 60C56 65 53 67 50 67S44 65 42 60C41 52 46 48 50 38Z', B, 'c') +
        sat('M50 52C53 56 54 60 52 63C51 64 49 64 48 63C46 60 47 56 50 52Z', C, 'b'),
      compass: () =>
        sat(disc(50, 50, 32), C) +
        line(disc(50, 50, 25), mixHex(C, E, 0.3), 1.4) +
        line('M50 22V28M50 72V78M22 50H28M72 50H78', E, 2.6) +
        line('M31 31L34 34M69 31L66 34M31 69L34 66M69 69L66 66', mixHex(C, E, 0.45), 1.8) +
        sat('M50 24L58 50H42Z', D, 'b') +
        sat('M42 50H58L50 76Z', E, 'c') +
        sat(disc(50, 50, 3.6), B, 'c'),
      planet: () =>
        [
          [22, 24],
          [80, 30],
          [26, 74],
          [76, 78],
          [60, 16],
        ]
          .map((q, i) => sat(disc(q[0]!, q[1]!, i % 2 ? 1.6 : 2.2), C, 'c'))
          .join('') +
        line('M16 56A36 11 -14 0 1 84 40', C, 4.2) +
        sat(disc(50, 49, 21), B) +
        sat(
          'M30 42C40 38 60 38 70 42C70 46 69 48 68 50C58 46 42 46 32 50C31 48 30 46 30 42Z',
          D,
          'b',
        ) +
        sat(disc(42, 58, 3.2), mixHex(B, E, 0.25), 'c') +
        line('M16 56A36 11 -14 0 0 84 40', C, 4.2),
      whale: () =>
        sat('M0 80Q14 72 28 79T56 79T84 78T100 76V100H0Z', E, 'c') +
        line('M40 24Q36 16 30 16M40 24Q44 16 50 16M40 24V30', C, 2.6) +
        sat(
          'M14 58C14 42 28 34 46 36C64 38 74 48 78 54L90 46C91 54 89 60 85 64L93 72C85 74 79 70 75 66C67 74 54 77 40 76C24 75 14 68 14 58Z',
          B,
        ) +
        sat('M20 64C30 70 46 72 62 68C58 72 50 75 40 75C30 75 22 71 20 64Z', C, 'c') +
        sat(disc(28, 52, 2.6), E, 'c') +
        line('M38 62Q44 66 50 64', mixHex(B, E, 0.4), 1.6),
      kite: () =>
        sky(76, 24, 7) +
        line('M50 72Q42 80 52 86T46 98', E, 2) +
        sat('M46 82L40 78L42 85ZM50 90L56 87L54 94Z', D, 'c') +
        sat('M50 14L72 42L50 72L28 42Z', D) +
        sat('M50 14L72 42H50Z', B, 'b') +
        sat('M28 42H50V72Z', C, 'c') +
        line('M50 14V72M28 42H72', E, 1.8),
      acorn: () =>
        sat('M62 30C74 18 86 22 88 28C80 38 70 38 62 34Z', B, 'b') +
        hill(mixHex(A, '#ffffff', 0.25)) +
        line('M50 26Q51 18 56 14', E, 3.4) +
        sat('M32 46H68C68 64 60 76 50 82C40 76 32 64 32 46Z', D) +
        sat('M56 50C62 52 64 60 58 70C62 60 60 54 56 50Z', mixHex(D, '#ffffff', 0.35), 'c') +
        sat('M26 46C26 32 37 25 50 25S74 32 74 46Z', E, 'b') +
        line('M32 38L40 30M42 40L52 30M54 40L64 31M64 42L70 36', mixHex(E, C, 0.3), 1.6),
    }
    const letters = () => {
      const s = initialsOf(seed, opts.text)
      const fs = Array.from(s).length > 1 ? 44 : 58
      const fill = B === edge ? C : B
      const at = `x="50" y="${LETTER_Y[form]}" font-family="${SLAB}" font-weight="700" font-size="${fs}" text-anchor="middle" dominant-baseline="central"`
      const t = escapeXml(s)
      return (
        `<text ${at} fill="${E}" stroke="${E}" stroke-width="9" stroke-linejoin="round">${t}</text>` +
        `<text ${at} fill="${fill}" stroke="${fill}" stroke-width="3" stroke-linejoin="round">${t}</text>` +
        `<text ${at} fill="url(#${K('a')})" stroke="url(#${K('a')})" stroke-width="3">${t}</text>`
      )
    }
    const d = FORM_D[form]
    const art = motif === 'letters' ? letters() : `<g transform="${FIT[form]}">${M[motif]()}</g>`
    const body =
      `<path d="${d}" fill="${A}"/><path d="${d}" fill="url(#${K('t')})"/>` +
      `<g clip-path="url(#${K('k')})">${art}</g>` +
      // The merrowed edge: a dark under-rim, the thread, its twist and a light catch.
      `<path d="${d}" fill="none" stroke="${E}" stroke-width="9.5" opacity=".4" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="none" stroke="${edge}" stroke-width="7.6" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="none" stroke="${edgeD}" stroke-width="7.6" stroke-dasharray=".8 1.35" opacity=".62"/>` +
      `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="1.1 1.05" opacity=".32"/>`
    const picks: Record<string, unknown> = { form, motif, scheme }
    const tile = known(SHAPES, opts.shape)
    if (!tile)
      return {
        defs: defs.join(''),
        body: `<g transform="translate(50 50) rotate(${f1(rot)}) scale(.965) translate(-50 -50)">${body}</g>`,
        picks,
      }
    picks.shape = tile
    return framed(
      id,
      tile,
      cloth,
      defs,
      `<g transform="translate(50 50) rotate(${f1(rot)}) scale(.76) translate(-50 -50)"><path d="${d}" fill="#000000" opacity=".16" stroke="#000000" stroke-width="8" transform="translate(1.6 3)"/>${body}</g>`,
      picks,
      undefined,
      tile,
    )
  },
}
