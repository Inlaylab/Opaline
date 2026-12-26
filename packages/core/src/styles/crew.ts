import type { Rendered, Style } from '../create.ts'
import { bustParts, hairShade, seedHair, type BustOptions } from '../parts/bust.ts'
import {
  BEARD8,
  cast8,
  cutsOf,
  MOUTH8,
  noBeard,
  OUTFIT8,
  type CastSpec,
  type Outfit8,
} from '../parts/bust8.ts'
import * as C8 from '../parts/cuts8.ts'
import {
  ci,
  ell,
  f1,
  framed,
  hueOf,
  keepOf,
  lch,
  ln,
  p,
  pk,
  rr,
  shapeOf,
  SHAPE_NAMES,
  skinOf,
  HAIR_NAMES,
  SKIN_OPTION,
  type HairName,
  type SkinName,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type CrewOffice = 'tie' | 'blazer' | 'cardigan' | 'polo' | 'bow' | 'vneck' | 'tee'
export type CrewCasual =
  | 'hoodie'
  | 'zip'
  | 'varsity'
  | 'denim'
  | 'doublebreast'
  | 'shawl'
  | 'henley'
  | 'scoop'
  | 'overalls'
export type CrewOutfit = CrewOffice | CrewCasual
export type CrewVariant = 'women' | 'men'
/** Dyed colours; about one seed in eight draws one. */
export type CrewDye = 'teal' | 'violet' | 'coral' | 'rose' | 'navy'
export type CrewEyes = 'open' | 'happy' | 'wink' | 'side' | 'wide' | 'half'
export type CrewMouth = 'smile' | 'grin' | 'laugh' | 'o' | 'smirk' | 'buck' | 'calm'
export type CrewGlasses = 'none' | 'square' | 'round' | 'big'
export type CrewBeard = 'none' | 'stubble' | 'short' | 'moustache'
export type CrewBackdrop = 'white' | 'tint' | 'pop'
export type CrewHair =
  | 'bixie'
  | 'wavebob'
  | 'longcurl'
  | 'bob'
  | 'ponytail'
  | 'halfbob'
  | 'sidetail'
  | 'pixieflip'
  | 'swept'
  | 'crop'
  | 'surf'
  | 'slickback'
  | 'sidepart'
  | 'cowlick'
  | 'skater'
  | 'taperfro'
export type CrewOptions = {
  outfit?: CrewOutfit
  eyes?: CrewEyes
  mouth?: CrewMouth
  glasses?: CrewGlasses
  hair?: CrewHair
  /** Skin tone; the seed picks one when unset. */
  skin?: SkinName
  /** Natural or dyed hair colour; the seed picks one when unset. */
  haircolor?: HairName | CrewDye
  /** Never seeded on women, cuts women also wear, or grey or white hair; set it to have one anyway. */
  beard?: CrewBeard
  backdrop?: CrewBackdrop
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

const CAST: CastSpec = {
  key: 'cast-crew',
  cuts: {
    bixie: C8.bixie,
    wavebob: C8.wavebob,
    longcurl: C8.longcurl,
    halfbob: C8.halfbob,
    sidetail: C8.sidetail,
    pixieflip: C8.pixieflip,
    surf: C8.surf,
    slickback: C8.slickback,
    sidepart: C8.sidepart,
    cowlick: C8.cowlick,
    skater: C8.skater,
    taperfro: C8.taperfro,
  },
  w: ['bob', 'ponytail', 'halfbob', 'sidetail', 'pixieflip', 'bixie', 'wavebob', 'longcurl'],
  m: ['swept', 'crop', 'surf', 'slickback', 'sidepart', 'cowlick', 'skater', 'taperfro'],
  heads: ['egg', 'square', 'round', 'heart'],
  eyes: ['round'],
  brows: ['arch', 'flat'],
  outs: ['hoodie', 'zip', 'varsity', 'denim', 'doublebreast', 'shawl'],
  noses: ['line', 'button', 'wedge'],
}
export const CREW_VARIANTS: readonly CrewVariant[] = ['women', 'men']
const OFFICE: readonly CrewOffice[] = ['tie', 'blazer', 'cardigan', 'polo', 'bow', 'vneck', 'tee']
export const CREW_OUTFITS: readonly CrewOutfit[] = [...OFFICE, ...(CAST.outs as CrewCasual[])]
const DYE: Record<CrewDye | 'copper', readonly [number, number, number]> = {
  teal: [0.56, 0.1, 195],
  violet: [0.52, 0.15, 300],
  coral: [0.68, 0.16, 28],
  rose: [0.66, 0.16, 0],
  navy: [0.36, 0.08, 250],
  copper: [0.6, 0.15, 48],
}
export const CREW_DYES = Object.keys(DYE).filter((k) => k !== 'copper') as CrewDye[]
// Copper is also a natural colour, so asking for it gives the natural one; only a seed dyes it.
const DYE_DRAW = [...Array<'natural'>(42).fill('natural'), ...CREW_DYES, 'copper' as const]
export const CREW_EYES: readonly CrewEyes[] = ['open', 'happy', 'wink', 'side', 'wide', 'half']
export const CREW_MOUTHS: readonly CrewMouth[] = [
  'smile',
  'grin',
  'laugh',
  'o',
  'smirk',
  'buck',
  'calm',
]
export const CREW_GLASSES: readonly CrewGlasses[] = ['none', 'square', 'round', 'big']
export const CREW_BEARDS: readonly CrewBeard[] = ['none', 'stubble', 'short', 'moustache']
export const CREW_BACKDROPS: readonly CrewBackdrop[] = ['white', 'tint', 'pop']
export const CREW_HAIR = cutsOf(CAST) as readonly CrewHair[]
const IRIS: readonly (readonly [number, number, number])[] = [
  [0.42, 0.08, 55],
  [0.5, 0.09, 80],
  [0.55, 0.1, 145],
  [0.58, 0.1, 240],
  [0.55, 0.03, 250],
]
const CLOTH: readonly (readonly [number, number, number])[] = [
  [0.88, 0.07, 95],
  [0.5, 0.16, 300],
  [0.86, 0.06, 210],
  [0.58, 0.19, 25],
  [0.3, 0.02, 260],
  [0.42, 0.15, 265],
  [0.82, 0.15, 125],
  [0.6, 0.2, 350],
  [0.9, 0.04, 80],
  [0.68, 0.16, 45],
  [0.7, 0.15, 150],
]
const BODY = 'M14 104C14 88 24 80 38 77Q50 82 62 77C76 80 86 88 86 104Z'
const TIE = 'M48 81.4H52L53.6 85.4L52.6 100L50 103L47.4 100L46.4 85.4Z'

/** The seeded value from `pool` (always drawn), or `asked` when `all` has it. */
const pick2 = <T extends string>(
  g: { pick<U>(items: readonly U[]): U },
  asked: unknown,
  pool: readonly T[],
  all: readonly T[],
): T => {
  const drawn = g.pick(pool)
  return all.includes(asked as T) ? (asked as T) : drawn
}

/** Glossy outlined cartoon busts in office or casual clothes: big eyes, heavy brows, real haircuts. */
export const crew: Style<CrewOptions> = {
  name: 'crew',
  defaults: { shape: 'circle' },
  options: {
    outfit: CREW_OUTFITS,
    eyes: CREW_EYES,
    mouth: CREW_MOUTHS,
    glasses: CREW_GLASSES,
    hair: CREW_HAIR,
    skin: SKIN_OPTION,
    haircolor: [...HAIR_NAMES, ...CREW_DYES],
    beard: CREW_BEARDS,
    backdrop: CREW_BACKDROPS,
    palette: PRESETS.people,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('crew')
    const h = hueOf(rng)
    const sk = skinOf(rng, opts.skin)
    const asked = opts.haircolor as string
    const nat = seedHair(g, asked)
    // The bust still draws the seed's variant; the cast draws the cut, head, nose and casual clothes.
    const P = bustParts(g, { variant: undefined } as BustOptions, nat)
    const men = P.variant === 'men'
    const C = cast8(
      rng,
      CAST,
      opts,
      { mouth: MOUTH8, outfit: OUTFIT8, beard: BEARD8 },
      men,
      nat.grey,
    )
    // One seed in eight has dyed hair.
    const dyeDrawn = rng.fork('crew-dye').pick(DYE_DRAW)
    const dye = (CREW_DYES as string[]).includes(asked)
      ? (asked as CrewDye)
      : HAIR_NAMES.includes(asked as HairName)
        ? 'natural'
        : dyeDrawn
    const D = dye === 'natural' ? undefined : DYE[dye]
    const t = D
      ? {
          ...nat,
          l: D[0],
          c: D[1],
          h: D[2],
          b: lch(...D),
          s: lch(D[0] - 0.13, D[1], D[2] - 8),
          hi: lch(Math.min(0.95, D[0] + 0.14), D[1] * 0.85, D[2] + 10),
        }
      : nat
    const office = pick2(
      g,
      opts.outfit,
      men
        ? ['tie', 'tie', 'blazer', 'cardigan', 'polo', 'vneck']
        : ['blazer', 'cardigan', 'bow', 'tee', 'vneck', 'polo'],
      OFFICE,
    )
    // The cast's casual outfit, unless an office one was asked for.
    const casual =
      !OFFICE.includes(opts.outfit as CrewOffice) &&
      (opts.outfit === C.out || rng.fork('crew-wear').next() < 0.6)
    const outfit = casual ? (C.out as Outfit8 & CrewCasual) : office
    const eyes = pick2(
      g,
      opts.eyes,
      ['open', 'open', 'open', 'happy', 'wink', 'side', 'wide', 'half'],
      CREW_EYES,
    )
    const mouth = pk(g, opts.mouth, CREW_MOUTHS)
    const glasses = pick2(
      g,
      opts.glasses,
      ['none', 'none', 'none', 'none', 'none', 'square', 'round', 'big'],
      CREW_GLASSES,
    )
    // White is never seeded: it vanishes on a white page. Asking still gives it.
    const backdrop = pick2(g, opts.backdrop, ['tint', 'pop'], CREW_BACKDROPS)
    let beard = pick2(g, opts.beard, ['none', 'none', 'stubble', 'short', 'moustache'], CREW_BEARDS)
    // Respect: no seeded beard on women, cuts women also wear, or the seed's own grey, white or dyed
    // hair; a set haircolor keeps the seed's beard.
    if (
      (nat.grey || dyeDrawn !== 'natural' || !men || noBeard(CAST, C.hair)) &&
      !CREW_BEARDS.includes(opts.beard as CrewBeard)
    )
      beard = 'none'
    const c1 = g.int(0, CLOTH.length - 1)
    const c2 = (c1 + g.int(2, 6)) % CLOTH.length
    const iris = lch(...IRIS[g.int(0, 4)]!)
    const tie = g.pick(['stripe', 'dots', 'plain', 'check'] as const)
    const blush = g.next() < 0.5
    const K = lch(0.27, 0.05, 40)
    const KS = `stroke="${K}" stroke-width="1.3" stroke-linejoin="round"`
    const W = '#fff'
    const [L1, C1, H1] = CLOTH[c1]!
    const [L2, C2, H2] = CLOTH[c2]!
    const cloth = lch(L1, C1, H1)
    const clothS = lch(L1 - 0.1, C1, H1)
    const acc = lch(L2, C2, H2)
    const accS = lch(L2 - 0.12, C2, H2)
    const shirt = lch(0.96, 0.015, H2)
    const bg = { white: '#ffffff', tint: lch(0.9, 0.05, h), pop: lch(0.82, 0.1, h) }[backdrop]
    const O = (d: string, f: string, x = '') => p(d, f, KS + ' ' + x)
    const defs: string[] = []
    let s = ''
    if (C.hb) s += O(C.hb, t.s)
    s += O('M43 62H57V80Q50 84 43 80Z', sk.s)
    const tieF = () => {
      const x =
        tie === 'stripe'
          ? ln('M46 88L54 84M46 93L54 89M46 98L54 94M46 103L54 99', accS, 1.4)
          : tie === 'dots'
            ? [
                [49, 88],
                [51.4, 92],
                [49, 96],
                [51, 99.6],
              ]
                .map(([a, b]) => ci(a!, b!, 0.8, W))
                .join('')
            : tie === 'check'
              ? ln('M46 89H54M46 94H54M46 99H54M50 84V103', accS, 0.9, 'opacity=".7"')
              : ''
      if (!defs.length) defs.push(`<clipPath id="${id('ti')}"><path d="${TIE}"/></clipPath>`)
      return (
        O(TIE, acc) +
        `<g clip-path="url(#${id('ti')})">${x}</g>` +
        O('M47.6 79.6H52.4L52 82.6H48Z', accS)
      )
    }
    if (casual)
      s += O(BODY, cloth) + (C.OUT.over ? O(C.OUT.over, acc) : '') + ln(C.OUT.line, K, 1.1)
    if (outfit === 'tie')
      s +=
        O(BODY, shirt) +
        O('M40 77L46.4 87L50 80.6L53.6 87L60 77Q50 81 40 77Z', shirt) +
        tieF() +
        ln('M30 104V92M70 104V92', lch(0.82, 0.02, H2), 1)
    if (outfit === 'blazer')
      s +=
        O(BODY, cloth) +
        O('M41 77L50 101L59 77Q50 81 41 77Z', shirt) +
        (men ? tieF() : ci(50, 84, 1.4, acc)) +
        O('M41 77L45.6 91L42.6 94L50 104L36 81Z', clothS) +
        O('M59 77L54.4 91L57.4 94L50 104L64 81Z', clothS) +
        ci(56, 100, 1.2, K)
    if (outfit === 'cardigan')
      s +=
        O(BODY, cloth) +
        O('M41.5 77L50 97L58.5 77Q50 81 41.5 77Z', acc) +
        O('M42 77.6L46 84L50 80.6L54 84L58 77.6Q50 81 42 77.6Z', shirt) +
        ln('M41.5 77L50 97L58.5 77', clothS, 2.6) +
        ci(50, 99.8, 1.2, clothS) +
        ci(52.6, 92, 1, clothS)
    if (outfit === 'polo')
      s +=
        O(BODY, cloth) +
        O(
          'M41 76.4L45.6 85L50 80L54.4 85L59 76.4Q50 80.4 41 76.4Z',
          lch(Math.min(0.95, L1 + 0.1), C1 * 0.7, H1),
        ) +
        ln('M50 80V90', clothS, 1.1) +
        ci(50, 84, 0.9, K) +
        ci(50, 88, 0.9, K)
    if (outfit === 'bow')
      s +=
        O(BODY, cloth) +
        O('M42 77.6Q50 82 58 77.6L57 81Q50 84.4 43 81Z', shirt) +
        O('M50 82.4L43.6 79L44 86ZM50 82.4L56.4 79L56 86Z', acc) +
        O('M49.4 83L46.6 92M50.6 83L53.4 92', 'none') +
        ci(50, 82.6, 1.6, accS)
    if (outfit === 'vneck')
      s +=
        O(BODY, cloth) +
        O('M42 77.6L50 90L58 77.6Q50 81 42 77.6Z', shirt) +
        O('M42.6 77.8L46.4 84.4L50 81L53.6 84.4L57.4 77.8Z', shirt) +
        ln('M41.4 77.4L50 91.6L58.6 77.4', acc, 2.4)
    if (outfit === 'tee') {
      s += O(BODY, cloth)
      let d = ''
      for (let i = 0; i < 9; i++) {
        const x = 41 + i * 2.25
        d += `M${f1(x)} ${f1(78.4 + Math.sin((i / 8) * Math.PI) * 3.6)}a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0`
      }
      s += p(d, acc)
    }
    s +=
      ln('M22 92Q25 85 32 82.4', W, 2, 'opacity=".55"') +
      ln('M71 84Q76 86 78.6 92', W, 1.6, 'opacity=".4"')
    s += [33.2, 66.8]
      .map(
        (x) =>
          ell(x, 48, 3.4, 5, sk.b, KS) +
          ln(
            `M${f1(x + (x < 50 ? 0.6 : -0.6))} 46.4Q${f1(x + (x < 50 ? -1.4 : 1.4))} 48.6 ${f1(x + (x < 50 ? 0.4 : -0.4))} 51`,
            sk.s,
            1,
          ),
      )
      .join('')
    s += O(C.head, sk.b)
    if (blush)
      s +=
        ell(39, 55, 3.6, 2, sk.blush, 'opacity=".7"') +
        ell(61, 55, 3.6, 2, sk.blush, 'opacity=".7"')
    if (C.hx) s += p(C.hx, t.b)
    // The beard is a shade of the hair, dyed or natural.
    const bc = hairShade(t, sk)
    if (beard === 'short')
      s += O(
        'M35 52C36 62 42 70 50 70C58 70 64 62 65 52C63 58 59 59 56 58.4Q50 57 44 58.4C41 59 37 58 35 52ZM44 59.6Q50 66 56 59.6Q50 64 44 59.6Z',
        bc,
        'fill-rule="evenodd"',
      )
    if (beard === 'stubble')
      s += p(
        'M36 55C38 63 43 69 50 69C57 69 62 63 64 55C62 61 58 66 50 66.4C42 66 38 61 36 55Z',
        bc,
        'opacity=".5"',
      )
    if (C.hf) s += O(C.hf, t.b)
    if (C.hl) s += ln(C.hl, t.hi, 0.9, 'opacity=".7"')
    if (C.ht) s += O(C.ht, t.b)
    if (C.ha) s += O(C.ha, acc)
    // Brows stay natural under dyed hair.
    const bk = hairShade(nat, sk)
    const lift = eyes === 'wide' ? -1.4 : 0
    s +=
      ln(`M37.4 ${f1(41.2 + lift)}Q42.4 ${f1(38.2 + lift)} 47 ${f1(40.4 + lift)}`, bk, 1.9) +
      ln(
        eyes === 'wink' || eyes === 'side'
          ? 'M53 39.2Q57.6 36.2 62.6 39.4'
          : `M53 ${f1(40.4 + lift)}Q57.6 ${f1(38.2 + lift)} 62.6 ${f1(41.2 + lift)}`,
        bk,
        1.9,
      )
    const eye = (x: number, k: CrewEyes) => {
      const lx = k === 'side' ? 1.5 : 0
      const R = k === 'wide' ? [5.2, 5.8, 2.3] : [4.6, 5.2, 3]
      if (k === 'happy') return ln(`M${f1(x - 4.6)} 49.4Q${x} 43.6 ${f1(x + 4.6)} 49.4`, K, 1.6)
      let e =
        ell(x, 48, R[0]!, R[1]!, W, `stroke="${K}" stroke-width=".9"`) +
        ci(x + lx, 48.8, R[2]!, iris) +
        ci(x + lx, 48.8, R[2]! * 0.5, '#1d1714') +
        ci(x + lx - 1, 47.4, R[2]! * 0.32, W) +
        ci(x + lx + 1, 50, R[2]! * 0.16, W)
      if (k === 'half')
        e += p(
          `M${f1(x - 4.9)} 48.2A4.9 5.4 0 0 1 ${f1(x + 4.9)} 48.2Z`,
          sk.s,
          `stroke="${K}" stroke-width=".9"`,
        )
      return (
        e +
        ln(`M${f1(x - 4.9)} 46.6Q${x} ${k === 'wide' ? 41.2 : 42.2} ${f1(x + 4.9)} 46.6`, K, 1.3)
      )
    }
    // Eyes shrink behind lenses so they do not look startled.
    const lens = (x: number, e: string) =>
      glasses === 'none'
        ? e
        : `<g transform="translate(${x} 48) scale(.85) translate(${-x} -48)">${e}</g>`
    s += lens(42.6, eye(42.6, eyes === 'wink' ? 'happy' : eyes)) + lens(57.4, eye(57.4, eyes))
    s += ln(C.nose, sk.line, 1.1)
    if (beard === 'moustache')
      s += O(
        'M42.6 59.4Q46 56 50 58Q54 56 57.4 59.4Q55.6 61.8 52 60.6Q50 60 48 60.6Q44.4 61.8 42.6 59.4Z',
        bc,
      )
    const TG = lch(0.66, 0.15, 15)
    const MK = `stroke="${K}" stroke-width=".9" stroke-linejoin="round"`
    s += {
      smile: () => ln('M44.4 61.2Q50 66 55.6 61.2', sk.line, 1.3),
      calm: () => ln('M46 62.6Q50 63.6 54 62.6', sk.line, 1.2),
      smirk: () => ln('M45 62.8Q51 64.2 56 59.8', sk.line, 1.3),
      grin: () =>
        p('M43.6 60.6Q50 62.2 56.4 60.6Q55.6 67.6 50 67.6Q44.4 67.6 43.6 60.6Z', sk.mouth, MK) +
        p('M44.5 61.3Q50 62.8 55.5 61.3L55.1 63Q50 64.4 44.9 63Z', W) +
        ell(50, 65.8, 3, 1.2, TG),
      laugh: () =>
        p('M42.6 60Q50 62 57.4 60Q56.6 70 50 70Q43.4 70 42.6 60Z', sk.mouth, MK) +
        p('M43.5 60.8Q50 62.6 56.5 60.8L56 62.8Q50 64.4 44 62.8Z', W) +
        ell(50, 67.6, 3.8, 1.7, TG),
      o: () => ell(50, 63.4, 2.4, 3, sk.mouth, MK),
      buck: () =>
        p('M44.6 60.6Q50 62 55.4 60.6Q54.6 66.6 50 66.6Q45.4 66.6 44.6 60.6Z', sk.mouth, MK) +
        p('M47.6 61.3H49.8V64.6H47.6ZM50.2 61.3H52.4V64.6H50.2Z', W),
    }[mouth]()
    if (glasses !== 'none') {
      const big = glasses === 'big'
      const GL = `stroke="${K}" stroke-width="${big ? 1.8 : 1.3}" fill="${W}" fill-opacity=".22"`
      s +=
        glasses === 'round'
          ? [42.6, 57.4].map((x) => `<circle cx="${x}" cy="48" r="5.8" ${GL}/>`).join('')
          : [42.6, 57.4]
              .map(
                (x) =>
                  `<path d="${rr(f1(x - (big ? 7 : 6)), big ? 41.8 : 43, big ? 14 : 12, big ? 12 : 10, big ? 3.4 : 2.4)}" ${GL}/>`,
              )
              .join('')
      s +=
        ln('M48.4 47.4Q50 46.2 51.6 47.4', K, 1.2) +
        ln('M39 45.4L41.6 43.4M54 45.4L56.6 43.4', W, 1, 'opacity=".8"')
    }
    const picks = {
      variant: P.variant,
      hair: C.hair,
      outfit,
      eyes,
      mouth,
      glasses,
      beard,
      backdrop,
      skin: sk.i,
    }
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      bg,
      defs,
      `<g transform="translate(0 -4)">${s}</g>`,
      picks,
      [...keepOf(sk, t), bc],
      'circle',
    )
  },
}
