import type { Rendered, Style } from '../create.ts'
import {
  drawBubbles,
  finishDefs,
  finishOver,
  FINISHES,
  gummyDefs,
  gummyOver,
  type Finish,
} from '../parts/finish.ts'
import { known } from '../parts/known.ts'
import {
  ci,
  ell,
  framed,
  lch,
  ln,
  p,
  pk,
  poly,
  ring,
  rr,
  shapeOf,
  two,
  SHAPE_NAMES,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type PalsAnimal =
  | 'lion'
  | 'hippo'
  | 'hedgehog'
  | 'deer'
  | 'skunk'
  | 'owl'
  | 'meerkat'
  | 'bear'
  | 'fox'
  | 'bunny'
  | 'panda'
  | 'raccoon'
  | 'koala'
  | 'cat'
  | 'badger'
  | 'otter'
  | 'red panda'
  | 'mole'
  | 'goose'
  | 'squirrel'
export type PalsEyes = 'round' | 'happy' | 'shine' | 'wink' | 'sleepy'
export type PalsMouth = 'smile' | 'open' | 'grin' | 'o'
export type PalsOutfit = 'jumper' | 'dungarees' | 'raincoat'
export type PalsSetting = 'woodland' | 'meadow' | 'pond'
export type PalsProp = 'mushroom' | 'tulip' | 'acorn' | 'none'
export type PalsOptions = {
  animal?: PalsAnimal
  eyes?: PalsEyes
  /** The owl and the goose show only `open` and `o` (a small beak gap); their other mouths draw nothing. */
  mouth?: PalsMouth
  outfit?: PalsOutfit
  /** The painted scene behind. */
  setting?: PalsSetting
  /** A small thing in the grass at the front. */
  prop?: PalsProp
  /** Light and shade over the head. Default `flat`. */
  finish?: Finish
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

export const PALS_ANIMALS: readonly PalsAnimal[] = [
  'lion',
  'hippo',
  'hedgehog',
  'deer',
  'skunk',
  'owl',
  'meerkat',
  'bear',
  'fox',
  'bunny',
  'panda',
  'raccoon',
  'koala',
  'cat',
  'badger',
  'otter',
  'red panda',
  'mole',
  'goose',
  'squirrel',
]
// The woodland folk only Pals draws are seeded three times as often as the shared animals.
const POOL = [...PALS_ANIMALS, ...PALS_ANIMALS.slice(14), ...PALS_ANIMALS.slice(14)]
export const PALS_EYES: readonly PalsEyes[] = ['round', 'happy', 'shine', 'wink', 'sleepy']
export const PALS_MOUTHS: readonly PalsMouth[] = ['smile', 'open', 'grin', 'o']
export const PALS_OUTFITS: readonly PalsOutfit[] = ['jumper', 'dungarees', 'raincoat']
export const PALS_SETTINGS: readonly PalsSetting[] = ['woodland', 'meadow', 'pond']
export const PALS_PROPS: readonly PalsProp[] = ['mushroom', 'tulip', 'acorn', 'none']
export const PALS_FINISHES: readonly Finish[] = ['flat', 'soft', 'gloss', 'gummy']

type L3 = readonly [number, number, number]
/** Painted skies: morning blue, buttercup, lilac, mint, peach. */
const SKY: readonly L3[] = [
  [0.9, 0.05, 230],
  [0.93, 0.06, 95],
  [0.88, 0.05, 305],
  [0.92, 0.05, 175],
  [0.89, 0.06, 45],
]
/** Leaf hues by season: spring, summer, late summer, autumn. */
const LEAF = [140, 150, 110, 60]
/** Wool and cloth hues. */
const CLOTH = [25, 85, 150, 215, 260, 330, 55]
type Animal = {
  m: L3
  l: L3
  d: L3
  ears: 'round' | 'small' | 'point' | 'long' | 'deer' | 'fluffy' | 'none'
  top?: 'mane' | 'tuft' | 'spikes' | 'antlers' | 'stripe' | 'tail'
  muzzle?: 1
  hippo?: 1
  /** A beak, not a nose and mouth. */
  bird?: 1
  koala?: 1
  whisk?: 1
  mark?: 'patches' | 'cheeks' | 'panda' | 'mask' | 'tabby' | 'bands' | 'brows' | 'mole'
}
const A_: Record<PalsAnimal, Animal> = {
  lion: {
    m: [0.82, 0.12, 80],
    l: [0.93, 0.06, 88],
    d: [0.46, 0.14, 35],
    ears: 'round',
    top: 'mane',
    muzzle: 1,
  },
  hippo: {
    m: [0.74, 0.08, 305],
    l: [0.82, 0.07, 310],
    d: [0.58, 0.1, 300],
    ears: 'small',
    top: 'tuft',
    hippo: 1,
  },
  hedgehog: {
    m: [0.88, 0.05, 70],
    l: [0.94, 0.03, 80],
    d: [0.46, 0.045, 60],
    ears: 'small',
    top: 'spikes',
    muzzle: 1,
  },
  deer: {
    m: [0.68, 0.15, 45],
    l: [0.92, 0.06, 82],
    d: [0.42, 0.07, 40],
    ears: 'deer',
    top: 'antlers',
    muzzle: 1,
  },
  skunk: {
    m: [0.34, 0.05, 275],
    l: [0.96, 0.01, 270],
    d: [0.24, 0.04, 275],
    ears: 'round',
    top: 'stripe',
    muzzle: 1,
  },
  owl: { m: [0.6, 0.1, 50], l: [0.9, 0.05, 78], d: [0.44, 0.1, 40], ears: 'none', bird: 1 },
  meerkat: {
    m: [0.76, 0.08, 65],
    l: [0.92, 0.05, 78],
    d: [0.46, 0.07, 50],
    ears: 'small',
    top: 'tuft',
    muzzle: 1,
    mark: 'patches',
  },
  bear: { m: [0.52, 0.08, 55], l: [0.8, 0.06, 68], d: [0.36, 0.06, 50], ears: 'round', muzzle: 1 },
  fox: {
    m: [0.68, 0.16, 48],
    l: [0.97, 0.01, 80],
    d: [0.32, 0.05, 40],
    ears: 'point',
    mark: 'cheeks',
  },
  bunny: { m: [0.93, 0.02, 60], l: [0.97, 0.01, 40], d: [0.84, 0.06, 15], ears: 'long', muzzle: 1 },
  panda: {
    m: [0.97, 0.005, 90],
    l: [0.97, 0.005, 90],
    d: [0.24, 0.01, 260],
    ears: 'round',
    mark: 'panda',
  },
  raccoon: {
    m: [0.64, 0.02, 260],
    l: [0.93, 0.005, 260],
    d: [0.3, 0.02, 260],
    ears: 'point',
    mark: 'mask',
    muzzle: 1,
  },
  koala: {
    m: [0.72, 0.015, 260],
    l: [0.9, 0.01, 260],
    d: [0.5, 0.015, 260],
    ears: 'fluffy',
    koala: 1,
  },
  cat: {
    m: [0.76, 0.12, 62],
    l: [0.94, 0.03, 80],
    d: [0.52, 0.12, 50],
    ears: 'point',
    mark: 'tabby',
    muzzle: 1,
    whisk: 1,
  },
  badger: {
    m: [0.95, 0.005, 90],
    l: [0.97, 0.005, 90],
    d: [0.26, 0.01, 260],
    ears: 'small',
    mark: 'bands',
    muzzle: 1,
  },
  otter: {
    m: [0.56, 0.07, 55],
    l: [0.9, 0.04, 78],
    d: [0.38, 0.06, 50],
    ears: 'small',
    mark: 'cheeks',
    whisk: 1,
  },
  'red panda': {
    m: [0.6, 0.15, 42],
    l: [0.97, 0.01, 80],
    d: [0.3, 0.06, 35],
    ears: 'point',
    mark: 'brows',
    muzzle: 1,
  },
  mole: {
    m: [0.36, 0.03, 290],
    l: [0.5, 0.03, 290],
    d: [0.26, 0.03, 290],
    ears: 'none',
    mark: 'mole',
  },
  goose: { m: [0.97, 0.005, 90], l: [0.97, 0.005, 90], d: [0.8, 0.01, 90], ears: 'none', bird: 1 },
  squirrel: {
    m: [0.62, 0.14, 50],
    l: [0.93, 0.04, 80],
    d: [0.42, 0.1, 42],
    ears: 'point',
    top: 'tail',
    muzzle: 1,
  },
}
const W = '#fff'
const BODY = 'M20 104C21 86 32 76 50 76C68 76 79 86 80 104Z'

/** Storybook animals in knitted jumpers, dungarees and raincoats, in painted woods, meadows and ponds. */
export const pals: Style<PalsOptions> = {
  name: 'pals',
  defaults: { shape: 'circle', finish: 'flat' },
  options: {
    animal: PALS_ANIMALS,
    eyes: PALS_EYES,
    mouth: PALS_MOUTHS,
    outfit: PALS_OUTFITS,
    setting: PALS_SETTINGS,
    prop: PALS_PROPS,
    finish: PALS_FINISHES,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('pals')
    const drawn = g.pick(POOL)
    const animal = known(A_, opts.animal) ?? drawn
    const eyes = pk(g, opts.eyes, PALS_EYES)
    const mouth = pk(g, opts.mouth, PALS_MOUTHS)
    const sky = g.pick(SKY)
    const jit = g.float(-0.03, 0.03)
    const hj = g.float(-6, 6)
    const outfit = pk(g, opts.outfit, PALS_OUTFITS)
    const setting = pk(g, opts.setting, PALS_SETTINGS)
    const prop = pk(g, opts.prop, PALS_PROPS)
    const ch = g.pick(CLOTH)
    const ch2 = g.pick(CLOTH)
    const lh = g.pick(LEAF)
    const finish = known(FINISHES, opts.finish) ?? 'flat'
    const A = A_[animal]
    const J = (c: L3) => lch(c[0] + jit, c[1], c[2] + hj)
    const M = J(A.m)
    const L = J(A.l)
    const D = J(A.d)
    const ink = lch(Math.max(0.18, A.m[0] - 0.42), Math.min(0.08, A.m[1] * 0.7 + 0.02), A.m[2])
    const OS = `stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"`
    const O = (d: string, f: string, w = 1.3) =>
      p(d, f, w === 1.3 ? OS : `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"`)
    const ey = A.hippo ? 45 : A.bird ? 50 : 51
    const defs: string[] = []
    // The painted scene: leaves, grass and water, never outlined.
    const leaf = (k: number) => lch(0.68 - k * 0.1, 0.11, lh + k * 8)
    const shape = shapeOf(opts.shape, 'circle')
    // No tile, no scene.
    let s =
      shape === 'none'
        ? ''
        : setting === 'woodland'
          ? [8, 26, 74, 92]
              .map(
                (x, i) =>
                  p(`M${x - 1.8} 70V${40 + (i % 2) * 8}h3.6V70Z`, lch(0.42, 0.05, 50)) +
                  ell(x, 36 + (i % 2) * 8, 13, 17, leaf(1 + (i % 2) * 0.6)),
              )
              .join('') + p('M0 66Q50 58 100 66V100H0Z', leaf(0))
          : setting === 'meadow'
            ? p('M0 60Q26 44 54 56T100 52V100H0Z', leaf(0.4)) +
              p('M0 72Q50 60 100 74V100H0Z', leaf(-0.4)) +
              ci(80, 22, 7, lch(0.95, 0.09, 95)) +
              [
                [10, 80],
                [18, 70],
                [84, 78],
                [92, 70],
                [76, 88],
              ]
                .map(([x, y], i) => ci(x!, y!, 1.6, i % 2 ? W : lch(0.75, 0.13, 20 + i * 40)))
                .join('')
            : p('M0 62Q50 56 100 62V100H0Z', leaf(0)) +
              ell(50, 82, 52, 16, lch(0.74, 0.08, 225)) +
              ln('M8 78h10M80 84h12M14 90h8', lch(0.9, 0.04, 225), 1.2) +
              two(
                ln('M10 80V58M15 80V52', lch(0.5, 0.09, lh), 1.4) +
                  ell(15, 54, 1.6, 4, lch(0.42, 0.07, 45)),
              )
    // Behind the head.
    // A mane of outlined curls round the head.
    if (A.top === 'mane')
      s +=
        ring(16, 30)
          .map(([x, y]) => ci(x, y, 7.4, D, OS))
          .join('') + ci(50, 50, 30, D)
    // Quills over the crown only, two rows, so the hedgehog never reads as a mane.
    if (A.top === 'spikes')
      for (const [r0, r1, c] of [
        [26, 41, D],
        [24, 34, lch(A.d[0] + 0.14, A.d[1], A.d[2])],
      ] as const) {
        const at = (r: number, i: number) => {
          const a = ((160 + (i * 220) / 18) * Math.PI) / 180
          return [50 + r * Math.cos(a), 50 + r * Math.sin(a)] as const
        }
        s += O(
          poly([
            ...Array.from({ length: 19 }, (_, i) => at(i % 2 ? r1 : r0 + 4, i)),
            ...Array.from({ length: 19 }, (_, i) => at(r0, 18 - i)),
          ]),
          c,
        )
      }
    if (A.top === 'antlers') s += two(ln('M38 32L32 16M34 22L25 18M33 19L35 9', D, 3.2))
    // A bushy tail curled up behind one shoulder.
    if (A.top === 'tail')
      s +=
        O('M62 90C86 88 98 62 88 40C80 24 62 22 56 32C70 34 78 48 72 62C68 72 60 80 62 90Z', M) +
        ln('M66 84C82 80 90 62 84 46', L, 1.4) +
        two(ln('M27.6 19l-1.6-4M27.6 19l1.2-4', D, 1.6))
    const EAR = {
      round: () =>
        two(
          O('M24 31a8 8 0 1 0 16 0a8 8 0 1 0-16 0Z', M) +
            ci(32, 31, 4.2, A.mark === 'panda' ? D : L),
        ),
      small: () =>
        two(
          O(
            'M28 33a5.4 5.4 0 1 0 10.8 0a5.4 5.4 0 1 0-10.8 0Z',
            A.mark === 'patches' || A.mark === 'bands' ? D : M,
          ) + ci(33.4, 33, 2.6, A.hippo ? lch(0.8, 0.08, 10) : A.mark === 'bands' ? L : D),
        ),
      point: () =>
        two(
          O('M26 42L28 18L44 31Z', M) +
            p(
              'M29 36L29.6 23L38 31Z',
              A.mark === 'mask' ? D : A.mark === 'brows' ? L : lch(0.35, 0.05, 30),
            ),
        ),
      long: () =>
        two(
          O('M34 34C28 22 28 8 35 6C42 6 44 20 42 33Z', M) +
            p('M35.6 31C32 22 32 12 35.6 10C39 11 40 22 39.4 31Z', lch(0.86, 0.07, 10)),
        ),
      deer: () =>
        two(
          O('M30 41C19 40 12 33 13 27C21 26 28 31 33 36Z', M) +
            p('M28 37C21 36 17 32 17 29C22 29 26 32 29 35Z', L),
        ),
      fluffy: () => two(O('M16 38a12 12 0 1 0 24 0a12 12 0 1 0-24 0Z', M) + ci(28, 38, 7, L)),
      none: () => '',
    }
    s += EAR[A.ears]()
    // The outfit: a knitted jumper, dungarees over a shirt, or a raincoat.
    const K = lch(0.62, 0.13, ch)
    const K2 = lch(0.48, 0.12, ch)
    const K3 = lch(0.86, 0.06, ch2)
    if (outfit === 'dungarees')
      s +=
        O(BODY, K3) +
        ln('M24 94H76M22 100H78', lch(0.76, 0.08, ch2), 1.4) +
        O('M36 104V88H64V104Z', K, 1.1) +
        ln('M37 89L31 80M63 89L69 80', K, 3) +
        ci(39.4, 91.6, 1.3, K3) +
        ci(60.6, 91.6, 1.3, K3) +
        p(rr(45, 93, 10, 7, 1.4), K2)
    else {
      s += O(BODY, outfit === 'raincoat' ? lch(0.78, 0.15, ch2 > 200 ? 95 : ch2) : K)
      s +=
        outfit === 'jumper'
          ? ln('M24 95' + 'l4.4-3 4.4 3'.repeat(6), K3, 1.8) +
            ln('M36 79Q50 90 64 79', K2, 3.6, 'stroke-dasharray="1 1"')
          : two(O('M50 86L35 77L33 88Z', lch(0.66, 0.15, ch2 > 200 ? 95 : ch2), 1)) +
            ln('M50 86V104', ink, 0.8) +
            [92, 99].map((y) => p(rr(47, y, 6, 2, 1), lch(0.4, 0.05, 50))).join('') +
            ln('M27 94Q29 86 36 82', W, 1.4, 'opacity=".55"')
    }
    // Head.
    const goose = animal === 'goose'
    // An oval head; the owl's has ear tufts.
    const oval = (rx: number, ry: number, y: number) =>
      `M${50 - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`
    const head = goose
      ? oval(20, 24, 50)
      : A.bird
        ? 'M26 52C26 38 30 31 34 28L29 17L42 25C46 24 54 24 58 25L71 17L66 28C70 31 74 38 74 52C74 66 64 74 50 74C36 74 26 66 26 52Z'
        : A.hippo
          ? oval(27, 23, 49)
          : A.top === 'spikes'
            ? oval(21, 20.5, 51.5)
            : oval(24, 22.5, 50.5)
    const box = { x: 26, y: 28, w: 48, h: 45 }
    const base = { l: A.m[0] + jit, c: A.m[1], h: A.m[2] + hj }
    if (finish === 'gummy')
      defs.push(gummyDefs(id, lch(Math.min(base.l + 0.14, 0.97), base.c * 0.7, base.h), base))
    else defs.push(finishDefs(finish, id, base.h))
    s += O(head, M, 1.4)
    const ph = id('ph')
    defs.push(`<clipPath id="${ph}"><path d="${head}"/></clipPath>`)
    s += `<g clip-path="url(#${ph})">`
    if (A.mark === 'cheeks') s += p('M22 54C30 62 40 66 50 66C60 66 70 62 78 54V80H22Z', L)
    if (A.mark === 'tabby')
      s += ln(
        'M45 29L46 35M50 28V35M55 29L54 35M24 50L30 51M24 56L30 55M76 50L70 51M76 56L70 55',
        D,
        1.4,
      )
    if (A.mark === 'bands') s += two(p('M38 26C34 36 33 46 36 58L44 56C42 46 42 36 45 26Z', D))
    if (A.top === 'stripe') s += p('M41 27C43 33 45 38 50 40C55 38 57 33 59 27Z', L)
    if (A.top === 'spikes')
      s += p(
        'M27 44C29 34 38 29 50 29C62 29 71 34 73 44L68.6 40.4L65 44.6L61 38.6L57 43.4L53.6 37.4L50 42.6L46.4 37.4L43 43.4L39 38.6L35 44.6L31.4 40.4Z',
        D,
      )
    if (A.hippo)
      s += ell(36, 36, 2, 1.3, D, 'opacity=".5"') + ell(62, 33, 1.6, 1, D, 'opacity=".5"')
    s += '</g>'
    // The finish lights the head and its markings; the face stays crisp on top.
    if (finish === 'gummy')
      s += gummyOver(
        id,
        head,
        box,
        ring(24, 23, 50, 50.5),
        [50, 50.5],
        drawBubbles(rng.fork('gummy'), 24),
        [50, ey + 5, 17],
      )
    else s += finishOver(finish, id, head, box)
    if (A.top === 'tuft')
      s += ln('M47 28Q45 21 42 19M50 27Q50 19 53 16M53 28Q56 22 59 21', ink, 1.2)
    if (A.top === 'stripe')
      s += O('M42 30C38 22 44 14 52 15C60 15 64 23 58 30C55 26 46 25 42 30Z', L, 1.1)
    if (A.bird && !goose)
      s +=
        ci(41, ey, 10.6, L) +
        ci(59, ey, 10.6, L) +
        ln('M30 42Q36 36 44 40M70 42Q64 36 56 40', D, 2.4)
    if (A.mark === 'patches')
      s += two(p('M34 46C36 42 43 42 46 46C47 51 45 57 40 58C35 57 33 51 34 46Z', D))
    if (A.mark === 'panda')
      s += two(
        `<ellipse cx="40" cy="${ey}" rx="7" ry="8.6" fill="${D}" transform="rotate(-24 40 ${ey})"/>`,
      )
    if (A.mark === 'mask')
      s += p('M26 50C30 43 42 44 50 48C58 44 70 43 74 50C70 57 59 58 50 54C41 58 30 57 26 50Z', D)
    if (A.mark === 'brows') s += two(ell(39, 42.6, 3.4, 2, L))
    if (A.muzzle) s += ell(50, 61, 9.4, 6.6, L)
    if (A.hippo)
      s +=
        O(
          'M30 60C30 52 40 50 50 50C60 50 70 52 70 60C70 68 61 72 50 72C39 72 30 68 30 60Z',
          L,
          1.1,
        ) +
        ell(43, 56, 1.7, 1.2, D) +
        ell(57, 56, 1.7, 1.2, D)
    if (A.koala)
      s += p(
        'M45.4 54C45.4 51 47.6 50 50 50C52.4 50 54.6 51 54.6 54V58C54.6 61 52.6 62.4 50 62.4C47.4 62.4 45.4 61 45.4 58Z',
        lch(0.26, 0.02, 260),
      )
    // Eyes.
    const pupil = lch(0.22, 0.04, 40)
    const iris = A.bird && !goose ? lch(0.8, 0.15, 88) : null
    const ER = iris ? 6 : 5.2
    const open = (x: number) =>
      ci(x, ey, ER, W, `stroke="${ink}" stroke-width=".8"`) +
      (iris ? ci(x, ey, 4.4, iris) : '') +
      ci(x, ey + 0.4, iris ? 2.6 : 3.6, pupil) +
      ci(x + 1.3, ey - 1.3, 1.2, W)
    const arc = (x: number) =>
      ln(
        `M${x - 4.2} ${ey + 1}Q${x} ${ey - 4.4} ${x + 4.2} ${ey + 1}`,
        A.m[0] < 0.4 ? W : pupil,
        1.8,
      )
    const lid = iris ? L : ['panda', 'mask', 'patches', 'bands'].includes(A.mark!) ? D : M
    s +=
      eyes === 'happy'
        ? arc(41) + arc(59)
        : eyes === 'wink'
          ? open(41) + arc(59)
          : eyes === 'shine'
            ? [41, 59].map((x) => open(x) + ci(x - 1.6, ey + 1.8, 0.7, W)).join('')
            : eyes === 'sleepy'
              ? [41, 59]
                  .map(
                    (x) =>
                      open(x) +
                      p(
                        `M${x - ER - 0.4} ${ey}A${ER + 0.4} ${ER + 0.4} 0 0 1 ${x + ER + 0.4} ${ey}Z`,
                        lid,
                      ) +
                      ln(`M${x - ER} ${ey}H${x + ER}`, pupil, 1.1),
                  )
                  .join('')
              : open(41) + open(59)
    // Blush, nose, mouth.
    s += two(ell(33, 61, 4.4, 2.6, lch(0.78, 0.12, 12), 'opacity=".75"'))
    const my = A.hippo ? 66 : 61
    const pink = lch(0.78, 0.1, 10)
    if (A.mark === 'mole')
      s +=
        ell(50, 58, 5.6, 4, pink, `stroke="${ink}" stroke-width=".8"`) +
        two(O('M28 96C22 88 26 80 33 81C38 82 38 90 34 96Z', pink, 1))
    else if (A.bird)
      s += goose
        ? O('M42 57Q50 51 58 57Q57 64 50 65Q43 64 42 57Z', lch(0.74, 0.15, 60), 0.8) +
          ln('M44 58.6Q50 60.4 56 58.6', ink, 0.7)
        : p(
            'M47 55L53 55L50 61.6Z',
            lch(0.72, 0.14, 60),
            `stroke="${ink}" stroke-width=".7" stroke-linejoin="round"`,
          )
    else if (!A.hippo && !A.koala)
      s += p(
        'M46.8 56.4H53.2Q53.2 59.4 50 60.4Q46.8 59.4 46.8 56.4Z',
        A.top === 'stripe' ? lch(0.24, 0.04, 275) : lch(0.28, 0.05, 25),
      )
    const dk = lch(0.3, 0.08, 20)
    const tg = lch(0.7, 0.14, 15)
    if (!A.bird) {
      s +=
        mouth === 'open'
          ? p(`M45.6 ${my}Q50 ${my + 8} 54.4 ${my}Z`, dk) +
            p(
              `M47.6 ${my + 3.2}Q50 ${my + 6.6} 52.4 ${my + 3.2}Q50 ${my + 2.4} 47.6 ${my + 3.2}Z`,
              tg,
            )
          : mouth === 'o'
            ? ell(50, my + 2.4, 2, 2.4, dk)
            : mouth === 'grin'
              ? ln(`M43.6 ${my}Q50 ${my + 6} 56.4 ${my}`, dk, 1.4)
              : ln(
                  `M50 ${my - 0.6}V${my + 0.6}M45.6 ${my}Q48 ${my + 3} 50 ${my + 0.6}Q52 ${my + 3} 54.4 ${my}`,
                  dk,
                  1.2,
                )
      if (A.hippo)
        s += p(rr(42.6, my + 1.6, 3, 3.2, 0.6), W) + p(rr(54.4, my + 1.6, 3, 3.2, 0.6), W)
      if (A.whisk) s += ln('M30 60L39 61M30 64L39 63M70 60L61 61M70 64L61 63', ink, 0.6)
    } else s += mouth === 'open' || mouth === 'o' ? ell(50, goose ? 61 : 64.6, 1.8, 1.6, dk) : ''
    // The prop, in the grass at the front (none without the scene).
    s += `<g transform="matrix(1.4 0 0 1.4 -2 -40)">${
      shape === 'none'
        ? ''
        : prop === 'mushroom'
          ? p('M13 92V84h5V92Z', lch(0.94, 0.02, 80)) +
            p('M8 85C8 77 23 77 23 85Z', lch(0.6, 0.18, 28)) +
            ci(12.6, 81.6, 1.2, W) +
            ci(17.6, 80.6, 1, W)
          : prop === 'tulip'
            ? ln('M16 94V80M16 88Q12 84 10 86', lch(0.55, 0.12, 140), 1.4) +
              p(
                'M11.6 74L13.6 77L16 73.6L18.4 77L20.4 74Q21 81 16 82Q11 81 11.6 74Z',
                lch(0.66, 0.18, 350),
              )
            : prop === 'acorn'
              ? p('M11 84Q11 92 16 94Q21 92 21 84Z', lch(0.6, 0.11, 60)) +
                p('M9.6 85Q10 79 16 79Q22 79 22.4 85Z', lch(0.42, 0.06, 55)) +
                ln('M16 79V76.4', lch(0.42, 0.06, 55), 1.4)
              : ''
    }</g>`
    const picks: Record<string, unknown> = { animal, eyes, mouth, outfit, setting, prop }
    if (finish !== 'flat') picks.finish = finish
    // Electric pulls every colour toward mid-tone: lines, muzzle, nose and mouth stay as drawn.
    const keep =
      opts.palette === 'electric' ? [ink, L, dk, tg, lch(0.28, 0.05, 25), pink] : undefined
    return framed(id, shape, lch(...sky), defs, s, picks, keep, 'circle')
  },
}
