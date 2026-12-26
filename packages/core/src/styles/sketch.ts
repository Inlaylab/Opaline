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
import { BEARD8, cast8, cutsOf, frame8, type Beard8, type CastSpec } from '../parts/bust8.ts'
import * as C8 from '../parts/cuts8.ts'
import {
  ci,
  clip,
  ell,
  f1,
  framed,
  keepOf,
  lch,
  ln,
  p,
  rr,
  shapeOf,
  SHAPE_NAMES,
  skinOf,
  two,
  HAIR_NAMES,
  SKIN_OPTION,
  type HairName,
  type SkinName,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type SketchExtra = 'none' | 'headphones' | 'cap' | 'beanie' | 'glasses' | 'shades'
export type SketchHair =
  | 'shag'
  | 'curlybob'
  | 'curly'
  | 'wolf'
  | 'waterfall'
  | 'sweep'
  | 'crownbraid'
  | 'pixiecrop'
  | 'wavytop'
  | 'mullet'
  | 'flop'
  | 'mop'
  | 'spiky'
  | 'bedhead'
  | 'droplocs'
  | 'wings'
export type SketchOutfit =
  | 'overalls'
  | 'muffler'
  | 'puffer'
  | 'bibcollar'
  | 'scoop'
  | 'henley'
  | 'hoodie'
  | 'zip'
  | 'blazer'
  | 'crew'
  | 'turtle'
  | 'shirt'
export type SketchMouth =
  'lopsided' | 'tiny' | 'ooh' | 'laugh' | 'dimple' | 'smile' | 'beam' | 'grin' | 'smirk' | 'calm'
export type SketchBeard = Beard8 | 'short'
export type SketchOptions = Pick<BustOptions, 'glasses'> & {
  hair?: SketchHair
  outfit?: SketchOutfit
  mouth?: SketchMouth
  /** Never seeded on women, cuts women also wear, or grey or white hair; set it to have one anyway. */
  beard?: SketchBeard
  /** Skin tone; the seed picks one when unset. */
  skin?: SkinName
  /** Natural hair colour; the seed picks one when unset. */
  haircolor?: HairName
  /**
   * Seeded caps and beanies sit only on short cuts; asking puts one on any cut. `none` also drops
   * seeded glasses, and `glasses` is a round pair unless the `glasses` option says `square`.
   */
  extra?: SketchExtra
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

export const SKETCH_EXTRAS: readonly SketchExtra[] = [
  'none',
  'headphones',
  'cap',
  'beanie',
  'glasses',
  'shades',
]
const MEN_EXTRA: readonly SketchExtra[] = [
  'none',
  'none',
  'headphones',
  'cap',
  'beanie',
  'glasses',
  'shades',
]
const WOMEN_EXTRA: readonly SketchExtra[] = [
  'none',
  'none',
  'headphones',
  'glasses',
  'shades',
  'glasses',
]
const SHORT = ['short', 'buzz', 'swept', 'fade', 'crop']
const CAST: CastSpec = {
  key: 'cast-sketch',
  cuts: {
    shag: C8.shag,
    curlybob: C8.curlybob,
    waterfall: C8.waterfall,
    sweep: C8.sweep,
    crownbraid: C8.crownbraid,
    pixiecrop: C8.pixiecrop,
    wavytop: C8.wavytop,
    flop: C8.flop,
    mop: C8.mop,
    bedhead: C8.bedhead,
    droplocs: C8.droplocs,
    wings: C8.wings,
  },
  w: ['curly', 'wolf', 'waterfall', 'sweep', 'crownbraid', 'pixiecrop', 'shag', 'curlybob'],
  m: ['wavytop', 'mullet', 'flop', 'mop', 'spiky', 'bedhead', 'droplocs', 'wings'],
  heads: ['round', 'soft', 'long', 'diamond'],
  eyes: ['soft', 'round', 'tall'],
  brows: ['soft', 'short', 'one'],
  mouths: ['lopsided', 'tiny', 'ooh', 'laugh', 'dimple', 'smile'],
  outs: ['overalls', 'muffler', 'puffer', 'bibcollar', 'scoop', 'henley'],
  noses: ['hook', 'button', 'wide'],
}
const uniq = <T>(...l: (readonly T[])[]): T[] => [...new Set(l.flat())]
export const SKETCH_HAIR = cutsOf(CAST) as readonly SketchHair[]
export const SKETCH_OUTFITS = uniq<string>(CAST.outs, BUST_OUTFITS) as readonly SketchOutfit[]
export const SKETCH_MOUTHS = uniq<string>(CAST.mouths!, BUST_MOUTHS) as readonly SketchMouth[]
export const SKETCH_BEARDS: readonly SketchBeard[] = [...BEARD8, 'short']
const BG: readonly (readonly [number, number, number])[] = [
  [0.86, 0.06, 150],
  [0.9, 0.08, 92],
  [0.86, 0.06, 40],
  [0.86, 0.05, 10],
  [0.86, 0.05, 240],
  [0.84, 0.05, 300],
]
const EARS = 'M30.4 48a3 5 0 1 0 6 0a3 5 0 1 0-6 0ZM63.6 48a3 5 0 1 0 6 0a3 5 0 1 0-6 0Z'

/** Coloured pencil on cream paper: a hatched colour disc, an ink line, hatched hair and clothes. */
export const sketch: Style<SketchOptions> = {
  name: 'sketch',
  defaults: { shape: 'circle' },
  options: {
    hair: SKETCH_HAIR,
    outfit: SKETCH_OUTFITS,
    mouth: SKETCH_MOUTHS,
    glasses: ['none', 'round', 'square'],
    beard: SKETCH_BEARDS,
    skin: SKIN_OPTION,
    haircolor: HAIR_NAMES,
    extra: SKETCH_EXTRAS,
    palette: PRESETS.people,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('sketch')
    const sk = skinOf(rng, opts.skin)
    const t = seedHair(g, opts.haircolor)
    // The bust still draws whether the cut is a woman's or a man's (for the beard rules) and the glasses; the cast draws the rest.
    const P = bustParts(g, { glasses: opts.glasses } as BustOptions, t)
    const men = P.variant === 'men'
    const C = cast8(
      rng,
      CAST,
      opts,
      { mouth: SKETCH_MOUTHS, outfit: SKETCH_OUTFITS, beard: SKETCH_BEARDS },
      men,
      t.grey,
    )
    const bg = BG[g.int(0, 5)]!
    const hue2 = g.pick([20, 55, 140, 200, 240, 290, 330])
    const freckles = g.pick(['no', 'no', 'yes']) === 'yes'
    const drawn = g.pick(men ? MEN_EXTRA : WOMEN_EXTRA)
    const asked = SKETCH_EXTRAS.includes(opts.extra as SketchExtra)
    let extra = asked ? opts.extra! : drawn
    // Seeded hats only sit on short cuts, so no seeded hat over long hair can read as a head wrap.
    if (!asked && (extra === 'cap' || extra === 'beanie') && !SHORT.includes(C.hair))
      extra = 'headphones'
    // Headphones over pointed cuts read as a crown, so a seed never pairs them.
    if (!asked && extra === 'headphones' && ['spiky', 'pixiecrop', 'bedhead'].includes(C.hair))
      extra = 'none'
    // Set glasses, `none` included, replace seeded eyewear.
    const askedGl = ['none', 'round', 'square'].includes(opts.glasses as string)
    if (!asked && (extra === 'shades' || extra === 'glasses') && askedGl) extra = 'none'
    // `extra: 'none'` means a bare face: only set glasses stay.
    const gl = asked && extra === 'none' && !askedGl ? 'none' : P.gl
    // Under a hat, no hair shows above its brim.
    const hatY = extra === 'cap' ? 36 : extra === 'beanie' ? 35 : 0
    const under = (x: string) => (hatY && x ? `<g clip-path="url(#${id('hat')})">${x}</g>` : x)
    // The lab's wobble filter becomes a second, faint pencil pass slightly off the first.
    const pencil = (x: string) => x + `<g opacity=".3" transform="translate(.35 .25)">${x}</g>`
    const ink = lch(Math.min(0.27, sk.l - 0.2), 0.05, 40)
    const cloth = lch(0.62 + g.float(0, 0.12), 0.11, hue2)
    const clothS = lch(0.5, 0.1, hue2)
    const acc = lch(0.66, 0.15, (hue2 + 160) % 360)
    const accD = lch(0.5, 0.14, (hue2 + 160) % 360)
    g.int(1, 99) // the lab's wobble seed, kept so later draws stay in place
    const U = (n: string) => `url(#${id(n)})`
    const defs = [
      `<pattern id="${id('sb')}" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><path d="M0 0V2.4" stroke="${lch(bg[0] - 0.12, bg[1] * 2.2, bg[2])}" stroke-width="1.25"/></pattern>`,
      `<pattern id="${id('xh')}" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)"><path d="M0 0V2.2" stroke="${ink}" stroke-width=".35"/></pattern>`,
      `<pattern id="${id('h')}" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V2.6" stroke="${t.s}" stroke-width=".7" opacity=".85"/></pattern>`,
      clip(id('c'), C.head),
      // Pencil grain: short broken strokes at two angles, laid over the whole drawing.
      `<pattern id="${id('pg')}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><path d="M.4 1.2h1.6M2.8 3.6h1.4M1.2 4.4l.9-.5M3.6.8l.8.5" stroke="${ink}" stroke-width=".3" stroke-linecap="round"/></pattern>`,
    ]
    if (hatY) defs.push(clip(id('hat'), `M0 50H27L30 ${hatY}H70L73 50H100V110H0Z`))
    const line: string[] = []
    let s = ''
    if (C.hb) {
      // Its line goes down now, so the head drawn next hides the part behind it.
      s += under(p(C.hb, t.s) + p(C.hb, U('h'), 'opacity=".6"') + pencil(ln(C.hb, ink, 0.95)))
    }
    s +=
      p(BU.neck, sk.s) +
      p(C.OUT.base, cloth) +
      (C.OUT.over ? p(C.OUT.over, clothS) : '') +
      p(C.OUT.base, U('h'), 'opacity=".35"')
    line.push(C.OUT.base, C.OUT.line)
    if (C.OUT.over) line.push(C.OUT.over)
    s += p(EARS, sk.b) + pencil(ln(EARS, ink, 0.95)) + p(C.head, sk.b)
    // Under the front hair, so no bald crown line shows through it.
    s += pencil(ln(C.head, ink, 0.95))
    s += `<g clip-path="${U('c')}">${p('M60 30Q72 50 62 70H80V30Z', sk.s, 'opacity=".5"') + p('M61 32Q71 50 62 68H80V32Z', U('xh'), 'opacity=".45"')}</g>`
    if (C.hx) s += under(p(C.hx, t.b, 'opacity=".4"'))
    if (C.beardD) {
      s += p(
        C.beardD,
        hairShade(t, sk),
        'fill-rule="evenodd"' + (C.beard === 'stubble' ? ' opacity=".55"' : ''),
      )
      if (C.beard === 'short' || C.beard === 'boxed') line.push(C.beardD.split('Z')[0] + 'Z')
    }
    if (C.hf) {
      s += under(p(C.hf, t.b) + p(C.hf, U('h')))
    }
    // Face.
    s += two(ell(39, 55, 3.6, 2.2, sk.blush, 'opacity=".6"'))
    if (freckles)
      s += [
        [40, 53],
        [42.4, 54.6],
        [38.4, 55.4],
        [41.2, 56.6],
      ]
        .map(([x, y]) => two(ci(x!, y!, 0.42, sk.d)))
        .join('')
    s +=
      C.iris
        .map(([x, y]) => ci(x, y + 0.2, 1.7, ink) + ci(x + 0.5, y - 0.4, 0.45, '#fff'))
        .join('') + ln(C.lid, ink, 0.7)
    s += ln(C.brows, hairShade(t, sk), 1.4) + ln(C.nose, ink, 0.75)
    s +=
      p(C.M[1], sk.lip) +
      (C.teeth ? p(C.teeth, '#fbf8f2') : '') +
      (C.mouth === 'grin' ? p('M45.6 60.6Q50 61.6 54.4 60.6Q50 62.6 45.6 60.6Z', '#fbf8f2') : '')
    line.push(C.M[0])
    if (!men && g.next() < 0.6) s += ln('M32.6 53.4a2.6 3 0 1 0 0.1 0', lch(0.78, 0.12, 85), 1)
    if (C.hl) line.push(C.hl)
    if (C.ht) {
      s += p(C.ht, t.b)
      line.push(C.ht)
    }
    if (C.ha) {
      s += p(C.ha, acc)
      line.push(C.ha)
    }
    // Extras.
    if (extra === 'headphones') {
      const a = rr(26.6, 42, 7, 13, 3.4),
        b = rr(66.4, 42, 7, 13, 3.4)
      s += ln('M30 48C29 26 38 16 50 16C62 16 71 26 70 48', acc, 2.6) + p(a, acc) + p(b, acc)
      line.push(a, b)
    }
    if (extra === 'cap') {
      const d = 'M31 38C31 25 40 18 50 18C60 18 69 25 69 38Z'
      s += p(d, acc) + ell(50, 38, 21, 3.6, accD) + ci(50, 18.6, 1.4, accD)
      line.push(d)
    }
    if (extra === 'beanie') {
      const d = 'M30 39C30 23 39 15 50 15C61 15 70 23 70 39Z',
        c = rr(29, 34, 42, 8, 4)
      s +=
        p(d, acc) +
        p(c, lch(0.56, 0.14, (hue2 + 160) % 360)) +
        ln(
          'M36 34V42M41 34V42M46 34V42M51 34V42M56 34V42M61 34V42M66 34V42',
          lch(0.46, 0.12, (hue2 + 160) % 360),
          0.6,
        )
      line.push(d, c)
    }
    // A set `glasses` draws over any extra but shades; seeded glasses only on a bare head. The
    // `glasses` extra is a round pair unless `glasses` says square.
    const square = gl === 'square' && (askedGl || extra === 'none')
    const glOk = extra === 'none' || (askedGl && extra !== 'shades')
    if ((extra === 'glasses' && !square) || (gl === 'round' && glOk && extra !== 'glasses'))
      s += ln(
        'M38.6 47.4A4.8 4.8 0 1 1 48.2 47.4A4.8 4.8 0 1 1 38.6 47.4ZM51.8 47.4A4.8 4.8 0 1 1 61.4 47.4A4.8 4.8 0 1 1 51.8 47.4ZM48.2 46.8Q50 45.6 51.8 46.8',
        ink,
        1,
      )
    if (square && glOk)
      s += ln(
        rr(38.4, 43.4, 10, 7.6, 2) + rr(51.6, 43.4, 10, 7.6, 2) + 'M48.4 46.6Q50 45.6 51.6 46.6',
        ink,
        1,
      )
    if (extra === 'shades')
      s +=
        p(
          'M37.6 44.4H48.4Q48.6 51 43.4 51Q37.8 51 37.6 44.4ZM51.6 44.4H62.4Q62.2 51 56.6 51Q51.4 51 51.6 44.4Z',
          lch(0.24, 0.03, 260),
          `stroke="${lch(0.7, 0.14, 350)}" stroke-width="1"`,
        ) + ln('M48.4 45.4Q50 44.4 51.6 45.4', lch(0.7, 0.14, 350), 1)
    // Where the back hair rings the front, the front's top edge melts into it: only its hairline on the head is drawn.
    const hfLine = C.hf ? ln(C.hf, ink, 0.95) : ''
    s += pencil(under(hfLine) + line.map((d) => ln(d, ink, 0.95)).join('') + ln(P.M[0], ink, 0.9))
    const disc =
      ci(50, 47, 37, U('sb')) +
      ln(
        'M50 10.4A36.6 36.6 0 1 1 49.2 10.4M47 13A34 34 0 1 1 46 13.2',
        lch(bg[0] - 0.18, bg[1] * 2, bg[2]),
        0.6,
        'opacity=".7"',
      )
    // Paper grain (the lab's noise filter): sparse seeded specks from their own fork.
    const gr = rng.fork('sketch-grain')
    let grain = ''
    for (let i = 0; i < 110; i++) grain += `M${f1(gr.float(0, 100))} ${f1(gr.float(0, 100))}l.7-.3`
    // Loose construction lines, left in as a pencil drawing would: a skull oval, the centre line, the eye line and the shoulders.
    const cb = rng.fork('sketch-build')
    const [dx, dy] = [cb.float(-1.6, 1.6), cb.float(-1.2, 1.2)]
    const build = ln(
      `M${f1(50 + dx)} ${f1(21 + dy)}a${f1(18.6 + dy)} 23.4 0 1 0 .1 0M${f1(50 + dx)} 10V24M${f1(50 + dx)} 70V80M24 ${f1(47.4 + dy)}H34M66 ${f1(47.4 - dy)}H77M18 ${f1(88 + dy)}Q50 ${f1(76 - dx)} 82 ${f1(88 - dy)}`,
      ink,
      0.4,
      'opacity=".3"',
    )
    const body =
      disc +
      `<g transform="${frame8(C, 1.22)}">${s}${build}</g>` +
      `<rect width="100" height="100" fill="${U('pg')}" opacity=".22"/>` +
      ln(grain, lch(0.3, 0.04, 60), 0.6, 'opacity=".4"')
    const picks = {
      variant: P.variant,
      hair: C.hair,
      outfit: C.out,
      mouth: C.mouth,
      glasses: gl,
      beard: C.beard,
      extra,
      skin: sk.i,
    }
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      lch(0.965, 0.018, 85),
      defs,
      body,
      picks,
      keepOf(sk, t),
      'circle',
    )
  },
}
