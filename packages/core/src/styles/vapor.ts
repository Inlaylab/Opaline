import type { Rendered, Style } from '../create.ts'
import {
  BU,
  BUST_HAIR_PATHS,
  BUST_MOUTHS,
  type BustHair,
  type BustMouth,
  hairShade,
  seedHair,
} from '../parts/bust.ts'
import {
  ci,
  clip,
  ell,
  framed,
  keepOf,
  lch,
  ln,
  p,
  pk,
  poly,
  rr,
  shapeOf,
  SHAPE_NAMES,
  skinOf,
  smooth,
  bumps,
  two,
  type Pt,
  HAIR_NAMES,
  SKIN_OPTION,
  type HairName,
  type SkinName,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'
import type { Cut } from '../parts/bust8.ts'
import * as C8 from '../parts/cuts8.ts'

export type VaporVariant = 'women' | 'men'
export type VaporScheme = 'dusk' | 'lagoon' | 'berry' | 'sunset' | 'jade'
export type VaporPattern = 'waves' | 'rays' | 'grid'
export type VaporWomenHair = 'cloud' | 'sleek' | 'puff' | 'wave' | 'curtains' | 'braids'
export type VaporMenHair = 'crop' | 'pompadour' | 'wavytop' | 'undercut' | 'mane' | 'curls'
export type VaporHair = VaporMenHair | VaporWomenHair
export type VaporHaircolor = 'icy' | 'lilac' | 'cream' | 'deep' | 'aqua' | 'natural'
export type VaporBeard = 'none' | 'stubble' | 'short'
export type VaporJewel = 'bar' | 'hoop' | 'triangle' | 'stud' | 'none'
export type VaporOutfit = 'pleats' | 'choker' | 'turtle' | 'jacket'
export type VaporGlasses = 'visor' | 'none'
export type VaporMouth = BustMouth
export type VaporOptions = {
  /** The duotone world. The skin keeps its own colour. */
  scheme?: VaporScheme
  pattern?: VaporPattern
  hair?: VaporHair
  /** Skin tone; the seed picks one when unset. */
  skin?: SkinName
  haircolor?: VaporHaircolor | HairName
  /** Never seeded on women, the women's cuts, or grey or white hair; set it to have one anyway. */
  beard?: VaporBeard
  jewel?: VaporJewel
  outfit?: VaporOutfit
  glasses?: VaporGlasses
  mouth?: VaporMouth
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

type L3 = readonly [number, number, number]
const PAL: Record<VaporScheme, readonly [L3, L3, L3, L3]> = {
  dusk: [
    [0.5, 0.17, 285],
    [0.86, 0.1, 172],
    [0.68, 0.12, 268],
    [0.32, 0.14, 292],
  ],
  lagoon: [
    [0.48, 0.11, 230],
    [0.88, 0.09, 150],
    [0.7, 0.1, 205],
    [0.3, 0.09, 245],
  ],
  berry: [
    [0.5, 0.17, 330],
    [0.88, 0.08, 60],
    [0.7, 0.12, 305],
    [0.3, 0.12, 330],
  ],
  sunset: [
    [0.6, 0.15, 28],
    [0.9, 0.07, 75],
    [0.76, 0.1, 45],
    [0.34, 0.12, 18],
  ],
  jade: [
    [0.5, 0.1, 172],
    [0.9, 0.06, 120],
    [0.72, 0.08, 185],
    [0.3, 0.07, 195],
  ],
}
const HC: Record<Exclude<VaporHaircolor, 'natural'>, L3> = {
  icy: [0.84, 0.07, 220],
  lilac: [0.72, 0.12, 300],
  cream: [0.92, 0.07, 95],
  deep: [0.32, 0.13, 292],
  aqua: [0.78, 0.1, 198],
}

export const VAPOR_VARIANTS: readonly VaporVariant[] = ['women', 'men']
export const VAPOR_SCHEMES = Object.keys(PAL) as readonly VaporScheme[]
export const VAPOR_PATTERNS: readonly VaporPattern[] = ['waves', 'rays', 'grid']
const WOMEN: readonly VaporWomenHair[] = ['cloud', 'sleek', 'puff', 'wave', 'curtains', 'braids']
const MEN: readonly VaporMenHair[] = ['crop', 'pompadour', 'wavytop', 'undercut', 'mane', 'curls']
const CUTS: Partial<Record<VaporHair, Cut>> = {
  pompadour: C8.pompadour,
  wavytop: C8.wavytop,
  undercut: C8.undercut,
}
export const VAPOR_HAIR: readonly VaporHair[] = [...MEN, ...WOMEN]
export const VAPOR_HAIRCOLORS: readonly VaporHaircolor[] = [
  ...(Object.keys(HC) as VaporHaircolor[]),
  'natural',
]
export const VAPOR_BEARDS: readonly VaporBeard[] = ['none', 'stubble', 'short']
export const VAPOR_JEWELS: readonly VaporJewel[] = ['bar', 'hoop', 'triangle', 'stud', 'none']
export const VAPOR_OUTFITS: readonly VaporOutfit[] = ['pleats', 'choker', 'turtle', 'jacket']
export const VAPOR_GLASSES: readonly VaporGlasses[] = ['visor', 'none']
export const VAPOR_MOUTHS: readonly VaporMouth[] = BUST_MOUTHS

const any = <T>(list: readonly T[], asked: unknown, drawn: T): T =>
  list.includes(asked as T) ? (asked as T) : drawn

/** A violet and mint duotone world, big flowing hair and bold earrings; the skin stays true. */
export const vapor: Style<VaporOptions> = {
  name: 'vapor',
  defaults: { shape: 'squircle' },
  options: {
    scheme: VAPOR_SCHEMES,
    pattern: VAPOR_PATTERNS,
    hair: VAPOR_HAIR,
    skin: SKIN_OPTION,
    haircolor: [...VAPOR_HAIRCOLORS, ...HAIR_NAMES],
    beard: VAPOR_BEARDS,
    jewel: VAPOR_JEWELS,
    outfit: VAPOR_OUTFITS,
    glasses: VAPOR_GLASSES,
    mouth: VAPOR_MOUTHS,
    palette: PRESETS.scene,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('vapor')
    const sk = skinOf(rng, opts.skin)
    const t = seedHair(g, opts.haircolor)
    const scheme = pk(g, opts.scheme, VAPOR_SCHEMES)
    const variant = pk(g, undefined, ['women', 'men'] as const)
    const men = variant === 'men'
    const hair = any(VAPOR_HAIR, opts.hair, g.pick<VaporHair>(men ? MEN : WOMEN))
    const hcDrawn = any(VAPOR_HAIRCOLORS, opts.haircolor, g.pick([...VAPOR_HAIRCOLORS, 'natural']))
    const jewel = any(
      VAPOR_JEWELS,
      opts.jewel,
      g.pick<VaporJewel>(men ? ['stud', 'none', 'none'] : ['bar', 'hoop', 'triangle', 'stud']),
    )
    const outfit = pk(g, opts.outfit, VAPOR_OUTFITS)
    const pattern = pk(g, opts.pattern, VAPOR_PATTERNS)
    const mouth = pk(g, opts.mouth, VAPOR_MOUTHS)
    const glasses = any(
      VAPOR_GLASSES,
      opts.glasses,
      g.pick<VaporGlasses>(['visor', 'none', 'none', 'none']),
    )
    const asked = VAPOR_BEARDS.includes(opts.beard as VaporBeard)
    let beard = any(
      VAPOR_BEARDS,
      opts.beard,
      g.pick<VaporBeard>(['none', 'stubble', 'short', 'short']),
    )
    // Respect: no seeded beard on women, the women's cuts, or grey or white hair.
    if ((t.grey || !men || (WOMEN as VaporHair[]).includes(hair)) && !asked) beard = 'none'
    const [G0, G1, G2, G3] = PAL[scheme].map((c) => lch(...c)) as [string, string, string, string]
    // A natural colour by name is drawn by `seedHair` above.
    const haircolor = HAIR_NAMES.includes(opts.haircolor as HairName) ? opts.haircolor! : hcDrawn
    const hcv = haircolor in HC ? HC[haircolor as keyof typeof HC] : null
    const HB = hcv ? lch(...hcv) : t.b
    const HS = hcv ? lch(hcv[0] - 0.1, hcv[1], hcv[2] - 6) : t.s
    const HL = hcv ? lch(Math.min(0.97, hcv[0] + 0.1), hcv[1] * 0.7, hcv[2]) : t.hi
    const pr = PAL[scheme][0]
    const lip = men ? sk.lip : lch(Math.min(sk.l - 0.12, 0.5), 0.12, pr[2])
    const ink = lch(Math.min(0.3, sk.l - 0.2), 0.08, pr[2])
    const gold = lch(0.86, 0.12, 88)
    const side = g.pick([22, 78])

    let s =
      pattern === 'rays'
        ? Array.from({ length: 12 }, (_, i) => {
            const a0 = (i / 12) * 2 * Math.PI
            const a1 = a0 + Math.PI / 12
            return p(
              poly([
                [50, 46],
                [50 + 90 * Math.cos(a0), 46 + 90 * Math.sin(a0)],
                [50 + 90 * Math.cos(a1), 46 + 90 * Math.sin(a1)],
              ]),
              i % 2 ? G2 : G1,
              'opacity=".7"',
            )
          }).join('')
        : pattern === 'grid'
          ? ci(side, 44, 16, G1) +
            [38, 44, 49, 54].map((y, i) => p(rr(side - 17, y, 34, 1 + i * 0.5, 0), G0)).join('') +
            p('M0 62H100V100H0Z', G2) +
            ln(
              Array.from(
                { length: 11 },
                (_, i) => `M${50 + (i - 5) * 7} 62L${50 + (i - 5) * 26} 100`,
              ).join('') + [65, 69, 75, 84, 96].map((y) => `M0 ${y}H100`).join(''),
              G1,
              0.7,
              'opacity=".75"',
            )
          : p(
              smooth([
                [-10, 70],
                [20, 58],
                [40, 72],
                [60, 56],
                [90, 64],
                [112, 50],
                [112, 112],
                [-10, 112],
              ]),
              G2,
            ) +
            p(
              smooth([
                [60, -10],
                [100, -6],
                [110, 30],
                [90, 40],
                [76, 22],
              ]),
              G1,
            ) +
            ci(side, 20, 9, G1, 'opacity=".9"')
    const wav = (cx: number, cy: number, R: number, amp: number, n: number, ph: number) =>
      smooth(
        Array.from({ length: 22 }, (_, i): Pt => {
          const a = (i / 22) * 2 * Math.PI
          const r = R + amp * Math.sin(a * n + ph)
          return [cx + r * Math.cos(a), cy + r * 0.92 * Math.sin(a)]
        }),
      )
    const ph1 = g.float(0, 6)
    const ph2 = g.float(0, 6)
    const KC = CUTS[hair]
    const BH: readonly (string | undefined)[] = KC
      ? [KC.b, KC.f, KC.x]
      : (BUST_HAIR_PATHS[hair as BustHair] ?? [])
    const BACK: Partial<Record<VaporHair, string>> = {
      cloud: wav(50, 42, 30, 3.4, 7, ph1),
      sleek: 'M28 40C28 22 38 14 50 14C62 14 72 22 72 40V92H28Z',
      puff: 'M24 34a26 22 0 1 0 52 0a26 22 0 1 0-52 0Z',
      wave: wav(48, 46, 31, 4, 5, ph2),
      crop: '',
      mane: 'M30 42C28 24 40 15 50 15C60 15 72 24 70 42L71 55Q66 59 61 55L59 50H41L39 55Q34 59 29 55Z',
      curtains: 'M28 44C27 26 39 17 50 17C61 17 73 26 72 44L74 84H26Z',
      braids: BUST_HAIR_PATHS.braids[0],
    }
    const back = BACK[hair] ?? BH[0]
    if (back)
      s +=
        p(back, HS) +
        (hair === 'cloud' || hair === 'wave'
          ? ln(`M30 30Q22 46 30 62M70 30Q78 46 70 62M36 22Q30 34 34 48`, HL, 0.8, 'opacity=".7"')
          : hair === 'sleek'
            ? ln('M32 44V90M68 44V90M36 50V88M64 50V88', HL, 0.7, 'opacity=".6"')
            : '')
    s +=
      p(BU.neck, sk.s) +
      p(BU.body, G3) +
      p('M40 78L50 96L60 78Z', sk.s) +
      ln('M38 80Q50 90 62 80', G2, 0.8)
    s += {
      pleats:
        ln('M44 70V80M47 71V82M50 71V83M53 71V82M56 70V80', G2, 0.9) + p('M43 70H57V73H43Z', G0),
      choker: p('M42.6 74H57.4V77.4Q50 79.4 42.6 77.4Z', gold),
      turtle:
        p('M42 68H58V82Q50 86 42 82Z', G3) +
        ln('M42 73Q50 75.6 58 73M42 77Q50 79.6 58 77', G2, 0.8),
      jacket: p('M40 78L50 98L60 78L70 82L60 104H40L30 82Z', G2) + p('M44 79L50 92L56 79Z', sk.s),
    }[outfit]
    const hc = id('h')
    s +=
      p(BU.head, sk.b) +
      `<g clip-path="url(#${hc})">` +
      ell(67, 48, 8, 24, sk.s, 'opacity=".5"') +
      `</g>`
    const FRONT: Partial<Record<VaporHair, string>> = {
      cloud: 'M33 46C30 28 40 18 52 19C64 20 72 30 67 46C64 36 58 30 50 30C46 36 40 40 33 46Z',
      sleek: 'M33 44C32 30 40 22 50 22C60 22 68 30 67 44V34H33Z',
      puff: 'M32.4 42C31.6 29 40 22.4 50 22.4C60 22.4 68.4 29 67.6 42C62 34 56 32 50 32C44 32 38 34 32.4 42Z',
      curtains: BUST_HAIR_PATHS.curtains[1],
      braids: BUST_HAIR_PATHS.braids[1],
      wave: 'M33 48C30 30 40 19 52 19C64 19 71 28 68 42C62 34 52 30 46 34C42 40 38 44 33 48Z',
      crop: 'M33.4 42C33 30 40 23 50 23C60 23 67 30 66.6 42C62 34 56 31 50 31C44 31 38 34 33.4 42Z',
      mane: 'M33 44C32 30 40 21 50 21C60 21 68 30 67 44C65 36 61 31 56 29C52 28 47 28 43 30C38 33 35 38 33 44Z',
      // A full curly top: round curls over the crown and down to the temples, and a curly hairline.
      curls: 'M32 46C30 30 39 20 50 20C61 20 70 30 68 46C65 39 60 34 50 34C40 34 35 39 32 46Z',
    }
    const front = FRONT[hair] ?? BH[1] ?? ''
    if (BH[2]) s += p(BH[2], HB, 'opacity=".42"')
    if (beard !== 'none')
      s += p(
        beard === 'short'
          ? 'M35 52C36 62 42 70 50 70C58 70 64 62 65 52C63 58 59 59 56 58.4Q50 57 44 58.4C41 59 37 58 35 52ZM44 59.6Q50 66 56 59.6Q50 64 44 59.6Z'
          : 'M36 55C38 63 43 69 50 69C57 69 62 63 64 55C62 61 58 66 50 66.4C42 66 38 61 36 55Z',
        hairShade(hcv ? { l: hcv[0], c: hcv[1], h: hcv[2] } : t, sk),
        beard === 'stubble' ? 'opacity=".45"' : '',
      )
    s += p(front, HB)
    // Curls are their own paths, so their overlaps with the cap never cut holes.
    if (hair === 'curls')
      s +=
        p(bumps(50, 35, 17.5, 158, 382, 14, 4.8), HB) +
        p(bumps(50, 41, 11.5, 204, 336, 6, 3.4), HB) +
        ln(
          'M41 27.6a2.4 2.4 0 1 1 3.6 2M52 25.4a2.4 2.4 0 1 1 3.6 2M46.6 31a2 2 0 1 1 3 1.6',
          HL,
          0.8,
          'opacity=".7"',
        )
    else s += ln(KC?.l ?? 'M40 28Q48 24 58 26', HL, 0.8, 'opacity=".7"')
    s +=
      p(
        'M40 47.4Q43 44.6 46 47.2Q43 48.8 40 47.4ZM54 47.2Q57 44.6 60 47.4Q57 48.8 54 47.2Z',
        '#fbf8ff',
      ) +
      ci(43, 47, 1.5, ink) +
      ci(57, 47, 1.5, ink) +
      ln('M39.6 47.2Q43 43.8 46.4 46.8M53.6 46.8Q57 43.8 60.4 47.2', ink, 0.9)
    s +=
      ln('M40 42Q43 40.6 46.2 41.6M53.8 41.6Q57 40.6 60 42', ink, 1) +
      ln('M50.6 49L49.4 55.4Q50.2 56.4 51.8 55.8', sk.d, 0.8) +
      ci(40.6, 54, 3.2, sk.blush, 'opacity=".45"') +
      ci(59.4, 54, 3.2, sk.blush, 'opacity=".45"')
    s +=
      p(
        {
          smile: 'M45 60.4Q50 59.4 55 60.4Q50 64.4 45 60.4Z',
          grin: 'M44.6 60Q50 60.6 55.4 60Q50 65.4 44.6 60Z',
          smirk: 'M45.6 61.4Q51 61.8 55.6 59.4Q51 63.6 45.6 61.4Z',
          calm: 'M45.6 60.8Q48 59.8 50 60.4Q52 59.8 54.4 60.8Q50 62.8 45.6 60.8Z',
        }[mouth],
        lip,
      ) + (mouth === 'grin' ? p('M46.4 60.4Q50 61 53.6 60.4Q50 62 46.4 60.4Z', '#fbf8ff') : '')
    if (glasses === 'visor')
      s +=
        p('M37 44.6Q50 42.6 63 44.6L62 50Q50 52 38 50Z', G1, 'opacity=".75"') +
        ln('M37 44.6Q50 42.6 63 44.6L62 50Q50 52 38 50Z', ink, 0.6)
    if (jewel === 'bar') s += two(p('M32 53H35V76H32Z', gold) + ln('M33.5 50V53', gold, 0.7))
    if (jewel === 'hoop') s += two(ln('M33.4 52.4a6.4 6.4 0 1 0 .1 0', gold, 1.6))
    if (jewel === 'triangle')
      s += two(ln('M33.4 52V55', gold, 0.7) + p('M33.4 55L37.4 63H29.4Z', gold))
    if (jewel === 'stud') s += two(ci(33.4, 53, 1.4, gold))
    return framed(
      id,
      shapeOf(opts.shape),
      G0,
      [clip(hc, BU.head)],
      `<g transform="translate(50 60) scale(1.12) translate(-50 -60)">${s}</g>`,
      {
        variant: variant,
        scheme,
        pattern,
        hair,
        haircolor,
        beard,
        jewel,
        outfit,
        glasses,
        mouth,
        skin: sk.i,
      },
      keepOf(sk, t),
    )
  },
}
