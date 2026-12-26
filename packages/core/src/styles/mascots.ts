import type { Rendered, Style } from '../create.ts'
import {
  bbox,
  drawBubbles,
  finishDefs,
  finishOver,
  gummyDefs,
  gummyOver,
  outline,
  type Finish,
} from '../parts/finish.ts'
import {
  ci,
  ell,
  f1,
  framed,
  hueOf,
  lch,
  ln,
  p,
  pk,
  rr,
  shapeOf,
  SHAPE_NAMES,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'
import {
  groundOf,
  shine,
  sticker,
  TOY_BACKDROP,
  TOY_EYES,
  TOY_MOUTH,
  toyFace,
  type ToyBackdrop,
  type ToyEyes,
  type ToyMouth,
} from '../parts/toy.ts'

export type MascotsAnimal =
  | 'penguin'
  | 'owl'
  | 'dragon'
  | 'bear'
  | 'bunny'
  | 'frog'
  | 'fox'
  | 'cat'
  | 'tiger'
  | 'elephant'
  | 'unicorn'
  | 'raccoon'
  | 'monkey'
  | 'bee'
  | 'sheep'
  | 'hedgehog'
  | 'turtle'
  | 'hippo'
export type MascotsProp =
  | 'none'
  | 'muffler'
  | 'glasses'
  | 'cap'
  | 'headset'
  | 'bowtie'
  | 'beanie'
  | 'whistle'
  | 'sweatband'
  | 'medal'
/** The team shirt: a plain jersey, one with hoops, one with two stripes, or none. */
export type MascotsOutfit = 'jersey' | 'hoops' | 'stripes' | 'none'
export type MascotsOptions = {
  animal?: MascotsAnimal
  /** One prop. Frogs and unicorns swap anything worn on the head for a muffler. */
  prop?: MascotsProp
  /** In the prop's team colour. */
  outfit?: MascotsOutfit
  eyes?: ToyEyes
  mouth?: ToyMouth
  backdrop?: ToyBackdrop
  /** Light and shade over the body. Default `flat`. */
  finish?: Finish
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

export const MASCOTS_ANIMAL: readonly MascotsAnimal[] = [
  'penguin',
  'owl',
  'dragon',
  'bear',
  'bunny',
  'frog',
  'fox',
  'cat',
  'tiger',
  'elephant',
  'unicorn',
  'raccoon',
  'monkey',
  'bee',
  'sheep',
  'hedgehog',
  'turtle',
  'hippo',
]
export const MASCOTS_PROP: readonly MascotsProp[] = [
  'none',
  'muffler',
  'glasses',
  'cap',
  'headset',
  'bowtie',
  'beanie',
  'whistle',
  'sweatband',
  'medal',
]
export const MASCOTS_OUTFIT: readonly MascotsOutfit[] = ['jersey', 'hoops', 'stripes', 'none']
const HEADGEAR = new Set<MascotsProp>(['cap', 'beanie', 'sweatband'])
export const MASCOTS_EYES = TOY_EYES
export const MASCOTS_MOUTH = TOY_MOUTH
export const MASCOTS_BACKDROP = TOY_BACKDROP
export const MASCOTS_FINISH: readonly Finish[] = ['flat', 'soft', 'gloss', 'gummy']

type C3 = readonly [number, number, number]
const BODY =
  'M18 104C17 82 23 68 31 61C26 55 23.6 49 23.6 42C23.6 26.4 35.4 17 50 17C64.6 17 76.4 26.4 76.4 42C76.4 49 74 55 69 61C77 68 83 82 82 104Z'
const BODY_PTS = outline(BODY)
const BODY_BOX = bbox(BODY_PTS)
type A = { m: C3; alt?: C3; eyes: readonly [number, number, number]; k: number; mouth: number }
const MA_A: Record<MascotsAnimal, A> = {
  penguin: { m: [0.32, 0.05, 260], eyes: [41.4, 58.6, 43], k: 1, mouth: 57 },
  owl: { m: [0.52, 0.1, 300], alt: [0.5, 0.09, 50], eyes: [40, 60, 41], k: 1.2, mouth: 55.6 },
  dragon: {
    m: [0.76, 0.13, 155],
    alt: [0.74, 0.11, 295],
    eyes: [41, 59, 40],
    k: 1.05,
    mouth: 55.4,
  },
  bear: { m: [0.52, 0.08, 55], eyes: [41, 59, 40.6], k: 1, mouth: 55 },
  bunny: { m: [0.95, 0.015, 60], eyes: [41, 59, 42], k: 1, mouth: 53 },
  frog: { m: [0.72, 0.15, 140], eyes: [38, 62, 29], k: 1, mouth: 50 },
  fox: { m: [0.68, 0.16, 48], eyes: [41, 59, 41.6], k: 1, mouth: 55.4 },
  cat: { m: [0.7, 0.02, 250], alt: [0.72, 0.12, 60], eyes: [41, 59, 42], k: 1, mouth: 53.6 },
  tiger: { m: [0.72, 0.16, 58], eyes: [41, 59, 40.4], k: 1, mouth: 55.6 },
  elephant: { m: [0.74, 0.035, 250], alt: [0.8, 0.05, 330], eyes: [40, 60, 37.6], k: 1, mouth: 62 },
  unicorn: { m: [0.97, 0.012, 300], eyes: [41, 59, 42], k: 1, mouth: 55.4 },
  raccoon: { m: [0.64, 0.02, 260], eyes: [40, 60, 41], k: 1, mouth: 56 },
  monkey: { m: [0.5, 0.08, 50], eyes: [42, 58, 40.4], k: 0.95, mouth: 54.6 },
  bee: { m: [0.87, 0.15, 92], eyes: [41, 59, 40.6], k: 1.05, mouth: 53.4 },
  sheep: { m: [0.975, 0.008, 90], eyes: [42.4, 57.6, 44], k: 0.92, mouth: 55.6 },
  hedgehog: { m: [0.56, 0.07, 55], eyes: [41, 59, 43], k: 1, mouth: 56.4 },
  turtle: { m: [0.76, 0.12, 150], eyes: [40, 60, 39.6], k: 1.05, mouth: 53 },
  hippo: { m: [0.74, 0.06, 320], eyes: [40, 60, 35.6], k: 0.95, mouth: 60.4 },
}
const V = (c: C3) => lch(...c)

/** A four-point white star glint centred on x, y, s long. */
const glint = (x: number, y: number, s: number) =>
  p(
    `M${f1(x)} ${f1(y - s)}Q${f1(x)} ${f1(y)} ${f1(x + s)} ${f1(y)}Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y + s)}Q${f1(x)} ${f1(y)} ${f1(x - s)} ${f1(y)}Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y - s)}Z`,
    '#fff',
  )

/** Chubby animal team mascots in a team shirt, with one piece of team gear. */
export const mascots: Style<MascotsOptions> = {
  name: 'mascots',
  defaults: { shape: 'circle' },
  options: {
    animal: MASCOTS_ANIMAL,
    prop: MASCOTS_PROP,
    outfit: MASCOTS_OUTFIT,
    eyes: MASCOTS_EYES,
    mouth: MASCOTS_MOUTH,
    backdrop: MASCOTS_BACKDROP,
    finish: MASCOTS_FINISH,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('mascots')
    const h = hueOf(rng)
    const an = pk(g, opts.animal, MASCOTS_ANIMAL)
    const eyes = pk(g, opts.eyes, MASCOTS_EYES)
    const mouth = pk(g, opts.mouth, MASCOTS_MOUTH)
    const backdrop = pk(g, opts.backdrop, MASCOTS_BACKDROP)
    let prop = pk(g, opts.prop, MASCOTS_PROP)
    const alt = g.next() < 0.5
    const ph = (h + g.pick([120, 160, 200, 240])) % 360
    const drawnOutfit = g.pick([
      'jersey',
      'hoops',
      'stripes',
      'jersey',
      'hoops',
      'stripes',
      'none',
    ] as const)
    const outfit = MASCOTS_OUTFIT.includes(opts.outfit!) ? opts.outfit! : drawnOutfit
    const finish = MASCOTS_FINISH.includes(opts.finish!) ? opts.finish! : 'flat'
    if ((an === 'frog' || an === 'unicorn') && HEADGEAR.has(prop)) prop = 'muffler'
    const A = MA_A[an]
    const c = alt && A.alt ? A.alt : A.m
    const bg = groundOf(backdrop, h)
    const P: C3 = [0.66, 0.14, ph]
    const dark = lch(0.24, 0.04, 40)
    const pink = lch(0.84, 0.07, 10)
    const light = lch(Math.min(0.97, c[0] + 0.28), c[1] * 0.35, c[2] + 10)
    const C = V(c)
    const M = lch(...c)
    const D = lch(c[0] - 0.12, c[1], c[2])
    const cream = lch(0.94, 0.05, 85)
    let back = ''
    let over = ''
    let belly = true
    const pair = (f: (sd: number) => string) => f(1) + f(-1)
    const mx = (x: number, sd: number) => f1(50 + (x - 50) * sd)
    if (an === 'bunny')
      back +=
        ell(38, 14, 6.6, 15, C) +
        ell(62, 14, 6.6, 15, C) +
        ell(38, 15, 3.4, 11, pink) +
        ell(62, 15, 3.4, 11, pink)
    if (an === 'bear' || an === 'tiger') {
      const inner = an === 'tiger' ? light : lch(c[0] + 0.12, c[1], c[2])
      back +=
        ci(30, 24, 8.4, C) + ci(70, 24, 8.4, C) + ci(30, 24, 4.4, inner) + ci(70, 24, 4.4, inner)
    }
    if (an === 'fox' || an === 'cat' || an === 'raccoon') {
      const t = an === 'fox' ? 8 : 4
      const inner = an === 'cat' ? pink : dark
      back +=
        p(`M27 36L${28 - t / 4} ${14 - t / 2}L45 24Z`, C) +
        p(`M73 36L${72 + t / 4} ${14 - t / 2}L55 24Z`, C) +
        p(`M31 31L31 ${f1(19 - t / 3)}L40 25.6Z`, inner) +
        p(`M69 31L69 ${f1(19 - t / 3)}L60 25.6Z`, inner)
    }
    if (an === 'owl') back += p('M27 32L25 13L41 24Z', C) + p('M73 32L75 13L59 24Z', C)
    if (an === 'frog') back += ci(38, 29, 11, C) + ci(62, 29, 11, C)
    if (an === 'hippo')
      back += ci(31, 21, 5, C) + ci(69, 21, 5, C) + ci(31, 21, 2.6, pink) + ci(69, 21, 2.6, pink)
    if (an === 'monkey')
      back += pair(
        (sd) => ci(+mx(23, sd), 43, 7.6, C) + ci(+mx(23, sd), 43, 4.2, lch(0.86, 0.06, 65)),
      )
    if (an === 'elephant')
      back += pair(
        (sd) =>
          ell(+mx(21, sd), 43, 14, 17.6, C) + ell(+mx(22.4, sd), 44, 8.4, 12, lch(0.86, 0.05, 355)),
      )
    if (an === 'unicorn') {
      const m1 = lch(0.84, 0.09, ph)
      const m2 = lch(0.84, 0.09, (ph + 70) % 360)
      back +=
        ci(30, 30, 8, m1) +
        ci(26, 42, 7, m2) +
        ci(27, 53, 6, m1) +
        p('M31 31L30 13L42 24Z', C) +
        p('M69 31L70 13L58 24Z', C) +
        p('M33 28L32.4 18L39 24Z', pink) +
        p('M67 28L67.6 18L61 24Z', pink)
    }
    if (an === 'bee')
      back += pair(
        (sd) =>
          ell(
            +mx(22, sd),
            66,
            9,
            14,
            '#fff',
            `opacity=".8" transform="rotate(${-34 * sd} ${mx(22, sd)} 66)"`,
          ) +
          ln(`M${mx(44, sd)} 19Q${mx(40, sd)} 10 ${mx(34, sd)} 8`, dark, 1.6) +
          ci(+mx(34, sd), 8, 2.8, dark),
      )
    if (an === 'hedgehog')
      back += p(
        'M' +
          Array.from({ length: 23 }, (_, i) => {
            const a = ((150 + (i * 240) / 22) * Math.PI) / 180
            const r = i % 2 ? 37 : 28
            return `${f1(50 + r * Math.cos(a))} ${f1(45 + r * Math.sin(a))}`
          }).join('L') +
          'Z',
        lch(0.4, 0.06, 50),
        'stroke-linejoin="round"',
      )
    if (an === 'dragon') {
      back += pair(
        (sd) =>
          p(
            `M${mx(29, sd)} 64C${mx(15, sd)} 65 ${mx(8, sd)} 55 ${mx(10, sd)} 44C${mx(14, sd)} 50 ${mx(17, sd)} 50.4 ${mx(20, sd)} 47.6C${mx(21.6, sd)} 53 ${mx(25, sd)} 54.4 ${mx(29, sd)} 53Z`,
            lch(0.72, 0.12, ph),
          ) + ln(`M${mx(35.6, sd)} 22Q${mx(31, sd)} 15 ${mx(33, sd)} 8.6`, cream, 5.6),
      )
      back += p('M43 19Q46 8.6 50 8Q54 8.6 57 19Z', lch(0.72, 0.12, ph))
    }
    let s = back + p(BODY, C) + shine(36, 28, 7, 3.4, 0.28)
    if (an === 'penguin') {
      s +=
        p(
          'M50 29C44 22 29 26 30.6 42C32 55 42 61 50 61C58 61 68 55 69.4 42C71 26 56 22 50 29Z',
          V([0.97, 0.01, 90]),
        ) + ell(50, 92, 20, 18, V([0.97, 0.01, 90]))
      belly = false
    } else if (an === 'owl') {
      s +=
        ci(40, 41, 10, light) +
        ci(60, 41, 10, light) +
        ell(50, 86, 20, 20, light) +
        [0, 1, 2]
          .map((i) =>
            ln(
              `M44 ${78 + i * 6}Q47 ${81 + i * 6} 50 ${78 + i * 6}Q53 ${81 + i * 6} 56 ${78 + i * 6}`,
              M,
              1.2,
            ),
          )
          .join('')
      belly = false
    } else if (an === 'fox') {
      s +=
        p('M25 46Q38 47 50 60Q62 47 75 46Q73 62 50 68Q27 62 25 46Z', lch(0.97, 0.01, 80)) +
        ell(50, 90, 16, 16, lch(0.97, 0.01, 80))
      belly = false
    } else if (an === 'turtle') {
      s +=
        p('M19 104Q18 72 50 68Q82 72 81 104Z', V([0.52, 0.11, 128])) +
        ln(
          'M38 80L50 75.6L62 80V92L50 96.4L38 92ZM38 80L28 76M62 80L72 76M38 92L28 97M62 92L72 97M50 96.4V104M50 75.6V69',
          lch(0.64, 0.12, 125),
          1.6,
        ) +
        ci(42, 24, 2.6, D) +
        ci(52, 21, 2, D) +
        ci(59, 26, 2.4, D)
      belly = false
    } else if (an === 'sheep') {
      s +=
        ln(
          'M28 80q3 -3 6 0M40 88q3 -3 6 0M56 84q3 -3 6 0M66 94q3 -3 6 0M30 96q3 -3 6 0',
          lch(0.86, 0.02, 90),
          1.3,
        ) +
        pair((sd) =>
          ell(
            +mx(29, sd),
            45,
            7.6,
            3.6,
            lch(0.86, 0.04, 60),
            `transform="rotate(${-22 * sd} ${mx(29, sd)} 45)"`,
          ),
        ) +
        ell(50, 47, 16.6, 18.6, lch(0.86, 0.04, 60))
      s += (
        [
          [36, 27, 6.4],
          [43, 22, 7],
          [50, 20.6, 7.2],
          [57, 22, 7],
          [64, 27, 6.4],
          [40, 30, 5.4],
          [60, 30, 5.4],
          [50, 27, 6],
        ] as const
      )
        .map(([x, y, r]) => ci(x, y, r, C))
        .join('')
      belly = false
    } else if (an === 'bee') {
      const cid = id('mb')
      s +=
        `<clipPath id="${cid}"><path d="${BODY}"/></clipPath>` +
        p('M0 72H100V80H0ZM0 88H100V96H0Z', lch(0.3, 0.04, 60), `clip-path="url(#${cid})"`)
      belly = false
    }
    if (belly && outfit === 'none') s += ell(50, 88, 18, 17, an === 'dragon' ? cream : light)
    if (an === 'dragon')
      s += ln('M38 80Q50 84 62 80M37 88Q50 92 63 88M39 96Q50 99.6 61 96', lch(0.82, 0.07, 80), 1.3)
    // The team shirt, clipped to the body below a V collar.
    if (outfit !== 'none') {
      const T = lch(0.95, 0.04, (ph + 60) % 360)
      const jid = id('mj')
      s +=
        `<clipPath id="${jid}"><path d="${BODY}"/></clipPath><g clip-path="url(#${jid})">` +
        p('M0 65H35L50 75L65 65H100V110H0Z', lch(...P)) +
        (outfit === 'hoops' ? p('M0 82H100V88H0ZM0 94H100V100H0Z', T) : '') +
        (outfit === 'stripes' ? p('M37 74H42.4V110H37ZM57.6 74H63V110H57.6Z', T) : '') +
        ln('M33 64.4L50 75.6L67 64.4', T, 3.4) +
        '</g>'
    }
    const [ex1, ex2, ey] = A.eyes
    const k = A.k
    const cx = (ex1 + ex2) / 2
    // Markings, muzzles and noses sit under the eyes.
    if (an === 'tiger') {
      const stc = lch(0.32, 0.06, 45)
      s +=
        p('M50 17.4L46.6 25.6Q50 27.4 53.4 25.6Z', stc) +
        p('M41 19.6L40.6 25Q43 25.4 44.6 23Z', stc) +
        p('M59 19.6L59.4 25Q57 25.4 55.4 23Z', stc) +
        pair(
          (sd) =>
            p(`M${mx(23.8, sd)} 39L${mx(32, sd)} 41L${mx(24.4, sd)} 44Z`, stc) +
            p(`M${mx(24.6, sd)} 47.6L${mx(31, sd)} 48.6L${mx(25.6, sd)} 51.6Z`, stc),
        ) +
        ell(50, 51.6, 10.6, 7.4, lch(0.97, 0.01, 80)) +
        p('M47.2 47.6H52.8L50 50.6Z', lch(0.5, 0.1, 20))
    }
    if (an === 'raccoon')
      s +=
        p(
          'M24 43Q36 31 50 39Q64 31 76 43Q72 51.4 62 49Q55.6 47 50 49.6Q44.4 47 38 49Q28 51.4 24 43Z',
          dark,
        ) +
        ell(39, 32.4, 6, 2.2, lch(0.95, 0.01, 90)) +
        ell(61, 32.4, 6, 2.2, lch(0.95, 0.01, 90)) +
        ell(50, 53.6, 9.4, 6.6, lch(0.95, 0.01, 90)) +
        ell(50, 49.8, 2.6, 1.8, dark)
    if (an === 'monkey') {
      const F = lch(0.86, 0.06, 65)
      s +=
        ci(42.4, 40.6, 9.6, F) +
        ci(57.6, 40.6, 9.6, F) +
        ell(50, 51.6, 14.6, 10.6, F) +
        ci(48.4, 49, 0.8, lch(0.4, 0.06, 50)) +
        ci(51.6, 49, 0.8, lch(0.4, 0.06, 50))
    }
    if (an === 'elephant')
      s +=
        p('M45.4 43Q44.6 55 47.4 60Q50 62 52.6 60Q55.4 55 54.6 43Z', C) +
        ln('M45.4 45Q44.6 55 47.4 60M54.6 45Q55.4 55 52.6 60', D, 1.1) +
        ell(50, 60.4, 2.8, 1.3, D) +
        ln('M47 51.6H53M47.4 55.4H52.6', D, 1)
    if (an === 'unicorn') {
      const m1 = lch(0.84, 0.09, ph)
      const m2 = lch(0.84, 0.09, (ph + 70) % 360)
      s +=
        ell(50, 52.4, 11, 7.4, lch(0.92, 0.04, 350)) +
        ell(46.6, 51, 1, 1.4, lch(0.7, 0.06, 350)) +
        ell(53.4, 51, 1, 1.4, lch(0.7, 0.06, 350))
      s +=
        p('M50 17Q38 16 33.6 27Q40 23.6 45 26Q47 20 50 17Z', m2) +
        p('M50 17Q55 17.4 58.6 21Q54 21 51.6 24Z', m1) +
        p('M46.6 19.6L50 3.6L53.4 19.6Z', lch(0.86, 0.12, 85)) +
        ln('M47.6 15.6L52 13.4M48.6 10.6L51.2 9.4', lch(0.74, 0.12, 75), 1)
    }
    if (an === 'hedgehog')
      s +=
        p('M27 48Q30 31.6 50 33Q70 31.6 73 48Q73 66 50 69Q27 66 27 48Z', lch(0.9, 0.04, 70)) +
        ci(33, 33, 4.4, lch(0.9, 0.04, 70)) +
        ci(67, 33, 4.4, lch(0.9, 0.04, 70)) +
        ci(50, 51, 2.6, dark)
    if (an === 'hippo')
      s +=
        ell(50, 54, 17.4, 11.4, lch(Math.min(0.95, c[0] + 0.1), c[1], c[2])) +
        ell(44, 50.6, 1.8, 2.4, D) +
        ell(56, 50.6, 1.8, 2.4, D)
    if (an === 'dragon')
      s +=
        ell(50, 50.6, 12, 8, lch(Math.min(0.95, c[0] + 0.14), c[1] * 0.6, c[2])) +
        ell(46.4, 48.2, 1.2, 1.6, D) +
        ell(53.6, 48.2, 1.2, 1.6, D)
    if (an === 'bear') s += ell(50, 52.4, 10, 7.6, light) + ell(50, 48.6, 3.4, 2.3, dark)
    if (an === 'penguin' || an === 'owl')
      s += p(
        `M46 ${f1(ey + 6.4)}Q50 ${ey + 4} 54 ${f1(ey + 6.4)}Q50 ${ey + 12} 46 ${f1(ey + 6.4)}Z`,
        V([0.78, 0.15, 65]),
      )
    if (an === 'bunny' || an === 'cat' || an === 'sheep')
      s += p('M48 48.6H52L50 51Z', lch(0.72, 0.1, 10))
    if (an === 'fox') s += ell(50, 51, 2.6, 1.8, dark)
    if (an === 'cat')
      s += ln('M24 50L34 51M24 55L34 53.6M76 50L66 51M76 55L66 53.6', lch(0.4, 0.02, 250), 0.9)

    // The finish lies over the body and its markings, under the face and the prop.
    const shapes = s
    const defs: string[] = []
    if (finish === 'gummy') {
      defs.push(
        gummyDefs(id, lch(Math.min(c[0] + 0.14, 0.97), c[1] * 0.7, c[2]), {
          l: c[0],
          c: c[1],
          h: c[2],
        }),
      )
      s += gummyOver(
        id,
        BODY,
        BODY_BOX,
        BODY_PTS,
        [50, 64],
        drawBubbles(rng.fork('gummy'), BODY_PTS.length),
        [cx, ey + 6, 18],
      )
    } else if (finish !== 'flat') {
      defs.push(finishDefs(finish, id, c[2]))
      s += finishOver(finish, id, BODY, BODY_BOX)
    }
    const line = c[0] < 0.45 ? lch(0.95, 0.02, 90) : dark
    s += toyFace(cx, ey, k, eyes, mouth, an === 'penguin' ? dark : line, {
      dx: (ex2 - ex1) / 2 / k,
      my: A.mouth,
      eyeLine: an === 'raccoon' ? lch(0.95, 0.01, 90) : null,
    })
    // The shared toy eye draws round and shine nearly alike: a star glint makes shine read glossy.
    if (eyes === 'shine') for (const x of [ex1, ex2]) s += glint(x - 0.5 * k, ey - 0.6 * k, 2.3 * k)
    // The prop.
    const PC = V(P)
    const PD = lch(P[0] - 0.15, P[1], P[2])
    const R = f1(7.2 * k)
    if (prop === 'muffler')
      over +=
        p('M26 58Q50 70 74 58L76 66Q50 78 24 66Z', PC) +
        p('M58 66L64 86H56L54 69Z', PC) +
        ln('M30 63Q50 72 70 63', PD, 1, 'stroke-dasharray="3 3"')
    if (prop === 'glasses')
      over +=
        ln(
          `M${f1(ex1 + R)} ${ey}A${R} ${R} 0 1 1 ${f1(ex1 - R)} ${ey}A${R} ${R} 0 1 1 ${f1(ex1 + R)} ${ey}ZM${f1(ex2 + R)} ${ey}A${R} ${R} 0 1 1 ${f1(ex2 - R)} ${ey}A${R} ${R} 0 1 1 ${f1(ex2 + R)} ${ey}Z`,
          lch(0.72, 0.12, 80),
          1.8,
        ) +
        ln(
          `M${f1(ex1 + R)} ${ey - 1}Q${cx} ${ey - 4} ${f1(ex2 - R)} ${ey - 1}`,
          lch(0.72, 0.12, 80),
          1.6,
        )
    if (prop === 'cap')
      over +=
        p('M26 31C26 10 74 10 74 31Z', PC) +
        p('M24 31.6Q50 26 76 31.6Q74 37.4 50 36Q26 37.4 24 31.6Z', V([P[0] - 0.1, P[1], P[2]])) +
        ci(50, 13.4, 2, PD)
    if (prop === 'beanie')
      over +=
        p('M26 32C26 9 74 9 74 32Z', PC) +
        p(rr(23.6, 27, 52.8, 8, 4), V([P[0] + 0.08, P[1] * 0.8, P[2]])) +
        ci(50, 9, 5, V([0.95, 0.02, 90]))
    if (prop === 'headset')
      over +=
        ln('M23 42C23 10 77 10 77 42', lch(0.3, 0.02, 260), 3.6) +
        p(rr(18, 35, 8, 14, 4), V([0.32, 0.02, 260])) +
        p(rr(74, 35, 8, 14, 4), V([0.32, 0.02, 260])) +
        ln(`M78 48Q76 ${f1(A.mouth + 6)} 60 ${f1(A.mouth + 3)}`, lch(0.3, 0.02, 260), 1.6) +
        ci(59, A.mouth + 3, 2, PC)
    if (prop === 'bowtie')
      over += p('M50 66L40 60.6V71.4ZM50 66L60 60.6V71.4Z', PC) + ci(50, 66, 2.4, PD)
    const metal = lch(0.86, 0.02, 250)
    // A whistle on a lanyard round the neck.
    if (prop === 'whistle')
      over +=
        ln('M33 62Q40 74 48 81M67 62Q60 74 52 81', PD, 1.8) +
        p(rr(43.4, 79.6, 11, 7.4, 3.7), metal, `stroke="${dark}" stroke-width=".9"`) +
        p(rr(52, 80.6, 7, 3.6, 1.2), metal, `stroke="${dark}" stroke-width=".9"`) +
        ci(47.4, 83.3, 1.5, dark)
    // A towelling band across the brow, with a stripe.
    if (prop === 'sweatband')
      over +=
        p(rr(23.4, 24.6, 53.2, 8.4, 4.2), PC) +
        ln('M25 28.8Q50 26.8 75 28.8', V([0.95, 0.02, 90]), 1.8)
    // A plain round medal on a ribbon.
    if (prop === 'medal')
      over +=
        p('M36 61L45.6 80H50.4L42 61ZM64 61L54.4 80H49.6L58 61Z', PC) +
        ci(50, 84, 6.4, lch(0.84, 0.14, 85), `stroke="${dark}" stroke-width=".9"`) +
        ci(50, 84, 3.6, 'none', `stroke="${lch(0.66, 0.13, 75)}" stroke-width="1.3"`)
    // The lab's feMorphology sticker filter, redrawn as a white edge 2.4 wide and an offset shadow.
    // The face and the finish sit inside the body, so the outline leaves them out.
    const edge = sticker(id('sk'), shapes + over, 4.8)
    defs.unshift(edge.def)
    const picks = { animal: an, prop, outfit, eyes, mouth, backdrop, finish }
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      bg,
      defs,
      edge.under + s + over,
      picks,
      undefined,
      'circle',
    )
  },
}
