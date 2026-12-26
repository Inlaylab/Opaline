import type { Rendered, Style } from '../create.ts'
import { BU, BUST_MOUTHS, BUST_OUTFITS, bustParts, type BustOptions } from '../parts/bust.ts'
import { BEARD8, cast8, cutsOf, frame8, type Beard8, type CastSpec } from '../parts/bust8.ts'
import * as C8 from '../parts/cuts8.ts'
import {
  ci,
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
  SHAPE_NAMES,
  skinOf,
  SKIN_OPTION,
  type SkinName,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type HalftoneScheme = 'blue+orange' | 'teal+pink' | 'purple+yellow' | 'green+red'
export type HalftoneBackdrop = 'sun' | 'arch' | 'stripes' | 'dots'
export type HalftoneVariant = 'women' | 'men'
export type HalftoneHair =
  | 'asymbob'
  | 'longlayers'
  | 'coilcrop'
  | 'halfup'
  | 'long'
  | 'afro'
  | 'blunt'
  | 'curtainbob'
  | 'braids'
  | 'quiff'
  | 'hightop'
  | 'locs'
  | 'fauxhawk'
  | 'bowl'
  | 'caesar'
  | 'slantfade'
  | 'buzzline'
  | 'curlfringe'
export type HalftoneOutfit =
  | 'colour'
  | 'zip'
  | 'scoop'
  | 'boat'
  | 'varsity'
  | 'bibcollar'
  | 'hoodie'
  | 'henley'
  | 'overalls'
  | 'blazer'
  | 'crew'
  | 'turtle'
  | 'shirt'
export type HalftoneMouth =
  'beam' | 'flat' | 'laugh' | 'smile' | 'lopsided' | 'dimple' | 'grin' | 'smirk' | 'calm'
export type HalftoneBeard = Beard8 | 'short'
export type HalftoneOptions = Pick<BustOptions, 'glasses'> & {
  hair?: HalftoneHair
  outfit?: HalftoneOutfit
  mouth?: HalftoneMouth
  /** Never seeded on women, cuts women also wear, or grey or white hair; set it to have one anyway. */
  beard?: HalftoneBeard
  /** Skin tone; the seed picks one when unset. */
  skin?: SkinName
  /** The two inks. */
  scheme?: HalftoneScheme
  backdrop?: HalftoneBackdrop
  palette?: PaletteName
  /** Default `square`. */
  shape?: PersonaShape
}

const INKS: Record<HalftoneScheme, readonly (readonly [number, number, number])[]> = {
  'blue+orange': [
    [0.45, 0.17, 262],
    [0.72, 0.17, 48],
  ],
  'teal+pink': [
    [0.5, 0.1, 200],
    [0.7, 0.18, 358],
  ],
  'purple+yellow': [
    [0.42, 0.16, 300],
    [0.86, 0.16, 95],
  ],
  'green+red': [
    [0.5, 0.13, 160],
    [0.62, 0.2, 25],
  ],
}
export const HALFTONE_SCHEMES = Object.keys(INKS) as HalftoneScheme[]
export const HALFTONE_BACKDROPS: readonly HalftoneBackdrop[] = ['sun', 'arch', 'stripes', 'dots']
const CAST: CastSpec = {
  key: 'cast-riso',
  cuts: {
    asymbob: C8.asymbob,
    longlayers: C8.longlayers,
    coilcrop: C8.coilcrop,
    halfup: C8.halfup,
    blunt: C8.blunt,
    curtainbob: C8.curtainbob,
    fauxhawk: C8.fauxhawk,
    bowl: C8.bowl,
    caesar: C8.caesar,
    slantfade: C8.slantfade,
    buzzline: C8.buzzline,
    curlfringe: C8.curlfringe,
  },
  w: [
    'long',
    'afro',
    'blunt',
    'curtainbob',
    'braids',
    'asymbob',
    'longlayers',
    'coilcrop',
    'halfup',
  ],
  m: [
    'quiff',
    'hightop',
    'locs',
    'fauxhawk',
    'bowl',
    'caesar',
    'slantfade',
    'buzzline',
    'curlfringe',
  ],
  heads: ['square', 'soft', 'round', 'heart'],
  eyes: ['cat', 'tall', 'narrow'],
  // Soft brows only: a flat brow over dot eyes reads stern.
  brows: ['arch', 'soft'],
  mouths: ['beam', 'flat', 'laugh', 'smile', 'lopsided'],
  outs: ['colour', 'zip', 'scoop', 'boat', 'varsity', 'bibcollar'],
  noses: ['wedge', 'wide', 'line'],
}
const uniq = <T>(...l: (readonly T[])[]): T[] => [...new Set(l.flat())]
export const HALFTONE_VARIANTS: readonly HalftoneVariant[] = ['women', 'men']
export const HALFTONE_HAIR = cutsOf(CAST) as readonly HalftoneHair[]
export const HALFTONE_OUTFITS = uniq<string>(CAST.outs, BUST_OUTFITS) as readonly HalftoneOutfit[]
export const HALFTONE_MOUTHS = uniq<string>(CAST.mouths!, BUST_MOUTHS) as readonly HalftoneMouth[]
export const HALFTONE_BEARDS: readonly HalftoneBeard[] = [...BEARD8, 'short']
const BIG = 'M-20 -20H120V120H-20Z'

/** Two inks printed a hair off register, halftone dots and paper grain; skin is its own dot density. */
export const halftone: Style<HalftoneOptions> = {
  name: 'halftone',
  defaults: { shape: 'square' },
  options: {
    hair: HALFTONE_HAIR,
    outfit: HALFTONE_OUTFITS,
    mouth: HALFTONE_MOUTHS,
    glasses: ['none', 'round', 'square'],
    beard: HALFTONE_BEARDS,
    skin: SKIN_OPTION,
    scheme: HALFTONE_SCHEMES,
    backdrop: HALFTONE_BACKDROPS,
    palette: PRESETS.people.filter((p) => p !== 'pastel'),
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('riso')
    const sk = skinOf(rng, opts.skin)
    const t = hairOf(g, undefined)
    // The bust still draws the seed's variant and glasses; the cast draws the rest.
    const P = bustParts(g, { variant: undefined, glasses: opts.glasses } as BustOptions, t)
    const C = cast8(
      rng,
      CAST,
      opts,
      { mouth: HALFTONE_MOUTHS, outfit: HALFTONE_OUTFITS, beard: HALFTONE_BEARDS },
      P.variant === 'men',
      t.grey,
    )
    const scheme = pk(g, opts.scheme, HALFTONE_SCHEMES)
    const backdrop = pk(g, opts.backdrop, HALFTONE_BACKDROPS)
    const [A, B] = INKS[scheme].map((c) => lch(...c)) as [string, string]
    const paper = lch(0.955, 0.025, 88)
    const skinInk = lch(0.58, 0.11, 45)
    // Core has more skin tones than the lab's six, so dot size and tint follow lightness instead of index.
    const k = Math.min(5.6, Math.max(0, (0.93 - sk.l) / 0.108))
    // Two decimals: at one, sand and honey round to the same dots and tint.
    const f2 = (n: number) => Math.round(n * 100) / 100
    const dotR = f2(0.42 + k * 0.2)
    const mis = [g.float(0.6, 1.2), g.float(-0.9, -0.4)] as const
    g.int(1, 99) // the lab's grain seed, kept so later draws stay in place
    const U = (n: string) => `url(#${id(n)})`
    const shift = `transform="translate(${f1(-mis[0])} ${f1(-mis[1])})"`
    const defs = [
      `<pattern id="${id('sk')}" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="1.5" cy="1.5" r="${dotR}" fill="${skinInk}"/></pattern>`,
      `<pattern id="${id('b')}" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx="1.7" cy="1.7" r="1" fill="${B}"/></pattern>`,
      `<pattern id="${id('a')}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="1.3" cy="1.3" r=".7" fill="${A}"/></pattern>`,
      // The lab's mask (hair behind, minus head and neck) as two nested inverse clips.
      `<clipPath id="${id('mh')}"><path clip-rule="evenodd" d="${BIG}${C.head}" ${shift}/></clipPath>`,
      `<clipPath id="${id('mn')}"><path clip-rule="evenodd" d="${BIG}${BU.neck}" ${shift}/></clipPath>`,
      `<clipPath id="${id('hd')}"><path d="${C.head}"/></clipPath>`,
      `<clipPath id="${id('hr')}"><path d="${C.hb}${C.hf}"/></clipPath>`,
    ]
    const back = {
      sun: ci(50, 46, 34, U('b')) + ci(50, 46, 34, 'none', `stroke="${B}" stroke-width="1.2"`),
      arch: p('M18 104V44A32 32 0 0 1 82 44V104Z', U('b')),
      stripes: Array.from(
        { length: 9 },
        (_, i) => `<rect x="0" y="${i * 12}" width="100" height="5" fill="${B}" opacity=".55"/>`,
      ).join(''),
      dots: `<rect width="100" height="100" fill="${U('b')}" opacity=".8"/>`,
    }[backdrop]
    // Ink B: clothes and soft areas.
    const tint = f2(k < 2 ? k * 0.1 : 0.2 + (k - 2) * 0.153)
    const SKF = (d: string) => p(d, skinInk, `opacity="${tint}"`) + p(d, U('sk'))
    // The front of the face is a flat tint as dark as tint plus dots; dots stay in its shadow side and under the jaw.
    const flat = f2(Math.min(1, +tint + ((Math.PI * (+dotR) ** 2) / 9) * (1 - +tint)))
    const face =
      // Paper under the skin, so the backdrop never shows through the face.
      p(C.head + BU.neck, paper) +
      p(C.head, skinInk, `opacity="${flat}"`) +
      `<g clip-path="${U('hd')}">${p('M58 22C66 36 66 56 56 76H72V22ZM34 62Q50 78 66 62V78H34Z', U('sk'))}</g>`
    let LB =
      back +
      p(C.OUT.base, B) +
      (C.OUT.over ? p(C.OUT.over, B) : '') +
      face +
      SKF(BU.neck) +
      SKF('M30.4 48a3 5 0 1 0 6 0a3 5 0 1 0-6 0ZM63.6 48a3 5 0 1 0 6 0a3 5 0 1 0-6 0Z')
    LB += ell(41, 56, 3.4, 2, B, 'opacity=".55"') + ell(59, 56, 3.4, 2, B, 'opacity=".55"')
    // Ink A: hair, lines, features; printed a hair off register.
    let LA =
      (C.hb ? `<g clip-path="${U('mh')}"><g clip-path="${U('mn')}">${p(C.hb, A)}</g></g>` : '') +
      // The head line goes under the hair, so no bald crown shows through it.
      ln(C.head, A, 0.9) +
      (C.hf ? p(C.hf, A) : '') +
      // The neck line stops at the jaw, so it never crosses the chin.
      `<g clip-path="${U('mh')}">${ln(BU.neck.replace('Z', ''), A, 0.8)}</g>` +
      ln(C.OUT.line, A, 0.9) +
      ln(C.OUT.base, A, 0.9)
    if (C.hx) LA += p(C.hx, U('a'))
    // Full beards print as an ink dot screen, never a solid block, so they stay soft; the small ones
    // get a tint under the dots, or they vanish at 64px.
    if (['goatee', 'moustache', 'circle', 'curled'].includes(C.beard))
      LA += p(C.beardD, A, 'fill-rule="evenodd" opacity=".8"')
    if (C.beardD) LA += p(C.beardD, U('a'), 'fill-rule="evenodd"')
    // Paper strands and a nicked edge, so every cut reads as hair, never a helmet or a cloth.
    if (C.hb || C.hf)
      LA += `<g clip-path="${U('hr')}">${ln(
        'M44 21Q37 30 35.6 42M50 21Q45 30 43.6 37M56 21Q63 30 64.4 42M47 20Q40 30 39.6 40M53 20Q60 30 60.4 40M40 25Q33 36 33.4 52M60 25Q67 36 66.6 52M33 52Q31 64 28 78M67 52Q69 64 72 78M30 40Q27 56 24 74M70 40Q73 56 76 74M36 30Q30 44 29 60M64 30Q70 44 71 60',
        paper,
        0.6,
        'opacity=".75"',
      )}</g>`
    LA +=
      (C.hl ? ln(C.hl, paper, 0.8) : '') +
      (C.ht ? p(C.ht, A) : '') +
      // An open mouth shows paper, like a printed smile, not a dark hole.
      p(C.M[1], paper) +
      // Friendly eyes: a round ink dot with a paper catchlight, the comic-strip way.
      C.iris.map(([x, y]) => ci(x, y, 1.75, A) + ci(x + 0.6, y - 0.6, 0.55, paper)).join('') +
      ln(C.brows, A, 1.3) +
      ln(C.nose, A, 0.9) +
      ln(C.M[0], A, 1.1)
    if (P.gl !== 'none')
      LA +=
        P.gl === 'round'
          ? ln(
              'M39 47.4A4.6 4.6 0 1 1 48.2 47.4A4.6 4.6 0 1 1 39 47.4ZM51.8 47.4A4.6 4.6 0 1 1 61 47.4A4.6 4.6 0 1 1 51.8 47.4Z',
              A,
              1,
            )
          : ln(rr(38.6, 43.6, 9.8, 7.4, 2) + rr(51.6, 43.6, 9.8, 7.4, 2), A, 1)
    // Paper grain (the lab's noise filter): sparse seeded specks from their own fork.
    const gr = rng.fork('riso-grain')
    let grain = ''
    for (let i = 0; i < 110; i++) {
      const x = gr.float(-6, 106),
        y = gr.float(-10, 106)
      // No specks on the front of the face.
      if (((x - 50) / 17) ** 2 + ((y - 50) / 22) ** 2 > 1) grain += `M${f1(x)} ${f1(y)}h.01`
    }
    // Multiply blending becomes a slightly see-through top ink.
    const body =
      `<g>${LB}</g><g opacity=".92" transform="translate(${f1(mis[0])} ${f1(mis[1])})">${LA}</g>` +
      ln(grain, lch(0.3, 0.03, 60), 0.7, 'opacity=".35"')
    const picks = {
      variant: P.variant,
      hair: C.hair,
      outfit: C.out,
      mouth: C.mouth,
      glasses: P.gl,
      beard: C.beard,
      scheme,
      backdrop,
      skin: sk.i,
    }
    return framed(
      id,
      shapeOf(opts.shape, 'square'),
      paper,
      defs,
      `<g transform="${frame8(C, 1.16)}">${body}</g>`,
      picks,
      keepOf(sk, t),
      'square',
    )
  },
}
