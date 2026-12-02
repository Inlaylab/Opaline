import type { Rendered, Style } from '../create.ts'
import {
  CAST,
  heart,
  pickCast,
  spark,
  type CastBrow,
  type CastExpression,
  type CastEye,
  type CastMouth,
} from '../parts/cast.ts'
import { circle, ellipse, line, path, tidy } from '../parts/draw.ts'
import { known } from '../parts/known.ts'
import { PALETTES, pickBase, type PaletteName } from '../parts/palette.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { SHAPES } from '../parts/tile.ts'
import { lch } from './paint.ts'

export type IsoBody =
  | 'cube'
  | 'tall'
  | 'slab'
  | 'stack'
  | 'tiers'
  | 'layers'
  | 'sofa'
  | 'arch'
  | 'tv'
  | 'house'
  | 'gift'
  | 'robot'
export type IsoTopper =
  | 'none'
  | 'block'
  | 'ears'
  | 'sprout'
  | 'flower'
  | 'antenna'
  | 'cap'
  | 'party'
  | 'bow'
  | 'bulb'
  | 'cloud'
  | 'candle'
  | 'propeller'
  | 'bird'
export type IsoProp =
  | 'none'
  | 'ball'
  | 'mini'
  | 'plant'
  | 'mug'
  | 'books'
  | 'balloon'
  | 'gem'
  | 'gamepad'
  | 'star'
  | 'icecream'
export type IsoPattern =
  'none' | 'stripes' | 'dots' | 'check' | 'heart' | 'star' | 'window' | 'zigzag' | 'pocket'
export type IsometricOptions = {
  body?: IsoBody
  /** What sits on top. */
  topper?: IsoTopper
  /** What stands beside it. */
  prop?: IsoProp
  /** What is painted on the left wall. */
  pattern?: IsoPattern
  expression?: CastExpression
  palette?: PaletteName
  /** The tile. Default `square`; `none` draws the block alone, transparent. */
  shape?: PersonaShape
}

/** One colour in three lights: top, left wall, right wall. */
type Shades = [string, string, string]
type Body = {
  /** Boxes, back to front: [x, y, z, width, depth, height, colour]. */
  b: [number, number, number, number, number, number, 0 | 1 | 2][]
  /** The face wall: [x plane, near y, length, base z, height]. */
  f: [number, number, number, number, number]
  /** Where a topper stands. */
  t: [number, number, number]
  scr?: 1
  roof?: 1
  rib?: 1
}
const BODIES: Record<IsoBody, Body> = {
  cube: {
    b: [
      [0, 0, 0, 3, 3, 0.55, 1],
      [0, 0, 0.55, 3, 3, 2.45, 0],
    ],
    f: [3, 3, 3, 0.55, 2.45],
    t: [1.5, 1.5, 3],
  },
  tall: {
    b: [
      [0.35, 0.35, 0, 2.3, 2.3, 0.6, 1],
      [0.35, 0.35, 0.6, 2.3, 2.3, 2.8, 0],
    ],
    f: [2.65, 2.65, 2.3, 0.9, 2.5],
    t: [1.5, 1.5, 3.4],
  },
  slab: { b: [[-0.2, -0.2, 0, 3.4, 3.4, 2, 0]], f: [3.2, 3.2, 3.4, 0, 2], t: [1.5, 1.5, 2] },
  stack: {
    b: [
      [0, 0, 0, 3, 3, 1.1, 1],
      [0.35, 0.35, 1.1, 2.3, 2.3, 2, 0],
    ],
    f: [2.65, 2.65, 2.3, 1.1, 2],
    t: [1.5, 1.5, 3.1],
  },
  tiers: {
    b: [
      [0, 0, 0, 3, 3, 1.8, 0],
      [0.5, 0.5, 1.8, 2, 2, 0.8, 1],
      [1, 1, 2.6, 1, 1, 0.6, 2],
    ],
    f: [3, 3, 3, 0, 1.8],
    t: [1.5, 1.5, 3.2],
  },
  layers: {
    b: [
      [0, 0, 0, 3, 3, 0.5, 1],
      [0, 0, 0.5, 3, 3, 1.7, 0],
      [0, 0, 2.2, 3, 3, 0.35, 2],
      [0, 0, 2.55, 3, 3, 0.4, 1],
    ],
    f: [3, 3, 3, 0.45, 1.75],
    t: [1.5, 1.5, 2.95],
  },
  sofa: {
    b: [
      [0, 0, 0, 1.2, 3, 3.1, 1],
      [1.2, 0, 0, 1.9, 3, 1.9, 0],
    ],
    f: [3.1, 3, 3, 0, 1.9],
    t: [0.6, 1.5, 3.1],
  },
  arch: {
    b: [
      [0, 0, 0, 3, 0.9, 1, 1],
      [0, 2.1, 0, 3, 0.9, 1, 1],
      [0, 0, 1, 3, 3, 2, 0],
    ],
    f: [3, 3, 3, 1, 2],
    t: [1.5, 1.5, 3],
  },
  tv: {
    b: [
      [0.7, 0.5, 0, 0.5, 0.5, 0.45, 2],
      [1.6, 0.5, 0, 0.5, 0.5, 0.45, 2],
      [0.7, 2.3, 0, 0.5, 0.5, 0.45, 2],
      [1.6, 2.3, 0, 0.5, 0.5, 0.45, 2],
      [0.4, -0.2, 0.45, 2, 3.4, 2.4, 0],
    ],
    f: [2.4, 3.2, 3.4, 0.45, 2.4],
    t: [1.4, 1.5, 2.85],
    scr: 1,
  },
  house: { b: [[0, 0, 0, 3, 3, 2.1, 0]], f: [3, 3, 3, 0, 2.1], t: [1.5, 1.5, 3.3], roof: 1 },
  gift: {
    b: [
      [0, 0, 0, 3, 3, 2.3, 0],
      [-0.12, -0.12, 2.3, 3.24, 3.24, 0.5, 1],
    ],
    f: [3, 3, 3, 0, 2.3],
    t: [1.5, 1.5, 2.8],
    rib: 1,
  },
  robot: {
    b: [
      [0.5, 0.5, 0, 2, 2, 0.9, 1],
      [1, 1, 0.9, 1, 1, 0.25, 2],
      [0.1, 0.1, 1.15, 2.8, 2.8, 2, 0],
    ],
    f: [2.9, 2.9, 2.8, 1.15, 2],
    t: [1.5, 1.5, 3.15],
    scr: 1,
  },
}

const names = <K extends string>(keys: readonly K[]) =>
  Object.fromEntries(keys.map((k) => [k, true])) as Record<K, true>
const BODY_NAMES = Object.keys(BODIES) as IsoBody[]
// `none` twice: about one in seven has no topper, one in six no prop.
const TOPPERS: IsoTopper[] = [
  'none',
  'none',
  'block',
  'ears',
  'sprout',
  'flower',
  'antenna',
  'cap',
  'party',
  'bow',
  'bulb',
  'cloud',
  'candle',
  'propeller',
  'bird',
]
const PROPS: IsoProp[] = [
  'none',
  'none',
  'ball',
  'mini',
  'plant',
  'mug',
  'books',
  'balloon',
  'gem',
  'gamepad',
  'star',
  'icecream',
]
const PATTERNS: IsoPattern[] = [
  'none',
  'stripes',
  'dots',
  'check',
  'heart',
  'star',
  'window',
  'zigzag',
  'pocket',
]
export const ISO_BODIES: Record<IsoBody, true> = names(BODY_NAMES)
export const ISO_TOPPERS: Record<IsoTopper, true> = names(TOPPERS)
export const ISO_PROPS: Record<IsoProp, true> = names(PROPS)
export const ISO_PATTERNS: Record<IsoPattern, true> = names(PATTERNS)
const NO_FEET: IsoBody[] = ['tv', 'arch', 'robot']
const NO_ARMS: IsoBody[] = ['sofa', 'tv']
/** Pixels per block unit. */
const U = 11.4
const r1 = (v: number) => Math.round(v * 10) / 10
const r2 = (v: number) => Math.round(v * 100) / 100

/** Block pals in isometric light, with a face on the right wall. */
export const isometric: Style<IsometricOptions> = {
  name: 'isometric',
  defaults: { palette: 'vivid', shape: 'square' },
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    const h = pickBase(rng, palette).h
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('isometric')
    const bodyDrawn = g.pick(BODY_NAMES)
    const topperDrawn = g.pick(TOPPERS)
    const propDrawn = g.pick(PROPS)
    const patternDrawn = g.pick(PATTERNS)
    const feetRoll = g.next()
    const armsRoll = g.next()
    const turn1 = g.pick([40, 75, -50, 150, 180])
    const turn2 = g.pick([110, -90, 210])
    const expression = pickCast(g.fork('expr'), opts.expression)
    const body = known(BODIES, opts.body) ?? bodyDrawn
    const topper = known(ISO_TOPPERS, opts.topper) ?? topperDrawn
    const prop = known(ISO_PROPS, opts.prop) ?? propDrawn
    const pattern = known(ISO_PATTERNS, opts.pattern) ?? patternDrawn
    const feet = feetRoll < 0.4 && !NO_FEET.includes(body)
    const arms = armsRoll < 0.3 && !NO_ARMS.includes(body)
    const { eyes: eye, brow, mouth, mark } = CAST[expression]
    const B = BODIES[body]
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'square')
    // Chroma follows the palette; 0.16 is vivid's.
    const k = PALETTES[palette].c / 0.16
    const col = (l: number, c: number, hue: number) => lch(l, c * k, hue)
    const ink = lch(0.22, 0.05, h)
    const oy = 86 - 6 * U * 0.5
    const X = (x: number, y: number) => r2(50 + (x - y) * U * 0.866),
      Y = (x: number, y: number, z: number) => r2(oy + (x + y) * U * 0.5 - z * U),
      P = (x: number, y: number, z: number) => `${X(x, y)} ${Y(x, y, z)}`
    const poly = (a: string[], f: string) =>
      `<path d="M${a.join('L')}Z" fill="${f}" stroke="${f}" stroke-width=".35" stroke-linejoin="round"/>`
    // the face is on the right wall, so that wall takes the brighter light
    const C = (hue: number, l = 0.79): Shades => [
      col(l + 0.09, 0.11, hue),
      col(l - 0.19, 0.13, hue),
      col(l - 0.02, 0.14, hue),
    ]
    const cs: [Shades, Shades, Shades] = [C(h), C(h + turn1, 0.76), C(h + turn2, 0.8)]
    const box = (
      x: number,
      y: number,
      z: number,
      w: number,
      d: number,
      hh: number,
      [t, l, r]: Shades,
    ) =>
      poly(
        [P(x, y, z + hh), P(x + w, y, z + hh), P(x + w, y + d, z + hh), P(x, y + d, z + hh)],
        t,
      ) +
      poly([P(x, y + d, z + hh), P(x + w, y + d, z + hh), P(x + w, y + d, z), P(x, y + d, z)], l) +
      poly([P(x + w, y, z + hh), P(x + w, y + d, z + hh), P(x + w, y + d, z), P(x + w, y, z)], r)
    // Without a tile the shadow is a thin dark film, which works on any ground.
    const shadow =
      shape === 'none' ? 'fill="#101018" fill-opacity=".16"' : `fill="${col(0.87, 0.032, h)}"`
    const spot =
      shape === 'none' ? 'fill="#101018" fill-opacity=".16"' : `fill="${col(0.84, 0.035, h)}"`
    let b = `<path d="M${[P(0, 3, 0), P(3, 3, 0), P(2.7, 3.9, 0), P(-0.8, 3.9, 0)].join('L')}Z" ${shadow}/>`
    for (const [x, y, z, w, d, hh, i] of B.b) b += box(x, y, z, w, d, hh, cs[i])
    if (B.roof)
      b +=
        poly([P(3.25, -0.2, 2), P(3.25, 3.2, 2), P(1.5, 3.2, 3.35), P(1.5, -0.2, 3.35)], cs[1][0]) +
        poly([P(0, 3, 2.1), P(3, 3, 2.1), P(1.5, 3, 3.25)], cs[0][1]) +
        poly([P(3.25, 3.2, 2), P(1.5, 3.2, 3.35), P(1.5, 3.2, 3.1), P(3, 3.2, 1.95)], cs[1][2]) +
        poly([P(-0.25, 3.2, 2), P(1.5, 3.2, 3.35), P(1.5, 3.2, 3.1), P(0, 3.2, 1.95)], cs[1][1])
    const [fx, fy, fl, fz, fh] = B.f
    // left wall decoration: x along the wall, y straight down
    const [lx, ly, lz, lw, ld, lh] = B.b.filter((c) => c[6] === 0).at(-1)!,
      LW = lw * U,
      LH = lh * U,
      dk = cs[1][1],
      Ld = ly + ld
    const PATTERN: Record<IsoPattern, string> = {
      none: '',
      stripes: [0.2, 0.5, 0.8]
        .map(
          (v) =>
            `<rect x="0" y="${(LH * v - 2).toFixed(1)}" width="${LW.toFixed(1)}" height="4" fill="${dk}"/>`,
        )
        .join(''),
      dots: [0.25, 0.5, 0.75]
        .map((a) => [0.28, 0.7].map((v) => circle(r1(LW * a), r1(LH * v), 2.1, dk)).join(''))
        .join(''),
      check: [0, 1, 2, 3]
        .map((a) =>
          [0, 1]
            .map(
              (v) =>
                `<rect x="${((LW / 4) * a).toFixed(1)}" y="${(LH * (0.3 + v * 0.2)).toFixed(1)}" width="${(LW / 8).toFixed(1)}" height="${(LH * 0.2).toFixed(1)}" fill="${dk}" transform="translate(${(v % 2 ? LW / 8 : 0).toFixed(1)} 0)"/>`,
            )
            .join(''),
        )
        .join(''),
      heart: heart(LW / 2, LH / 2, 1.5, dk),
      star: spark(LW / 2, LH / 2, 1.5, dk),
      window:
        `<rect x="${(LW * 0.25).toFixed(1)}" y="${(LH * 0.22).toFixed(1)}" width="${(LW * 0.5).toFixed(1)}" height="${(LH * 0.5).toFixed(1)}" rx="1.4" fill="${col(0.94, 0.08, 92)}" stroke="${dk}" stroke-width="1.6"/>` +
        line(`M${(LW / 2).toFixed(1)} ${(LH * 0.22).toFixed(1)}v${(LH * 0.5).toFixed(1)}`, dk, 1.4),
      zigzag: line(
        `M0 ${(LH * 0.55).toFixed(1)}` +
          [1, 2, 3, 4, 5, 6]
            .map((i) => `L${((LW / 6) * i).toFixed(1)} ${(LH * (i % 2 ? 0.38 : 0.55)).toFixed(1)}`)
            .join(''),
        dk,
        2.2,
      ),
      pocket: path(
        `M${(LW * 0.28).toFixed(1)} ${(LH * 0.4).toFixed(1)}h${(LW * 0.44).toFixed(1)}v${(LH * 0.26).toFixed(1)}q0 4 -4 4h-${(LW * 0.44 - 8).toFixed(1)}q-4 0 -4 -4Z`,
        dk,
      ),
    }
    b += `<g transform="matrix(.866 .5 0 1 ${P(lx, Ld, lz + lh)})">${PATTERN[pattern]}</g>`
    if (B.rib)
      b += poly([P(1.2, 3.12, 2.8), P(1.8, 3.12, 2.8), P(1.8, 3.12, 0), P(1.2, 3.12, 0)], cs[1][1])
    if (arms) b += box(1.1, Ld, fz + 0.5, 0.6, 0.5, 0.5, cs[1])
    if (feet)
      b +=
        box(fx, fy - fl * 0.36, 0, 0.5, 0.6, 0.32, cs[2]) +
        box(fx, fy - fl * 0.86, 0, 0.5, 0.6, 0.32, cs[2])
    // face plane: 40 wide, 26 tall, scaled to the wall
    const s = Math.min((fl * U) / 40, (fh * U) / 25),
      oxx = (fl * U - 40 * s) / 2,
      oyy = (fh * U - 26 * s) / 2 + 0.4
    const scr = B.scr
      ? `<rect x="${(fl * U * 0.07).toFixed(1)}" y="${(fh * U * 0.1).toFixed(1)}" width="${(fl * U * 0.86).toFixed(1)}" height="${(fh * U * 0.8).toFixed(1)}" rx="3" fill="${col(0.95, 0.035, h)}"/>`
      : ''
    const E = (k: CastEye, x: number) =>
      (
        ({
          dot: () => circle(x, 10, 3.5, ink) + circle(x - 1.1, 8.8, 1.2, '#fff'),
          arc: () => line(`M${x - 4.4} 11.8Q${x} 5.4 ${x + 4.4} 11.8`, ink, 2.8),
          lid: () => line(`M${x - 4.4} 9Q${x} 14 ${x + 4.4} 9`, ink, 2.8),
          half: () =>
            circle(x, 10, 4.8, '#fff') +
            path(`M${x - 3.2} 10A3.2 3.6 0 0 0 ${x + 3.2} 10Z`, ink) +
            path(
              `M${x - 5.2} 4.6H${x + 5.2}V10H${x - 5.2}Z`,
              B.scr ? col(0.95, 0.035, h) : cs[0][2],
            ) +
            line(`M${x - 5} 10H${x + 5}`, ink, 2.2),
          wide: () =>
            circle(x, 10, 5.4, '#fff') +
            circle(x + 0.4, 10.2, 3, ink) +
            circle(x + 1.4, 9, 1, '#fff'),
          side: () => circle(x, 10, 5, '#fff') + circle(x + 1.8, 10, 2.9, ink),
          up: () => circle(x, 10, 5, '#fff') + circle(x + 0.8, 7.8, 2.9, ink),
          squint: () =>
            line(
              x < 20
                ? `M${x - 4} 6.4L${x + 3.4} 10L${x - 4} 13.6`
                : `M${x + 4} 6.4L${x - 3.4} 10L${x + 4} 13.6`,
              ink,
              2.7,
            ),
          heart: () => heart(x, 10.4, 1.3, '#e2345f'),
          star: () => circle(x, 10, 5.2, ink) + spark(x, 10, 0.9, '#fff'),
          shades: () => '',
          wink: () => '',
        }) satisfies Record<CastEye, () => string>
      )[k]()
    let f = ''
    if (eye === 'shades')
      f +=
        path(
          'M3 5.6H37V9C37 15.4 33.4 17 29.4 17C25 17 22.4 13.8 21.4 10.4H18.6C17.6 13.8 15 17 10.6 17C6.6 17 3 15.4 3 9Z',
          ink,
        ) + line('M8 13.6L12 8.4M26.6 13.6L30.6 8.4', '#fff', 1.6, 'opacity=".7"')
    else f += eye === 'wink' ? E('dot', 10) + E('arc', 30) : E(eye, 10) + E(eye, 30)
    const BROWS: Partial<Record<CastBrow, string>> = {
      angry: line('M5 2.2L14.6 4.6M35 2.2L25.4 4.6', ink, 2.4),
      worry: line('M5 4.4L14 1.4M35 4.4L26 1.4', ink, 2.4),
      raise: line('M25.6 1.6Q30 -1 34.6 1.2', ink, 2.2),
    }
    f += BROWS[brow] ?? ''
    const MOUTHS: Record<CastMouth, () => string> = {
      smile: () => line('M14.4 18.6Q20 24.4 25.6 18.6', ink, 2.8),
      soft: () => line('M16.4 19.6Q20 22.6 23.6 19.6', ink, 2.7),
      flat: () => line('M16 20.6H24', ink, 2.7),
      grin: () =>
        path('M12.6 17.6H27.4A7.4 7.6 0 0 1 12.6 17.6Z', ink) +
        `<rect x="15.6" y="17.6" width="8.8" height="2.6" rx=".8" fill="#fff"/>`,
      laugh: () => path('M12 16.8H28A8 9 0 0 1 12 16.8Z', ink) + ellipse(20, 23.6, 4, 2, '#ff7d8c'),
      cat: () => line('M13.4 18.4Q16.8 24 20 19.4Q23.2 24 26.6 18.4', ink, 2.6),
      smirk: () => line('M15 20.4Q22.4 22.4 26.4 17.6', ink, 2.8),
      tongue: () =>
        line('M14 18Q20 23.6 26 18', ink, 2.7) +
        path('M19.6 21.2H25V23.6A2.7 2.9 0 0 1 19.6 23.6Z', '#ff7d8c'),
      whistle: () => circle(21.6, 20.6, 2.4, 'none', `stroke="${ink}" stroke-width="2.3"`),
      side: () => line('M16 21.4L24.6 19', ink, 2.7),
      pout: () => line('M15.6 22.2Q20 17.6 24.4 22.2', ink, 2.7),
      o: () => ellipse(20, 20.6, 2.6, 3.2, ink),
      yawn: () => ellipse(20, 21, 4.2, 5, ink) + ellipse(20, 23.8, 2.6, 1.6, '#ff7d8c'),
      teeth: () =>
        `<rect x="13" y="17.4" width="14" height="6.6" rx="3.3" fill="#fff" stroke="${ink}" stroke-width="2"/>` +
        line('M17.8 18V23.4M22.2 18V23.4', ink, 1.2),
    }
    f += MOUTHS[mouth]()
    if (mark === 'blush' || mark === 'note' || brow === 'up')
      f +=
        ellipse(4.6, 17.4, 3, 2, '#ff5f7a', 'opacity=".42"') +
        ellipse(35.4, 17.4, 3, 2, '#ff5f7a', 'opacity=".42"')
    if (mark === 'sweat')
      f += path(
        'M37.4 -1C38.8 1.6 39.8 2.8 39.8 4.4A2.4 2.4 0 0 1 35 4.4C35 2.8 36 1.6 37.4 -1Z',
        '#eaf6ff',
      )
    b += `<g transform="matrix(.866 -.5 0 1 ${P(fx, fy, fz + fh)})">${scr}<g transform="translate(${oxx.toFixed(2)} ${oyy.toFixed(2)}) scale(${s.toFixed(3)})">${f}</g></g>`
    // toppers
    const [tx, ty, tz] = B.t,
      cx = X(tx, ty),
      cy = Y(tx, ty, tz),
      a1 = cs[1],
      a2 = cs[2],
      gr = col(0.7, 0.16, 145),
      gd = col(0.52, 0.12, 148),
      T = (s: string) => `<g transform="translate(${cx} ${cy})">${s}</g>`
    const roofy = B.roof || body === 'tiers' || body === 'sofa'
    if (topper === 'block')
      b += roofy
        ? T(circle(0, -4, 4.6, a2[2]) + circle(-1.6, -5.6, 1.3, '#fff', 'opacity=".7"'))
        : box(tx - 0.6, ty - 0.6, tz, 1.2, 1.2, 0.6, a2)
    if (topper === 'ears')
      b += roofy
        ? T(circle(0, -4, 4.6, a1[2]))
        : box(tx - 1.2, ty - 0.3, tz, 0.6, 0.6, 0.7, a1) +
          box(tx + 0.4, ty - 1.2, tz, 0.6, 0.6, 0.7, a1)
    if (topper === 'sprout')
      b += T(
        line('M0 0V-6', gd, 2) +
          path(
            'M0 -5.6C-6.4 -5.4 -8.8 -9 -8.6 -12C-3.4 -12.4 0 -9.6 0 -5.6ZM0 -5.6C5.6 -5.6 7.6 -8.6 7.4 -11.2C3 -11.4 0 -9 0 -5.6Z',
            gr,
          ),
      )
    if (topper === 'flower')
      b += T(
        line('M0 0V-6', gd, 1.8) +
          [0, 72, 144, 216, 288]
            .map(
              (a) =>
                `<ellipse cx="0" cy="-12.8" rx="2.4" ry="3.1" fill="${a2[0]}" transform="rotate(${a} 0 -9.6)"/>`,
            )
            .join('') +
          circle(0, -9.6, 2.1, col(0.86, 0.15, 85)),
      )
    if (topper === 'antenna')
      b += T(
        line('M0 0L2 -9', ink, 1.6) +
          circle(2.2, -10.4, 2.7, col(0.72, 0.19, 25)) +
          circle(1.4, -11.2, 0.8, '#fff'),
      )
    if (topper === 'cap')
      b += T(
        path('M-12 -1.4C-12 -9 -6 -12 0 -12C6 -12 12 -9 12 -1.4C8 2.4 -8 2.4 -12 -1.4Z', a1[2]) +
          path('M2 1.2C8 1 12 -1 13.4 -3.4C18 -2 20.6 .6 19.6 3C14 6 6 5 2 1.2Z', a1[1]) +
          circle(0, -12, 1.5, a1[0]),
      )
    if (topper === 'party')
      b += T(
        path('M-6.4 0L1 -15L7 0Q0 3.4 -6.4 0Z', a1[2]) +
          line('M-4 -3.6Q0 -2 5.6 -4M-1.6 -8.4Q1 -7.4 3.8 -8.6', '#fff', 1.6) +
          circle(1, -15, 2.2, a2[0]),
      )
    if (topper === 'bow')
      b += T(
        path(
          'M0 -3.6C-4 -9.4 -10 -9 -10 -4.6C-10 -.4 -4 .2 0 -3.6ZM0 -3.6C4 -9.4 10 -9 10 -4.6C10 -.4 4 .2 0 -3.6Z',
          a1[2],
        ) + circle(0, -3.8, 2.4, a1[1]),
      )
    if (topper === 'bulb')
      b += T(
        `<rect x="-2.4" y="-4" width="4.8" height="4" rx="1" fill="#8b8794"/>` +
          path(
            'M-2.4 -4C-3 -6.6 -6 -7.6 -6 -11A6 6 0 0 1 6 -11C6 -7.6 3 -6.6 2.4 -4Z',
            col(0.92, 0.14, 95),
          ) +
          circle(-2, -12, 1.5, '#fff'),
      )
    if (topper === 'cloud')
      b += T(
        path(
          'M-9 -2C-13 -2 -13 -7.4 -9 -7.8C-9 -12 -3 -13.6 -1 -10.6C2 -14 8 -12 8 -8C12 -8 12.6 -2 8.4 -2Z',
          '#fff',
          `stroke="${col(0.86, 0.04, h)}" stroke-width="1"`,
        ),
      )
    if (topper === 'candle')
      b += T(
        `<rect x="-1.8" y="-8" width="3.6" height="8.4" rx="1" fill="${a2[0]}"/>` +
          line('M-1.6 -5.6L1.6 -6.8M-1.6 -2.4L1.6 -3.6', a1[2], 1) +
          path('M0 -14.4C2.4 -11.6 2.4 -9 0 -8.6C-2.4 -9 -2.4 -11.6 0 -14.4Z', col(0.82, 0.17, 70)),
      )
    if (topper === 'propeller')
      b += T(
        path('M-9 -.6C-9 -6 -5 -8 0 -8C5 -8 9 -6 9 -.6C6 2 -6 2 -9 -.6Z', a1[2]) +
          line('M0 -8V-11', ink, 1.4) +
          ellipse(-5, -11.6, 5, 1.8, a2[2]) +
          ellipse(5, -11.6, 5, 1.8, a2[1]) +
          circle(0, -11.4, 1.3, ink),
      )
    if (topper === 'bird')
      b += T(
        ellipse(0, -5, 5.4, 4.6, a2[2]) +
          circle(4, -8.6, 3.4, a2[2]) +
          path('M7 -9L10.4 -8L7 -7Z', col(0.72, 0.17, 55)) +
          circle(4.8, -9.2, 0.8, ink) +
          path('M-4 -6C-9 -6 -10 -9 -10 -9C-9 -3 -6 -2 -3 -3Z', a2[1]),
      )
    // ground props, front left
    const G = (s: string) =>
      `<g transform="translate(15 86)"><ellipse cx="0" cy="1" rx="8" ry="2.4" ${spot}/>${s}</g>`
    if (prop === 'ball')
      b += G(
        circle(0, -5.4, 6.2, a1[2]) +
          line('M-6 -6.4Q0 -2.4 6 -6.4M-2 -11.2Q2 -6 1 .4', a1[0], 1.3) +
          circle(-2, -8, 1.3, '#fff', 'opacity=".8"'),
      )
    if (prop === 'mini')
      b += G(
        `<path d="M0 -11L7 -7.4L0 -3.8L-7 -7.4Z" fill="${a2[0]}"/><path d="M-7 -7.4L0 -3.8V3L-7 -.6Z" fill="${a2[1]}"/><path d="M7 -7.4L0 -3.8V3L7 -.6Z" fill="${a2[2]}"/>` +
          `<g transform="matrix(.866 -.5 0 1 0 -3.8)">${circle(2.4, 3, 0.9, ink)}${circle(5.8, 3, 0.9, ink)}${line('M3.2 4.8Q4.1 5.8 5 4.8', ink, 0.8)}</g>`,
      )
    if (prop === 'plant')
      b += G(
        path('M-4.6 -5H4.6L3.4 1.4Q0 2.6 -3.4 1.4Z', a1[2]) +
          path(
            'M0 -5C-7 -6 -8 -11 -7 -14C-2 -13 1 -9 0 -5ZM0 -5C0 -11 4 -14 7 -13.6C7.4 -9 5 -5.6 0 -5ZM0 -5C-3 -11 -1 -16 1 -17.4C3.4 -14 3 -9 0 -5Z',
            gr,
          ),
      )
    if (prop === 'mug')
      b += G(
        line('M4.6 -6.4C9 -6.6 9 -1 4.4 -1.2', a2[1], 1.7) +
          path('M-5 -8.6H5V-.4Q5 2 0 2Q-5 2 -5 -.4Z', a2[2]) +
          ellipse(0, -8.6, 5, 1.6, a2[0]) +
          ellipse(0, -8.5, 3.8, 1, col(0.42, 0.07, 55)) +
          line('M-1.6 -11.6Q-3 -13.4 -1.6 -15M2 -11.6Q.6 -13.4 2 -15', ink, 1, 'opacity=".5"'),
      )
    if (prop === 'books')
      b += G(
        (
          [
            [-7, -3, 14, 4, 0],
            [-6, -7, 12.4, 4, 1],
            [-6.6, -11, 12, 4, 2],
          ] as const
        )
          .map(
            ([x, y, w, k, i]) =>
              `<rect x="${x}" y="${y}" width="${w}" height="${k}" rx="1" fill="${cs[i][2]}"/><rect x="${x + w - 3.2}" y="${y + 0.8}" width="3.2" height="${k - 1.6}" fill="#fff"/>`,
          )
          .join(''),
      )
    if (prop === 'balloon')
      b += `<g transform="translate(13 40)">${line('M0 10Q-3 24 2 44', ink, 1)}${path('M0 -11C6.4 -11 9 -6 8.4 -1C7.6 5 3.6 8.8 0 9.6C-3.6 8.8 -7.6 5 -8.4 -1C-9 -6 -6.4 -11 0 -11Z', a1[2])}${path('M-1.6 11.6L0 9.2L1.6 11.6Z', a1[1])}${line('M-4.4 -3.4Q-4 -6.4 -1.6 -7.4', '#fff', 1.4, 'opacity=".8"')}</g>`
    if (prop === 'gem')
      b += G(
        path('M-6.4 -7.4L-3 -11H3L6.4 -7.4L0 1Z', a2[2]) +
          path('M-6.4 -7.4H6.4L0 1Z', a2[0], 'opacity=".55"') +
          line('M-2.4 -7.4L0 1L2.4 -7.4', '#fff', 0.9, 'opacity=".7"'),
      )
    if (prop === 'gamepad')
      b += G(
        path(
          'M-8 -3C-8 -7 -4 -7.4 -2.4 -6H2.4C4 -7.4 8 -7 8 -3C8.6 1 7.4 2.4 5.6 1.6C4 .8 3.4 -1 2 -1H-2C-3.4 -1 -4 .8 -5.6 1.6C-7.4 2.4 -8.6 1 -8 -3Z',
          ink,
        ) +
          line('M-5 -4.6V-2.2M-6.2 -3.4H-3.8', '#fff', 0.9) +
          circle(4, -4.4, 0.8, a1[0]) +
          circle(5.8, -3, 0.8, a2[0]),
      )
    if (prop === 'star')
      b += G(
        path(
          'M0 -13L2.6 -7.6L8.4 -7L4 -3L5.4 2L0 -.6L-5.4 2L-4 -3L-8.4 -7L-2.6 -7.6Z',
          col(0.86, 0.16, 88),
          `stroke="${col(0.86, 0.16, 88)}" stroke-width="1.6" stroke-linejoin="round"`,
        ) +
          circle(-2, -5.4, 0.8, ink) +
          circle(2, -5.4, 0.8, ink) +
          line('M-1.6 -3.4Q0 -2 1.6 -3.4', ink, 0.9),
      )
    if (prop === 'icecream')
      b += G(
        path('M-4 -6.4H4L0 2Z', col(0.78, 0.1, 68)) +
          circle(-2.6, -8.6, 3.8, a1[0]) +
          circle(2.6, -8.6, 3.8, a2[0]) +
          circle(0, -12, 3.8, cs[0][0]) +
          circle(0.6, -15.6, 1.2, col(0.62, 0.2, 20)),
      )
    // floating marks
    if (mark === 'zzz')
      b += line('M82 26H89L82 34H89', ink, 2.3) + line('M90 16H94.6L90 21.4H94.6', ink, 1.7)
    if (mark === 'note')
      b +=
        line('M86 38V28L92.6 26V35', ink, 1.9) +
        ellipse(84.2, 38.4, 2.3, 1.8, ink) +
        ellipse(90.8, 35.4, 2.3, 1.8, ink)

    const defs: string[] = []
    const svg = tiled(
      `<rect width="100" height="100" fill="${col(0.955, 0.024, h)}"/>`,
      tidy(b),
      defs,
      id,
      shape,
      null,
    )
    const picks: Record<string, unknown> = {
      palette,
      hue: Math.round(h),
      body,
      topper,
      prop,
      pattern,
      expression,
      feet,
      arms,
    }
    if (shape !== 'square') picks.shape = shape
    return { defs: defs.join(''), body: svg, picks }
  },
}
