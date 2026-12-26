import type { Rendered, Style } from '../create.ts'
import { ci, ell, framed, hueOf, lch, ln, mir, p, pk, shapeOf, SHAPE_NAMES } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type OrigamiAnimal =
  | 'fox'
  | 'bunny'
  | 'cat'
  | 'bear'
  | 'panda'
  | 'owl'
  | 'penguin'
  | 'frog'
  | 'mouse'
  | 'koala'
  | 'dog'
  | 'lion'
  | 'tiger'
  | 'leopard'
  | 'elephant'
  | 'wolf'
  | 'snake'
  | 'rhino'
  | 'giraffe'
  | 'zebra'
  | 'monkey'
  | 'deer'
  | 'crane'
  | 'whale'
  | 'turtle'
  | 'swan'
  | 'butterfly'
  | 'fish'
export type OrigamiMouth = 'happy' | 'smile' | 'o' | 'smirk' | 'calm'
export type OrigamiEyes = 'dot' | 'arc' | 'wink'
export type OrigamiScheme = 'natural' | 'bright'
export type OrigamiPattern = 'dots' | 'stripes' | 'checks' | 'waves' | 'plain'
export type OrigamiOptions = {
  animal?: OrigamiAnimal
  mouth?: OrigamiMouth
  eyes?: OrigamiEyes
  /** `bright` folds the animal from the seed's own colour. */
  scheme?: OrigamiScheme
  /** The print on the paper's front; the plain reverse shows where the paper turns over. */
  pattern?: OrigamiPattern
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

type L3 = readonly [number, number, number]
/**
 * One fold. `f` facets are drawn as they are, `s` facets are the left half of a front view and are
 * mirrored. Facets are split by spaces. A facet is a shade digit, then its points as x and y
 * characters on a grid of 2: '(' is 0, ')' is 2, up to 'Z' at 100. Shades: 0 to 3 the printed front (light to dark), 4 and 5
 * the plain reverse, 6 dark paper, 7 the beak and feet colour. `e` the eye (mirrored with `s`),
 * `m` the mouth, `r` the eye size, `l` paper strips (antlers, tails), `k` ink marks (stripes, spots).
 */
type Fold = {
  c: L3
  f?: string
  s?: string
  e?: string
  m?: string
  r?: number
  l?: string
  k?: string
}
// A four-legged walk, shared by the big animals: far legs, body, near legs.
const WALK = '3=H@H@R=R 3GHJHJRGR 17?M>RDPK8K4E 07?M>KD9E 27H<H<S8S 2JHOHOSKS'
const SIT = '1AD:G7SAS 0A79:7@;EAF'
const F: Record<OrigamiAnimal, Fold> = {
  fox: {
    c: [0.66, 0.16, 48],
    f: '1ASTHPS 4PKTHSO 29ACEHS 19AHS7S 45E:G9S5S 47990<8 1:8=1?; 0.?98<A 4.?<A6D',
    e: '7=',
    m: '3@',
  },
  bunny: {
    c: [0.86, 0.03, 60],
    f: '2<=B.@? 19<<,>= 4;;</=< 1:EECMILS9S7L 2ECMILSDK 4MKRMNQ 02A9;?>=E6F',
    e: '8@',
    m: '6C',
  },
  cat: {
    c: [0.6, 0.03, 260],
    f: '2GSQQSAP@NO',
    s: SIT + ' 19;81?8 4:994>8 0=LALAS=S',
    e: '=?',
    m: 'AC',
  },
  bear: {
    c: [0.5, 0.07, 55],
    f: WALK + ' 0-C2;9;;E3G 13<478:',
    e: '3@',
    m: '2D',
  },
  panda: {
    c: [0.96, 0.005, 90],
    s: '0AE8H6SAS 69G>H=N8L 66M=Q;T4S 68973=6 0A6986?:EAF 6:=><?@;B',
    e: '=?',
    m: 'AD',
  },
  owl: {
    c: [0.58, 0.08, 60],
    s: '19;60>8 0A79:6F:QAS 4A::<9CAE 28?4I:R<F 7@BABAE',
    e: '=@',
    m: 'AG',
    r: 1.8,
  },
  penguin: {
    c: [0.3, 0.02, 260],
    s: '7;RARAU:U 0A1;47D9RAT 4A:<=;K=RAS 18<2I8H 7?9A8A<',
    e: '>7',
    m: 'A>',
  },
  frog: {
    c: [0.66, 0.15, 140],
    s: '2:H0J2R=P 0A:9=7F;MAN 1;I6R>Q 19>97?: 4AC=E=KAM',
    e: '<<',
    m: 'AB',
  },
  mouse: {
    c: [0.72, 0.015, 250],
    l: 'M66 80Q84 84 88 70',
    f: '15K<CGDLMIR7R 0<CGDIJ>I 17B7;<9?=<C 49A9<<;=>;B 0-K6C<E:M2N',
    e: '5H',
    m: '2K',
  },
  koala: {
    c: [0.66, 0.01, 250],
    s: SIT + ' 18:/6.?5B 46;191>5@ 6?>A=AC?B',
    e: '<?',
    m: 'AE',
  },
  dog: {
    c: [0.72, 0.08, 70],
    f: '2JOSFPR 19AGGLS7S 27H;H;S7S 00>48<8>@:D0C 1.=3<3C.B 298?9>C:B',
    e: '7=',
    m: '2A',
  },
  lion: {
    c: [0.76, 0.12, 78],
    l: 'M82 52Q92 48 92 38',
    f: WALK + ' 3,?0693@9@F9K0I 0.A3;9<:D3F',
    e: '4@',
    m: '0D',
  },
  tiger: {
    c: [0.68, 0.16, 52],
    l: 'M82 52Q92 48 92 38',
    f: WALK + ' 0-B2;9;;E3G 12<377:',
    e: '3@',
    m: '2D',
    k: 'M44 46L46 56M54 45L56 56M64 45L66 56M74 48L74 56M30 42L32 48',
  },
  leopard: {
    c: [0.8, 0.11, 82],
    l: 'M82 54Q96 60 92 78',
    f: WALK + ' 0-B2;9;;E3G 12<377:',
    e: '3@',
    m: '2D',
    k: 'M40 52h0M50 50h0M60 54h0M70 50h0M46 60h0M66 60h0M30 48h0',
  },
  elephant: {
    c: [0.68, 0.015, 260],
    f: WALK + ' 0/<56=7>D6F 1/>3@2K4O0P.K 478?7A@=F8D',
    e: '4<',
    m: '4E',
  },
  wolf: {
    c: [0.64, 0.02, 250],
    f: '2ESRLQS 29?CEHS 19?HS7S 45C:E9S5S 1879-=5 2;6?/@9 0/9:5>= 4/9>=8@',
    e: '89',
    m: '4;',
  },
  snake: {
    c: [0.66, 0.15, 148],
    f: '4SMXPST 0SMFGFNST 1FG;N;UFN 0;N1F.K;U 12H.J0=5= 0-;36994>',
    e: '3:',
    m: '2;',
  },
  rhino: {
    c: [0.62, 0.015, 70],
    f: WALK + ' 0,B2::;;E1G 15;669: 4-A,91? 41=194<',
    e: '4?',
    m: '1D',
  },
  giraffe: {
    c: [0.82, 0.12, 82],
    l: 'M32 18L30 10M38 16L38 8',
    f: '3BGDGDTBT 3KGMGMTKT 1?AOAPH@I 2@GCGBU@U 2MGPGPUMU 0?DDB<395 0157/=3:7',
    e: '83',
    m: '55',
    k: 'M52 56h0M62 56h0M72 56h0M44 40h0M44 30h0',
  },
  zebra: {
    c: [0.95, 0.005, 90],
    f: WALK + ' 07B<@7537 0-<25867=1@ 64583<?:@ 6-</;0@-?',
    e: '49',
    m: '3>',
    k: 'M46 46L48 56M56 45L58 56M66 46L68 56M30 32L36 34M32 40L38 42',
  },
  monkey: {
    c: [0.54, 0.07, 55],
    l: 'M66 84Q86 84 84 64Q82 52 74 56',
    s: SIT + ' 18=4<3A7B 4A<;=:C=FAF',
    e: '>@',
    m: 'AD',
  },
  deer: {
    c: [0.62, 0.1, 58],
    l: 'M30 26L26 12L20 8M26 14L32 6M36 28L40 14L36 8M40 16L46 10',
    f: '3>G@G@T>T 3IGKGKTIT 1;@M?PF=H 2<G?G>U<U 2LFOFOUMU 0;C?A986: 0/;56:86= 4578498',
    e: '59',
    m: '3;',
  },
  crane: {
    c: [0.6, 0.18, 22],
    f: '5>EL/GF 2FIT6IF 1:I36=G 2/565+> 19HADAN 2ADIHAN 0;F@-FE 4>E@-FE',
    e: '27',
    m: '/9',
  },
  whale: {
    c: [0.52, 0.1, 245],
    f: '2IBS<PG 1P?U5W> 3PAW>XE 1.F?ELCOHBM5L 0.F5=B<LC?E 40H?HKHBL6L 2<GCH?M',
    e: '5C',
    m: '1G',
  },
  turtle: {
    c: [0.6, 0.12, 150],
    s: '2;<163? 2;H2O8O 1A/>2?8A8 1AM@RAR 0A79;7C9JAN 1A<<?<FAI',
    e: '?3',
    m: 'A5',
    r: 1.3,
  },
  swan: {
    c: [0.94, 0.01, 90],
    f: '16GPDU?RHIM:M 49IKHHL<L 0=FO;SAMG 17I;G9364 0549/=498 7631676',
    e: ':2',
    m: ':5',
  },
  butterfly: {
    c: [0.76, 0.15, 70],
    l: 'M48 36Q42 24 36 22M52 36Q58 24 64 22',
    s: '1AB3D4O=M 0A?71-40?@B 475173= 6A8?;@KAM',
    e: '@;',
    m: 'A=',
    r: 0.9,
  },
  fish: {
    c: [0.7, 0.16, 40],
    f: '2G@S6P@SJ 299A3C< 0.A<8I@<A 1.A<AI@<J 49H?M@G',
    e: '5?',
    m: '3B',
  },
}
export const ORIGAMI_ANIMAL = Object.keys(F) as readonly OrigamiAnimal[]
// The folds the paper suits best are seeded twice as often.
/** Two characters a point, on a grid of 2: '(' is 0, 'Z' is 100. */
const nums = (q = '') => [...q].map((c) => (c.charCodeAt(0) - 40) * 2)
const POOL = [
  ...ORIGAMI_ANIMAL,
  ...ORIGAMI_ANIMAL.slice(22),
  'fox',
  'deer',
  'bunny',
  'elephant',
] as const
export const ORIGAMI_MOUTH: readonly OrigamiMouth[] = ['happy', 'smile', 'o', 'smirk', 'calm']
export const ORIGAMI_EYES: readonly OrigamiEyes[] = ['dot', 'arc', 'wink']
export const ORIGAMI_SCHEME: readonly OrigamiScheme[] = ['natural', 'bright']
export const ORIGAMI_PATTERN: readonly OrigamiPattern[] = [
  'dots',
  'stripes',
  'checks',
  'waves',
  'plain',
]
// Each mouth from its left corner.
const MOUTH: Record<OrigamiMouth, string> = {
  happy: 'l1.2 1 1.2-1 1.2 1 1.2-1',
  smile: 'q2.4 2.2 4.8 0',
  o: '',
  smirk: 'm.2 .6q2.8 1 4.4-1.2',
  calm: 'm.4 .6h4',
}

/** Whole animals folded from printed paper, crisp creases and the plain reverse showing. */
export const origami: Style<OrigamiOptions> = {
  name: 'origami',
  defaults: { shape: 'squircle' },
  options: {
    animal: ORIGAMI_ANIMAL,
    mouth: ORIGAMI_MOUTH,
    eyes: ORIGAMI_EYES,
    scheme: ORIGAMI_SCHEME,
    pattern: ORIGAMI_PATTERN,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    const g = rng.fork('origami')
    const h = hueOf(rng)
    // Every pick is drawn, in this order, whether or not its option is set.
    const drawn = g.pick(POOL)
    const a = ORIGAMI_ANIMAL.includes(opts.animal as OrigamiAnimal)
      ? (opts.animal as OrigamiAnimal)
      : drawn
    const face = pk(g, opts.mouth, ORIGAMI_MOUTH)
    const eyes = pk(g, opts.eyes, ORIGAMI_EYES)
    const scheme = pk(g, opts.scheme, ORIGAMI_SCHEME)
    const pattern = pk(g, opts.pattern, ORIGAMI_PATTERN)
    const flip = g.next() < 0.5
    const A = F[a]
    const [l0, c0, h0] = scheme === 'bright' ? [0.64, 0.15, h] : A.c
    const ink = lch(0.22, 0.03, h0)
    const pt = id('pt')
    // Shades: the printed front, the plain reverse, dark paper, and the beak colour.
    const C = (k: number) =>
      k < 4
        ? lch(l0 + (1 - k) * 0.06, c0, h0)
        : k < 6
          ? lch(0.97 - (k - 4) * 0.06, 0.02, 85)
          : k < 7
            ? lch(0.27, 0.02, h0)
            : lch(0.74, 0.15, 62)
    const crease = `stroke="${lch(Math.min(l0, 0.8) - 0.2, c0 * 0.8, h0)}" stroke-opacity=".5" stroke-width=".6"`
    const facet = (q: string, m: boolean) => {
      const n = nums(q)
      let d = ''
      for (let i = 1; i < n.length; i += 2)
        d += (i > 1 ? 'L' : 'M') + (m ? 100 - n[i]! : n[i]) + ' ' + n[i + 1]
      d += 'Z'
      // The right half of a front view turns from the light.
      const k = +q[0]! + (m && '0124'.includes(q[0]!) ? 1 : 0)
      return p(d, C(k), crease) + (k < 4 && pattern !== 'plain' ? p(d, `url(#${pt})`) : '')
    }
    let s = ''
    if (A.l) s += ln(A.l, C(2), 2.4)
    for (const q of A.f?.split(' ') ?? []) s += facet(q, false)
    for (const q of A.s?.split(' ') ?? []) s += facet(q, false) + facet(q, true)
    if (A.k) s += ln(A.k, ink, 2.2)
    // Eyes and mouth: a crease's worth of ink, never mean.
    const light = l0 < 0.45 || a === 'panda' || a === 'butterfly'
    const ec = light ? '#fff' : ink
    const r = A.r ?? 1.5
    const [ex, y] = nums(A.e) as [number, number]
    if (A.e) {
      const eye = (x: number, shut: boolean) =>
        shut
          ? ln(`M${x - r * 1.6} ${y + 0.4}q${r * 1.6} ${-r * 2} ${r * 3.2} 0`, ec, 0.9)
          : ci(x, y, r, ec) + ci(x + r * 0.4, y - r * 0.4, r * 0.35, light ? ink : '#fff')
      // A profile shows one eye, so its wink is a squeezed chevron, apart from the calm arc.
      if (eyes === 'wink' && !A.s)
        s += ln(`M${ex + r} ${y - r}L${ex - r} ${y}L${ex + r} ${y + r}`, ec, 0.9)
      else s += eye(ex, eyes === 'arc')
      if (A.s) s += eye(100 - ex, eyes !== 'dot')
    }
    if (A.m) {
      const [x, y] = nums(A.m) as [number, number]
      // The penguin's mouth sits on its white front.
      const mc = a === 'penguin' ? ink : ec
      s +=
        face === 'o' ? ell(x, y + 0.6, 0.9, 1.1, mc) : ln(`M${x - 2.4} ${y}${MOUTH[face]}`, mc, 0.8)
    }
    const motif = l0 > 0.7 ? lch(l0 - 0.2, c0 + 0.04, h0) : lch(0.96, 0.03, 85)
    const defs = [
      `<pattern id="${pt}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${pattern === 'checks' ? 0 : 45})">${
        pattern === 'dots'
          ? ci(3, 3, 1.1, motif)
          : pattern === 'stripes'
            ? `<rect width="2" height="6" fill="${motif}"/>`
            : pattern === 'checks'
              ? `<path d="M0 0h3v3H0ZM3 3h3v3H3Z" fill="${motif}" opacity=".7"/>`
              : ln('M0 3Q1.5 1 3 3T6 3', motif, 0.8)
      }</pattern>`,
    ]
    const bg = lch(0.9, 0.04, (h + 180) % 360)
    const bgD = lch(0.86, 0.045, (h + 180) % 360)
    const shape = shapeOf(opts.shape)
    // The fold shadow is part of the backdrop, so it goes with it.
    return framed(
      id,
      shape,
      bg,
      pattern === 'plain' ? [] : defs,
      (shape === 'none' ? '' : p('M0 0L100 100H0Z', bgD)) + (flip && !A.s ? mir(s) : s),
      { animal: a, mouth: face, eyes, scheme, pattern },
    )
  },
}
