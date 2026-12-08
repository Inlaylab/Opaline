import type { Rendered, Style } from '../create.ts'
import { circle, ellipse, line, path, tidy } from '../parts/draw.ts'
import { drawOr, known } from '../parts/known.ts'
import { beardOf, hairTone, roundGlasses, skinTone } from '../parts/people.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { curlRow, heartD, radial, rr, starD, stop } from '../parts/shapes.ts'
import { SHAPES } from '../parts/tile.ts'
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
export type FacesMoustache = 'pencil' | 'chevron' | 'handlebar' | 'brush' | 'none'
export type FacesExtra = 'freckles' | 'blush' | 'glasses' | 'mole' | 'dimples' | 'none'
export type FacesHair =
  'fringe' | 'side' | 'spiky' | 'wave' | 'part' | 'curls' | 'bangs' | 'buzz' | 'none'
export type FacesOptions = {
  eyes?: FacesEyes
  brows?: FacesBrows
  mouth?: FacesMouth
  moustache?: FacesMoustache
  extra?: FacesExtra
  /** A band along the top edge of the tile. */
  hair?: FacesHair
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
]
export const FACES_MOUSTACHES: readonly FacesMoustache[] = [
  'pencil',
  'chevron',
  'handlebar',
  'brush',
  'none',
]
export const FACES_EXTRAS: readonly FacesExtra[] = [
  'freckles',
  'blush',
  'glasses',
  'mole',
  'dimples',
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
}
export const FACES_HAIR: readonly FacesHair[] = [...(Object.keys(HAIR) as FacesHair[]), 'none']
const none = <T>(n: number): T[] => Array(n).fill('none')

/** The face is the tile: skin fills the whole shape, with features drawn large. */
export const faces: Style<FacesOptions> = {
  name: 'faces',
  defaults: { shape: 'squircle' },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('faces')
    const eyes = drawOr(g, opts.eyes, FACES_EYES)
    const brows = drawOr(g, opts.brows, FACES_BROWS)
    const mouth = drawOr(g, opts.mouth, FACES_MOUTHS)
    const mst = drawOr(g, opts.moustache, [
      ...FACES_MOUSTACHES.slice(0, 4),
      ...none<FacesMoustache>(12),
    ])
    const extra = drawOr(g, opts.extra, [...FACES_EXTRAS.slice(0, 5), ...none<FacesExtra>(3)])
    const hci = g.pick([0, 0, 1, 1, 2, 3, 4])
    const hair = drawOr(g, opts.hair, FACES_HAIR)
    const skin = rng.fork('skin').int(0, 5)
    const sk = skinTone(skin)
    const ht = hairTone(hci)
    const U = (n: string) => `url(#${id(n)})`
    const ink = lch(0.2, 0.02, 30)
    const red = lch(0.58, 0.2, 18)
    const tongue = lch(0.7, 0.13, 15)
    // Always darker than the skin and clear of the mouth (lowest point 2 units above the lip).
    const mc = beardOf(ht, sk)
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
      }
    }
    const B = (k: FacesBrows, x: number, y: number): string => {
      const s = x < 50 ? -1 : 1
      switch (k) {
        case 'arch':
          return line(`M${x - 4.4} ${y + 1}Q${x} ${y - 2.6} ${x + 4.4} ${y + 0.6}`, ink, 1.6)
        case 'flat':
          return line(`M${x - 4} ${y}H${x + 4}`, ink, 1.6)
        case 'high':
          return line(`M${x - 4} ${y - 1}Q${x} ${y - 4} ${x + 4} ${y - 1.4}`, ink, 1.6)
        case 'raised':
          return s < 0
            ? line(`M${x - 4} ${y + 0.6}Q${x} ${y - 1.4} ${x + 4} ${y + 0.4}`, ink, 1.6)
            : line(`M${x - 4} ${y - 1.4}Q${x} ${y - 4.6} ${x + 4} ${y - 2}`, ink, 1.6)
        case 'thick':
          return path(
            `M${x - 4.4} ${y + 1}Q${x} ${y - 2.8} ${x + 4.4} ${y}Q${x} ${y - 0.6} ${x - 4.4} ${y + 1}Z`,
            ink,
            `stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"`,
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
      grin: () =>
        path(
          `M42.6 ${my - 1.6}Q50 ${my + 8} 57.4 ${my - 1.6}Z`,
          tw,
          `stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"`,
        ) + line(`M43.8 ${my + 0.6}Q50 ${my + 2.4} 56.2 ${my + 0.6}`, ink, 0.8),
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
      bite: () =>
        path(rr(44.6, my - 1.2, 10.8, 4.6, 2.2), tw, `stroke="${ink}" stroke-width="1.5"`) +
        line(`M50 ${my - 1}V${my + 3.2}`, ink, 0.8),
      whistle: () => circle(50.6, my + 1, 2.2, 'none', `stroke="${ink}" stroke-width="1.8"`),
      toothy: () =>
        line(`M43 ${my - 1}Q50 ${my + 5} 57 ${my - 1}`, ink, 2) +
        path(rr(47.6, my + 1.2, 4.8, 3.4, 0.8), tw, `stroke="${ink}" stroke-width=".9"`),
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
          : path(HAIR[hair], ht.b) +
            path(HAIR[hair], ht.hi, 'opacity=".22" transform="translate(0 -3)"')
    const face =
      '<g transform="translate(50 51) scale(1.68) translate(-50 -51)">' +
      line('M51 49Q49.8 53 49.6 54.2Q50.6 54.8 51.8 54.2', sk.d, 1.1, 'opacity=".55"') +
      blush +
      ex +
      E(eyes, 40, 46) +
      E(eyes, 60, 46) +
      B(brows, 40, 37.6) +
      B(brows, 60, 37.6) +
      ms +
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
    return { defs: defs.join(''), body: tidy(body), picks }
  },
}
