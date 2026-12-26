/**
 * Short builders for the 2.0 styles, named like the lab sketches they were ported from, so a port
 * reads close to its source. Every one keeps the core rules: IDs from `ctx.id`, every draw taken.
 */
import type { Rendered } from '../create.ts'
import type { Rng } from '../prng.ts'
import { lch as oklch } from '../styles/paint.ts'
import { tidy } from './draw.ts'
import { drawOr, known } from './known.ts'
import { pickBase } from './palette.ts'
import {
  beardOf,
  drawSkin,
  HAIR_DRAW,
  HAIR_NAMES,
  hairTone,
  isGrey,
  SKIN_LCH,
  SKIN_NAMES,
  skinTone,
  type HairName,
  type HairTone,
  type SkinName,
  type SkinTone,
} from './people.ts'
export { HAIR_NAMES, SKIN_OPTION, type HairName, type SkinName } from './people.ts'
import { tiled } from './persona.ts'
import { SHAPES, type Shape } from './tile.ts'

export { rr } from './shapes.ts'
export { drawOr as pk } from './known.ts'

/** OKLCH to hex, with lightness and chroma held in range. */
export const lch = (l: number, c: number, h: number): string =>
  oklch(Math.min(1, Math.max(0, l)), Math.max(0, c), h)
export const f1 = (n: number): number => Math.round(n * 10) / 10
const x_ = (x: string) => (x ? ' ' + x : '')
export const p = (d: string, fill: string, x = ''): string =>
  `<path d="${d}" fill="${fill}"${x_(x)}/>`
export const ln = (d: string, c: string, w = 2, x = ''): string =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x_(x)}/>`
export const ci = (x: number, y: number, r: number, f: string, k = ''): string =>
  `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}"${x_(k)}/>`
export const ell = (x: number, y: number, rx: number, ry: number, f: string, k = ''): string =>
  `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${f}"${x_(k)}/>`
export const mir = (s: string): string => `<g transform="translate(100 0) scale(-1 1)">${s}</g>`
export const two = (s: string): string => s + mir(s)
export const st = (o: number, c: string, a = 1): string =>
  `<stop offset="${o}" stop-color="${c}"${a === 1 ? '' : ` stop-opacity="${a}"`}/>`
export const lg = (
  id: string,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stops: string,
): string =>
  `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops}</linearGradient>`
export const rg = (id: string, cx: number, cy: number, r: number, stops: string, x = ''): string =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${x_(x)}>${stops}</radialGradient>`
/** Two hex colours mixed in sRGB: `t` 0 is `a`, 1 is `b`. */
export const mixHex = (a: string, b: string, t: number): string =>
  '#' +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
/** `n` points on a circle of radius `r` round (`cx`, `cy`), from angle `a0` in degrees. */
export const ring = (n: number, r: number, cx = 50, cy = 50, a0 = -90): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + (i * 360) / n) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const
  })
/** A furry edge: `n` tufts round an ellipse, longest at the bottom. */
export function fur(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  n: number,
  amp: number,
): string {
  const X = (t: number) => f1(cx + rx * Math.cos(t))
  const Y = (t: number) => f1(cy + ry * Math.sin(t))
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2
    const b = ((i + 0.62) / n) * 2 * Math.PI - Math.PI / 2
    const c = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2
    const lo = Math.max(0, Math.sin(b) * 0.7 + 0.5)
    const m = (a + b) / 2
    d +=
      (i ? '' : `M${X(a)} ${Y(a)}`) +
      `Q${f1(cx + (rx + amp * lo * 0.7) * Math.cos(m))} ${f1(cy + (ry + amp * lo * 0.7) * Math.sin(m))} ` +
      `${f1(cx + (rx + amp * lo * 1.5) * Math.cos(b))} ${f1(cy + (ry + amp * lo * 1.5) * Math.sin(b))}L${X(c)} ${Y(c)}`
  }
  return d + 'Z'
}
export const clip = (id: string, d: string): string =>
  `<clipPath id="${id}"><path d="${d}"/></clipPath>`
export type Pt = readonly [number, number]
export const poly = (pts: readonly Pt[]): string =>
  'M' + pts.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + 'Z'
/** A smooth closed path through points (midpoint quadratic). */
export function smooth(pts: readonly Pt[]): string {
  const n = pts.length
  const m = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const s = m(pts[n - 1]!, pts[0]!)
  let d = `M${f1(s[0])} ${f1(s[1])}`
  for (let i = 0; i < n; i++) {
    const q = pts[i]!
    const e = m(q, pts[(i + 1) % n]!)
    d += `Q${f1(q[0])} ${f1(q[1])} ${f1(e[0])} ${f1(e[1])}`
  }
  return d + 'Z'
}

/** `n` small circles along an arc from `a0` to `a1` degrees: curls, leaves and clouds. */
export const bumps = (
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number,
  n: number,
  br: number,
): string =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180
    const x = cx + r * Math.cos(a)
    const y = cy + r * Math.sin(a)
    return `M${f1(x - br)} ${f1(y)}a${br} ${br} 0 1 0 ${2 * br} 0a${br} ${br} 0 1 0 ${-2 * br} 0Z`
  }).join('')

/** The seed's own hue, shared by every style (the lab's `hue(seed)`). */
export const hueOf = (rng: Rng): number => pickBase(rng, 'vivid').h

export type Skin = SkinTone & {
  i: number
  c: number
  h: number
  /** Mouth-area colours, always darker than the skin. */
  mouth: string
  lip: string
  line: string
  blush: string
}
/** The seed's skin, from its own fork: never tied to hair, clothes, props or expression. A known `asked` name wins. */
export function skinOf(rng: Rng, asked?: unknown): Skin {
  const drawn = drawSkin(rng)
  const named = SKIN_NAMES.indexOf(asked as SkinName)
  const i = named < 0 ? drawn : named
  const t = skinTone(i)
  const [l, c, h] = SKIN_LCH[i]!
  return {
    ...t,
    i,
    c,
    h,
    mouth: lch(Math.min(0.32, l - 0.14), 0.09, 20),
    lip: lch(Math.min(0.55, l - 0.1), 0.12, 18),
    line: lch(Math.min(0.42, l - 0.2), 0.08, 25),
    blush: lch(Math.min(0.7, l + 0.02), 0.12, 14),
  }
}

export type Hair = HairTone & { i: number; grey: boolean }
/** A natural hair colour, drawn from `g`; a known `asked` name wins. Grey and white mean no seeded beard. */
export function hairOf(g: Rng, asked?: unknown): Hair {
  const drawn = g.pick(HAIR_DRAW)
  const named = HAIR_NAMES.indexOf(asked as HairName)
  const i = named < 0 ? drawn : named
  return { ...hairTone(i), i, grey: isGrey(i) }
}
/** Facial hair: the hair colour, but never paler than the skin. */
export const beardC = beardOf
/** Skin and hair colours a preset must not touch. */
export const keepOf = (sk: SkinTone, ...hair: HairTone[]): string[] => [
  sk.b,
  sk.s,
  sk.d,
  sk.hi,
  ...hair.flatMap((t) => [t.b, t.s, t.hi]),
]

export const SHAPE_NAMES = ['circle', 'squircle', 'square', 'none'] as const
/** The tile `shape` asks for, or `fallback`. */
export const shapeOf = (shape: unknown, fallback: Shape = 'squircle'): Shape | 'none' =>
  shape === 'none' ? 'none' : (known(SHAPES, shape) ?? fallback)

/**
 * The drawing in its tile, as a finished render: `bg` fills the tile (none with `shape: 'none'`),
 * decimals are tidied, and `shape` joins the picks when it is not the default.
 */
export function framed(
  id: (name: string) => string,
  shape: Shape | 'none',
  bg: string,
  defs: string[],
  body: string,
  picks: Record<string, unknown>,
  keep?: string[],
  fallback: Shape = 'squircle',
): Rendered {
  const svg = tiled(
    bg ? `<rect width="100" height="100" fill="${bg}"/>` : '',
    body,
    defs,
    id,
    shape,
    null,
  )
  if (shape !== fallback) picks.shape = shape
  return { defs: tidy(defs.join('')), body: tidy(svg), picks, ...(keep ? { keep } : {}) }
}

/** `n` as a number from a list of numbers, so `count="4"` from an HTML attribute works too. */
export const numOr = (g: Rng, asked: unknown, list: readonly number[]): number =>
  drawOr(g, asked === '' || asked == null ? undefined : Number(asked), list)
