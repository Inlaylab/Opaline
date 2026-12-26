import type { Rendered, Style } from '../create.ts'
import {
  drawBubbles,
  FINISHES,
  finishDefs,
  finishOver,
  gummyDefs,
  gummyOver,
  type Finish,
} from '../parts/finish.ts'
import {
  ci,
  ell,
  framed,
  hairOf,
  lch,
  ln,
  p,
  pk,
  rr,
  shapeOf,
  SHAPE_NAMES,
  type Pt,
} from '../parts/kit.ts'
import { known } from '../parts/known.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type LidsColor =
  'pink' | 'mint' | 'butter' | 'sky' | 'lilac' | 'peach' | 'green' | 'coral' | 'aqua' | 'periwinkle'
export type LidsEyes =
  | 'wide'
  | 'half'
  | 'side'
  | 'smile'
  | 'lashes'
  | 'googly'
  | 'hearts'
  | 'stars'
  | 'swirl'
  | 'wink'
  | 'squint'
  | 'shine'
export type LidsMouth =
  | 'smile'
  | 'small'
  | 'o'
  | 'smirk'
  | 'tongue'
  | 'teeth'
  | 'wavy'
  | 'cat'
  | 'kiss'
  | 'buck'
  | 'raspberry'
  | 'lick'
export type LidsHair = 'spiral' | 'zigzag' | 'loops' | 'tuft' | 'swoop' | 'wave' | 'none'
export type LidsExtra = 'none' | 'moustache' | 'glasses' | 'bandaid' | 'sweat' | 'monocle'
export type LidsOptions = {
  /** The candy colour of the head; it brings the tiles chosen for it. */
  color?: LidsColor
  eyes?: LidsEyes
  mouth?: LidsMouth
  hair?: LidsHair
  /** A moustache is never seeded with grey hair or with ringed, lashed, heart or star eyes. */
  extra?: LidsExtra
  /** Material of the head. Default `flat`. */
  finish?: Finish
  palette?: PaletteName
  /** Default `square`. */
  shape?: PersonaShape
}

/** In the order of `PAIRS`. */
export const LIDS_COLORS: readonly LidsColor[] = [
  'pink',
  'mint',
  'butter',
  'sky',
  'lilac',
  'peach',
  'green',
  'coral',
  'aqua',
  'periwinkle',
]
export const LIDS_EYES: readonly LidsEyes[] = [
  'wide',
  'half',
  'side',
  'smile',
  'lashes',
  'googly',
  'hearts',
  'stars',
  'swirl',
  'wink',
  'squint',
  'shine',
]
export const LIDS_MOUTHS: readonly LidsMouth[] = [
  'smile',
  'small',
  'o',
  'smirk',
  'tongue',
  'teeth',
  'wavy',
  'cat',
  'kiss',
  'buck',
  'raspberry',
  'lick',
]
export const LIDS_HAIR: readonly LidsHair[] = [
  'spiral',
  'zigzag',
  'loops',
  'tuft',
  'swoop',
  'wave',
  'none',
]
export const LIDS_EXTRAS: readonly LidsExtra[] = [
  'none',
  'moustache',
  'glasses',
  'bandaid',
  'sweat',
  'monocle',
]
export const LIDS_FINISHES: readonly Finish[] = ['flat', 'soft', 'gloss', 'gummy']
/**
 * Colours packed as three base-36 digits each: lightness .3 + n/50, chroma n/100, hue 10n.
 * Heads come nine digits at a time: the face, then the two tiles chosen for it.
 */
const PAIRS = [
  'razh9k6ax', // pink: teal or plum
  'sagabs98i', // mint: indigo or pine
  'ucafbpfc4', // butter: blue or terracotta
  'r8nkc468q', // sky: coral or navy
  'p9u78qu8a', // lilac: navy or butter
  'qa5a8jib1', // peach: pine or rose
  'ocev5989w', // green: cream or plum
  'nc3q6m97k', // coral: sky or teal
  'q9j8ass68', // aqua: indigo or sand
  'o8rmd6t6h', // periwinkle: orange or mint
].join('')
const unpack = (s: string, i: number): [number, number, number] => {
  const n = (k: number) => parseInt(s[i + k]!, 36)
  return [0.3 + n(0) / 50, n(1) / 100, n(2) * 10]
}
const HEAD_BOX = { x: 16, y: 22, w: 68, h: 68 }
const HEAD_EDGE: Pt[] = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2
  return [50 + 34 * Math.cos(a), 56 + 34 * Math.sin(a)]
})
const EARS = 'M10 58a7 9 0 1 0 14 0a7 9 0 1 0-14 0ZM76 58a7 9 0 1 0 14 0a7 9 0 1 0-14 0Z'
const HEAD = 'M16 56A34 34 0 1 1 84 56A34 34 0 1 1 16 56Z'

/** A round-headed character on a bright tile, with big heavy-lidded eyes. */
export const lids: Style<LidsOptions> = {
  name: 'lids',
  defaults: { shape: 'square', finish: 'flat' },
  options: {
    color: LIDS_COLORS,
    eyes: LIDS_EYES,
    mouth: LIDS_MOUTHS,
    hair: LIDS_HAIR,
    extra: LIDS_EXTRAS,
    finish: LIDS_FINISHES,
    palette: [...PRESETS.characters, 'gray'],
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('lids')
    const t = hairOf(g)
    const hair = pk(g, opts.hair, LIDS_HAIR)
    const eyes = pk(g, opts.eyes, LIDS_EYES)
    const mouth = pk(g, opts.mouth, LIDS_MOUTHS)
    const freck = g.next() < 0.4
    const color = pk(g, opts.color, LIDS_COLORS)
    const pi = LIDS_COLORS.indexOf(color) * 9
    let extra = pk(g, opts.extra, [...LIDS_EXTRAS, 'none', 'none'] as const)
    // No seeded moustache with grey hair, or with lashes, googly, heart, star or swirl eyes: ringed
    // eyes over a moustache read as a disguise.
    const ei = LIDS_EYES.indexOf(eyes)
    if (extra === 'moustache' && opts.extra !== 'moustache' && (t.grey || (ei > 3 && ei < 9)))
      extra = 'none'
    const alt = g.next() < 0.5
    const top = g.int(0, 3)
    const finish = (known(FINISHES, opts.finish) ?? 'flat') as Finish
    const [fl, fc, fh] = unpack(PAIRS, pi)
    const FB = lch(fl, fc, fh)
    const FS = lch(fl - 0.08, fc, fh - 6)
    const FD = lch(fl - 0.22, fc * 0.8, fh - 8)
    // The heavy lid: a deeper tone of the face, so it reads as part of it.
    const LID = lch(fl - 0.13, fc * 1.1, fh - 8)
    const FM = lch(0.32, 0.09, fh + 10)
    const [tl, tc, th] = unpack(PAIRS, pi + (alt ? 6 : 3))
    const tile = lch(tl, tc, th)
    const W = '#fffdf8'
    // A plain top: a deep tone of the tile, white, charcoal or denim, all quiet beside any pair.
    const shirt = [
      lch(tl - (tl > 0.7 ? 0.3 : 0.16), tc, th),
      W,
      lch(0.3, 0.02, 260),
      lch(0.52, 0.08, 248),
    ][top]!
    const I = lch(0.16, 0.02, 265)
    const HL = t.grey ? lch(0.45, 0.01, 250) : lch(Math.min(t.l, 0.3), t.c, t.h)
    const red = lch(0.66, 0.15, 12)
    const edge = `stroke="${I}" stroke-width="1.5"`

    // Shoulders, neck and ears behind the head, which keeps its finish: gradients only.
    const base = { l: fl, c: fc, h: fh }
    let s =
      p('M41 82H59V104H41Z', FS) +
      p('M4 118Q6 99 32 95Q50 108 68 95Q94 99 96 118Z', shirt) +
      p(EARS, FB) +
      ln('M17.4 53.6q-4 4.4 0 8.8M82.6 53.6q4 4.4 0 8.8', FD, 1.8)
    let defs = finishDefs(finish, id, base.h)
    if (finish === 'gummy')
      defs += gummyDefs(id, lch(Math.min(base.l + 0.14, 0.97), base.c * 0.7, base.h), base)
    s +=
      ci(50, 56, 34, FB) +
      finishOver(finish, id, HEAD, HEAD_BOX) +
      p('M70 30A34 34 0 0 1 72 82A34 34 0 0 0 70 30Z', FS, 'opacity=".6"')
    if (finish === 'gummy')
      s += gummyOver(
        id,
        // The jelly takes the ears too.
        HEAD + EARS,
        HEAD_BOX,
        HEAD_EDGE,
        [50, 56],
        drawBubbles(rng.fork('gummy'), HEAD_EDGE.length),
        [50, 58, 24],
      )

    s += {
      spiral: ln('M50 22q-6-2-5-8q2-6 8-4q5 3 2 8q-3 3-5 0', HL, 2),
      zigzag: ln('M32 26l5-8l5 7l5-8l5 8l5-8l5 7l5-7', HL, 2),
      loops: ln('M34 26q-2-10 6-8q2 6-4 6q4-10 12-6q0 6-6 4q6-10 14-4q-2 6-7 3q8-8 14-1', HL, 2),
      tuft: ln('M44 22l-2-9M50 21v-10M56 22l2-9', HL, 2),
      swoop: ln('M30 32Q38 14 60 16Q72 18 74 28', HL, 2.2),
      wave: ln('M30 28q5-6 10 0t10 0t10 0t10 0', HL, 2),
      none: '',
    }[hair]
    // Brows: thick and level, the inner end never lower than the outer.
    s += ln('M30.6 38.4Q36 35.4 44.4 36.6M55.6 36.6Q64 35.4 69.4 38.4', HL, 2.6)
    const pupil = (x: number, y: number, r = 4.2) => ci(x, y, r, I) + ci(x + 1.4, y - 1.4, 1.2, W)
    // An eye round its own centre: a white ball, what sits in it, and the heavy lid down to `y`,
    // a little proud of the ball, its edge sagging toward the outer corner. `k` is the left eye.
    const eye = (k: boolean, y: number, inner = pupil(0, 2.4), rx = 10, ry = 9) => {
      const R = rx + 1.2
      const w = R * Math.sqrt(1 - (y / (ry + 2)) ** 2)
      const q = `Q${k ? -3 : 3} ${y + 3.4} `
      return (
        ell(0, 0, rx, ry, W, edge) +
        inner +
        p(`M${-w} ${y}A${R} ${ry + 2} 0 ${+(y > 0)} 1 ${w} ${y}${q}${-w} ${y}Z`, LID, edge) +
        ln(`M${-w} ${y}${q}${w} ${y}`, I, 2.6)
      )
    }
    const closed = () =>
      p('M-10.4-1A10.6 10.4 0 0 1 10.4-1Q0 6-10.4-1Z', LID, edge) +
      ln('M-10.4-1Q0 6 10.4-1M-4.4 2.4l-.8 2.6M4.4 2.4l.8 2.6', I, 2.2)
    const E: Record<LidsEyes, (k: boolean) => string> = {
      wide: (k) => eye(k, -6, pupil(0, 2)),
      half: (k) => eye(k, 0, pupil(0, 3.4)),
      side: (k) => eye(k, -2, pupil(4, 2.6, 3.8)),
      smile: () =>
        p('M-10.2 3A10.4 11 0 0 1 10.2 3Q0-6.6-10.2 3Z', LID, edge) +
        ln('M-10.2 3Q0-6.6 10.2 3', I, 2.6),
      lashes: (k) =>
        eye(k, -3.8) +
        ln('M-9.8-2.4l-2.8 1M-9 0l-2.4 2', I, 1.6, k ? '' : 'transform="scale(-1 1)"'),
      googly: (k) =>
        k ? eye(k, -6.2, pupil(2.6, 3, 4.6), 10.6, 10) : eye(k, -1, pupil(-1.4, 1.8, 3.2), 7.6, 7),
      hearts: (k) => eye(k, -3.6, p('M0 7.8C-10 2-4.6-4.4 0 .4C4.6-4.4 10 2 0 7.8Z', red)),
      // A four-point sparkle for a pupil.
      stars: (k) =>
        eye(
          k,
          -4.2,
          p(
            'M0-4.6Q1.4 1 6.6 2.4Q1.4 3.8 0 9Q-1.4 3.8-6.6 2.4Q-1.4 1 0-4.6Z',
            lch(0.84, 0.16, 90),
            edge,
          ),
        ),
      swirl: (k) =>
        eye(k, -4.4, ln('M0 1.6a1 1 0 1 1-1 1.4a2.4 2.4 0 1 1 3.4-2.4a4 4 0 1 1-5.2 4', I, 1.3)),
      wink: (k) => (k ? closed() : eye(k, -3.8)),
      squint: closed,
      shine: (k) => eye(k, -4, ell(0, 2.2, 6.6, 6.8, I) + ci(-2, 0.2, 2.2, W) + ci(2.2, 4.6, 1, W)),
    }
    s += [38.4, 61.6]
      .map((x) => `<g transform="translate(${x} 52)">${E[eyes](x < 50)}</g>`)
      .join('')
    s += ell(50, 63.4, 3.4, 2.6, FD)
    if (freck) s += ln('M31 64h0M34 66.4h0M30 67.6h0M69 64h0M66 66.4h0M70 67.6h0', FD, 1.6)
    else s += ci(31, 66, 4.2, red, 'opacity=".45"') + ci(69, 66, 4.2, red, 'opacity=".45"')
    s += {
      smile: ln('M43 71Q50 76.6 57 71', I, 1.9),
      small: ln('M46.4 72Q50 74.4 53.6 72', I, 1.8),
      o: ell(50, 72.4, 3, 3.6, FM, edge),
      smirk: ln('M44 73Q51 74.6 56.6 70', I, 1.9),
      tongue: p('M42 70Q50 78 58 70Z', FM, edge) + p('M47.4 73.8Q50 79.4 52.8 73.8Z', red),
      // A wide open smile: the top teeth only, and the tongue below.
      teeth:
        p('M41 69.4Q50 72 59 69.4Q57.6 80 50 80Q42.4 80 41 69.4Z', FM, edge) +
        p('M42.6 70.4Q50 72.8 57.4 70.4L56.8 72.8Q50 75 43.2 72.8Z', W) +
        p('M45 77.4Q50 73.6 55 77.4Q50 79.6 45 77.4Z', red),
      wavy: ln('M41 72q2.2-2.4 4.5 0t4.5 0t4.5 0t4.5 0', I, 1.8),
      cat: ln('M42.6 70.6Q46.4 74 50 70.6Q53.6 74 57.4 70.6', I, 1.8),
      kiss: ln('M48 68.4Q54.4 69.2 50.8 72Q54.4 74.8 48 75.6', I, 1.9),
      buck:
        p('M41 69Q50 71.6 59 69Q58 78 50 78Q42 78 41 69Z', FM, edge) +
        p('M46.4 70.8H49.6V74.6Q48 75.4 46.4 74.6ZM50.4 70.8H53.6V74.6Q52 75.4 50.4 74.6Z', W),
      raspberry:
        p('M45.4 71V74.6A4.6 4.6 0 0 0 54.6 74.6V71Z', red, edge) +
        ln('M42 71.4Q50 69.4 58 71.4', I, 1.9) +
        ln('M50 72V75.4', I, 1),
      lick:
        ln('M43 70.6Q50 76.6 57 70.6', I, 1.9) +
        p('M53.4 73.2Q58.6 71.4 59.4 76Q57.8 79.4 54.6 76.6Z', red, edge),
    }[mouth]
    // The moustache sits under the nose, over the top lip.
    if (extra === 'moustache')
      s += p('M50 67Q42 63 38 69Q44 68 50 68.6Q56 68 62 69Q58 63 50 67Z', HL)
    if (extra === 'glasses')
      s += ln(
        'M26.8 52a11.6 11.6 0 1 0 23.2 0a11.6 11.6 0 1 0-23.2 0ZM50 52a11.6 11.6 0 1 0 23.2 0a11.6 11.6 0 1 0-23.2 0ZM17 49L26.8 51M73.2 51L83 49',
        I,
        1.8,
      )
    if (extra === 'monocle') {
      const gold = lch(0.7, 0.12, 80)
      s +=
        ci(61.6, 52, 12, 'none', `stroke="${gold}" stroke-width="2"`) +
        ln('M70 59Q74 72 68 86', gold, 0.9)
    }
    if (extra === 'bandaid') {
      const r = 'transform="rotate(-24 67 70)"'
      s +=
        p(rr(60, 67.3, 14, 5.4, 2.7), lch(0.86, 0.06, 70), r) +
        ln('M65.4 67.9V72.1M68.6 67.9V72.1', lch(0.74, 0.06, 70), 0.7, r)
    }
    if (extra === 'sweat')
      s += p('M77 32C73 38 73 42 77 42.4C81 42 81 38 77 32Z', lch(0.82, 0.1, 230), edge)
    return framed(
      id,
      shapeOf(opts.shape, 'square'),
      tile,
      [defs],
      // The whole figure a little smaller, so the shoulders show under the head.
      `<g transform="matrix(.88 0 0 .88 6 .7)">${s}</g>`,
      { color, eyes, mouth, hair, extra, finish },
      undefined,
      'square',
    )
  },
}
