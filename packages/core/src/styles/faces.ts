import type { Rendered, Style } from '../create.ts'
import { circle, ellipse, line, path, tidy } from '../parts/draw.ts'
import { drawOr, known } from '../parts/known.ts'
import {
  drawSkin,
  SKIN_NAMES,
  SKIN_OPTION,
  skinTone,
  HAIR_NAMES,
  hairTone,
  roundGlasses,
  type HairName,
  type SkinName,
} from '../parts/people.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { curlRow, heartD, radial, rr, starD, stop } from '../parts/shapes.ts'
import { SHAPES } from '../parts/tile.ts'
import { hairShade } from '../parts/bust.ts'
import { hueOf, keepOf } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import { lch } from './paint.ts'

export type FacesEyes =
  | 'dot'
  | 'oval'
  | 'round'
  | 'sleepy'
  | 'wink'
  | 'arc'
  | 'star'
  | 'heart'
  | 'side'
  | 'wide'
  | 'half'
  | 'closed'
  | 'shine'
  | 'lash'
  | 'tired'
  | 'swirl'
  | 'button'
export type FacesBrows = 'arch' | 'flat' | 'high' | 'raised' | 'thick' | 'none'
export type FacesMouth =
  | 'smile'
  | 'soft'
  | 'grin'
  | 'laugh'
  | 'bigd'
  | 'o'
  | 'smirk'
  | 'tongue'
  | 'flat'
  | 'wavy'
  | 'cat'
  | 'bite'
  | 'whistle'
  | 'toothy'
  | 'open'
  | 'blep'
  | 'pout'
  | 'kiss'
  | 'lopsided'
  | 'gap'
  | 'tiny'
  | 'beam'
export type FacesMoustache =
  'pencil' | 'chevron' | 'handlebar' | 'brush' | 'walrus' | 'curly' | 'thin' | 'horseshoe' | 'none'
export type FacesExtra =
  | 'freckles'
  | 'blush'
  | 'glasses'
  | 'mole'
  | 'dimples'
  | 'bandaid'
  | 'sweat'
  | 'sparkle'
  | 'heart'
  | 'none'
export type FacesHair =
  | 'fringe'
  | 'side'
  | 'spiky'
  | 'wave'
  | 'part'
  | 'curls'
  | 'bangs'
  | 'buzz'
  | 'peak'
  | 'tuft'
  | 'center'
  | 'messy'
  | 'swoop'
  | 'flat'
  | 'zigzag'
  | 'none'
export type FacesOptions = {
  eyes?: FacesEyes
  brows?: FacesBrows
  mouth?: FacesMouth
  moustache?: FacesMoustache
  extra?: FacesExtra
  /** A band along the top edge of the tile. */
  hair?: FacesHair
  skin?: SkinName
  haircolor?: HairName
  palette?: PaletteName
  /** Default `squircle`; the skin fills the whole tile. */
  shape?: PersonaShape
}

export const FACES_EYES: readonly FacesEyes[] = [
  'dot',
  'oval',
  'round',
  'sleepy',
  'wink',
  'arc',
  'star',
  'heart',
  'side',
  'wide',
  'half',
  'closed',
  'shine',
  'lash',
  'tired',
  'swirl',
  'button',
]
export const FACES_BROWS: readonly FacesBrows[] = [
  'arch',
  'flat',
  'high',
  'raised',
  'thick',
  'none',
]
export const FACES_MOUTHS: readonly FacesMouth[] = [
  'smile',
  'soft',
  'grin',
  'laugh',
  'bigd',
  'o',
  'smirk',
  'tongue',
  'flat',
  'wavy',
  'cat',
  'bite',
  'whistle',
  'toothy',
  'open',
  'blep',
  'pout',
  'kiss',
  'lopsided',
  'gap',
  'tiny',
  'beam',
]
export const FACES_MOUSTACHES: readonly FacesMoustache[] = [
  'pencil',
  'chevron',
  'handlebar',
  'brush',
  'walrus',
  'curly',
  'thin',
  'horseshoe',
  'none',
]
export const FACES_EXTRAS: readonly FacesExtra[] = [
  'freckles',
  'blush',
  'glasses',
  'mole',
  'dimples',
  'bandaid',
  'sweat',
  'sparkle',
  'heart',
  'none',
]
/** Hair is only the top edge of the tile, so the face still fills it. Curls are drawn as a row. */
const HAIR: Record<Exclude<FacesHair, 'none'>, string> = {
  fringe: 'M0 0H100V17C82 23 64 14 50 18C36 14 18 23 0 17Z',
  side: 'M0 0H100V13C72 10 48 15 26 25C15 30 6 26 0 23Z',
  spiky: 'M0 0H100V15L90 21L80 13L70 20L60 12L50 19L40 12L30 20L20 13L10 21L0 15Z',
  wave: 'M0 0H100V14Q87.5 25 75 14T50 14T25 14T0 14Z',
  part: 'M0 0H100V21C86 15 68 13 55 5C45 15 22 15 0 21Z',
  curls: '',
  bangs: 'M0 0H100V22H0Z',
  buzz: 'M0 0H100V9C80 12 20 12 0 9Z',
  peak: 'M0 0H100V18C80 18 62 14 50 24C38 14 20 18 0 18Z',
  tuft: 'M0 0H100V12C76 14 62 12 56 14Q50 24 44 15C30 13 16 14 0 12Z',
  center: 'M0 0H100V24C84 18 64 14 52 8L50 12L48 8C36 14 16 18 0 24Z',
  messy:
    'M0 0H100V16L93 20L88 15L80 22L74 15L66 21L57 14L49 22L42 15L33 21L26 14L18 21L11 15L5 19L0 16Z',
  swoop: 'M0 0H100V26C88 26 76 12 56 12C36 12 20 18 0 15Z',
  flat: 'M0 0H100V14Q50 18 0 14Z',
  zigzag:
    'M0 0H100V16L91.7 12L83.3 16L75 12L66.7 16L58.3 12L50 16L41.7 12L33.3 16L25 12L16.7 16L8.3 12L0 16Z',
}
export const FACES_HAIR: readonly FacesHair[] = [...(Object.keys(HAIR) as FacesHair[]), 'none']
/** The presets that dye seeded hair: all but the default and `gray`, which drains the whole face. */
const DYES = PRESETS.people.filter((p) => p !== 'vivid' && p !== 'gray') as readonly PaletteName[]
const none = <T>(n: number): T[] => Array(n).fill('none')

/** The face is the tile: skin fills the whole shape, with features drawn large. */
export const faces: Style<FacesOptions> = {
  name: 'faces',
  defaults: { shape: 'squircle' },
  options: {
    eyes: FACES_EYES,
    brows: FACES_BROWS,
    mouth: FACES_MOUTHS,
    moustache: FACES_MOUSTACHES,
    extra: FACES_EXTRAS,
    hair: FACES_HAIR,
    skin: SKIN_OPTION,
    haircolor: HAIR_NAMES,
    palette: PRESETS.people,
    shape: [...Object.keys(SHAPES), 'none'],
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('faces')
    const eyes = drawOr(g, opts.eyes, FACES_EYES)
    const brows = drawOr(g, opts.brows, FACES_BROWS)
    const mouth = drawOr(g, opts.mouth, FACES_MOUTHS)
    // About one face in four has a moustache, and one in three no extra.
    const mst = drawOr(g, opts.moustache, [
      ...FACES_MOUSTACHES.slice(0, 8),
      ...none<FacesMoustache>(24),
    ])
    const extra = drawOr(g, opts.extra, [...FACES_EXTRAS.slice(0, 9), ...none<FacesExtra>(5)])
    const hci = g.pick([0, 0, 1, 1, 2, 3, 4])
    const hair = drawOr(g, opts.hair, FACES_HAIR)
    const named = SKIN_NAMES.indexOf(opts.skin as SkinName)
    const skin = named < 0 ? drawSkin(rng) : named
    const sk = skinTone(skin)
    const hn = HAIR_NAMES.indexOf(opts.haircolor as HairName)
    const nat = hairTone(hn < 0 ? hci : hn)
    // The face has no clothes or ground to recolour, so a preset dyes seeded hair in the seed's own
    // hue. A set haircolor, the moustache and the brows stay natural.
    const dyed = hn < 0 && DYES.includes(opts.palette as PaletteName)
    const dh = dyed ? hueOf(rng) : 0
    const ht = dyed ? { ...nat, b: lch(0.62, 0.15, dh), hi: lch(0.78, 0.12, dh) } : nat
    // The seed's own hair is never grey or white, so a set haircolor keeps its moustache.
    const U = (n: string) => `url(#${id(n)})`
    const ink = lch(0.2, 0.02, 30)
    const red = lch(0.58, 0.2, 18)
    const tongue = lch(0.7, 0.13, 15)
    // Moustache and brows: a shade of the hair, clear of the skin; the moustache stays clear of the
    // mouth (lowest point 2 units above the lip).
    const mc = hairShade(nat, sk)
    const defs = [
      radial(id('sk'), 0.34, 0.26, 0.9, stop(0, sk.hi) + stop(0.6, sk.b) + stop(1, sk.s)),
    ]

    const E = (k: FacesEyes, x: number, y: number): string => {
      const s = x < 50 ? -1 : 1
      switch (k) {
        case 'dot':
          return ellipse(x, y, 2.5, 3.3, ink) + circle(x + 0.8, y - 1.1, 0.7, '#fff')
        case 'oval':
          return (
            ellipse(x, y, 4, 5, '#fff') +
            ellipse(x + 0.4, y + 0.6, 2.4, 2.9, ink) +
            circle(x + 1.3, y - 0.6, 0.8, '#fff')
          )
        case 'round':
          return (
            circle(x, y, 5.2, '#fff') +
            circle(x, y + 1, 2.7, ink) +
            circle(x + 1, y, 0.8, '#fff') +
            line(`M${x - 5.6} ${y - 1.4}Q${x} ${y - 7.4} ${x + 5.6} ${y - 1.4}`, ink, 1.6)
          )
        case 'sleepy':
          return (
            path(`M${x - 4.6} ${y}A4.6 4.6 0 0 0 ${x + 4.6} ${y}Z`, '#fff') +
            circle(x, y + 1.6, 2.3, ink) +
            line(`M${x - 5} ${y}H${x + 5}`, ink, 1.8)
          )
        case 'wink':
          return s < 0
            ? ellipse(x, y, 2.5, 3.3, ink) + circle(x + 0.8, y - 1.1, 0.7, '#fff')
            : line(`M${x - 3.6} ${y + 0.8}Q${x} ${y - 3} ${x + 3.6} ${y + 0.8}`, ink, 2)
        case 'arc':
          return line(`M${x - 3.8} ${y + 1.2}Q${x} ${y - 3.6} ${x + 3.8} ${y + 1.2}`, ink, 2)
        case 'star':
          return path(
            starD(x, y, 5, 0.46),
            lch(0.88, 0.13, 88),
            `stroke="${lch(0.6, 0.12, 70)}" stroke-width=".7" stroke-linejoin="round"`,
          )
        case 'heart':
          return (
            path(heartD(x, y + 0.4, 3.8), red) +
            circle(x - 1.2, y - 1.2, 0.8, '#fff', 'opacity=".8"')
          )
        case 'side':
          return (
            ellipse(x, y, 4.2, 4.4, '#fff') +
            circle(x + 2, y + 0.4, 2.3, ink) +
            circle(x + 2.6, y - 0.4, 0.6, '#fff')
          )
        case 'wide':
          return (
            circle(x, y, 5.6, '#fff', `stroke="${ink}" stroke-width=".9"`) + circle(x, y, 1.8, ink)
          )
        case 'half':
          return (
            ellipse(x, y, 4.4, 4, '#fff') +
            circle(x, y + 1, 2.4, ink) +
            path(`M${x - 5} ${y - 4.6}H${x + 5}V${y - 0.6}H${x - 5}Z`, U('sk')) +
            line(`M${x - 4.8} ${y - 0.6}H${x + 4.8}`, ink, 1.6)
          )
        case 'closed':
          return (
            line(`M${x - 3.8} ${y - 0.6}Q${x} ${y + 3} ${x + 3.8} ${y - 0.6}`, ink, 2) +
            line(`M${x + s * 3.6} ${y - 0.4}l${s * 1.4} -1.2`, ink, 1.1)
          )
        case 'shine':
          return (
            ellipse(x, y, 3.6, 4.4, ink) +
            circle(x + 1.2, y - 1.6, 1.3, '#fff') +
            circle(x - 1.2, y + 1.6, 0.6, '#fff')
          )
        case 'lash':
          return (
            ellipse(x, y, 2.5, 3.3, ink) +
            circle(x + 0.8, y - 1.1, 0.7, '#fff') +
            line(
              `M${x + s * 2} ${y - 2.6}l${s * 2.2} -1.4M${x + s * 2.8} ${y - 1}l${s * 2.4} -0.4`,
              ink,
              1.1,
            )
          )
        case 'tired':
          return (
            ellipse(x, y, 2.5, 3.1, ink) +
            circle(x + 0.8, y - 1.1, 0.7, '#fff') +
            line(
              `M${x - 3.4} ${y + 4.6}Q${x} ${y + 6} ${x + 3.4} ${y + 4.6}`,
              sk.d,
              0.9,
              'opacity=".7"',
            )
          )
        case 'swirl':
          return line(
            `M${x} ${y}m-0.6 0a.6 .6 0 1 1 1.2 0a1.8 1.8 0 1 1 -3.6 0a3 3 0 1 1 6 0a4.2 4.2 0 1 1 -8.4 0`,
            ink,
            1.2,
          )
        case 'button':
          return circle(x, y, 1.8, ink)
      }
    }
    const B = (k: FacesBrows, x: number, y: number): string => {
      const s = x < 50 ? -1 : 1
      const o = x + s * 4.4
      const i = x - s * 4.4
      switch (k) {
        // Each brow mirrors to its side: the inner end never sits lower than the outer one.
        case 'arch':
          return line(`M${o} ${y + 1}Q${x} ${y - 2.6} ${i} ${y + 0.6}`, mc, 1.6)
        case 'flat':
          return line(`M${x - 4} ${y}H${x + 4}`, mc, 1.6)
        case 'high':
          return line(`M${o} ${y - 1}Q${x} ${y - 4} ${i} ${y - 1.4}`, mc, 1.6)
        case 'raised':
          return s < 0
            ? line(`M${x - 4} ${y + 0.6}Q${x} ${y - 1.4} ${x + 4} ${y + 0.4}`, mc, 1.6)
            : line(`M${x - 4} ${y - 2}Q${x} ${y - 4.6} ${x + 4} ${y - 1.6}`, mc, 1.6)
        case 'thick':
          return path(
            `M${o} ${y + 1}Q${x} ${y - 2.8} ${i} ${y}Q${x} ${y - 0.6} ${o} ${y + 1}Z`,
            mc,
            `stroke="${mc}" stroke-width="1.2" stroke-linejoin="round"`,
          )
        case 'none':
          return ''
      }
    }
    const my = 63
    const dk = lch(0.28, 0.08, 20)
    const tw = '#fff'
    const M: Record<FacesMouth, () => string> = {
      smile: () => line(`M43 ${my - 1}Q50 ${my + 5} 57 ${my - 1}`, ink, 2),
      soft: () => line(`M46 ${my}Q50 ${my + 2.6} 54 ${my}`, ink, 1.9),
      // An open grin with the top teeth only, never a closed clenched row.
      grin: () =>
        path(`M42.6 ${my - 1.6}Q50 ${my + 8} 57.4 ${my - 1.6}Z`, dk) +
        path(
          `M43.4 ${my - 1.4}H56.6Q56.2 ${my + 0.6} 55.4 ${my + 1.2}Q50 ${my + 2} 44.6 ${my + 1.2}Q43.8 ${my + 0.6} 43.4 ${my - 1.4}Z`,
          tw,
        ),
      laugh: () =>
        path(`M42.6 ${my - 1.8}Q50 ${my + 10} 57.4 ${my - 1.8}Z`, dk) +
        path(
          `M43.6 ${my - 1.4}Q50 ${my} 56.4 ${my - 1.4}L56 ${my + 0.6}Q50 ${my + 1.8} 44 ${my + 0.6}Z`,
          tw,
        ) +
        ellipse(50, my + 5.4, 3.4, 1.8, tongue),
      bigd: () =>
        path(`M43 ${my - 2}H57Q57 ${my + 7} 50 ${my + 7}Q43 ${my + 7} 43 ${my - 2}Z`, dk) +
        path(`M43 ${my - 2}H57V${my}H43Z`, tw),
      o: () => ellipse(50, my + 1, 2.6, 3.2, dk),
      smirk: () => line(`M45 ${my + 0.6}Q51 ${my + 2.6} 56 ${my - 2}`, ink, 2),
      tongue: () =>
        line(`M43.6 ${my - 0.6}Q50 ${my + 4.6} 56.4 ${my - 0.6}`, ink, 2) +
        path(
          `M50.6 ${my + 2.2}Q50.6 ${my + 7.4} 53.6 ${my + 7.4}Q56.6 ${my + 7.4} 56 ${my + 0.4}Z`,
          tongue,
        ),
      flat: () => line(`M45 ${my + 0.6}H55`, ink, 2),
      wavy: () => line(`M43.6 ${my + 1}q1.6 -1.8 3.2 0t3.2 0t3.2 0t3.2 0`, ink, 1.8),
      cat: () =>
        line(
          `M43.6 ${my - 0.6}Q46.8 ${my + 3.4} 50 ${my}Q53.2 ${my + 3.4} 56.4 ${my - 0.6}`,
          ink,
          1.9,
        ),
      // A small open bite: top teeth over a dark mouth, no dividing lines.
      bite: () =>
        path(rr(44.8, my - 1.4, 10.4, 5.2, 2.4), dk) +
        path(`M45.8 ${my - 1.2}H54.2V${my + 0.6}Q50 ${my + 1.6} 45.8 ${my + 0.6}Z`, tw),
      whistle: () => circle(50.6, my + 1, 2.2, 'none', `stroke="${ink}" stroke-width="1.8"`),
      toothy: () =>
        line(`M43 ${my - 1}Q50 ${my + 5} 57 ${my - 1}`, ink, 2) +
        path(rr(47.6, my + 1.2, 4.8, 3.4, 0.8), tw, `stroke="${ink}" stroke-width=".9"`),
      open: () =>
        path(
          `M45 ${my - 1}Q50 ${my - 2.4} 55 ${my - 1}Q55 ${my + 6} 50 ${my + 6}Q45 ${my + 6} 45 ${my - 1}Z`,
          dk,
        ) + ellipse(50, my + 3.8, 2.6, 1.4, tongue),
      // A closed smile with the tip of the tongue out.
      blep: () =>
        path(`M47.6 ${my + 1}V${my + 3.6}A2.4 2.4 0 0 0 52.4 ${my + 3.6}V${my + 1}Z`, tongue) +
        line(`M43.6 ${my - 0.6}Q50 ${my + 3.6} 56.4 ${my - 0.6}`, ink, 2),
      pout: () =>
        path(
          `M46.6 ${my + 0.6}Q48.4 ${my - 1.6} 50 ${my - 0.4}Q51.6 ${my - 1.6} 53.4 ${my + 0.6}Q50 ${my + 3.6} 46.6 ${my + 0.6}Z`,
          red,
          'opacity=".75"',
        ),
      kiss: () =>
        line(
          `M48.6 ${my - 2}Q52.4 ${my - 1} 49.4 ${my + 0.6}Q52.6 ${my + 2.2} 48.6 ${my + 3.4}`,
          ink,
          1.8,
        ),
      lopsided: () =>
        line(`M44 ${my + 1}Q49 ${my + 3.6} 56 ${my - 2.4}`, ink, 2) +
        line(`M55.4 ${my - 3.2}l1.4 1.6`, ink, 1.2),
      gap: () =>
        line(`M43 ${my - 1}Q50 ${my + 5} 57 ${my - 1}`, ink, 2) +
        path(rr(46.2, my + 1.4, 3.4, 3, 0.7), tw, `stroke="${ink}" stroke-width=".8"`) +
        path(rr(50.4, my + 1.4, 3.4, 3, 0.7), tw, `stroke="${ink}" stroke-width=".8"`),
      tiny: () => line(`M48 ${my + 0.4}Q50 ${my + 1.8} 52 ${my + 0.4}`, ink, 1.8),
      beam: () =>
        path(`M41.6 ${my - 2}Q50 ${my + 9} 58.4 ${my - 2}Q50 ${my + 1} 41.6 ${my - 2}Z`, dk) +
        line(`M40.6 ${my - 3.4}l1.8 1.8M59.4 ${my - 3.4}l-1.8 1.8`, ink, 1.4),
    }
    const ms =
      mst === 'pencil'
        ? line('M43.6 58.2Q47 56.2 50 57.2Q53 56.2 56.4 58.2', mc, 1.3)
        : mst === 'chevron'
          ? path(
              'M43.6 58.4L50 55L56.4 58.4L50 57.2Z',
              mc,
              `stroke="${mc}" stroke-width="1" stroke-linejoin="round"`,
            )
          : mst === 'handlebar'
            ? path(
                'M50 55.4C47 54.4 44 55.6 42.6 57.6C41.6 58.4 40.6 58.2 40.4 57.2C41 58.8 43.8 59 45 58C46.6 57.2 48.6 57.2 50 57.6C51.4 57.2 53.4 57.2 55 58.4C56.2 60 59.4 59.8 60 57.6C59.8 58.8 58.4 59 57.4 57.6C56 55.6 53 54.4 50 55.4Z',
                mc,
              )
            : mst === 'brush'
              ? path(rr(44, 54.6, 12, 3.6, 1.8), mc)
              : mst === 'walrus'
                ? path(
                    'M42 60.4C42 55.6 46 54.4 50 55.6C54 54.4 58 55.6 58 60.4C55.6 58.6 53 58.2 50 59C47 58.2 44.4 58.6 42 60.4Z',
                    mc,
                  )
                : mst === 'curly'
                  ? line(
                      'M50 56.6C47 55 44.4 55.4 43 57.4C42 59 43.6 60.2 44.6 59.2M50 56.6C53 55 55.6 55.4 57 57.4C58 59 56.4 60.2 55.4 59.2',
                      mc,
                      1.8,
                    )
                  : mst === 'thin'
                    ? line('M41.6 57.4Q50 55.2 58.4 57.4', mc, 0.9)
                    : mst === 'horseshoe'
                      ? line('M43.6 66V57.6Q50 54.4 56.4 57.6V66', mc, 2.4)
                      : ''
    let ex = ''
    if (extra === 'mole') ex = circle(60.6, 57.4, 0.8, lch(sk.l - 0.3, 0.06, 40))
    if (extra === 'dimples')
      ex = line('M40.6 61.4q.6 1.4 0 2.6M59.4 61.4q-.6 1.4 0 2.6', sk.d, 0.9, 'opacity=".7"')
    if (extra === 'freckles')
      ex = [
        [35, 55],
        [38, 57],
        [36.6, 52.4],
        [65, 55],
        [62, 57],
        [63.4, 52.4],
      ]
        .map(([x, y]) => circle(x!, y!, 0.85, lch(sk.l - 0.18, 0.08, 40)))
        .join('')
    if (extra === 'bandaid')
      ex = `<g transform="rotate(-22 63 55)">${path(rr(58, 53, 10, 4, 2), '#f2d3b3', `stroke="${lch(0.6, 0.06, 60)}" stroke-width=".6"`)}${circle(61.6, 55, 0.4, lch(0.6, 0.06, 60))}${circle(64.4, 55, 0.4, lch(0.6, 0.06, 60))}</g>`
    if (extra === 'sweat')
      ex = path(
        'M68 34Q65.6 39 68 40Q70.4 39 68 34Z',
        '#8fd3f4',
        `stroke="${lch(0.55, 0.09, 230)}" stroke-width=".6"`,
      )
    if (extra === 'sparkle')
      ex = line('M29 34h4M31 32v4M69 30h3.2M70.6 28.4v3.2', lch(0.8, 0.14, 85), 1.2)
    if (extra === 'heart') ex = path(heartD(64, 56.6, 2.2), lch(0.66, 0.18, 10), 'opacity=".85"')
    const cheek = lch(0.7, 0.14, 15)
    const blush =
      extra === 'blush' || eyes === 'heart' || eyes === 'arc' || eyes === 'star'
        ? ellipse(37, 56, 4.6, 2.6, cheek, 'opacity=".4"') +
          ellipse(63, 56, 4.6, 2.6, cheek, 'opacity=".4"')
        : ''
    const glasses =
      extra === 'glasses' && eyes !== 'star' && eyes !== 'heart' && eyes !== 'wide'
        ? roundGlasses([40, 60], 46, 6.4, ink, 1.4)
        : ''
    const top =
      hair === 'none'
        ? ''
        : hair === 'curls'
          ? path('M0 0H100V10H0Z', ht.b) + curlRow(50, -30, 62, 42, 25, 155, 13, 6.4, ht.b)
          : // Stretched down so hair reads as hair, not a thin band.
            `<g transform="scale(1 1.6)">${path(HAIR[hair], ht.b) + path(HAIR[hair], ht.hi, 'opacity=".22" transform="translate(0 -3)"')}</g>`
    const face =
      '<g transform="translate(50 56) scale(1.48) translate(-50 -51)">' +
      // A short nose, and the moustache dropped a little, leave skin between them.
      line('M51 48Q49.8 51.4 49.6 52.4Q50.6 53 51.8 52.4', sk.d, 1.1, 'opacity=".55"') +
      blush +
      ex +
      E(eyes, 40, 46) +
      E(eyes, 60, 46) +
      B(brows, 40, 37.6) +
      B(brows, 60, 37.6) +
      (ms && `<g transform="translate(0 .6)">${ms}</g>`) +
      M[mouth]() +
      glasses +
      '</g>' +
      top
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'squircle')
    const skinWall = `<rect width="100" height="100" fill="${U('sk')}"/>`
    // The skin is the face, so `none` keeps it and only drops the clip.
    const body = shape === 'none' ? skinWall + face : tiled(skinWall, face, defs, id, shape, null)
    const picks: Record<string, unknown> = { eyes, brows, mouth, moustache: mst, extra, hair, skin }
    if (shape !== 'squircle') picks.shape = shape
    // Only a set option adds its key, so unset picks stay as they were.
    if (hn >= 0) picks.haircolor = HAIR_NAMES[hn]
    // Presets leave skin, natural hair and the moustache their colours.
    return {
      defs: defs.join(''),
      body: tidy(body),
      picks,
      keep: [...(dyed ? keepOf(sk) : keepOf(sk, ht)), mc],
    }
  },
}
