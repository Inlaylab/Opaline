import type { Rendered, Style } from '../create.ts'
import { luminance as lum } from '../color.ts'
import { escapeXml } from '../svg.ts'
import {
  ci,
  ell,
  f1,
  framed,
  fur,
  lch,
  ln,
  mir,
  mixHex as mix,
  p,
  rr,
  shapeOf,
  SHAPE_NAMES,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'
import { FONT } from './initials.ts'

export type PawsSpecies = 'cat' | 'dog' | 'rabbit'
export type PawsCoat =
  | 'ginger'
  | 'silver'
  | 'brown'
  | 'tuxedo'
  | 'black'
  | 'white'
  | 'calico'
  | 'point'
  | 'blue'
  | 'tortie'
  | 'golden'
  | 'chocolate'
  | 'cream'
  | 'tan'
  | 'bicolour'
  | 'husky'
  | 'spotted'
  | 'fawn'
  | 'merle'
  | 'agouti'
  | 'grey'
  | 'saddle'
  | 'tawny'
export type PawsEars =
  'upright' | 'folded' | 'tufted' | 'floppy' | 'button' | 'long' | 'curly' | 'up' | 'lop'
export type PawsFur = 'short' | 'long'
export type PawsWear = 'collar' | 'bandana' | 'bow' | 'none'
export type PawsOptions = {
  species?: PawsSpecies
  /** Any coat draws on any animal, in its closest pattern. */
  coat?: PawsCoat
  /** Ears from another animal become this animal's closest ears. */
  ears?: PawsEars
  fur?: PawsFur
  wear?: PawsWear
  /** A letter for the collar tag: the first character is stamped on it. */
  text?: string
  palette?: PaletteName
  shape?: Shape | 'none'
}

/** Base, dark, light and the coat's pattern. */
type Coat = readonly [string, string, string, string]
const COAT: Record<PawsSpecies, Partial<Record<PawsCoat, Coat>>> = {
  cat: {
    ginger: ['#dd8f4a', '#b0622a', '#f6d9b4', 'tabby'],
    silver: ['#a9adb3', '#5f656e', '#e9ebee', 'tabby'],
    brown: ['#a98863', '#5a4230', '#e0c9a8', 'tabby'],
    tuxedo: ['#2b2a30', '#1b1a1f', '#f7f4ee', 'tuxedo'],
    black: ['#302e35', '#1e1d22', '#46434d', 'solid'],
    white: ['#f5f1ea', '#d9d1c6', '#ffffff', 'solid'],
    calico: ['#f6f1e8', '#35313a', '#dc8c47', 'patches'],
    point: ['#efe3d0', '#5b4439', '#fbf4e8', 'point'],
    blue: ['#7f8896', '#5f6775', '#9aa3b0', 'solid'],
    tortie: ['#37302f', '#241f20', '#c0713a', 'patches'],
  },
  dog: {
    golden: ['#dba55c', '#b27a38', '#f0cf97', 'solid'],
    black: ['#33323a', '#212026', '#4b4955', 'solid'],
    chocolate: ['#6f4a35', '#4f3224', '#8d6349', 'solid'],
    cream: ['#ecd9b8', '#cfb68d', '#f9eed8', 'solid'],
    tan: ['#35313a', '#232027', '#c67f45', 'points'],
    bicolour: ['#f6f1e7', '#8b5a3a', '#ffffff', 'eyepatch'],
    husky: ['#7b828e', '#4d535e', '#fbf9f4', 'mask'],
    spotted: ['#f7f4ee', '#2f2d33', '#ffffff', 'spots'],
    fawn: ['#d6ad7c', '#3b3230', '#e8c89d', 'muzzle'],
    merle: ['#a3a9b5', '#4e5460', '#f5f2ec', 'merle'],
  },
  rabbit: {
    white: ['#f7f2ec', '#ddd2c8', '#ffffff', 'solid'],
    agouti: ['#a78663', '#7c5f43', '#dcc6a7', 'solid'],
    grey: ['#949aa4', '#6f757f', '#c9cdd4', 'solid'],
    saddle: ['#3f3b42', '#29262c', '#faf6ef', 'blaze'],
    tawny: ['#cf9862', '#a67142', '#efd3ae', 'blaze'],
  },
}
/** A coat from another animal keeps its colours and takes this animal's closest pattern. */
const BORROW: Record<PawsSpecies, Partial<Record<PawsCoat, string>>> = {
  cat: {
    golden: 'solid',
    chocolate: 'solid',
    cream: 'solid',
    tan: 'tuxedo',
    bicolour: 'patches',
    husky: 'tuxedo',
    spotted: 'patches',
    fawn: 'point',
    merle: 'patches',
    agouti: 'tabby',
    grey: 'solid',
    saddle: 'tuxedo',
    tawny: 'tabby',
  },
  dog: {
    ginger: 'solid',
    silver: 'solid',
    brown: 'solid',
    tuxedo: 'mask',
    white: 'solid',
    calico: 'spots',
    point: 'muzzle',
    blue: 'solid',
    tortie: 'points',
    agouti: 'solid',
    grey: 'solid',
    saddle: 'mask',
    tawny: 'solid',
  },
  rabbit: {
    ginger: 'solid',
    silver: 'solid',
    brown: 'solid',
    tuxedo: 'blaze',
    black: 'solid',
    calico: 'blaze',
    point: 'solid',
    blue: 'solid',
    tortie: 'blaze',
    golden: 'solid',
    chocolate: 'solid',
    cream: 'solid',
    tan: 'blaze',
    bicolour: 'blaze',
    husky: 'blaze',
    spotted: 'blaze',
    fawn: 'solid',
    merle: 'solid',
  },
}
/** The coat as this animal draws it: its own, or a borrowed one. */
const coatOf = (sp: PawsSpecies, ck: PawsCoat): Coat => {
  const own = COAT[sp][ck]
  if (own) return own
  const [b, d, l] = Object.values(COAT)
    .map((c) => c[ck])
    .find(Boolean)!
  return [b, d, l, BORROW[sp][ck] ?? 'solid']
}
/** Ears from another animal become this animal's closest ears. */
const EAR_LIKE: Record<PawsSpecies, Partial<Record<PawsEars, PawsEars>>> = {
  cat: {
    floppy: 'folded',
    button: 'folded',
    long: 'folded',
    curly: 'folded',
    lop: 'folded',
    up: 'upright',
  },
  dog: { folded: 'button', tufted: 'upright', up: 'upright', lop: 'long' },
  rabbit: {
    upright: 'up',
    tufted: 'up',
    folded: 'lop',
    floppy: 'lop',
    button: 'lop',
    long: 'lop',
    curly: 'lop',
  },
}
const EARS: Record<PawsSpecies, readonly PawsEars[]> = {
  cat: ['upright', 'folded', 'tufted'],
  dog: ['floppy', 'upright', 'button', 'long', 'curly'],
  rabbit: ['up', 'lop'],
}
const EYE: Record<PawsSpecies, readonly string[]> = {
  cat: ['#8fb04a', '#d9a531', '#5f9fc4', '#6fae8f'],
  dog: ['#5a3a24', '#3b2a20', '#7a4e2a', '#6aa3c8'],
  rabbit: ['#3a2a24', '#4a3027'],
}
/** Hue, lightness, chroma. */
export type HLC = readonly [number, number, number]
export const PET_BG: readonly HLC[] = [
  [25, 0.62, 0.13],
  [95, 0.84, 0.12],
  [165, 0.55, 0.085],
  [235, 0.55, 0.1],
  [205, 0.72, 0.08],
  [320, 0.6, 0.1],
  [60, 0.78, 0.11],
  [275, 0.5, 0.11],
]
export const PET_COLLAR: readonly HLC[] = [
  [25, 0.58, 0.19],
  [250, 0.5, 0.16],
  [165, 0.55, 0.12],
  [85, 0.82, 0.16],
  [320, 0.58, 0.17],
]
export const PAWS_SPECIES: readonly PawsSpecies[] = ['cat', 'dog', 'rabbit']
export const PAWS_COATS = [
  ...new Set(Object.values(COAT).flatMap((c) => Object.keys(c))),
] as readonly PawsCoat[]
export const PAWS_EARS = [...new Set(Object.values(EARS).flat())] as readonly PawsEars[]
export const PAWS_FURS: readonly PawsFur[] = ['short', 'long']
export const PAWS_WEARS: readonly PawsWear[] = ['collar', 'bandana', 'bow', 'none']

const at = <T>(l: readonly T[], r: number): T => l[Math.floor(r * l.length)]!

/** Portraits of real pets: cats, dogs and rabbits with real coats. */
export const paws: Style<PawsOptions> = {
  name: 'paws',
  options: {
    species: PAWS_SPECIES,
    coat: PAWS_COATS,
    ears: PAWS_EARS,
    fur: PAWS_FURS,
    wear: PAWS_WEARS,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('paws')
    let sp = g.pick([
      'cat',
      'cat',
      'cat',
      'cat',
      'dog',
      'dog',
      'dog',
      'dog',
      'dog',
      'rabbit',
      'rabbit',
    ] as const) as PawsSpecies
    const askC = opts.coat
    const askE = opts.ears
    if (PAWS_SPECIES.includes(opts.species as PawsSpecies)) sp = opts.species!
    const [r1, r2, r3, r4, r5, r6, r7, r8] = Array.from({ length: 8 }, () => g.next()) as [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
    ]
    const coats = Object.keys(COAT[sp]) as PawsCoat[]
    // The seed draws from this animal's own coats; a set coat from any animal draws too.
    const ck = askC && PAWS_COATS.includes(askC) ? askC : at(coats, r1)
    const tone = g.float(-0.09, 0.09)
    const tn = (c: string) => mix(c, tone < 0 ? '#000000' : '#ffffff', Math.abs(tone))
    const [b0, d0, l0, pat] = coatOf(sp, ck)
    const base = tn(b0)
    const dark = tn(d0)
    const light = tn(l0)
    const earsDrawn = at(EARS[sp], r2)
    const ears =
      askE && EARS[sp].includes(askE)
        ? askE
        : askE && PAWS_EARS.includes(askE)
          ? (EAR_LIKE[sp][askE] ?? earsDrawn)
          : earsDrawn
    const long = PAWS_FURS.includes(opts.fur as PawsFur) ? opts.fur === 'long' : r3 < 0.36
    const eyeC =
      ck === 'point' || ck === 'husky' ? '#6aa8d0' : at(EYE[sp].slice(0, sp === 'dog' ? 3 : 4), r4)
    const wear = PAWS_WEARS.includes(opts.wear as PawsWear)
      ? opts.wear!
      : at(['collar', 'collar', 'collar', 'bandana', 'bow', 'none'] as const, r5)
    const [wh, wl, wc] = at(PET_COLLAR, r6)
    const W = lch(wl, wc, wh)
    const WD = lch(wl - 0.12, wc, wh)
    const bright = lum(base) > 0.45
    let [bh, bl, bc] = at(PET_BG, r7)
    if (bright && bl > 0.7) bl -= 0.17
    if (!bright && bl < 0.6) bl += 0.2
    const bg = lch(bl, bc, bh)
    const bg2 = lch(bl - 0.05, bc, bh)
    const side = r8 < 0.5
    const K = id('pa')
    const shade = mix(base, dark, 0.38)
    const deep = lum(base) < 0.06
    const inkL = deep ? '#0f0e12' : '#2a2226'
    // On a black coat the eyes need a pale rim, or they sink into it.
    const rim = deep ? '#77707c' : inkL
    const pink = lum(base) < 0.06 ? '#7d5357' : '#e2a199'
    const tag = opts.text == null ? '' : ([...String(opts.text).trim()][0]?.toUpperCase() ?? '')
    let back = ''
    let head = ''
    let front = ''
    let clip = ''

    // What is worn sits under the chin.
    const neck = (y: number, w: number): string => {
      const c = `M${50 - w} ${y}Q50 ${y + 13} ${50 + w} ${y}L${50 + w - 0.6} ${y + 7}Q50 ${y + 20.5} ${50 - w + 0.6} ${y + 7}Z`
      if (wear === 'collar')
        return (
          p(c, W) +
          ci(50, y + 15.5, 5.4, '#e9bd4f') +
          ci(50, y + 15.5, 5.4, 'none', 'stroke="#b98a24" stroke-width="1.1"') +
          (tag
            ? `<text x="50" y="${y + 15.9}" font-family="${FONT}" font-size="7.4" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#5f430c">${escapeXml(tag)}</text>`
            : ci(50, y + 15.5, 1.5, '#b98a24'))
        )
      if (wear === 'bandana')
        return (
          p(
            `M${50 - w} ${y}Q50 ${y + 13} ${50 + w} ${y}Q${50 + w * 0.6} ${y + 22} 50 ${y + 29}Q${50 - w * 0.6} ${y + 22} ${50 - w} ${y}Z`,
            W,
          ) +
          [
            [-10, 11],
            [0, 15],
            [10, 11],
            [-4, 21.5],
            [5, 21.5],
          ]
            .map(([x, yy]) => ci(50 + x!, y + yy!, 1.5, '#ffffff', 'opacity=".85"'))
            .join('')
        )
      if (wear === 'bow')
        return (
          p(
            `M50 ${y + 12}L37 ${y + 4.5}Q34.5 ${y + 12} 37 ${y + 20}ZM50 ${y + 12}L63 ${y + 4.5}Q65.5 ${y + 12} 63 ${y + 20}Z`,
            W,
          ) + p(rr(46.4, y + 8.2, 7.2, 7.8, 3), WD)
        )
      return ''
    }
    const eye = (x: number, y: number, rx: number, ry: number, slit = false): string => {
      const s = x < 50 ? -1 : 1
      return (
        ell(x, y, rx + 1.5, ry + 1.3, rim) +
        ell(x, y, rx, ry, eyeC) +
        (slit
          ? ell(x - s * 0.3, y, rx * 0.42, ry * 0.86, '#141216')
          : ci(x - s * 0.3, y, Math.min(rx, ry) * 0.68, '#141216')) +
        ci(x + 1.5, y - 1.8, 1.35, '#ffffff')
      )
    }
    const shadow = (d: string, o = '.13') =>
      `<path d="${d}" fill="${mix(dark, '#000000', 0.2)}" opacity="${o}"/>`

    if (sp === 'cat') {
      const body = long ? fur(50, 104, 33, 33, 26, 4) : 'M20 104C20 80 34 72 50 72S80 80 80 104Z'
      const hd = long
        ? fur(50, 49, 27.5, 23.5, 26, 4.4)
        : 'M50 26C67 26 77.5 36 77.5 50S66 72.5 50 72.5S22.5 64 22.5 50S33 26 50 26Z'
      const earC = pat === 'point' ? dark : pat === 'patches' ? null : base
      const E =
        ears === 'folded'
          ? (s: string) =>
              p('M27 36C24 24 30 21 34 23C40 25 45 29 46 31C40 34 33 36 27 36Z', s) +
              p('M29.5 34C29 28 34 26.5 43 31.5C38 34 34 35 29.5 34Z', mix(s, '#000000', 0.16))
          : (s: string) =>
              p('M25 44C20.5 29 21 17 24.6 14.6C28 14 41 22 47 30Z', s) +
              p(
                'M28.4 37C26 28 26 22.5 27.6 21.4C31 22 37 26.4 41 31Z',
                lum(s) < 0.06 ? '#6b494d' : '#e8b3a6',
              ) +
              (ears === 'tufted'
                ? p('M24.6 14.6L21.6 6.5L28.4 15.6Z', dark) +
                  p('M28.6 36L32 26L34.6 34Z', mix(light, '#ffffff', 0.3))
                : '')
      const eL = earC ?? (side ? dark : light)
      const eR = earC ?? (side ? light : base)
      back =
        p(body, base) +
        (pat === 'tuxedo' ? p('M50 70C62 72 66 86 64 104H36C34 86 38 72 50 70Z', light) : '') +
        (pat === 'tabby'
          ? `<g stroke="${dark}" stroke-width="3.4" fill="none" stroke-linecap="round"><path d="M22 90Q29 89 33 93M78 90Q71 89 67 93M25 81Q31 81 35 85M75 81Q69 81 65 85"/></g>`
          : '') +
        (pat === 'patches'
          ? p('M60 72C76 74 82 86 82 104H64C68 92 60 82 60 72Z', light) +
            p('M20 104C20 92 24 84 32 78C38 86 34 96 36 104Z', dark)
          : '') +
        E(eL) +
        mir(E(eR))
      const face: Record<string, () => string> = {
        tabby: () =>
          p('M50 53C60 52 66 60 62 68C58 74 42 74 38 68C34 60 40 52 50 53Z', light) +
          `<g stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M50 26V37M43 27.5Q42.4 33 44 37.5M57 27.5Q57.6 33 56 37.5M36.6 30.5Q36 34 37.6 37M63.4 30.5Q64 34 62.4 37M22 52Q28 51.4 32.6 54.4M78 52Q72 51.4 67.4 54.4M24 59.6Q29 58 33.4 60M76 59.6Q71 58 66.6 60"/></g>`,
        tuxedo: () =>
          p('M50 38C53 46 56 52 62 56C70 62 64 74 50 74S30 62 38 56C44 52 47 46 50 38Z', light),
        solid: () => '',
        patches: () =>
          ck === 'calico'
            ? p('M20 24H49C52 36 46 44 38 46C32 47 26 54 20 54Z', side ? dark : light) +
              p('M80 24H56C54 34 60 42 68 42C74 43 76 50 80 52Z', side ? light : dark)
            : p('M50 24C56 32 46 40 52 48C56 56 50 62 54 74H80V24Z', light) +
              p('M28 52C34 50 38 58 33 62C28 64 24 58 28 52Z', light) +
              p('M66 34C72 34 72 42 67 43C62 42 62 35 66 34Z', base),
        point: () =>
          ell(50, 57, 16.5, 17, dark, 'opacity=".28"') +
          ell(50, 59.5, 12.5, 13.5, dark, 'opacity=".9"'),
      }
      clip = hd
      head =
        p(hd, base) +
        `<g clip-path="url(#${K})">${face[pat]!()}${shadow('M70 26C84 40 78 68 58 76H84V26Z')}</g>`
      const muz = pat === 'point' ? '#2d2020' : inkL
      const slit = r4 < 0.55
      front =
        eye(38.4, 49.5, 5.5, 5.2, slit) +
        eye(61.6, 49.5, 5.5, 5.2, slit) +
        p(
          'M46.6 58.2Q50 56.8 53.4 58.2Q52.6 61.8 50 62.4Q47.4 61.8 46.6 58.2Z',
          pat === 'point' ? '#38272a' : pink,
        ) +
        ln(
          'M50 62.4V64.4M50 64.4Q47 68.4 43.4 66M50 64.4Q53 68.4 56.6 66',
          lum(base) < 0.06 && pat !== 'tuxedo' ? '#8b858f' : muz,
          1.5,
        ) +
        `<g stroke="${lum(base) < 0.09 ? '#e9e6ea' : '#ffffff'}" stroke-width=".8" opacity=".8" fill="none" stroke-linecap="round"><path d="M35 61.6L18 58.6M35 64L19 66.4M65 61.6L82 58.6M65 64L81 66.4"/></g>` +
        neck(72, 22)
    }

    if (sp === 'dog') {
      const body = long ? fur(50, 106, 34, 33, 24, 4.4) : 'M17 104C18 82 32 74 50 74S82 82 83 104Z'
      const hd =
        long || ears === 'curly'
          ? fur(50, 45, 25, 24, 24, 3.6)
          : 'M50 19.5C66 19.5 74.5 30 74.5 43C74.5 53 69 60 64 66C60 72 40 72 36 66C31 60 25.5 53 25.5 43C25.5 30 34 19.5 50 19.5Z'
      const earC = pat === 'solid' ? shade : pat === 'points' ? base : dark
      const eIn = mix(earC, '#000000', 0.18)
      const EAR: Record<string, () => string> = {
        floppy: () =>
          p('M33 23C24 20 16 27 15.4 41C15 52 18 60 23 60C30 59 31 46 34 36Z', earC) +
          p('M33 23C27 28 25 44 23 60C30 59 31 46 34 36Z', eIn, 'opacity=".5"'),
        upright: () =>
          p('M27 36C21 22 23 9 27 7.6C32 8 41 16 45 24Z', earC) +
          p(
            'M30 30C26.6 21 27.4 15.4 29 14.6C32.4 16 37 20.6 39.6 25Z',
            lum(earC) < 0.06 ? '#6b4d4e' : '#dfa899',
          ),
        button: () =>
          p('M28 32C24 20 28 14 34 15.4C40 16 45 20 46 23Z', earC) +
          p('M26.6 33C22.6 26 26.6 17.6 34.6 16.6C36 25 35 33 30.6 38Z', eIn),
        long: () =>
          p('M34 22C22 20 14.6 32 13.6 50C13 64 15.6 74 22 74C31 73 31 52 34 38Z', earC) +
          [30, 40, 50, 60].map((y, i) => ln(`M${20 - i} ${y + 6}q3.4 3.2 7 .4`, eIn, 1.8)).join(''),
        curly: () =>
          [
            [27, 25, 8.5],
            [20.6, 34, 8.4],
            [18.6, 45, 8.6],
            [20.6, 56, 8],
            [27.5, 36, 7],
            [26, 48, 7],
          ]
            .map(([x, y, r]) => ci(x!, y!, r!, earC))
            .join('') +
          [
            [27, 25],
            [20.6, 34],
            [18.6, 45],
            [20.6, 56],
          ]
            .map(([x, y]) => ln(`M${f1(x! - 3.6)} ${y}a3.8 3.8 0 1 1 5 3.6`, eIn, 1.5))
            .join(''),
      }
      const E = EAR[ears]!()
      const behind = ears === 'upright' || ears === 'button'
      back =
        p(body, base) +
        (pat === 'points' || pat === 'mask' || pat === 'merle'
          ? p('M50 72C63 74 66 88 64 104H36C34 88 37 74 50 72Z', light)
          : '') +
        (pat === 'spots'
          ? [
              [26, 92, 4],
              [36, 98, 3],
              [72, 90, 4.4],
              [64, 99, 3.2],
              [78, 99, 3],
            ]
              .map(([x, y, r]) => ci(x!, y!, r!, dark))
              .join('')
          : '') +
        (behind ? E + mir(E) : '')
      const M = ell(
        50,
        57.5,
        14.6,
        13.4,
        pat === 'muzzle' ? dark : pat === 'solid' ? mix(base, light, 0.75) : light,
      )
      const face: Record<string, () => string> = {
        solid: () => '',
        points: () =>
          p(
            'M37 33.6Q40.4 31 43 34Q40.6 37 37 36.4ZM63 33.6Q59.6 31 57 34Q59.4 37 63 36.4Z',
            light,
          ) +
          p('M26 52C32 50 38 52 40 58V72H26Z', light) +
          p('M74 52C68 50 62 52 60 58V72H74Z', light),
        eyepatch: () =>
          p(
            side
              ? 'M50 18C44 30 50 40 48 50C42 56 32 56 22 52V18Z'
              : 'M50 18C56 30 50 40 52 50C58 56 68 56 78 52V18Z',
            dark,
          ),
        mask: () =>
          p(
            'M50 27C54 35 55 38 60 36.6C68 35 74 42 73 52C70 66 62 74 50 74S30 66 27 52C26 42 32 35 40 36.6C45 38 46 35 50 27Z',
            light,
          ),
        spots: () =>
          [
            [36, 28, 3.8],
            [57, 25, 3],
            [67, 38, 4],
            [33, 51, 2.6],
            [46, 33, 2.2],
            [69, 53, 2.6],
          ]
            .map(([x, y, r]) => ci(x!, y!, r!, dark))
            .join(''),
        muzzle: () =>
          ln('M44 25Q43.4 29 44.6 32M56 25Q56.6 29 55.4 32', mix(base, dark, 0.45), 1.6),
        merle: () =>
          p('M50 18C46 30 48 40 46 54H54C52 40 54 30 50 18Z', light) +
          p(
            'M30 28C36 24 42 30 38 36C33 38 28 34 30 28ZM62 24C70 26 70 34 65 36C59 34 58 28 62 24ZM68 44C73 44 73 52 69 53C64 52 64 46 68 44Z',
            dark,
          ),
      }
      clip = hd
      head =
        p(hd, base) +
        `<g clip-path="url(#${K})">${face[pat]!() + M}${shadow('M66 18C82 34 76 62 58 74H84V18Z')}</g>` +
        (behind ? '' : E + mir(E))
      if (ears === 'curly')
        head += [
          [41, 21, 7],
          [50, 18, 8],
          [59, 21, 7],
        ]
          .map(([x, y, r]) => ci(x!, y!, r!, mix(base, light, 0.25)))
          .join('')
      const tongue = r3 > 0.5
      const mz = pat === 'muzzle' || (pat === 'solid' && lum(base) < 0.09)
      front =
        eye(39.6, 43, 3.9, 4.1) +
        eye(60.4, 43, 3.9, 4.1) +
        (tongue
          ? p('M45.4 62.6H54.6V69.4C54.6 76 45.4 76 45.4 69.4Z', '#e2737a') +
            ln('M50 64V70', '#b94d57', 1.2)
          : '') +
        ln(
          'M50 56V61.4M50 61.4Q45.6 66.6 40 62.6M50 61.4Q54.4 66.6 60 62.6',
          pat === 'solid' && deep ? '#c4bec8' : mz ? '#0f0d11' : inkL,
          1.8,
        ) +
        p(
          'M43.4 50.6Q50 47.4 56.6 50.6Q56 56.4 50 57.6Q44 56.4 43.4 50.6Z',
          ck === 'chocolate' ? '#3c241a' : '#1f1b20',
        ) +
        ell(47.4, 51.6, 1.9, 1, '#ffffff', 'opacity=".55"') +
        neck(74, 24)
    }

    if (sp === 'rabbit') {
      const body = long ? fur(50, 106, 31, 32, 24, 4) : 'M22 104C22 84 34 76 50 76S78 84 78 104Z'
      const hd = long
        ? fur(50, 56, 24, 21.5, 24, 3.6)
        : 'M50 34C64 34 73.5 44 73.5 57S64 78.5 50 78.5S26.5 70 26.5 57S36 34 50 34Z'
      const inn = lum(base) < 0.06 ? '#8a5f63' : '#eab7ae'
      const E =
        ears === 'lop'
          ? p(
              'M40 36C28 30 17 38 15.6 54C14.6 68 18 78 24.4 77C32 75 30 60 34 50C36 45 40 42 42 40Z',
              mix(base, dark, 0.35),
            )
          : p('M33 42C24 26 24 6 31.6 3.4C40 2 46 20 46 38Z', base) +
            p('M34.6 36C29.4 24 29.4 11 32.6 9.4C37.4 9.6 41 22 41.4 35Z', inn)
      back =
        p(body, base) +
        (pat === 'blaze'
          ? p('M22 84C36 78 64 78 78 84L80 104H20Z', light)
          : p('M50 76C60 78 62 90 60 104H40C38 90 40 78 50 76Z', mix(base, light, 0.7))) +
        (ears === 'up' ? E + mir(E) : '')
      clip = hd
      head =
        p(hd, base) +
        `<g clip-path="url(#${K})">${
          pat === 'blaze'
            ? p('M50 32C53 42 54 52 62 60C70 68 64 80 50 80S30 68 38 60C46 52 47 42 50 32Z', light)
            : ell(50, 68, 13, 9.6, mix(base, light, 0.75))
        }${shadow('M66 34C80 46 76 70 58 80H80V34Z', '.12')}</g>` +
        (ears === 'lop' ? E + mir(E) : '')
      front =
        eye(35.6, 54, 4.3, 5) +
        eye(64.4, 54, 4.3, 5) +
        p(
          'M46.8 63Q50 61.6 53.2 63Q52.4 66 50 66.6Q47.6 66 46.8 63Z',
          pat === 'blaze' || !(lum(base) < 0.06) ? '#d98f8b' : '#8a5f63',
        ) +
        ln(
          'M50 66.6V69M50 69Q47.4 72.4 44.4 70.4M50 69Q52.6 72.4 55.6 70.4',
          deep && pat !== 'blaze'
            ? '#c4bec8'
            : lum(base) < 0.2 && pat !== 'blaze'
              ? '#3a3138'
              : '#5c4a4a',
          1.4,
        ) +
        `<g stroke="#ffffff" stroke-width=".8" opacity=".75" stroke-linecap="round"><path d="M38 67L24 65M38 69.6L25 72M62 67L76 65M62 69.6L75 72"/></g>` +
        neck(78, 19)
    }

    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      bg,
      [`<clipPath id="${K}"><path d="${clip}"/></clipPath>`],
      ci(50, 56, 43, bg2) + back + head + front,
      { species: sp, coat: ck, ears, fur: long ? 'long' : 'short', wear },
      undefined,
      'circle',
    )
  },
}
