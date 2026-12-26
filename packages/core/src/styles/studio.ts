import type { Rendered, Style } from '../create.ts'
import {
  BU,
  BUST_MOUTHS,
  BUST_OUTFITS,
  type BustOptions,
  bustParts,
  hairShade,
  seedHair,
} from '../parts/bust.ts'
import { cast8, cutsOf, frame8, type CastSpec } from '../parts/bust8.ts'
import * as C8 from '../parts/cuts8.ts'
import {
  ci,
  clip,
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
  smooth,
  two,
  HAIR_NAMES,
  SKIN_OPTION,
  type HairName,
  type SkinName,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type StudioHair =
  | 'lob'
  | 'waves'
  | 'curtains'
  | 'sleek'
  | 'sidebraid'
  | 'cornrows'
  | 'bulky'
  | 'short'
  | 'fade'
  | 'swoopfade'
  | 'cloudfro'
  | 'shoulder'
  | 'centerpart'
  | 'sweepfringe'
export type StudioOutfit =
  | 'boat'
  | 'cowl'
  | 'ruffle'
  | 'shawl'
  | 'doublebreast'
  | 'henley'
  | 'hoodie'
  | 'scoop'
  | 'overalls'
  | 'zip'
  | 'blazer'
  | 'crew'
  | 'turtle'
  | 'shirt'
export type StudioBeard =
  'none' | 'stubble' | 'boxed' | 'goatee' | 'moustache' | 'circle' | 'curled' | 'long' | 'short'
export type StudioBackdrop = 'sage' | 'sand' | 'mist' | 'blush'
export type StudioPattern =
  | 'plain'
  | 'stripes'
  | 'pinstripe'
  | 'plaid'
  | 'gingham'
  | 'dots'
  | 'confetti'
  | 'petals'
  | 'arcs'
  | 'waves'
  | 'leaves'
  | 'terrazzo'
  | 'chevron'
  | 'rib'
export type StudioJewel = 'none' | 'hoops' | 'studs' | 'necklace'
export type StudioExtra = 'none' | 'sunhat' | 'bucket' | 'beret' | 'headband'
export type StudioEyes = 'open' | 'lashes' | 'happy' | 'wink' | 'sleepy'
export type StudioMouth =
  | 'smile'
  | 'full'
  | 'dimple'
  | 'side'
  | 'beam'
  | 'flat'
  | 'laugh'
  | 'lopsided'
  | 'grin'
  | 'smirk'
  | 'calm'
  | 'o'
export type StudioOptions = Pick<BustOptions, 'glasses'> & {
  hair?: StudioHair
  /** Skin tone; the seed picks one when unset. */
  skin?: SkinName
  /** Natural hair colour; the seed picks one when unset. */
  haircolor?: HairName
  outfit?: StudioOutfit
  mouth?: StudioMouth
  /** Never seeded on women, cuts women also wear, or grey or white hair; set it to have one anyway. */
  beard?: StudioBeard
  eyes?: StudioEyes
  backdrop?: StudioBackdrop
  /** A print on the top. */
  pattern?: StudioPattern
  /** A necklace hides under a turtleneck. */
  jewel?: StudioJewel
  /** A hat. */
  extra?: StudioExtra
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

const CAST: CastSpec = {
  key: 'cast-studio',
  cuts: {
    lob: C8.lob,
    sleek: C8.sleek,
    sidebraid: C8.sidebraid,
    cornrows: C8.cornrows,
    swoopfade: C8.swoopfade,
    cloudfro: C8.cloudfro,
    shoulder: C8.shoulder,
    centerpart: C8.centerpart,
    sweepfringe: C8.sweepfringe,
  },
  w: ['waves', 'curtains', 'sleek', 'sidebraid', 'cornrows', 'bulky', 'lob'],
  m: ['short', 'fade', 'swoopfade', 'cloudfro', 'shoulder', 'centerpart', 'sweepfringe'],
  heads: ['long', 'heart', 'diamond', 'egg', 'square'],
  eyes: ['almond', 'cat', 'narrow', 'hooded'],
  brows: ['arch', 'high', 'soft', 'one'],
  mouths: ['smile', 'full', 'dimple', 'side', 'beam', 'flat'],
  outs: ['boat', 'cowl', 'ruffle', 'shawl', 'doublebreast', 'henley'],
  noses: ['long', 'line', 'hook'],
}
export const STUDIO_HAIR = cutsOf(CAST) as readonly StudioHair[]
const uniq = <T>(...l: (readonly T[])[]): T[] => [...new Set(l.flat())]
export const STUDIO_OUTFITS = uniq(CAST.outs, BUST_OUTFITS) as readonly StudioOutfit[]
export const STUDIO_MOUTHS = uniq<string>(CAST.mouths!, BUST_MOUTHS, [
  'o',
]) as readonly StudioMouth[]
export const STUDIO_BEARDS: readonly StudioBeard[] = [
  'none',
  'stubble',
  'boxed',
  'goatee',
  'moustache',
  'circle',
  'curled',
  'long',
  'short',
]
export const STUDIO_BACKDROPS: readonly StudioBackdrop[] = ['sage', 'sand', 'mist', 'blush']
export const STUDIO_PATTERNS: readonly StudioPattern[] = [
  'plain',
  'stripes',
  'pinstripe',
  'plaid',
  'gingham',
  'dots',
  'confetti',
  'petals',
  'arcs',
  'waves',
  'leaves',
  'terrazzo',
  'chevron',
  'rib',
]
export const STUDIO_JEWELS: readonly StudioJewel[] = ['none', 'hoops', 'studs', 'necklace']
export const STUDIO_EXTRAS: readonly StudioExtra[] = [
  'none',
  'sunhat',
  'bucket',
  'beret',
  'headband',
]
export const STUDIO_EYES: readonly StudioEyes[] = ['open', 'lashes', 'happy', 'wink', 'sleepy']
const ARC = ['M39.6 48Q43 44.6 46.4 48', 'M53.6 48Q57 44.6 60.4 48'] as const
/** Cuts that rise high or wide: no beret, headband or sunhat over them. */
const BIG = ['bulky', 'cloudfro']
const BG: Record<StudioBackdrop, readonly [number, number, number]> = {
  sage: [0.9, 0.035, 150],
  sand: [0.92, 0.04, 75],
  mist: [0.92, 0.025, 240],
  blush: [0.92, 0.035, 20],
}
const IRIS: readonly (readonly [number, number, number])[] = [
  [0.38, 0.07, 50],
  [0.45, 0.09, 75],
  [0.5, 0.09, 150],
  [0.52, 0.1, 240],
  [0.32, 0.05, 40],
]

/** A cloth print as a tile: `a` the ground, `b` the print, `c` a third colour. */
function print(k: StudioPattern, id: string, a: string, b: string, c: string): string {
  const T = (w: number, h: number, x: string) =>
    `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${h}" fill="${a}"/>${x}</pattern>`
  const S = (d: string, col: string, w: number, x = '') =>
    `<path d="${d}" stroke="${col}" stroke-width="${w}"${x ? ' ' + x : ''}/>`
  switch (k) {
    case 'stripes':
      return T(9, 9, S('M0 2.6H9', b, 3))
    case 'pinstripe':
      return T(3.4, 9, S('M1.7 0V9', b, 0.55))
    case 'plaid':
      return T(
        12,
        12,
        S('M3 0V12M0 3H12', b, 2.4, 'opacity=".6"') + S('M8.6 0V12M0 8.6H12', c, 0.7),
      )
    case 'gingham':
      return T(6, 6, S('M0 1.5H6M1.5 0V6', b, 3, 'opacity=".5"'))
    case 'dots':
      return T(6.4, 6.4, ci(1.6, 1.6, 1.1, b) + ci(4.8, 4.8, 1.1, b))
    case 'confetti':
      return T(13, 13, ln('M2 3L4.6 4.4M9 2V5M6 8.4L8.4 7M2.6 10.6L4 12.4M11 9.4H12.6', b, 1.2))
    case 'petals':
      return T(
        15,
        15,
        [
          [4, 4],
          [11.6, 11.4],
        ]
          .map(
            ([x, y]) =>
              Array.from({ length: 5 }, (_, i) => {
                const q = (i / 5) * 6.283
                return ci(x! + 1.9 * Math.cos(q), y! + 1.9 * Math.sin(q), 1.35, b)
              }).join('') + ci(x!, y!, 1.1, c),
          )
          .join(''),
      )
    case 'arcs':
      return T(
        12,
        12,
        ln(
          'M1.6 5.6A2.4 2.8 0 0 1 6.4 5.6M3.2 5.6A.8 1.1 0 0 1 4.8 5.6M7.4 11.4A2.2 2.8 0 0 1 11.8 11.4M8.8 11.4A.8 1.1 0 0 1 10.4 11.4',
          b,
          0.85,
        ),
      )
    case 'waves':
      return T(10, 6, ln('M0 3Q2.5 0 5 3T10 3', b, 1.1))
    case 'leaves':
      return T(
        12,
        14,
        p('M3 1Q6 4 3 8Q0 4 3 1ZM9 7Q12 10 9 14Q6 10 9 7Z', b) + ln('M3 2V7M9 8V13', a, 0.45),
      )
    case 'terrazzo':
      return T(
        16,
        16,
        p('M2 3L5 2L6 5L3 6ZM10 1L13 3L11 5ZM8 9L12 8L13 12L9 12ZM2 11L5 10L4 14Z', b) +
          p('M13 14L15 13L15.4 15ZM7 6L8.4 7L7 7.6Z', c),
      )
    case 'chevron':
      return T(8, 6, ln('M0 4.6L4 1.4L8 4.6', b, 1.4))
    case 'rib':
      return T(3, 6, S('M1 0V6', b, 0.9, 'opacity=".7"'))
    default:
      return ''
  }
}

/** An editorial bust in soft flat colour: prints, jewellery and hats on a quiet ground. */
export const studio: Style<StudioOptions> = {
  name: 'studio',
  defaults: { shape: 'circle' },
  options: {
    hair: STUDIO_HAIR,
    skin: SKIN_OPTION,
    haircolor: HAIR_NAMES,
    outfit: STUDIO_OUTFITS,
    mouth: STUDIO_MOUTHS,
    glasses: ['none', 'round', 'square'],
    beard: STUDIO_BEARDS,
    eyes: STUDIO_EYES,
    backdrop: STUDIO_BACKDROPS,
    pattern: STUDIO_PATTERNS,
    jewel: STUDIO_JEWELS,
    extra: STUDIO_EXTRAS,
    palette: PRESETS.people,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('studio')
    const h = hueOf(rng)
    const sk = skinOf(rng, opts.skin)
    const t = seedHair(g, opts.haircolor)
    // The bust still draws whether the cut is a woman's or a man's (for the beard rules) and the glasses; the cast draws the rest.
    const P = bustParts(g, { glasses: opts.glasses } as BustOptions, t)
    const men = P.variant === 'men'
    const C = cast8(
      rng,
      CAST,
      opts,
      { mouth: STUDIO_MOUTHS, outfit: STUDIO_OUTFITS, beard: STUDIO_BEARDS },
      men,
      t.grey,
    )
    const backdrop = pk(g, opts.backdrop, STUDIO_BACKDROPS)
    const B = BG[backdrop]
    const ink = lch(0.24, 0.03, 260)
    const cloth = lch(0.56 + g.float(0, 0.14), 0.13, (h + 200) % 360)
    const clothS = lch(0.42 + g.float(0, 0.08), 0.12, (h + 200) % 360)
    const shirt = lch(0.95, 0.01, 90)
    // Jewellery and hats come from their own fork, prints and the iris from another.
    const g2 = rng.fork('studio-detail')
    const W = !men
    g2.pick(['plain', 'plain', 'stripes', 'dots', 'check']) // the lab's line print, kept so later draws stay in place
    const drawnJewel = g2.pick<StudioJewel>(
      W ? ['none', 'hoops', 'studs', 'necklace', 'hoops'] : ['none', 'none', 'none', 'studs'],
    )
    const jewel = STUDIO_JEWELS.includes(opts.jewel!) ? opts.jewel! : drawnJewel
    const big = BIG.includes(C.hair) || C.tall
    const drawnHat = g2.pick<StudioExtra>([
      'none',
      'none',
      'none',
      'none',
      W && !big ? 'sunhat' : 'none',
      !W && ['short', 'fade'].includes(C.hair) ? 'bucket' : 'none',
      big ? 'none' : 'beret',
      W && !big ? 'headband' : 'none',
    ])
    const extra = STUDIO_EXTRAS.includes(opts.extra!) ? opts.extra! : drawnHat
    const hatC = lch(0.62 + g2.float(0, 0.2), 0.08, (h + 40) % 360)
    const hatS = lch(0.42, 0.07, (h + 40) % 360)
    const eyes = pk(g2, opts.eyes, ['open', 'open', 'lashes', 'happy', 'wink', 'sleepy'])
    const drawnMouth = g2.pick([
      C.mouth,
      C.mouth,
      C.mouth,
      C.mouth,
      C.mouth,
      C.mouth,
      C.mouth,
      C.mouth,
      'laugh',
      'o',
    ])
    const mouth = (STUDIO_MOUTHS.includes(opts.mouth!) ? opts.mouth! : drawnMouth) as StudioMouth
    const blush = g2.next() < 0.6
    const g3 = rng.fork('studio-cloth')
    const pattern = pk(g3, opts.pattern, ['plain', 'plain', 'plain', ...STUDIO_PATTERNS.slice(1)])
    const iris = lch(...IRIS[g3.int(0, 4)]!)
    // A small turn of the head and lean of the shoulders, from a fork of their own.
    const pose = rng.fork('studio-pose')
    const HT = `rotate(${f1(pose.float(-5, 5))} 50 72)`
    const BT = `rotate(${f1(pose.float(-2.5, 2.5))} 50 104)`
    const pc = lch(0.88, 0.05, (h + 200) % 360)
    const gold = lch(0.78, 0.12, 82)
    const ey = id('ey')
    const defs: string[] = [clip(ey, C.eyes), clip(id('pr'), C.OUT.base)]
    let prt = ''
    if (pattern !== 'plain') {
      defs.push(print(pattern, id('tp'), cloth, pc, lch(0.74, 0.12, (h + 30) % 360)))
      prt = p(C.OUT.base, `url(#${id('tp')})`)
    }
    let s = p(
      smooth([
        [16, 30],
        [30, 14],
        [56, 10],
        [80, 22],
        [90, 46],
        [84, 70],
        [70, 62],
        [54, 46],
        [34, 44],
        [20, 52],
      ]),
      lch(B[0] - 0.06, B[1] + 0.02, B[2]),
      'opacity=".7"',
    )
    // Under a hat, no hair shows above its brim.
    const hatY = { sunhat: 26, bucket: 30, beret: 27 }[extra as string]
    if (hatY) defs.push(clip(id('hat'), `M0 ${hatY}H100V110H0Z`))
    const under = (x: string) => (hatY && x ? `<g clip-path="url(#${id('hat')})">${x}</g>` : x)
    const back = C.hb ? under(p(C.hb, t.s)) : ''
    let body =
      p(BU.neck, sk.s) +
      p(C.OUT.base, cloth) +
      prt +
      // Folds: the far side and under the collar fall into shade.
      `<g clip-path="url(#${id('pr')})">${ell(76, 100, 17, 22, clothS, 'opacity=".45"')}${p('M40 78Q50 88 60 78Q50 83 40 78Z', clothS, 'opacity=".5"')}</g>` +
      (C.out === 'blazer' ? p('M40 78L50 104L60 78Z', shirt) : '') +
      (C.OUT.over ? p(C.OUT.over, C.out === 'turtle' ? cloth : clothS) : '') +
      ln(C.OUT.line, pattern !== 'plain' ? lch(0.24, 0.05, (h + 200) % 360) : clothS, 0.8)
    let s2 =
      ell(33.4, 48, 3, 5, sk.b) +
      ell(66.6, 48, 3, 5, sk.s) +
      ln(
        'M32.8 45.6Q34.6 47.6 33.4 50.6M67.2 45.6Q65.4 47.6 66.6 50.6',
        sk.line,
        0.6,
        'opacity=".45"',
      ) +
      p(C.head, sk.b)
    defs.push(clip(id('h'), C.head))
    // One lit side and one shadow side, split down the cheek.
    s2 +=
      `<g clip-path="url(#${id('h')})">` +
      ell(41, 42, 8, 13, sk.hi, 'opacity=".7"') +
      p('M55 22C63 36 63 56 53 74H70V22Z', sk.s, 'opacity=".85"') +
      p('M36 60Q50 76 64 60V72H36Z', sk.s, 'opacity=".35"') +
      (C.hf ? p(C.hf, sk.s, 'opacity=".6" transform="translate(0 1.8)"') : '') +
      (blush
        ? ell(40.6, 54.6, 3.6, 2.1, sk.lip, 'opacity=".3"') +
          ell(59.4, 54.6, 3.6, 2.1, sk.lip, 'opacity=".3"')
        : '') +
      `</g>`
    // The backdrop blob stays put; everything after this belongs to the head.
    const blob = s
    s = s2
    if (C.hx) s += under(p(C.hx, t.b, 'opacity=".42"'))
    if (C.beardD)
      s += p(
        C.beardD,
        hairShade(t, sk),
        'fill-rule="evenodd"' + (C.beard === 'stubble' ? ' opacity=".55"' : ''),
      )
    if (C.hf) {
      defs.push(clip(id('hf'), C.hf))
      s += under(
        p(C.hf, t.b) +
          `<g clip-path="url(#${id('hf')})">${p('M28 25Q50 15 74 27L73 31.6Q50 20 28 30Z', t.hi, 'opacity=".34"')}</g>`,
      )
    }
    const [eL, eR] = C.eyes.split(/(?=M)/) as [string, string]
    const [lL, lR] = C.lid.split(/(?=M)/) as [string, string]
    const r = 1.5
    /** One open eye: white, coloured iris, pupil, catchlight and a firm upper lid; `sleepy` lowers the lid. */
    const eye = (i: 0 | 1, sleepy = false) => {
      const [x, y] = C.iris[i]!
      return (
        p(i ? eR : eL, '#fbf8f2') +
        `<g clip-path="url(#${ey})">${ci(x, y, r, iris)}${ci(x, y, 0.7, '#1c1512')}${ci(x + 0.5, y - 0.5, 0.45, '#fff')}${
          sleepy ? p(`M${x - 4.4} 40H${x + 4.4}V47.2Q${x} 46.2 ${x - 4.4} 47.2Z`, sk.b) : ''
        }</g>` +
        ln(sleepy ? `M${x - 3.6} 47.2Q${x} 46.2 ${x + 3.6} 47.2` : i ? lR : lL, ink, 1)
      )
    }
    const lashes = ln('M39.4 46.6L37.6 45M60.6 46.6L62.4 45', ink, 0.9)
    // `lashes` is the full set: three flicks an eye, where `open` gives women only the outer one.
    const full = ln(
      'M40.6 46.1L39.4 44.1M42 45.6L41.5 43.5M59.4 46.1L60.6 44.1M58 45.6L58.5 43.5',
      ink,
      0.8,
    )
    s += {
      open: () => eye(0) + eye(1) + (W ? lashes : ''),
      lashes: () => eye(0) + eye(1) + lashes + full,
      happy: () => ln(ARC[0] + ARC[1], ink, 1.1),
      wink: () => eye(0) + ln(ARC[1], ink, 1.1),
      sleepy: () => eye(0, true) + eye(1, true),
    }[eyes]()
    s +=
      ln(C.brows, hairShade(t, sk), 1.3) +
      ln(C.nose, sk.line, 0.8) +
      ci(51.2, 54.8, 0.7, '#fff', 'opacity=".35"')
    const dark = lch(0.3, 0.08, 20)
    s +=
      mouth === 'laugh'
        ? p('M44.2 59.8Q50 61 55.8 59.8Q54.6 66.4 50 66.6Q45.4 66.4 44.2 59.8Z', dark) +
          p('M45 60.4Q50 61.4 55 60.4L54.6 62Q50 63 45.4 62Z', '#fbf8f2') +
          p('M46.8 65Q50 62.8 53.2 65Q51.6 66.4 50 66.5Q48.4 66.4 46.8 65Z', sk.lip)
        : mouth === 'o'
          ? ell(50, 62, 2.2, 2.6, dark) +
            ln('M47.6 62a2.4 2.8 0 1 0 4.8 0a2.4 2.8 0 1 0-4.8 0Z', sk.lip, 0.8)
          : p(C.M[1], sk.lip) +
            (C.teeth ? p(C.teeth, '#fbf8f2') : '') +
            (mouth === 'grin'
              ? p('M45.6 60.6Q50 61.6 54.4 60.6Q50 62.6 45.6 60.6Z', '#fbf8f2')
              : '') +
            ln(C.M[0], sk.line, 0.8)
    s +=
      under(C.hl ? ln(C.hl, t.hi, 0.7, 'opacity=".55"') : '') +
      (C.ht ? p(C.ht, t.b) : '') +
      (C.ha ? p(C.ha, hatC) : '')
    if (jewel === 'necklace' && C.out !== 'turtle')
      body += ln('M42.6 78.6Q50 87 57.4 78.6', gold, 0.7) + ci(50, 83.6, 1.3, gold)
    if (jewel === 'hoops')
      s += [33.4, 66.6]
        .map((x) => ci(x, 54.6, 2, 'none', `stroke="${gold}" stroke-width=".8"`))
        .join('')
    if (jewel === 'studs') s += [33.4, 66.6].map((x) => ci(x, 52.8, 0.95, gold)).join('')
    if (extra === 'sunhat')
      s +=
        ell(50, 29, 27, 5.2, hatC) +
        p('M36.4 29C36.4 18 42 12.6 50 12.6C58 12.6 63.6 18 63.6 29Z', hatC) +
        p('M36.4 25.4H63.6V29H36.4Z', hatS) +
        ln('M24 29.4Q50 35 76 29.4', hatS, 0.6, 'opacity=".6"')
    if (extra === 'bucket')
      s +=
        p('M34.6 33L38 18Q50 13.4 62 18L65.4 33Z', hatC) +
        p('M28 34Q50 26.6 72 34Q72 38 66 37.4Q50 33.4 34 37.4Q28 38 28 34Z', hatS) +
        ln('M37 23Q50 19.6 63 23', hatS, 0.6)
    if (extra === 'beret')
      s +=
        p('M32.6 35Q29 25 41 20.4Q53 16.4 64.6 22Q71 27 67 34Q50 30.4 32.6 35Z', hatC) +
        p('M32.6 35Q50 30.4 67 34L67.4 36Q50 32.6 32.8 37Z', hatS) +
        ci(52, 18.2, 1.5, hatS)
    if (extra === 'headband')
      s +=
        ln('M33.8 40C34 30 41 24.4 50 24.4C59 24.4 66 30 66.2 40', hatC, 3) +
        ln('M35.4 36Q42 27 50 26.6', '#fff', 0.7, 'opacity=".35"')
    if (P.gl !== 'none')
      s +=
        P.gl === 'round'
          ? ln(
              'M39 47.4A4.6 4.6 0 1 1 48.2 47.4A4.6 4.6 0 1 1 39 47.4ZM51.8 47.4A4.6 4.6 0 1 1 61 47.4A4.6 4.6 0 1 1 51.8 47.4ZM48.2 46.8Q50 45.6 51.8 46.8',
              ink,
              0.9,
            )
          : ln(
              rr(38.6, 43.6, 9.8, 7.4, 2) +
                rr(51.6, 43.6, 9.8, 7.4, 2) +
                'M48.4 46.6Q50 45.6 51.6 46.6',
              ink,
              0.9,
            )
    const picks = {
      variant: P.variant,
      hair: C.hair,
      outfit: C.out,
      mouth,
      eyes,
      glasses: P.gl,
      beard: C.beard,
      backdrop,
      pattern,
      jewel,
      extra,
      skin: sk.i,
    }
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      lch(...B),
      defs,
      `<g transform="${frame8(C, 1.22)}">${blob}<g transform="${HT}">${back}</g><g transform="${BT}">${body}</g><g transform="${HT}">${s}</g></g>`,
      picks,
      [...keepOf(sk, t), hairShade(t, sk)],
      'circle',
    )
  },
}
