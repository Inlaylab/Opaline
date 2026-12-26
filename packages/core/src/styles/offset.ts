import type { Rendered, Style } from '../create.ts'
import { BUST_MOUTHS, type BustMouth, hairShade, seedHair } from '../parts/bust.ts'
import {
  bumps,
  ci,
  ell,
  f1,
  framed,
  keepOf,
  lch,
  ln,
  p,
  pk,
  shapeOf,
  SHAPE_NAMES,
  skinOf,
  smooth,
  type Pt,
  HAIR_NAMES,
  SKIN_OPTION,
  type HairName,
  type SkinName,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type OffsetVariant = 'women' | 'men'
export type OffsetMenHair = 'quiff' | 'curls' | 'fringe' | 'part' | 'swirl' | 'bald'
export type OffsetWomenHair = 'long' | 'bob' | 'ponytail' | 'waves' | 'curly' | 'pixie'
export type OffsetHair = OffsetMenHair | OffsetWomenHair
export type OffsetHaircolor = 'bright' | 'natural' | OffsetBright
/** The bright inks by name; `bright` lets the seed pick one. */
export type OffsetBright = 'lemon' | 'green' | 'coral' | 'violet' | 'sky' | 'pink'
export type OffsetEyes = 'easy' | 'dots' | 'lids' | 'wink'
export type OffsetBeard = 'none' | 'moustache' | 'beard'
export type OffsetMouth = BustMouth
export type OffsetPrint = 'disc' | 'stripes' | 'split' | 'dots' | 'waves' | 'blocks'
export type OffsetOptions = {
  hair?: OffsetHair
  /** Skin tone; the seed picks one when unset. */
  skin?: SkinName
  /** `bright`, `natural`, or one natural hair colour by name. */
  haircolor?: OffsetHaircolor | HairName
  eyes?: OffsetEyes
  /** Never seeded on the women's set or with grey or white hair; set it to have one anyway. */
  beard?: OffsetBeard
  mouth?: OffsetMouth
  /** The shape printed on the ground in the second ink. */
  print?: OffsetPrint
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const OFFSET_VARIANTS: readonly OffsetVariant[] = ['women', 'men']
const MEN: readonly OffsetMenHair[] = ['quiff', 'curls', 'fringe', 'part', 'swirl', 'bald']
const WOMEN: readonly OffsetWomenHair[] = ['long', 'bob', 'ponytail', 'waves', 'curly', 'pixie']
export const OFFSET_HAIR: readonly OffsetHair[] = [...MEN, ...WOMEN]
export const OFFSET_HAIRCOLORS: readonly OffsetHaircolor[] = ['bright', 'natural']
export const OFFSET_BRIGHTS: readonly OffsetBright[] = [
  'lemon',
  'green',
  'coral',
  'violet',
  'sky',
  'pink',
]
export const OFFSET_EYES: readonly OffsetEyes[] = ['easy', 'dots', 'lids', 'wink']
export const OFFSET_BEARDS: readonly OffsetBeard[] = ['none', 'moustache', 'beard']
export const OFFSET_MOUTHS: readonly OffsetMouth[] = BUST_MOUTHS
export const OFFSET_PRINTS: readonly OffsetPrint[] = [
  'disc',
  'stripes',
  'split',
  'dots',
  'waves',
  'blocks',
]
const BRIGHT: readonly (readonly [number, number, number])[] = [
  [0.86, 0.16, 95],
  [0.72, 0.17, 145],
  [0.68, 0.18, 25],
  [0.6, 0.17, 300],
  [0.7, 0.12, 210],
  [0.74, 0.16, 350],
]
/** Two-ink grounds: a pale paper tint and the ink its shape is printed in. */
const INKS: readonly (readonly [number, number, number, number])[] = [
  [90, 0.96, 215, 0.84],
  [20, 0.95, 175, 0.83],
  [150, 0.95, 75, 0.87],
  [270, 0.95, 350, 0.84],
  [80, 0.96, 35, 0.81],
  [220, 0.94, 285, 0.82],
]
/** The ground prints, in tile units. */
const PRINT: Record<OffsetPrint, string> = {
  disc: 'M48 30a26 26 0 1 0 52 0a26 26 0 1 0-52 0Z',
  stripes: 'M0 6h100v9H0ZM0 26h100v9H0ZM0 46h100v9H0ZM0 66h100v9H0ZM0 86h100v9H0Z',
  split: 'M0 0H100L0 100Z',
  dots: Array.from({ length: 25 }, (_, i) => {
    const x = 10 + (i % 5) * 20 + (((i / 5) | 0) % 2) * 10
    return `M${x - 4} ${6 + ((i / 5) | 0) * 21}a4 4 0 1 0 8 0a4 4 0 1 0-8 0Z`
  }).join(''),
  waves: [12, 36, 60, 84].map((y) => `M-4 ${y}q8-7 16 0t16 0t16 0t16 0t16 0t16 0t16 0`).join(''),
  blocks: 'M6 8H52V50H6ZM58 54H96V96H58Z',
}

const any = <T>(list: readonly T[], asked: unknown, drawn: T): T =>
  list.includes(asked as T) ? (asked as T) : drawn

/** Flat colour blocks on a two-ink ground, with the ink drawing printed a little off them. */
export const offset: Style<OffsetOptions> = {
  name: 'offset',
  defaults: { shape: 'squircle' },
  options: {
    hair: OFFSET_HAIR,
    skin: SKIN_OPTION,
    haircolor: [...OFFSET_HAIRCOLORS, ...OFFSET_BRIGHTS, ...HAIR_NAMES],
    eyes: OFFSET_EYES,
    beard: OFFSET_BEARDS,
    mouth: OFFSET_MOUTHS,
    print: OFFSET_PRINTS,
    palette: PRESETS.people,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('offset')
    const sk = skinOf(rng, opts.skin)
    const t = seedHair(g, opts.haircolor)
    const variant = pk(g, undefined, ['women', 'men'] as const)
    const men = variant === 'men'
    const hair = any(OFFSET_HAIR, opts.hair, g.pick<OffsetHair>(men ? MEN : WOMEN))
    const eyes = pk(g, opts.eyes, OFFSET_EYES)
    const mouth = pk(g, opts.mouth, OFFSET_MOUTHS)
    const asked = OFFSET_BEARDS.includes(opts.beard as OffsetBeard)
    let beard = any(
      OFFSET_BEARDS,
      opts.beard,
      g.pick<OffsetBeard>(['none', 'moustache', 'beard', 'beard']),
    )
    // Respect: no seeded beard on women, the women's cuts, or grey or white hair.
    if ((t.grey || !men || (WOMEN as OffsetHair[]).includes(hair)) && !asked) beard = 'none'
    // An ear with a small hoop, only ever drawn for women; always drawn so `variant` never shifts later draws.
    const ear = g.next() < 0.6 && !men
    const bright = BRIGHT.map((c) => lch(...c))
    const hi = g.int(0, 5)
    const hcDrawn = pk(g, opts.haircolor, OFFSET_HAIRCOLORS)
    // A natural colour by name is drawn by `seedHair` above.
    const named = OFFSET_BRIGHTS.indexOf(opts.haircolor as OffsetBright)
    const haircolor =
      HAIR_NAMES.includes(opts.haircolor as HairName) || named >= 0 ? opts.haircolor! : hcDrawn
    const HB = named >= 0 ? bright[named]! : haircolor === 'bright' ? bright[hi]! : t.b
    // The beard follows the drawn hair: a deeper bright ink, else a shade of the natural colour.
    const bi = named >= 0 ? named : haircolor === 'bright' ? hi : -1
    const BC =
      bi >= 0 ? lch(BRIGHT[bi]![0] - 0.14, BRIGHT[bi]![1], BRIGHT[bi]![2]) : hairShade(t, sk)
    const col = bright[(hi + g.int(2, 4)) % 6]!
    const INK = lch(0.22, 0.03, 265)
    // One misprint per avatar: the whole ink plate slides the same way, by the same amount.
    const a = (g.pick([25, 65, 115, 155, 205, 245, 295, 335]) * Math.PI) / 180
    const m = g.float(1.5, 2.3)
    const O = `transform="translate(${f1(m * Math.cos(a))} ${f1(m * Math.sin(a))})"`
    // A hand-cut shape through the points `xy` (pairs of numbers), each nudged up to `j`.
    const J = (xy: string, j = 1) => {
      const n = xy.split(' ').map(Number)
      const pts: Pt[] = []
      for (let i = 0; i < n.length; i += 2)
        pts.push([n[i]! + g.float(-j, j), n[i + 1]! + g.float(-j, j)])
      return smooth(pts)
    }
    // A colour block, and its own outline on the ink plate: the same line, so it reads as a misprint.
    const blk = (d: string, c: string) => (d ? p(d, c) + ln(d, INK, 1.2, O) : '')
    const headB = J('31 44 36 25 64 25 69 44 68 58 60 72 40 72 32 58')
    // Every jittered shape is drawn whether it shows or not, so draws never shift.
    const BK: Partial<Record<OffsetHair, string>> = {
      long: J('27 44 29 22 50 13 71 22 73 44 76 80 72 100 28 100 24 80'),
      // Two separate ends beside the neck and a broken fringe, so it reads as hair, never as a scarf.
      bob: J('27 42 29 22 50 14 71 22 74 44 76 72 64 74 36 74 24 72'),
      ponytail: J('62 24 78 26 86 44 82 66 74 78 76 58 70 40'),
      waves: J(
        '27 42 30 21 50 13 70 21 73 42 79 56 74 70 78 84 64 90 36 90 22 84 26 70 21 56',
        0.8,
      ),
      curly: J('23 44 25 20 50 9 75 20 77 44 81 64 72 82 28 82 19 64', 1.8),
    }
    const BH: Record<OffsetHair, string> = {
      quiff: J('29 46 29 27 40 14 56 11 69 20 71 36 70 44 64 32 50 30 38 33 33 40'),
      curls:
        J('29 44 30 26 42 17 58 17 70 26 71 44 64 34 50 31 36 34') +
        bumps(50, 35, 19, 185, 355, 9, 4.8),
      fringe: J('29 46 29 26 44 15 60 16 71 26 71 46 66 39 60 41 54 37 48 41 42 37 36 41'),
      part: J('29 48 29 27 42 16 58 15 70 24 71 46 66 34 56 29 46 30 36 38'),
      // A lock curls down over the forehead, so the hairline reads as hair, never as a cap's edge.
      swirl: J('29 47 28 25 42 12 60 13 72 25 71 47 63 29 52 44 40 29'),
      bald: '',
      long: J('29 52 29 27 44 15 60 16 71 27 71 52 66 37 54 30 42 36'),
      bob: J('29 50 29 26 44 15 60 16 71 26 71 50 66 38 58 41 50 36 42 41 34 38'),
      ponytail: J('31 42 33 25 48 17 63 20 69 32 69 42 62 31 50 29 38 32'),
      waves: J('29 52 29 27 44 15 60 16 71 27 71 52 64 38 50 32 38 38'),
      curly: J('28 46 28 26 42 15 58 15 72 26 72 46 64 36 50 33 36 36'),
      pixie: J('29 46 30 25 46 14 62 17 71 30 70 44 61 34 48 33 38 40'),
    }
    const beardShape = J('31 50 40 67 60 67 69 50 68 64 59 79 41 79 32 64', 0.8)
    // The ground: a pale paper tint with one simple shape in a second ink.
    const q = rng.fork('offset-print')
    const [gh, gl, ih, il] = INKS[q.int(0, INKS.length - 1)]!
    const print = pk(q, opts.print, OFFSET_PRINTS)
    const IB = lch(il, 0.085, ih)
    const s0 = print === 'waves' ? ln(PRINT.waves, IB, 4.6) : p(PRINT[print], IB)
    // The blocks, back to front, each with its own outline on the ink plate.
    let s =
      blk(BK[hair] ?? '', HB) +
      blk(J('20 106 24 86 40 79 60 79 76 86 80 106'), col) +
      p('M43.5 62H56.5V84H43.5Z', sk.b) +
      p('M43.5 66Q50 78 56.5 66V75Q50 81 43.5 75Z', sk.s) +
      ln('M43.5 66V81M56.5 66V81', INK, 1.2, O) +
      (men || ear ? blk('M33 46Q25.6 44.6 26.4 52Q27.4 58.6 33 57Z', sk.b) : '') +
      (men ? blk('M67 46Q74.4 44.6 73.6 52Q72.6 58.6 67 57Z', sk.b) : '') +
      blk(headB, sk.b) +
      ell(37.4, 57.4, 3.8, 2.4, sk.blush, 'opacity=".55"') +
      ell(62.6, 57.4, 3.8, 2.4, sk.blush, 'opacity=".55"') +
      blk(BH[hair], HB)
    if (beard === 'beard') s += blk(beardShape, BC)
    if (beard === 'moustache') s += blk('M42.6 61.6Q50 56.6 57.4 61.6Q50 59.8 42.6 61.6Z', BC)
    if (!men) s += p('M45.4 63.6Q50 62.4 54.6 63.6Q50 66.8 45.4 63.6Z', sk.lip)
    // The ink plate: features and the inner lines of hair and clothes.
    let L =
      ln('M43 81Q50 89 57 81', INK, 1.2) +
      ln('M38.4 43.6Q41.6 41.6 45 42.4M55 42.4Q58.4 41.6 61.6 43.6', INK, 1.3)
    L += ln(
      {
        quiff: 'M38 30Q44 18 60 16',
        curls: '',
        fringe: 'M45 24Q42 31 43 37M56 24Q57 31 54 37',
        part: 'M47 18Q45 26 38 33',
        swirl: 'M62 18Q47 17 46.6 28Q47.6 35.6 52.6 33.4Q55.4 30.4 51.6 28.6M34 34Q34 25 41 19',
        bald: 'M39 32.6Q44 27.8 50.6 27.4',
        long: 'M60 19Q52 26 44 33M27.6 58Q26 76 30 94M72.4 58Q74 76 70 94',
        bob: 'M46 22Q42 30 42 39M55 21Q58 30 58 39M28.6 50Q29 62 27 70M71.4 50Q71 62 73 70',
        ponytail: 'M70 33l4.4-3M78 44Q81 56 76 66',
        waves: 'M27 54q-4 7 1 14q-4 7 0 14M73 54q4 7-1 14q4 7 0 14',
        curly: 'M24 56q-3 7 2 12M76 56q3 7-2 12M30 30q3-4 7-2',
        pixie: 'M52 17Q46 26 40 38',
      }[hair],
      // The bald line is a shine on the skull, in the skin's own light.
      hair === 'bald' ? sk.hi : INK,
      hair === 'bald' ? 2 : 1.1,
    )
    L += {
      easy: ln('M39 48Q42 50.6 45 48M55 48Q58 50.6 61 48', INK, 1.5),
      dots: ci(42, 48.4, 1.7, INK) + ci(58, 48.4, 1.7, INK),
      lids:
        p(
          'M38.8 47.6H45.2Q44.8 51.4 42 51.4Q39.2 51.4 38.8 47.6ZM54.8 47.6H61.2Q60.8 51.4 58 51.4Q55.2 51.4 54.8 47.6Z',
          '#fffdfa',
        ) +
        ln('M38.2 47.6H45.8M54.2 47.6H61.8', INK, 1.5) +
        ci(42, 49.6, 1.2, INK) +
        ci(58, 49.6, 1.2, INK),
      wink: ci(42, 48.4, 1.7, INK) + ln('M55 48Q58 50.6 61 48', INK, 1.5),
    }[eyes]
    if (!men && eyes !== 'easy')
      L += ln(
        'M38.6 47.4L36.8 45.8M39.8 46.4L38.8 44.4M61.4 47.4L63.2 45.8M60.2 46.4L61.2 44.4',
        INK,
        0.9,
      )
    if (ear) L += ln('M29.4 57.4a2.6 2.6 0 1 0 .1 0', INK, 1)
    L += ln('M51 50.6Q53.8 55.6 52.8 58Q51.6 59.6 49 58.6', INK, 1.1)
    L += {
      smile: ln('M45 63.6Q50 67.6 55 63.6', INK, 1.2),
      grin:
        p('M44.6 63.2Q50 69.2 55.4 63.2Z', sk.mouth) +
        ln('M44.6 63.2Q50 69.2 55.4 63.2Z', INK, 1.1),
      smirk: ln('M45.6 64.6Q51 65.6 55.6 62.2', INK, 1.2),
      calm: ln('M46 64.4Q50 65 54 64.4', INK, 1.2),
    }[mouth]
    s += `<g ${O}>${L}</g>`
    return framed(
      id,
      shapeOf(opts.shape),
      lch(gl, 0.03, gh),
      [],
      (opts.shape === 'none' ? '' : s0) +
        `<g transform="translate(50 60) scale(1.1) translate(-50 -60)">${s}</g>`,
      { variant, hair, haircolor, eyes, beard, mouth, print, skin: sk.i },
      keepOf(sk, t),
    )
  },
}
