import type { Rendered, Style } from '../create.ts'
import {
  ci,
  clip,
  ell,
  f1,
  framed,
  lch,
  ln,
  p,
  pk,
  poly,
  shapeOf,
  smooth,
  SHAPE_NAMES,
} from '../parts/kit.ts'
import type { Pt } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type GrainBody =
  | 'plus'
  | 'clover'
  | 'scallop'
  | 'sun'
  | 'flower'
  | 'cloud'
  | 'square'
  | 'hex'
  | 'wavy'
  | 'stack'
  | 'arch'
  | 'ghost'
export type GrainScheme = 'violet' | 'yellow' | 'blue' | 'pink' | 'coral' | 'mint' | 'orange'
export type GrainEyes =
  'look' | 'side' | 'up' | 'glance' | 'lid' | 'wink' | 'spiral' | 'squint' | 'heart'
export type GrainMouth =
  'smile' | 'grin' | 'o' | 'flat' | 'smirk' | 'wavy' | 'tongue' | 'kiss' | 'buck' | 'raspberry'
export type GrainTexture = 'soft' | 'heavy' | 'none'
export type GrainBackdrop = 'white' | 'cream' | 'tint'
export type GrainOptions = {
  body?: GrainBody
  scheme?: GrainScheme
  eyes?: GrainEyes
  mouth?: GrainMouth
  texture?: GrainTexture
  backdrop?: GrainBackdrop
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const GRAIN_BODY: readonly GrainBody[] = [
  'plus',
  'clover',
  'scallop',
  'sun',
  'flower',
  'cloud',
  'square',
  'hex',
  'wavy',
  'stack',
  'arch',
  'ghost',
]
const COL: Record<GrainScheme, readonly [number, number, number]> = {
  violet: [0.66, 0.17, 305],
  yellow: [0.86, 0.16, 95],
  blue: [0.62, 0.17, 250],
  pink: [0.66, 0.2, 5],
  coral: [0.7, 0.17, 30],
  mint: [0.8, 0.12, 165],
  orange: [0.76, 0.16, 60],
}
export const GRAIN_SCHEME = Object.keys(COL) as readonly GrainScheme[]
export const GRAIN_EYES: readonly GrainEyes[] = [
  'look',
  'side',
  'up',
  'glance',
  'lid',
  'wink',
  'spiral',
  'squint',
  'heart',
]
export const GRAIN_MOUTH: readonly GrainMouth[] = [
  'smile',
  'grin',
  'o',
  'flat',
  'smirk',
  'wavy',
  'tongue',
  'kiss',
  'buck',
  'raspberry',
]
export const GRAIN_TEXTURE: readonly GrainTexture[] = ['soft', 'heavy', 'none']
export const GRAIN_BACKDROP: readonly GrainBackdrop[] = ['white', 'cream', 'tint']

const INK = '#1f1a2b'
const PINK = '#ef7a8e'
const xy = (r: number, a: number, cx = 50, cy = 50): Pt => [
  cx + r * Math.cos(a),
  cy + r * Math.sin(a),
]
const se = (t: number, n: number) =>
  Math.pow(Math.pow(Math.abs(Math.cos(t)), n) + Math.pow(Math.abs(Math.sin(t)), n), -1 / n)
const polar = (fn: (t: number) => number) =>
  poly(
    Array.from({ length: 72 }, (_, i) => {
      const t = (i / 72) * Math.PI * 2
      return xy(fn(t), t, 50, 52)
    }),
  )
const side = (
  a: number,
  b: number,
  c: number,
  d: number,
  n: number,
  amp: number,
  k: number,
): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const u = i / n
    const off = amp * Math.sin(u * Math.PI * k)
    return [a + (c - a) * u + (d - b ? off : 0), b + (d - b) * u + (c - a ? off : 0)]
  })
const SHAPE: Record<GrainBody, () => string> = {
  plus: () => polar((t) => 27 * (1 + 0.2 * Math.cos(4 * (t - Math.PI / 4)))),
  clover: () => polar((t) => 27 * (1 + 0.17 * Math.cos(4 * t))),
  scallop: () => polar((t) => 30 * (1 + 0.05 * Math.cos(10 * t))),
  sun: () => polar((t) => 29 * (1 + 0.09 * Math.cos(12 * t))),
  flower: () => polar((t) => 27 * (1 + 0.16 * Math.cos(6 * t + Math.PI / 2))),
  cloud: () => polar((t) => 26 * se(t, 3.4) * (1 + 0.05 * Math.cos(8 * t + Math.PI / 8))),
  square: () => polar((t) => 29 * se(t, 4.6)),
  hex: () => {
    // Straight sides with rounded corners: `smooth` through six points reads as a circle.
    const v = Array.from({ length: 6 }, (_, i) => xy(34, (i / 6) * Math.PI * 2, 50, 52))
    const at = (a: Pt, b: Pt, t: number) =>
      `${f1(a[0] + (b[0] - a[0]) * t)} ${f1(a[1] + (b[1] - a[1]) * t)}`
    return (
      v
        .map((q, i) => {
          const [a, b] = [v[(i + 5) % 6]!, v[(i + 1) % 6]!]
          return `${i ? 'L' : 'M'}${at(q, a, 0.2)}Q${f1(q[0])} ${f1(q[1])} ${at(q, b, 0.2)}`
        })
        .join('') + 'Z'
    )
  },
  wavy: () =>
    smooth([
      ...side(22, 24, 78, 24, 10, 2.6, 6),
      ...side(78, 24, 78, 80, 10, 0, 1),
      ...side(78, 80, 22, 80, 10, 2.6, 6),
      ...side(22, 80, 22, 24, 10, 0, 1),
    ]),
  stack: () =>
    smooth([
      ...side(24, 22, 76, 22, 8, 0, 1),
      ...side(76, 22, 76, 82, 12, -4.4, 6),
      ...side(76, 82, 24, 82, 8, 0, 1),
      ...side(24, 82, 24, 22, 12, -4.4, 6),
    ]),
  // The doorway stays low, under the mouth.
  arch: () => 'M18 84V48A32 32 0 0 1 82 48V84H63V70A13 13 0 0 0 37 70V84Z',
  ghost: () =>
    'M20 82V48C20 28 33 18 50 18C67 18 80 28 80 48V82Q75 76 70 82T60 82T50 82T40 82T30 82T20 82Z',
}
const heart = (x: number, y: number, k: number, c: string) =>
  p(
    `M${f1(x)} ${f1(y + 3.6 * k)}C${f1(x - 5.6 * k)} ${f1(y - 0.4 * k)} ${f1(x - 3.6 * k)} ${f1(y - 5 * k)} ${f1(x)} ${f1(y - 2 * k)}C${f1(x + 3.6 * k)} ${f1(y - 5 * k)} ${f1(x + 5.6 * k)} ${f1(y - 0.4 * k)} ${f1(x)} ${f1(y + 3.6 * k)}Z`,
    c,
  )

/** A wobbly shape with a face, stippled like a riso print. */
export const grain: Style<GrainOptions> = {
  name: 'grain',
  defaults: { shape: 'squircle' },
  options: {
    body: GRAIN_BODY,
    scheme: GRAIN_SCHEME,
    eyes: GRAIN_EYES,
    mouth: GRAIN_MOUTH,
    texture: GRAIN_TEXTURE,
    backdrop: GRAIN_BACKDROP,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('grain')
    const body = pk(g, opts.body, GRAIN_BODY)
    const scheme = pk(g, opts.scheme, GRAIN_SCHEME)
    const eyes = pk(g, opts.eyes, GRAIN_EYES)
    const mouth = pk(g, opts.mouth, GRAIN_MOUTH)
    // Every seed gets grain: it is what sets Grain apart from the flat blob styles.
    const texDrawn = g.pick(['soft', 'soft', 'heavy', 'heavy'] as const)
    const texture = GRAIN_TEXTURE.includes(opts.texture!) ? opts.texture! : texDrawn
    const backdrop = pk(g, opts.backdrop, GRAIN_BACKDROP)
    const flip = g.pick([1, -1])
    const [l, c, hh] = COL[scheme]
    const fill = lch(l, c, hh)
    // Electric pulls every ink toward mid-tone, so its shade dots start darker and are kept.
    const dark = lch(l - (opts.palette === 'electric' ? 0.36 : 0.24), c, hh - 6)
    const bg = { white: '#ffffff', cream: lch(0.96, 0.02, 85), tint: lch(0.95, 0.03, hh + 40) }[
      backdrop
    ]
    const d = SHAPE[body]()
    const fy = body === 'arch' ? 35 : 46
    const my = fy + 12.5
    const defs: string[] = []
    let s = p(d, fill)
    if (texture !== 'none') {
      // Riso grain without pattern or mask: coarse seeded dots in two inks, clipped to the body.
      // The shade is dots alone: dark dots thicken toward one corner, light dots toward the other.
      const heavy = texture === 'heavy'
      const dg = g.fork('stipple')
      const a1 = heavy ? 0.3 : 0.45
      const v1 = heavy ? 0.3 : 0.12
      let dots = ''
      let lights = ''
      for (let y = 17; y < 87; y += 4.4)
        for (let x = 15; x < 87; x += 4.4) {
          const px = x + dg.float(-1.5, 1.5)
          const py = y + dg.float(-1.5, 1.5)
          const u = flip > 0 ? px : 100 - px
          const t = Math.min(1, Math.max(0, ((u - 15) / 72 + (py - 17) / 70) / 2))
          const k = t < a1 ? (t / a1) * v1 : v1 + ((t - a1) / (1 - a1)) * (1 - v1)
          const at = `M${f1(px)} ${f1(py)}h.1`
          if (dg.next() < k * (heavy ? 0.9 : 0.72)) dots += at
          else if (dg.next() < (1 - t) ** 2 * 0.55) lights += at
        }
      defs.push(clip(id('gc'), d))
      s += `<g clip-path="url(#${id('gc')})">${ln(lights, lch(Math.min(l + 0.13, 0.97), c * 0.55, hh + 8), 1.9)}${ln(dots, dark, heavy ? 2.6 : 2.2)}</g>`
    }
    const off = (
      {
        look: [0, 0.8],
        side: [2.6 * flip, 0],
        up: [0.4, -2.4],
        glance: [-2.4 * flip, 1.8],
        lid: [0, 1.6],
        wink: [0, 0.8],
      } as Record<string, [number, number]>
    )[eyes]
    for (const x of [40.5, 59.5]) {
      if (eyes === 'wink' && x > 50) {
        s += ln(`M${x - 5} ${fy + 1}Q${x} ${fy - 5} ${x + 5} ${fy + 1}`, INK, 2)
        continue
      }
      if (eyes === 'squint') {
        const k = x < 50 ? 1 : -1
        s += ln(
          `M${f1(x - 4.6 * k)} ${fy - 4.4}L${f1(x + 4.4 * k)} ${fy}L${f1(x - 4.6 * k)} ${fy + 4.4}`,
          INK,
          2.2,
        )
        continue
      }
      if (eyes === 'heart') {
        s += heart(x, fy + 0.6, 1.35, '#ef5a6e')
        continue
      }
      if (eyes === 'spiral') {
        const k = x < 50 ? -1 : 1
        let sp = ''
        for (let i = 0; i <= 24; i++) {
          const t = i / 24
          const a = t * Math.PI * 4 * k
          const r = 0.5 + 5.4 * t
          sp += (i ? 'L' : 'M') + f1(x + r * Math.cos(a)) + ' ' + f1(fy + r * Math.sin(a))
        }
        s += ell(x, fy, 6.6, 6.8, '#fff') + ln(sp, INK, 1.4)
        continue
      }
      const o = off!
      s +=
        ell(x, fy, 6, 6.6, '#fff') +
        ci(x + o[0], fy + o[1], 3.4, INK) +
        ci(x + o[0] - 1.1, fy + o[1] - 1.2, 0.9, '#fff')
      if (eyes === 'lid')
        s +=
          p(
            `M${x - 6.6} ${fy - 0.4}C${x - 6.6} ${fy - 9.2} ${x + 6.6} ${fy - 9.2} ${x + 6.6} ${fy - 0.4}Z`,
            fill,
          ) + ln(`M${x - 6.2} ${fy - 0.4}H${x + 6.2}`, INK, 1.4)
    }
    s += {
      smile: ln(`M44 ${my}Q50 ${my + 5.4} 56 ${my}`, INK, 2),
      grin:
        p(`M43 ${my - 1}H57Q57 ${my + 7} 50 ${my + 7}Q43 ${my + 7} 43 ${my - 1}Z`, INK) +
        ell(50, my + 4.6, 3.6, 1.8, PINK),
      o: ell(50, my + 1.6, 2.5, 3, INK),
      flat: ln(`M45.5 ${my + 1.5}H54.5`, INK, 2),
      smirk: ln(`M45 ${my + 1.6}Q51 ${my + 3.6} 55.6 ${my - 0.6}`, INK, 2),
      wavy: ln(
        `M43.5 ${my + 1}Q45.6 ${my - 1.2} 47.8 ${my + 1}T52.2 ${my + 1}T56.6 ${my + 1}`,
        INK,
        1.8,
      ),
      tongue:
        ln(`M44 ${my}Q50 ${my + 5} 56 ${my}`, INK, 2) +
        p(
          `M50.6 ${my + 2.4}Q50.8 ${my + 6.6} 53.2 ${my + 6.4}Q55.2 ${my + 5.8} 54.4 ${my + 1.4}Z`,
          PINK,
        ),
      kiss: ln(
        `M48.4 ${my - 1.6}Q53.6 ${my - 1} 50.6 ${my + 1.4}Q53.6 ${my + 3.8} 48.4 ${my + 4.6}`,
        INK,
        1.8,
      ),
      buck:
        p(
          `M44 ${my - 1}Q50 ${my + 0.6} 56 ${my - 1}Q55.4 ${my + 6.6} 50 ${my + 6.6}Q44.6 ${my + 6.6} 44 ${my - 1}Z`,
          INK,
        ) + p(`M47.4 ${my}H49.6V${my + 3}H47.4ZM50.4 ${my}H52.6V${my + 3}H50.4Z`, '#fff'),
      raspberry:
        p(`M46.6 ${my + 0.6}V${my + 3.4}A3.4 3.4 0 0 0 53.4 ${my + 3.4}V${my + 0.6}Z`, PINK) +
        ln(`M43.6 ${my + 0.8}Q50 ${my - 0.8} 56.4 ${my + 0.8}`, INK, 2),
    }[mouth]
    // The figure fills more of the tile, so it still reads at 32px.
    s = `<g transform="translate(50 52) scale(1.22) translate(-50 -52)">${s}</g>`
    return framed(
      id,
      shapeOf(opts.shape),
      bg,
      defs,
      s,
      {
        body,
        scheme,
        eyes,
        mouth,
        texture,
        backdrop,
      },
      // The face lines and shade dots stay dark under electric.
      opts.palette === 'electric' ? [INK, dark] : undefined,
    )
  },
}
