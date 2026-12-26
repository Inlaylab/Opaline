import type { Rendered, Style } from '../create.ts'
import { finishDefs, finishOver } from '../parts/finish.ts'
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
  smooth,
  type Pt,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'
import {
  clipOf,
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
import type { Rng } from '../prng.ts'

export type SnacksObject =
  | 'burger'
  | 'donut'
  | 'taco'
  | 'maki'
  | 'pizza'
  | 'icecream'
  | 'avocado'
  | 'coffee'
  | 'boba'
  | 'dumpling'
  | 'cupcake'
  | 'onigiri'
  | 'fries'
  | 'pancakes'
  | 'cookie'
  | 'watermelon'
  | 'ramen'
  | 'strawberry'
  | 'egg'
  | 'macaron'
  | 'popsicle'
  | 'cheese'
/** Light and shade over the food. Gummy is left out: jelly food reads wrong. */
export type SnacksFinish = 'flat' | 'soft' | 'gloss'
export type SnacksOptions = {
  object?: SnacksObject
  eyes?: ToyEyes
  mouth?: ToyMouth
  backdrop?: ToyBackdrop
  /** Default `flat`. */
  finish?: SnacksFinish
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const SNACKS_OBJECT: readonly SnacksObject[] = [
  'burger',
  'donut',
  'taco',
  'maki',
  'pizza',
  'icecream',
  'avocado',
  'coffee',
  'boba',
  'dumpling',
  'cupcake',
  'onigiri',
  'fries',
  'pancakes',
  'cookie',
  'watermelon',
  'ramen',
  'strawberry',
  'egg',
  'macaron',
  'popsicle',
  'cheese',
]
export const SNACKS_EYES = TOY_EYES
export const SNACKS_MOUTH = TOY_MOUTH
export const SNACKS_BACKDROP = TOY_BACKDROP
export const SNACKS_FINISH: readonly SnacksFinish[] = ['flat', 'soft', 'gloss']

type C3 = readonly [number, number, number]
const V = (c: C3) => lch(...c)
const SPRINK: readonly C3[] = [
  [0.75, 0.15, 25],
  [0.85, 0.14, 95],
  [0.75, 0.12, 240],
  [0.8, 0.12, 150],
  [0.97, 0.01, 90],
]
type Food = { s: string; fx: number; fy: number; k: number; line?: string | null; my?: number }
type Draw = (g: Rng, f: number, bg: string, id: (n: string) => string) => Food
const rot = (a: number, x: number, y: number) => `transform="rotate(${a} ${f1(x)} ${f1(y)})"`

const SN: Record<SnacksObject, Draw> = {
  burger: () => {
    const bun: C3 = [0.74, 0.13, 62]
    let s = p(rr(25, 66, 50, 12, 6), V(bun)) + p(rr(23, 58, 54, 10, 5), V([0.38, 0.07, 40]))
    s += p(
      'M24 58H76L73 63L67 59.6L61 64.6L55 59.6L49 64L43 59.6L37 64.6L31 59.6L26 62.6Z',
      V([0.86, 0.15, 92]),
    )
    s += p(
      'M22 57Q26 53 30 56Q34 53 38 56Q42 53 46 56Q50 53 54 56Q58 53 62 56Q66 53 70 56Q74 53 78 57V59.4H22Z',
      V([0.72, 0.17, 138]),
    )
    s += p('M23 56C23 30 77 30 77 56Q50 60 23 56Z', V(bun)) + shine(36, 41, 6, 3, 0.35)
    s += (
      [
        [34, 44, -30],
        [43, 38.6, -10],
        [57, 38.6, 10],
        [66, 44, 30],
        [50, 36.8, 0],
      ] as const
    )
      .map(([x, y, a]) => ell(x, y, 1.7, 1, lch(0.96, 0.03, 90), rot(a, x, y)))
      .join('')
    return { s, fx: 50, fy: 46.4, k: 0.74 }
  },
  donut: (g, f, bg) => {
    const ice = (
      [
        [0.78, 0.13, 355],
        [0.42, 0.07, 40],
        [0.85, 0.09, 165],
        [0.9, 0.13, 98],
      ] as const
    )[f]!
    let s = ell(50, 58, 30, 24, V([0.72, 0.11, 65]))
    const pts = Array.from({ length: 18 }, (_, i): Pt => {
      const a = (i / 18) * 2 * Math.PI
      const d = Math.sin(a) > 0.25 ? g.float(1, 5) : 0
      return [50 + 26 * Math.cos(a), 55 + 19 * Math.sin(a) + d]
    })
    s += p(smooth(pts), V(ice)) + shine(36, 46, 6, 3, 0.3)
    s += ell(50, 42, 8, 3.8, lch(0.55, 0.08, 55)) + ell(50, 42.8, 6.6, 2.6, bg)
    for (let i = 0; i < 14; i++) {
      const a = g.float(0, 2 * Math.PI)
      const r = g.float(13, 22)
      const x = 50 + r * Math.cos(a)
      const y = 55 + r * 0.72 * Math.sin(a)
      const c = g.pick(SPRINK)
      if (f === 2 && i % 2) continue
      if ((x > 34 && x < 66 && y > 50 && y < 70) || (Math.abs(x - 50) < 12 && y < 47)) continue
      s += p(rr(x - 2, y - 0.7, 4, 1.4, 0.7), V(c), rot(Math.round(g.float(0, 180)), x, y))
    }
    return { s, fx: 50, fy: 57, k: 0.78, line: f === 1 ? lch(0.95, 0.03, 80) : null }
  },
  taco: () => {
    let s = ''
    for (let i = 0; i < 9; i++) {
      const a = ((196 + i * 18.5) * Math.PI) / 180
      const x = 50 + 31 * Math.cos(a)
      const y = 72 + 31 * Math.sin(a)
      s += i % 3 === 1 ? ci(x, y, 4.2, V([0.6, 0.19, 28])) : ci(x, y, 6, V([0.74, 0.17, 135]))
    }
    s += p('M18 72A32 32 0 0 1 82 72Z', V([0.84, 0.13, 85])) + shine(32, 54, 5, 2.6, 0.35)
    s += (
      [
        [30, 64],
        [70, 64],
        [40, 50],
        [61, 49],
      ] as const
    )
      .map(([x, y]) => ell(x, y, 1.4, 0.9, lch(0.72, 0.12, 72)))
      .join('')
    return { s, fx: 50, fy: 58, k: 0.74, my: 66 }
  },
  maki: () => {
    let s =
      p('M30 44V74A20 7 0 0 0 70 74V44Z', V([0.3, 0.06, 160])) +
      ell(50, 44, 20, 7, V([0.97, 0.01, 90]))
    s += ell(50, 44, 7.4, 2.8, lch(0.72, 0.14, 40)) + ell(55.4, 44.6, 2.6, 1.2, lch(0.7, 0.15, 140))
    s +=
      (
        [
          [37, 42],
          [42, 47],
          [60, 41],
          [63, 46],
          [45, 40.4],
        ] as const
      )
        .map(([x, y]) => ell(x, y, 1.4, 0.7, lch(0.9, 0.01, 90)))
        .join('') + shine(36, 56, 2.4, 8, 0.15)
    return { s, fx: 50, fy: 58, k: 0.74, line: lch(0.95, 0.02, 90) }
  },
  pizza: () => {
    let s =
      p('M24 31Q50 25 76 31L52.6 85Q50 89 47.4 85Z', V([0.88, 0.14, 92])) +
      p('M58 70Q61 76 58.4 79Q55.6 77 58 70Z', lch(0.88, 0.14, 92))
    s +=
      (
        [
          [33, 38],
          [67, 38],
          [50, 71],
          [60, 58],
        ] as const
      )
        .map(([x, y]) => ci(x, y, 3.7, V([0.55, 0.17, 28])))
        .join('') + p('M40 62Q44 58 47 62Q44 66 40 62Z', lch(0.55, 0.14, 140))
    s +=
      ln('M23 31Q50 24 77 31', lch(0.7, 0.12, 65), 7) +
      ln('M27 29.4Q50 23.6 73 29.4', lch(0.8, 0.1, 72), 2, 'opacity=".7"')
    return { s, fx: 50, fy: 46, k: 0.7 }
  },
  icecream: (g, f) => {
    const sc = (
      [
        [0.8, 0.11, 10],
        [0.87, 0.08, 165],
        [0.93, 0.05, 90],
        [0.5, 0.07, 45],
      ] as const
    )[f]!
    let s =
      p('M34 60L50 92L66 60Z', V([0.76, 0.1, 70])) +
      ln('M38 66L60 76M41 73L57 82M62 66L40 76M59 73L43 82', lch(0.62, 0.1, 62), 1.1)
    const pts = Array.from({ length: 16 }, (_, i): Pt => {
      const a = (i / 16) * 2 * Math.PI
      const d = Math.sin(a) > 0.4 ? g.float(1, 5) : 0
      return [50 + 21 * Math.cos(a), 44 + 19 * Math.sin(a) + d]
    })
    s +=
      ell(50, 60, 17, 4, lch(sc[0] - 0.08, sc[1], sc[2])) +
      p(smooth(pts), V(sc)) +
      shine(41, 33, 5, 2.6, 0.35)
    s += ln('M50 20Q52 15 56 13', lch(0.45, 0.08, 130), 1.2) + ci(50, 22.6, 4, V([0.55, 0.19, 25]))
    return { s, fx: 50, fy: 44, k: 0.78, line: f === 3 ? lch(0.95, 0.03, 80) : null }
  },
  avocado: () => {
    const O: Pt[] = [
      [50, 16],
      [62, 22],
      [68, 40],
      [74, 62],
      [66, 82],
      [50, 88],
      [34, 82],
      [26, 62],
      [32, 40],
      [38, 22],
    ]
    const s =
      p(smooth(O), V([0.42, 0.1, 135])) +
      p(
        smooth(O.map(([x, y]): Pt => [50 + (x - 50) * 0.84, 57 + (y - 57) * 0.86])),
        V([0.88, 0.12, 112]),
      ) +
      ci(50, 66, 9.5, V([0.5, 0.09, 50])) +
      shine(46, 62, 2.6, 1.6, 0.4)
    return { s, fx: 50, fy: 43, k: 0.72 }
  },
  coffee: (g, f) => {
    const lid = (
      [
        [0.36, 0.02, 260],
        [0.96, 0.01, 90],
        [0.8, 0.07, 170],
        [0.72, 0.1, 20],
      ] as const
    )[f]!
    let s =
      p('M31 36H69L64 88Q50 91 36 88Z', V([0.96, 0.01, 90])) +
      p('M33.4 54H66.6L64.8 72H35.2Z', V([0.68, 0.09, 62]))
    s +=
      p(rr(28, 30, 44, 7, 3.5), V(lid)) +
      p(rr(33, 24.4, 34, 7, 3.5), V(lid)) +
      shine(38, 44, 2.2, 6, 0.4)
    return { s, fx: 50, fy: 60, k: 0.66, my: 66.4 }
  },
  boba: (g, f) => {
    const tea = (
      [
        [0.78, 0.07, 65],
        [0.74, 0.08, 310],
        [0.78, 0.1, 135],
        [0.82, 0.09, 10],
      ] as const
    )[f]!
    let s = ln('M57 44L66 10', lch(0.8, 0.1, (f * 90 + 200) % 360), 5)
    s += p('M31.4 46H68.6L64.6 88Q50 91 35.4 88Z', V(tea))
    for (let i = 0; i < 9; i++)
      s += ci(38 + (i % 5) * 6 + (i > 4 ? 3 : 0), 84 - (i > 4 ? 5 : 0), 2.8, lch(0.28, 0.04, 40))
    s +=
      p('M30 40H70L65 88Q50 91 35 88Z', '#fff', 'opacity=".22"') +
      p('M28 40Q50 22 72 40Z', '#fff', 'opacity=".5"') +
      p(rr(27, 38, 46, 4, 2), '#fff', 'opacity=".85"') +
      shine(36, 58, 1.8, 9, 0.35)
    return { s, fx: 50, fy: 58, k: 0.7 }
  },
  dumpling: () => {
    let s = p('M18 68Q22 40 50 34Q78 40 82 68Q50 80 18 68Z', V([0.95, 0.025, 85]))
    for (let i = 0; i < 5; i++) {
      const x = 40 + i * 5
      const y = 37.6 - Math.sin((i / 4) * Math.PI) * 1.2
      s += ln(`M${x} ${f1(y)}Q${x + 2} ${f1(y + 3)} ${x} ${f1(y + 6.4)}`, lch(0.8, 0.03, 80), 1.2)
    }
    return { s, fx: 50, fy: 57, k: 0.8 }
  },
  cupcake: (g, f) => {
    const fr = (
      [
        [0.84, 0.1, 350],
        [0.9, 0.07, 300],
        [0.92, 0.06, 90],
        [0.84, 0.08, 180],
      ] as const
    )[f]!
    const wr = (
      [
        [0.7, 0.11, 240],
        [0.74, 0.12, 25],
        [0.72, 0.12, 150],
        [0.76, 0.12, 60],
      ] as const
    )[f]!
    let s =
      p('M30 58H70L64 88H36Z', V(wr)) +
      ln('M38 60L40 86M46 60L46.6 87M54 60L53.4 87M62 60L60 86', lch(wr[0] - 0.1, wr[1], wr[2]), 1)
    s +=
      ell(50, 56, 24, 8, V(fr)) +
      ell(50, 48, 19, 7, V(fr)) +
      ell(50, 40.4, 13, 6, V(fr)) +
      p('M44 37Q50 25 56 37Z', V(fr)) +
      ci(50, 26, 3.6, V([0.55, 0.19, 25]))
    for (let i = 0; i < 8; i++) {
      const x = g.float(32, 68)
      const y = g.float(44, 58)
      s += p(
        rr(x - 1.6, y - 0.6, 3.2, 1.2, 0.6),
        V(g.pick(SPRINK)),
        rot(Math.round(g.float(0, 180)), x, y),
      )
    }
    return { s, fx: 50, fy: 70, k: 0.66, my: 77 }
  },
  onigiri: (g, f, bg, id) => {
    const R = smooth([
      [50, 20],
      [64, 34],
      [78, 62],
      [74, 80],
      [50, 84],
      [26, 80],
      [22, 62],
      [36, 34],
    ])
    const cid = id('on')
    const s =
      p(R, V([0.97, 0.01, 90])) +
      `<clipPath id="${cid}"><path d="${R}"/></clipPath>` +
      p(rr(36, 64, 28, 26, 3), V([0.27, 0.05, 160]), `clip-path="url(#${cid})"`) +
      shine(40, 34, 4, 2.4, 0.5)
    return { s, fx: 50, fy: 50, k: 0.8 }
  },
  fries: () => {
    const Y: C3 = [0.87, 0.14, 90]
    const Yd = lch(0.78, 0.14, 80)
    let s = ''
    for (const [x, t, a] of [
      [36, 30, -9],
      [44, 28, 6],
      [41, 23, -3],
      [47, 19, 2],
      [53, 22, -2],
      [59, 26, 5],
      [56, 29, -6],
      [64, 31, 9],
    ] as const)
      s +=
        p(rr(x - 3, t, 6, 36, 2.4), V(Y), `transform="rotate(${a} ${x} 62)"`) +
        ln(`M${x + 1.6} ${t + 3}V${t + 30}`, Yd, 1, `transform="rotate(${a} ${x} 62)"`)
    s +=
      p('M28 50Q39 56 50 50Q61 56 72 50L66 88Q50 91 34 88Z', V([0.6, 0.19, 25])) +
      ln('M30.6 56Q40 61 50 56Q60 61 69.4 56', lch(0.97, 0.02, 90), 1.6, 'opacity=".8"') +
      shine(36, 70, 1.8, 7, 0.3)
    return { s, fx: 50, fy: 69, k: 0.64, line: lch(0.97, 0.02, 90), my: 76 }
  },
  pancakes: (g, f) => {
    const P: C3 = [0.78, 0.11, 70]
    const E: C3 = [0.64, 0.11, 58]
    const sy = (
      [
        [0.46, 0.12, 50],
        [0.55, 0.17, 15],
        [0.5, 0.13, 300],
        [0.46, 0.12, 50],
      ] as const
    )[f]!
    let s = ''
    for (const y of [70, 59, 48])
      s += p(rr(20, y, 60, 13, 6.5), V(E)) + p(rr(20, y, 60, 10, 5), V(P))
    s += p(
      'M22 52Q22 44.6 50 44.6Q78 44.6 78 52Q75 55 71 54Q71.4 63 67.6 63Q64 63 64.4 55.4Q50 57.4 38 55.4Q38.4 61 35 61Q31.6 61 32 54.8Q25 55.4 22 52Z',
      V(sy),
    )
    s +=
      p(rr(42.6, 38.4, 14.8, 8.6, 2.2), V([0.95, 0.1, 95])) +
      p(rr(42.6, 44.2, 14.8, 2.8, 1.2), lch(0.86, 0.11, 90)) +
      shine(36, 48, 3, 1.2, 0.35)
    return { s, fx: 50, fy: 66, k: 0.6, my: 73.4 }
  },
  cookie: (g) => {
    const bx = 50 + 31 * Math.cos(-0.75)
    const by = 55 + 31 * Math.sin(-0.75)
    const O = Array.from({ length: 36 }, (_, i): Pt => {
      const a = (i / 36) * 2 * Math.PI
      let r = 30 + g.float(-0.7, 0.7)
      const px = 50 + r * Math.cos(a)
      const py = 55 + r * Math.sin(a)
      const d = Math.hypot(px - bx, py - by)
      if (d < 11) r -= (11 - d) * 1.25
      return [50 + r * Math.cos(a), 55 + r * Math.sin(a)]
    })
    let s =
      p(smooth(O), V([0.74, 0.1, 66])) +
      p(
        smooth(O.map(([x, y]): Pt => [50 + (x - 50) * 0.9, 55.6 + (y - 55) * 0.9])),
        lch(0.78, 0.1, 70),
      )
    for (let i = 0, n = 0; i < 40 && n < 8; i++) {
      const a = g.float(0, 6.28)
      const r = g.float(6, 23)
      const x = 50 + r * Math.cos(a)
      const y = 55 + r * Math.sin(a)
      if ((Math.abs(x - 47) < 16 && y > 45 && y < 66) || Math.hypot(x - bx, y - by) < 15) continue
      n++
      s += p(
        `M${f1(x - 2.4)} ${f1(y + 1)}Q${f1(x - 1.4)} ${f1(y - 2.4)} ${f1(x + 0.6)} ${f1(y - 2)}Q${f1(x + 2.8)} ${f1(y - 0.4)} ${f1(x + 2)} ${f1(y + 1.6)}Q${f1(x)} ${f1(y + 2.8)} ${f1(x - 2.4)} ${f1(y + 1)}Z`,
        lch(0.34, 0.06, 45),
      )
    }
    return { s, fx: 47, fy: 54, k: 0.78 }
  },
  watermelon: () => {
    let s =
      p('M15 38A35 35 0 0 0 85 38Z', V([0.56, 0.14, 145])) +
      p('M18.6 38A31.4 31.4 0 0 0 81.4 38Z', lch(0.94, 0.05, 120)) +
      p('M21.4 38A28.6 28.6 0 0 0 78.6 38Z', V([0.67, 0.19, 20]))
    s +=
      (
        [
          [31, 42, -30],
          [69, 42, 30],
          [38, 58, -20],
          [62, 58, 20],
          [50, 62, 0],
        ] as const
      )
        .map(([x, y, a]) => ell(x, y, 1.3, 2.1, lch(0.28, 0.04, 40), rot(a, x, y)))
        .join('') + shine(30, 40, 4, 1.4, 0.35)
    return { s, fx: 50, fy: 45, k: 0.66, my: 51.6 }
  },
  ramen: (g, f) => {
    const B = (
      [
        [0.6, 0.17, 25],
        [0.42, 0.08, 250],
        [0.92, 0.02, 90],
        [0.62, 0.12, 175],
      ] as const
    )[f]!
    const wood = lch(0.76, 0.09, 70)
    let s =
      ln('M54 44L76 12', wood, 2.6) +
      ln('M60 45L84 17', wood, 2.6) +
      p(rr(57, 35, 10, 11, 1.4), lch(0.3, 0.05, 160))
    s +=
      ell(50, 46, 32, 8, V([0.84, 0.11, 75])) +
      ln('M27 46Q31 43 35 46T43 46T51 46T59 46', lch(0.93, 0.1, 95), 1.5) +
      ln('M38 49.4Q42 46.6 46 49.4T54 49.4T62 49.4T70 48.6', lch(0.93, 0.1, 95), 1.5)
    s +=
      ell(37, 44, 6.6, 4.4, '#fff') +
      ci(37, 44.4, 3, lch(0.8, 0.16, 75)) +
      p('M64 44Q67 41.6 70 44Q67 46.4 64 44Z', lch(0.7, 0.15, 140))
    s +=
      p('M17 46H83Q81 80 50 84Q19 80 17 46Z', V(B)) +
      ln(
        'M22 56Q50 62 78 56',
        lch(B[0] > 0.7 ? B[0] - 0.2 : B[0] + 0.18, B[1], B[2]),
        1.4,
        'stroke-dasharray="1 3.4"',
      )
    return { s, fx: 50, fy: 66, k: 0.68, my: 73, line: B[0] < 0.5 ? lch(0.96, 0.02, 90) : null }
  },
  strawberry: () => {
    const O: Pt[] = [
      [50, 30],
      [63, 27],
      [75, 33],
      [77, 48],
      [69, 66],
      [57, 82],
      [50, 86],
      [43, 82],
      [31, 66],
      [23, 48],
      [25, 33],
      [37, 27],
    ]
    let s = p(smooth(O), V([0.63, 0.2, 22])) + shine(36, 40, 4, 2.2, 0.35)
    s += (
      [
        [35, 46],
        [65, 46],
        [30, 58],
        [70, 58],
        [39, 70],
        [61, 70],
        [50, 78],
        [44, 36],
        [56, 36],
        [27, 40],
        [73, 40],
      ] as const
    )
      .map(([x, y]) => ell(x, y, 0.9, 1.4, lch(0.92, 0.12, 92)))
      .join('')
    s +=
      [-60, -20, 20, 60, 0]
        .map((a) =>
          ell(50, 22, 3.6, 9, V([0.62, 0.16, 140]), `transform="rotate(${a + 180} 50 29)"`),
        )
        .join('') + ln('M50 24Q51 17 55 14', lch(0.5, 0.12, 140), 2)
    return { s, fx: 50, fy: 51, k: 0.74 }
  },
  egg: (g) => {
    const O = Array.from({ length: 14 }, (_, i): Pt => {
      const a = (i / 14) * 2 * Math.PI
      const r = g.float(28, 34)
      return [50 + r * Math.cos(a), 56 + r * 0.82 * Math.sin(a)]
    })
    const s =
      p(smooth(O), V([0.985, 0.006, 90])) +
      ci(52, 53, 14.6, V([0.83, 0.16, 78])) +
      shine(46, 47, 4, 2.2, 0.55)
    return { s, fx: 52, fy: 52, k: 0.62 }
  },
  macaron: (g, f) => {
    const c = (
      [
        [0.82, 0.1, 350],
        [0.85, 0.09, 150],
        [0.8, 0.08, 290],
        [0.88, 0.1, 85],
      ] as const
    )[f]!
    const d = lch(c[0] - 0.1, c[1], c[2])
    const wave = (y: number, a: number, b: number) =>
      `M24 ${y}` +
      Array.from(
        { length: 13 },
        (_, i) => `Q${f1(25.9 + i * 4)} ${i % 2 ? a : b} ${f1(27.9 + i * 4)} ${y}`,
      ).join('')
    let s = p(rr(22, 61, 56, 19, 9.5), V(c)) + p(rr(23.4, 57, 53.2, 7, 3.5), V([0.96, 0.03, 85]))
    s += ln(wave(61.4, 59.6, 63.2), d, 1.2)
    s +=
      p('M22 52C22 29 78 29 78 52Q78 57.6 72.4 57.6H27.6Q22 57.6 22 52Z', V(c)) +
      ln(wave(55.6, 54, 57.4), d, 1.2) +
      shine(35, 39, 5, 2.2, 0.4)
    return { s, fx: 50, fy: 43, k: 0.66, my: 49.6 }
  },
  popsicle: (g, f, bg, id) => {
    const c = (
      [
        [0.78, 0.15, 20],
        [0.85, 0.12, 150],
        [0.8, 0.12, 300],
        [0.87, 0.14, 78],
      ] as const
    )[f]!
    const R = rr(30, 18, 40, 58, 18)
    const cid = id('pp')
    let s =
      p(rr(45, 66, 10, 26, 5), V([0.84, 0.07, 75])) +
      p(R, V(c)) +
      `<clipPath id="${cid}"><path d="${R}"/></clipPath>`
    if (g.next() < 0.6)
      s += p(
        'M20 10H80V36Q75 43 70.6 37.4Q66 45 61 38.6Q56 46.6 50.6 38.6Q45 45 39.6 38.4Q34.6 43.6 30.6 37.6Q25 41 20 36Z',
        V(
          (
            [
              [0.4, 0.07, 45],
              [0.95, 0.02, 90],
              [0.66, 0.15, 350],
              [0.4, 0.07, 45],
            ] as const
          )[f]!,
        ),
        `clip-path="url(#${cid})"`,
      )
    s += shine(37, 52, 1.8, 8, 0.35)
    return { s, fx: 50, fy: 53, k: 0.7 }
  },
  cheese: () => {
    let s =
      p('M19 54L63 30L83 52V80Q83 84 79 84H23Q19 84 19 80Z', V([0.85, 0.15, 90])) +
      p('M19 54L63 30L83 52Z', V([0.93, 0.12, 98]))
    s +=
      (
        [
          [27, 74, 3.4],
          [75, 64, 3.8],
          [73, 77, 2.4],
          [30, 62, 1.8],
        ] as const
      )
        .map(([x, y, r]) => ci(x, y, r, lch(0.74, 0.14, 82)))
        .join('') +
      ell(60, 43, 4.4, 1.8, lch(0.82, 0.13, 88)) +
      ell(44, 47, 2.6, 1, lch(0.82, 0.13, 88))
    return { s, fx: 50, fy: 65, k: 0.7 }
  },
}

// The finish paints over the whole food, clipped to its outline; the light sits on this box.
const FOOD_BOX = { x: 22, y: 22, w: 56, h: 64 }
const PLATE = 'M0 0H100V100H0Z'

/** Food characters cut out as die-cut stickers, each with a big friendly face. */
export const snacks: Style<SnacksOptions> = {
  name: 'snacks',
  defaults: { shape: 'squircle' },
  options: {
    object: SNACKS_OBJECT,
    eyes: SNACKS_EYES,
    mouth: SNACKS_MOUTH,
    backdrop: SNACKS_BACKDROP,
    finish: SNACKS_FINISH,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('snacks')
    const h = hueOf(rng)
    const object = pk(g, opts.object, SNACKS_OBJECT)
    const eyes = pk(g, opts.eyes, SNACKS_EYES)
    const mouth = pk(g, opts.mouth, SNACKS_MOUTH)
    const backdrop = pk(g, opts.backdrop, SNACKS_BACKDROP)
    const f = g.int(0, 3)
    const tilt = g.float(-7, 7)
    const finish = SNACKS_FINISH.includes(opts.finish!) ? opts.finish! : 'flat'
    const bg = groundOf(backdrop, h)
    const S = SN[object](g, f, bg, id)
    const k = S.k * 1.18
    const face = toyFace(S.fx, S.fy, k, eyes, mouth, S.line || lch(0.24, 0.05, 40), {
      my: S.my ?? S.fy + 8.4 * k,
    })
    const tf = `transform="translate(50 55) rotate(${f1(tilt)}) scale(1.14) translate(-50 -55)"`
    // The lab's feMorphology sticker filter, redrawn: a white edge 2.2 wide outside the scaled art.
    const edge = sticker(id('sk'), `<g ${tf}>${S.s}</g>`, 4.4 / 1.14)
    const defs = [edge.def]
    let shade = ''
    if (finish !== 'flat') {
      const cid = id('fc')
      defs.push(finishDefs(finish, id, h), clipOf(cid, S.s))
      shade = `<g clip-path="url(#${cid})">${finishOver(finish, id, PLATE, FOOD_BOX)}</g>`
    }
    const body = edge.under + `<g ${tf}>${S.s}${shade}${face}</g>`
    const picks = { object, eyes, mouth, backdrop, finish }
    return framed(id, shapeOf(opts.shape, 'squircle'), bg, defs, body, picks, undefined, 'squircle')
  },
}
