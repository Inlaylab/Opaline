import type { Rendered, Style } from '../create.ts'
import {
  drawBubbles,
  finishDefs,
  finishOver,
  FINISHES,
  gummyDefs,
  gummyOver,
  type Box,
  type Finish,
} from '../parts/finish.ts'
import { known } from '../parts/known.ts'
import {
  ci,
  ell,
  f1,
  framed,
  lch,
  ln,
  p,
  pk,
  poly,
  rr,
  shapeOf,
  SHAPE_NAMES,
  type Pt,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type ShapelingsBody =
  | 'square'
  | 'triangle'
  | 'arch'
  | 'circle'
  | 'sun'
  | 'hexagon'
  | 'flower'
  | 'cloud'
  | 'drop'
  | 'diamond'
export type ShapelingsEyes = 'dots' | 'big' | 'happy' | 'sleepy' | 'side' | 'wink'
export type ShapelingsMouth = 'none' | 'smile' | 'grin' | 'o'
export type ShapelingsLimbs = 'wave' | 'up' | 'down' | 'hips'
export type ShapelingsTexture = 'plain' | 'scribble' | 'dots' | 'grid'
export type ShapelingsScheme = 'sorbet' | 'night' | 'paper' | 'candy'
export type ShapelingsOptions = {
  body?: ShapelingsBody
  limbs?: ShapelingsLimbs
  eyes?: ShapelingsEyes
  mouth?: ShapelingsMouth
  texture?: ShapelingsTexture
  /** The colour set the tile, body and limbs are drawn from. */
  scheme?: ShapelingsScheme
  /** Light and shade over the body. Default `flat`. */
  finish?: Finish
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const SHAPELINGS_BODIES: readonly ShapelingsBody[] = [
  'square',
  'triangle',
  'arch',
  'circle',
  'sun',
  'hexagon',
  'flower',
  'cloud',
  'drop',
  'diamond',
]
export const SHAPELINGS_EYES: readonly ShapelingsEyes[] = [
  'dots',
  'big',
  'happy',
  'sleepy',
  'side',
  'wink',
]
export const SHAPELINGS_MOUTHS: readonly ShapelingsMouth[] = ['none', 'smile', 'grin', 'o']
export const SHAPELINGS_LIMBS: readonly ShapelingsLimbs[] = ['wave', 'up', 'down', 'hips']
export const SHAPELINGS_TEXTURES: readonly ShapelingsTexture[] = [
  'plain',
  'scribble',
  'dots',
  'grid',
]
export const SHAPELINGS_SCHEMES: readonly ShapelingsScheme[] = ['sorbet', 'night', 'paper', 'candy']
export const SHAPELINGS_FINISHES: readonly Finish[] = ['flat', 'soft', 'gloss', 'gummy']
type L3 = readonly [number, number, number]
const SCHEMES: Record<ShapelingsScheme, readonly L3[]> = {
  sorbet: [
    [0.96, 0.03, 90],
    [0.5, 0.13, 268],
    [0.82, 0.09, 350],
    [0.76, 0.15, 65],
  ],
  night: [
    [0.24, 0.07, 285],
    [0.78, 0.15, 70],
    [0.6, 0.18, 268],
    [0.62, 0.14, 160],
    [0.8, 0.1, 330],
  ],
  paper: [
    [0.97, 0.01, 90],
    [0.5, 0.1, 230],
    [0.7, 0.16, 25],
    [0.66, 0.17, 300],
    [0.88, 0.16, 105],
    [0.72, 0.14, 170],
  ],
  candy: [
    [0.88, 0.06, 340],
    [0.62, 0.16, 250],
    [0.84, 0.15, 95],
    [0.7, 0.15, 150],
  ],
}
/** A round sun with fourteen soft bumps: each a curve out to `R` and back in to `r`. */
const sun = (n: number, R: number, r: number, cy = 44) => {
  const at = (a: number, q: number) => `${f1(50 + q * Math.cos(a))} ${f1(cy + q * Math.sin(a))}`
  const s = Math.PI / n
  let d = `M${at(-Math.PI / 2 - s, r)}`
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + 2 * i * s
    d += `Q${at(a, R)} ${at(a + s, r)}`
  }
  return d + 'Z'
}
/** Each body: its outline, the y its feet start from, and how far out its arms attach. */
const BODIES: Record<ShapelingsBody, readonly [string, number, number]> = {
  square: [rr(31, 25, 38, 38, 4), 63, 19],
  triangle: ['M50 21L73 63H27Z', 63, 15],
  arch: ['M29 63V44A21 21 0 0 1 71 44V63Z', 63, 21],
  circle: ['M29 44A21 21 0 1 1 71 44A21 21 0 1 1 29 44Z', 65, 21],
  sun: [sun(14, 27, 20), 66, 21],
  hexagon: [
    poly(
      Array.from({ length: 6 }, (_, i): Pt => [
        50 + 22 * Math.cos((i / 6) * 2 * Math.PI),
        44 + 22 * Math.sin((i / 6) * 2 * Math.PI),
      ]),
    ),
    63,
    21,
  ],
  flower: [
    [0, 1, 2, 3, 4]
      .map((i) => {
        const a = (i / 5) * 2 * Math.PI - Math.PI / 2
        const x = 50 + 12 * Math.cos(a)
        const y = 44 + 12 * Math.sin(a)
        return `M${f1(x - 10)} ${f1(y)}a10 10 0 1 0 20 0a10 10 0 1 0-20 0Z`
      })
      .join('') + 'M38 44a12 12 0 1 0 24 0a12 12 0 1 0-24 0Z',
    64,
    20,
  ],
  cloud: [
    'M28 58C22 58 22 46 30 46C28 36 40 30 46 36C48 26 62 26 64 36C72 34 78 44 72 50C78 54 74 62 68 62H32C30 62 29 60 28 58Z',
    62,
    22,
  ],
  drop: ['M50 20C58 32 70 40 70 50A20 20 0 0 1 30 50C30 40 42 32 50 20Z', 70, 19],
  diamond: ['M50 20L73 44L50 68L27 44Z', 66, 14],
}
/** 24 points round the body's middle: where gummy bubbles sit (the overlay is clipped to the body). */
const RING: Pt[] = Array.from({ length: 24 }, (_, i): Pt => {
  const a = (i / 24) * 2 * Math.PI
  return [50 + 21 * Math.cos(a), 44 + 21 * Math.sin(a)]
})

/** Geometric characters on stick legs with round mitten hands: they wave, cheer or stand akimbo. */
export const shapelings: Style<ShapelingsOptions> = {
  name: 'shapelings',
  defaults: { shape: 'squircle', finish: 'flat' },
  options: {
    body: SHAPELINGS_BODIES,
    limbs: SHAPELINGS_LIMBS,
    eyes: SHAPELINGS_EYES,
    mouth: SHAPELINGS_MOUTHS,
    texture: SHAPELINGS_TEXTURES,
    scheme: SHAPELINGS_SCHEMES,
    finish: SHAPELINGS_FINISHES,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('shapes')
    const body = pk(g, opts.body, SHAPELINGS_BODIES)
    const eyes = pk(g, opts.eyes, SHAPELINGS_EYES)
    const mouth = pk(g, opts.mouth, SHAPELINGS_MOUTHS)
    const limbs = pk(g, opts.limbs, SHAPELINGS_LIMBS)
    const texture = pk(g, opts.texture, SHAPELINGS_TEXTURES)
    const scheme = pk(g, opts.scheme, SHAPELINGS_SCHEMES)
    const finish = known(FINISHES, opts.finish) ?? 'flat'
    const SP = SCHEMES[scheme]
    const P = SP.map((c) => lch(...c))
    const bgk = g.int(0, P.length - 1)
    const bk = (bgk + g.int(1, P.length - 1)) % P.length
    const others = P.map((_, i) => i).filter((i) => i !== bgk && i !== bk)
    const lk = others[g.int(0, others.length - 1)]!
    const bg = P[bgk]!
    const C = P[bk]!
    const Cd = SP[bk]!
    const Ld = SP[lk]!
    const light = Cd[0] > 0.7
    const face = light ? lch(0.24, 0.06, Cd[2]) : '#fff'
    const pupil = lch(0.18, 0.04, Cd[2])
    const [d, bot, ax] = BODIES[body]
    const limb = P[lk]!
    const hand = SP[bgk]![0] > 0.9 ? lch(Ld[0] - 0.14, Ld[1], Ld[2]) : lch(0.97, 0.01, 90)
    const W = 2.6
    const es = light ? `stroke="${pupil}" stroke-width=".8"` : ''
    const defs: string[] = []
    let s = ''
    // Legs and feet.
    s +=
      ln(`M44 ${bot - 2}V80M56 ${bot - 2}V80`, limb, W) +
      ell(42.4, 81, 4.6, 2.6, hand) +
      ell(57.6, 81, 4.6, 2.6, hand)
    // Arms.
    const arm = (side: number, kind: 'up' | 'down' | 'hips'): [string, Pt] => {
      const x = 50 + side * ax
      const y = 48
      if (kind === 'up')
        return [
          `M${x} ${y}Q${x + side * 10} ${y - 4} ${x + side * 9} ${y - 18}`,
          [x + side * 9, y - 18],
        ]
      if (kind === 'hips')
        return [`M${x} ${y - 4}Q${x + side * 11} ${y + 1} ${x + side} ${y + 9}`, [x + side, y + 9]]
      // The triangle widens toward its feet: its lowered hands reach further out to clear it.
      const k = body === 'triangle' ? 1.7 : 1
      return [
        `M${x} ${y}Q${x + side * 9 * k} ${y + 3} ${x + side * 8 * k} ${y + 15}`,
        [x + side * 8 * k, y + 15],
      ]
    }
    const [la, lh] = arm(-1, limbs === 'up' ? 'up' : limbs === 'hips' ? 'hips' : 'down')
    const [ra, rh] = arm(1, limbs === 'down' ? 'down' : limbs === 'hips' ? 'hips' : 'up')
    s += ln(la + ra, limb, W) + ci(lh[0], lh[1], 2.8, hand) + ci(rh[0], rh[1], 2.8, hand)
    // Body with soft corners.
    s += p(d, C, `stroke="${C}" stroke-width="3" stroke-linejoin="round"`)
    const tc = lch(Math.min(0.97, Cd[0] + 0.12), Cd[1] * 0.7, Cd[2])
    const clipId = id('t')
    if (texture !== 'plain' || finish !== 'flat')
      defs.push(`<clipPath id="${clipId}"><path d="${d}"/></clipPath>`)
    if (texture !== 'plain') {
      s += `<g clip-path="url(#${clipId})" opacity=".55">`
      s +=
        texture === 'scribble'
          ? ln(
              Array.from(
                { length: 6 },
                (_, i) =>
                  `M${18 + i * 12} 80Q${f1(30 + i * 12 + g.float(-4, 4))} ${f1(50 + g.float(-6, 6))} ${24 + i * 12} 14`,
              ).join(''),
              tc,
              0.8,
            )
          : texture === 'dots'
            ? Array.from({ length: 26 }, () =>
                ci(g.float(24, 76), g.float(18, 70), g.float(0.6, 1.1), tc),
              ).join('')
            : ln(
                'M20 30H80M20 38H80M20 46H80M20 54H80M20 62H80M34 14V72M42 14V72M50 14V72M58 14V72M66 14V72',
                tc,
                0.6,
              )
      s += '</g>'
    }
    // Face.
    const fy = body === 'triangle' ? 49.5 : body === 'drop' ? 52 : 44
    // The finish lights the body under the face, clipped so highlights and bubbles stay on it.
    if (finish !== 'flat') {
      const box: Box = { x: 50 - ax - 2, y: 20, w: 2 * ax + 4, h: bot - 20 }
      const base = { l: Cd[0], c: Cd[1], h: Cd[2] }
      defs.push(
        finish === 'gummy'
          ? gummyDefs(id, lch(Math.min(base.l + 0.14, 0.97), base.c * 0.7, base.h), base)
          : finishDefs(finish, id, base.h),
      )
      const over =
        finish === 'gummy'
          ? gummyOver(id, d, box, RING, [50, 44], drawBubbles(rng.fork('gummy'), RING.length), [
              50,
              fy + 3,
              11,
            ])
          : finishOver(finish, id, d, box)
      s += `<g clip-path="url(#${clipId})">${over}</g>`
    }
    const eye = (x: number, k: ShapelingsEyes) =>
      k === 'dots'
        ? ell(x, fy, 2, 2.6, face)
        : k === 'big'
          ? ci(x, fy, 4.4, '#fff', es) + ci(x + 0.6, fy + 0.6, 2.2, pupil)
          : k === 'happy'
            ? ln(`M${x - 2.8} ${fy + 1}Q${x} ${fy - 2.6} ${x + 2.8} ${fy + 1}`, face, 1.4)
            : k === 'sleepy'
              ? ci(x, fy, 4, '#fff', es) +
                ci(x, fy + 1.4, 2, pupil) +
                p(`M${x - 4.4} ${fy}A4.4 4.4 0 0 1 ${x + 4.4} ${fy}Z`, C) +
                ln(`M${x - 4.6} ${fy}H${x + 4.6}`, pupil, 1)
              : k === 'side'
                ? ci(x, fy, 4, '#fff', es) + ci(x + 2, fy, 2, pupil)
                : ''
    // The face is drawn larger about its centre, so it still reads at 32px.
    let f = ''
    f +=
      eyes === 'wink'
        ? eye(44, 'big') + ln(`M53.2 ${fy + 1}Q56 ${fy - 2.6} 58.8 ${fy + 1}`, face, 1.4)
        : eye(44, eyes) + eye(56, eyes)
    const my = fy + 7
    f +=
      mouth === 'smile'
        ? ln(`M46.6 ${my}Q50 ${my + 3} 53.4 ${my}`, face, 1.3)
        : mouth === 'grin'
          ? p(
              `M45.6 ${my - 0.6}H54.4Q54 ${my + 5} 50 ${my + 5}Q46 ${my + 5} 45.6 ${my - 0.6}Z`,
              face,
            )
          : mouth === 'o'
            ? ell(50, my + 0.8, 1.8, 2.2, face)
            : ''
    // The triangle's face is a little smaller so both eyes stay inside its slanted sides.
    const fk = body === 'triangle' ? 1.15 : 1.3
    s += `<g transform="translate(50 ${fy + 3}) scale(${fk}) translate(-50 ${-(fy + 3)})">${f}</g>`
    const picks: Record<string, unknown> = { body, limbs, eyes, mouth, texture, scheme }
    if (finish !== 'flat') picks.finish = finish
    return framed(
      id,
      shapeOf(opts.shape),
      bg,
      defs,
      `<g transform="translate(50 52) scale(1.14) translate(-50 -52)">${s}</g>`,
      picks,
    )
  },
}
