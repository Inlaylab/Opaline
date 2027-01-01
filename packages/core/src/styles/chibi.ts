import type { Rendered, Style } from '../create.ts'
import {
  ci,
  ell,
  f1,
  framed,
  keepOf,
  lch,
  ln,
  p,
  pk,
  rr,
  shapeOf,
  skinOf,
  two,
  SHAPE_NAMES,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import { HAIR_NAMES, hairTone, SKIN_OPTION, type HairName, type SkinName } from '../parts/people.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type ChibiVariant = 'girls' | 'boys'
export type ChibiHair =
  | 'spiky'
  | 'messy'
  | 'side'
  | 'buzz'
  | 'curly'
  | 'beanie'
  | 'curtain'
  | 'bowl'
  | 'swoop'
  | 'long'
  | 'pixie'
  | 'sidetail'
  | 'waves'
  | 'bob'
  | 'pigtails'
  | 'braids'
  | 'ponytail'
  | 'curls'
export type ChibiEyes = 'dots' | 'big' | 'happy' | 'wink' | 'sparkle' | 'side'
export type ChibiMouth = 'smile' | 'laugh' | 'grin' | 'small'
export type ChibiOutfit = 'tee' | 'hoodie' | 'stripes' | 'overalls' | 'collar'
export type ChibiExtra = 'none' | 'glasses' | 'clip' | 'headband' | 'plaster'
export type ChibiOptions = {
  hair?: ChibiHair
  /** Skin tone; the seed picks one when unset. */
  skin?: SkinName
  /** Natural hair colour (not grey or white); the seed picks one when unset. */
  haircolor?: Exclude<HairName, 'grey' | 'white'>
  eyes?: ChibiEyes
  mouth?: ChibiMouth
  outfit?: ChibiOutfit
  extra?: ChibiExtra
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const CHIBI_VARIANTS: readonly ChibiVariant[] = ['girls', 'boys']
const GIRLS: readonly ChibiHair[] = [
  'long',
  'bob',
  'pigtails',
  'braids',
  'ponytail',
  'curls',
  'pixie',
  'sidetail',
  'waves',
]
const BOYS: readonly ChibiHair[] = [
  'spiky',
  'messy',
  'side',
  'buzz',
  'curly',
  'beanie',
  'curtain',
  'bowl',
  'swoop',
]
export const CHIBI_HAIR: readonly ChibiHair[] = [...BOYS, ...GIRLS]
export const CHIBI_EYES: readonly ChibiEyes[] = ['dots', 'big', 'happy', 'wink', 'sparkle', 'side']
export const CHIBI_MOUTHS: readonly ChibiMouth[] = ['smile', 'laugh', 'grin', 'small']
export const CHIBI_OUTFITS: readonly ChibiOutfit[] = [
  'tee',
  'hoodie',
  'stripes',
  'overalls',
  'collar',
]
export const CHIBI_EXTRAS: readonly ChibiExtra[] = [
  'none',
  'glasses',
  'clip',
  'headband',
  'plaster',
]
const EX_BOYS: readonly ChibiExtra[] = ['none', 'none', 'glasses', 'plaster']
const EX_GIRLS: readonly ChibiExtra[] = ['none', 'glasses', 'clip', 'headband']
const BG: readonly (readonly [number, number, number])[] = [
  [0.74, 0.14, 25],
  [0.74, 0.09, 255],
  [0.84, 0.09, 160],
  [0.88, 0.11, 90],
  [0.8, 0.1, 330],
  [0.8, 0.08, 210],
]
/** Kids' hair: black to blond, never grey. */
const HAIR_DRAW = [0, 0, 1, 1, 2, 2, 3, 4]
/** Every natural colour but grey and white can be asked for. */
const CHIBI_HAIRCOLORS = HAIR_NAMES.filter((n) => n !== 'grey' && n !== 'white')
const HEAD = 'M25 48C25 33 36 25 50 25C64 25 75 33 75 48C75 63 64 71 50 71C36 71 25 63 25 48Z'
const CAP =
  'M23 50C21 31 33 19 50 19C67 19 79 31 77 50C75 42 72 38 69 36C62 40 53 39 47 36C41 39 34 40 29 39C27 42 25 46 23 50Z'
const BODY = 'M24 104C25 87 34 78 50 78C66 78 75 87 76 104Z'
const FRONT: Partial<Record<ChibiHair, string>> = {
  pixie:
    'M24 50C21 30 33 18 50 18C66 18 79 30 76 50C75 44 73 40 70 38C66 36 62 35 58 37C54 32 46 31 40 35C35 36 30 40 27 44C26 46 25 48 24 50Z',
  waves:
    'M24 50C21 30 34 18 50 18C67 18 79 30 76 50C73 41 66 35 58 33C50 31 44 29 41 25C37 31 29 38 24 50Z',
  curtain: 'M24 50C21 30 33 18.6 50 18.6C67 18.6 79 30 76 50C75 42 68 34 50 27C32 34 25 42 24 50Z',
  bowl: 'M22.6 49C20 29 33 18 50 18C67 18 80 29 77.4 49Q74 50 73 44Q50 37 27 44Q26 50 22.6 49Z',
  swoop:
    'M24 49C21 33 25 23 34 20C38 7 62 3 74 13C84 22 80 40 76 50C75 43 72 38 66 35C54 40 42 40 31 35C28 39 25 43 24 49Z',
  spiky:
    'M24 50C22 36 26 28 31 25L27 14L38 19L41 8L50 16L58 7L62 18L73 14L70 25C75 30 78 38 76 50C73 42 69 38 64 37L60 32L55 37L49 31L43 37L37 33L32 38C28 41 25 45 24 50Z',
  messy:
    'M23 50C20 32 32 18 50 18C58 18 64 20 69 24L77 21L74 30C78 36 78 44 77 50C74 41 70 37 64 36C60 39 56 38 53 35C48 39 42 39 38 36C34 39 30 41 28 44C26 46 24 48 23 50ZM45 19C43 13 46 9 51 8C49 12 50 15 53 18Z',
  side: 'M24 50C21 30 34 18 52 18C68 18 80 30 76 50C73 40 66 33 56 31C48 33 40 34 34 37C30 41 26 45 24 50Z',
  buzz: 'M25.4 44C25.4 30 36 23.4 50 23.4C64 23.4 74.6 30 74.6 44C70 36 62 33 50 33C38 33 30 36 25.4 44Z',
  beanie:
    'M25 47C25 41 27 38 30 37L33 44C30 44 27 45 25 47ZM75 47C75 41 73 38 70 37L67 44C70 44 73 45 75 47Z',
  bob: 'M24 47C23 30 34 21 50 21C66 21 77 30 76 47C74 42 73 40 71 38.6H29C27 40 25.6 42 24 47Z',
}
/** A row of `n` round bumps along an arc from `a0` to `a1` degrees. */
const bumps = (cx: number, cy: number, r: number, a0: number, a1: number, n: number, br: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180
    const x = cx + r * Math.cos(a)
    const y = cy + r * Math.sin(a)
    return `M${f1(x - br)} ${f1(y)}a${br} ${br} 0 1 0 ${2 * br} 0a${br} ${br} 0 1 0 ${-2 * br} 0Z`
  }).join('')
/** One open twist in the middle of each bump. */
const twirls = (cx: number, cy: number, r: number, a0: number, a1: number, n: number, t: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180
    return `M${f1(cx + r * Math.cos(a) - t)} ${f1(cy + r * Math.sin(a))}a${t} ${t} 0 0 1 ${2 * t} 0`
  }).join('')
FRONT.curly =
  bumps(50, 40, 23, 180, 360, 11, 6.4) +
  'M26 46C26 32 37 25 50 25C63 25 74 32 74 46C70 38 62 34 50 34C38 34 30 38 26 46Z'

/** Kids with big heads, soft ink outlines and blush, on bright tiles. */
export const chibi: Style<ChibiOptions> = {
  name: 'chibi',
  defaults: { shape: 'squircle' },
  options: {
    hair: CHIBI_HAIR,
    skin: SKIN_OPTION,
    haircolor: CHIBI_HAIRCOLORS,
    eyes: CHIBI_EYES,
    mouth: CHIBI_MOUTHS,
    outfit: CHIBI_OUTFITS,
    extra: CHIBI_EXTRAS,
    palette: PRESETS.people,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('chibi')
    const sk = skinOf(rng, opts.skin)
    // Drawn, not an option: it picks the pool the seeded hair and extra come from.
    const variant = pk(g, undefined, CHIBI_VARIANTS)
    const drawnHair = g.pick(variant === 'boys' ? BOYS : GIRLS)
    const hair = CHIBI_HAIR.includes(opts.hair as ChibiHair) ? opts.hair! : drawnHair
    const htDrawn = g.pick(HAIR_DRAW)
    const ht = hairTone(
      CHIBI_HAIRCOLORS.includes(opts.haircolor!) ? HAIR_NAMES.indexOf(opts.haircolor!) : htDrawn,
    )
    const eyes = pk(g, opts.eyes, CHIBI_EYES)
    const mouth = pk(g, opts.mouth, CHIBI_MOUTHS)
    const outfit = pk(g, opts.outfit, CHIBI_OUTFITS)
    const drawnEx = g.pick(variant === 'boys' ? EX_BOYS : EX_GIRLS)
    const ex = CHIBI_EXTRAS.includes(opts.extra as ChibiExtra) ? opts.extra! : drawnEx
    const bg = BG[g.int(0, 5)]!
    const hue2 = g.pick([20, 60, 95, 150, 200, 240, 300, 340])
    const cloth = lch(0.66 + g.float(0, 0.1), 0.14, hue2)
    const clothD = lch(0.5, 0.13, hue2)
    const acc = lch(0.7, 0.16, (hue2 + 150) % 360)
    const { l: hl, c: hc, h: hh } = ht
    const HB = lch(hl, hc, hh)
    const HS = lch(hl - 0.07, hc, hh - 4)
    const HH = lch(Math.min(0.95, hl + 0.16), hc * 0.8, hh + 5)
    const ink = lch(Math.min(0.32, sk.l - 0.24), 0.05, 40)
    // On the two deepest skins no dark line reads: closed eyes, eye rims, nose and mouth go paler.
    const deep = sk.l < 0.45
    const seen = lch(sk.l + 0.32, 0.075, sk.h)
    const brow = deep ? lch(sk.l + 0.2, 0.06, sk.h) : lch(Math.min(hl, sk.l - 0.2), hc + 0.01, hh)
    const O = (d: string, f: string, w = 1.1) =>
      p(d, f, `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"`)
    // Curls overlap, so their outline is drawn first and the fill covers what falls inside it.
    const C = (d: string, f: string) => O(d, f, 2.2) + p(d, f)
    let s = ''
    // Back hair.
    const braid = (x: number) =>
      Array.from(
        { length: 7 },
        (_, i) =>
          `<ellipse cx="${x}" cy="${f1(58 + i * 5)}" rx="3.6" ry="3.2" fill="${HB}" stroke="${ink}" stroke-width=".7"/>`,
      ).join('')
    const BACK: Partial<Record<ChibiHair, () => string>> = {
      sidetail: () =>
        O('M70 44C82 46 88 58 84 70C82 76 84 80 88 84C80 86 74 80 74 72C74 64 76 56 70 50Z', HS),
      waves: () =>
        O(
          'M21 50C19 28 32 17 50 17C68 17 81 28 79 50C82 58 77 64 81 72C84 80 76 86 70 82L66 54H34L30 82C24 86 16 80 19 72C23 64 18 58 21 50Z',
          HS,
        ),
      long: () =>
        O(
          'M21 50C19 28 32 17 50 17C68 17 81 28 79 50L82 84Q74 89 66 84L66 54H34L34 84Q26 89 18 84Z',
          HS,
        ),
      bob: () =>
        O(
          'M21 50C19 28 32 17 50 17C68 17 81 28 79 50L80 70Q72 75 65 69L66 54H34L35 69Q28 75 20 70Z',
          HS,
        ),
      pigtails: () =>
        `<ellipse cx="19" cy="52" rx="7.4" ry="13" fill="${HB}" stroke="${ink}" stroke-width="1.1" transform="rotate(18 19 52)"/><ellipse cx="81" cy="52" rx="7.4" ry="13" fill="${HB}" stroke="${ink}" stroke-width="1.1" transform="rotate(-18 81 52)"/>`,
      braids: () => braid(27) + braid(73),
      ponytail: () => O('M64 24C80 22 88 38 86 56C85 64 82 70 77 74C78 60 77 46 68 34Z', HS),
      curls: () =>
        C(bumps(50, 52, 28, 140, 400, 15, 8.6), HS) +
        ln(twirls(50, 52, 28, 140, 400, 15, 3.4), HB, 1.3),
    }
    s += BACK[hair]?.() ?? ''
    // Body.
    s += p('M45 66H55V80H45Z', sk.s)
    s += outfit === 'hoodie' ? O('M30 82C32 74 40 72 50 74C60 72 68 74 70 82Z', clothD) : ''
    s += O(BODY, outfit === 'overalls' ? lch(0.92, 0.02, 90) : cloth)
    const bc = id('b')
    s += `<g clip-path="url(#${bc})">`
    if (outfit === 'stripes')
      s += [84, 90, 96, 102]
        .map((y) => p(`M20 ${y}H80V${y + 2.6}H20Z`, lch(0.95, 0.02, 90)))
        .join('')
    if (outfit === 'overalls') {
      const denim = lch(0.55, 0.1, 245)
      const button = lch(0.85, 0.1, 85)
      s +=
        [84, 90, 96, 102]
          .map((y) => p(`M20 ${y}H80V${y + 2.4}H20Z`, cloth, 'opacity=".5"'))
          .join('') +
        p('M36 104V90H64V104Z', denim) +
        ln('M38 90L34 79M62 90L66 79', denim, 3) +
        ci(38, 90, 1.2, button) +
        ci(62, 90, 1.2, button)
    }
    if (outfit === 'collar')
      s += O('M41 78L50 86L44 90L39 80ZM59 78L50 86L56 90L61 80Z', lch(0.96, 0.01, 90), 0.8)
    if (outfit === 'hoodie') s += ln('M46 82V92M54 82V92', lch(0.95, 0.01, 90), 1)
    if (outfit === 'tee') s += ln('M43 79Q50 84 57 79', clothD, 1.1)
    s += '</g>'
    // Head.
    s +=
      O(
        'M21.4 50a3.8 5 0 1 0 7.6 0a3.8 5 0 1 0-7.6 0ZM71 50a3.8 5 0 1 0 7.6 0a3.8 5 0 1 0-7.6 0Z',
        sk.b,
        0.9,
      ) + O(HEAD, sk.b, 1.1)
    // Front hair.
    s +=
      hair === 'curly'
        ? C(FRONT.curly!, HB) + ln(twirls(50, 40, 23, 180, 360, 11, 2.6), HH, 1.2)
        : O(FRONT[hair] ?? CAP, HB)
    if (hair === 'beanie') {
      const h3 = (hue2 + 90) % 360
      s +=
        O('M23 41C23 22 35 13 50 13C65 13 77 22 77 41Z', lch(0.62, 0.15, h3)) +
        O(rr(21, 35, 58, 9, 4.5), lch(0.5, 0.14, h3)) +
        O('M45 11a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z', lch(0.92, 0.03, 90), 0.8)
    } else if (hair !== 'buzz' && hair !== 'curly')
      s += ln('M34 26Q42 22 50 22.4', HH, 1.2, 'opacity=".7"')
    if (hair === 'pigtails' || hair === 'braids') s += ci(24, 40, 2.6, acc) + ci(76, 40, 2.6, acc)
    if (hair === 'ponytail') s += ci(69, 28, 2.8, acc)
    if (hair === 'sidetail') s += ci(72, 46, 2.8, acc)
    // Face.
    const pupil = lch(0.2, 0.03, 40)
    const W = '#fff'
    const ey = 51
    const dot = (x: number, r = 2.8) =>
      ell(
        x,
        ey,
        r - 0.4,
        r * 1.12 - 0.4,
        pupil,
        `stroke="${deep ? seen : pupil}" stroke-width=".8"`,
      ) + ci(x + 0.9, ey - 1.1, r * 0.34, W)
    const arc = (x: number) =>
      ln(`M${x - 3.6} ${ey + 1}Q${x} ${ey - 3.6} ${x + 3.6} ${ey + 1}`, deep ? seen : pupil, 1.6)
    s +=
      eyes === 'dots'
        ? dot(41) + dot(59)
        : eyes === 'big'
          ? dot(41, 3.6) + dot(59, 3.6)
          : eyes === 'happy'
            ? arc(41) + arc(59)
            : eyes === 'wink'
              ? dot(41, 3.2) + arc(59)
              : eyes === 'side'
                ? [41, 59]
                    .map(
                      (x) =>
                        ell(x, ey, 3.4, 3.8, W, `stroke="${ink}" stroke-width=".6"`) +
                        ci(x + 1.5, ey + 0.4, 2, pupil),
                    )
                    .join('')
                : [41, 59].map((x) => dot(x, 3.6) + ci(x - 1.2, ey + 1.4, 0.6, W)).join('')
    s += ln('M37.6 44.6Q41 43 44.4 44.2M55.6 44.2Q59 43 62.4 44.6', brow, 1.1)
    s +=
      two(ell(35, 58.6, 4.4, 2.6, sk.blush, 'opacity=".8"')) +
      ln('M49.2 55.8Q50 56.8 50.8 55.8', deep ? seen : sk.line, 0.9)
    const tongue = lch(Math.min(0.6, sk.l + 0.04), 0.13, 18)
    s +=
      mouth === 'laugh'
        ? p('M44.6 59.6H55.4Q55 66.6 50 66.6Q45 66.6 44.6 59.6Z', sk.mouth) +
          p('M46.6 64.4Q50 62 53.4 64.4Q52 66.4 50 66.4Q48 66.4 46.6 64.4Z', tongue)
        : mouth === 'grin'
          ? p('M44.4 59.4Q50 61.4 55.6 59.4Q54.6 66 50 66Q45.4 66 44.4 59.4Z', sk.mouth) +
            p('M45.4 60.2Q50 61.6 54.6 60.2L54.2 61.8Q50 62.8 45.8 61.8Z', '#fbf8f2')
          : mouth === 'small'
            ? ln('M47.6 61.2Q50 62.8 52.4 61.2', deep ? seen : sk.mouth, 1.3)
            : ln('M45.6 60.2Q50 64.4 54.4 60.2', deep ? seen : sk.mouth, 1.4)
    if (ex === 'glasses')
      s += ln(
        'M34.6 51a6.4 6.4 0 1 0 12.8 0a6.4 6.4 0 1 0-12.8 0ZM52.6 51a6.4 6.4 0 1 0 12.8 0a6.4 6.4 0 1 0-12.8 0ZM47.4 50Q50 48.6 52.6 50',
        lch(0.4, 0.12, (hue2 + 200) % 360),
        1.4,
      )
    if (ex === 'clip')
      s +=
        [0, 1, 2, 3, 4]
          .map((i) => ci(63 + 3 * Math.cos(i * 1.256), 31 + 3 * Math.sin(i * 1.256), 2, acc))
          .join('') + ci(63, 31, 1.4, lch(0.95, 0.06, 90))
    if (ex === 'headband') s += ln('M25.6 40C28 26 38 21 50 21C62 21 72 26 74.4 40', acc, 3)
    if (ex === 'plaster') {
      const dotC = lch(0.6, 0.06, 60)
      s += `<g transform="rotate(-24 64 60)">${p(rr(59, 58, 11, 4, 2), lch(0.86, 0.06, 70)) + ci(62, 60, 0.5, dotC) + ci(66, 60, 0.5, dotC)}</g>`
    }
    return framed(
      id,
      shapeOf(opts.shape),
      lch(...bg),
      [`<clipPath id="${bc}"><path d="${BODY}"/></clipPath>`],
      `<g transform="translate(50 56) scale(1.06) translate(-50 -56)">${s}</g>`,
      { variant, hair, eyes, mouth, outfit, extra: ex, skin: sk.i },
      [...keepOf(sk), HB, HS, HH, brow, seen],
    )
  },
}
