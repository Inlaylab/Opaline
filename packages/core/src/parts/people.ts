import type { Rng } from '../prng.ts'
import { lch } from '../styles/paint.ts'
import { circle, line } from './draw.ts'

/**
 * Skin and hair tones of the people styles. Skin is its own draw, never tied to anything else. 2.0
 * appends tones 6 to 9, so `skin: 3` keeps its meaning; they sit between the first six in lightness.
 */
const SKIN = [
  [0.93, 0.035, 72],
  [0.85, 0.06, 64],
  [0.75, 0.085, 56],
  [0.63, 0.095, 48],
  [0.51, 0.085, 42],
  [0.39, 0.065, 36],
  [0.89, 0.045, 80],
  [0.7, 0.075, 74],
  [0.57, 0.09, 45],
  [0.32, 0.055, 34],
] as const
/** The `skin` option's name for each tone, by index. */
export const SKIN_NAMES = [
  'porcelain',
  'cream',
  'sand',
  'almond',
  'chestnut',
  'cocoa',
  'ivory',
  'honey',
  'caramel',
  'mocha',
] as const
export type SkinName = (typeof SKIN_NAMES)[number]
/** The skin names from lightest to darkest, as the option lists them. */
export const SKIN_OPTION: readonly SkinName[] = [0, 6, 1, 2, 7, 3, 8, 4, 5, 9].map(
  (i) => SKIN_NAMES[i]!,
)
/** Lightness, chroma and hue of each skin tone. */
export const SKIN_LCH: readonly (readonly [number, number, number])[] = SKIN
/** The seed's skin tone index, from its own fork. */
export const drawSkin = (rng: Rng): number => rng.fork('skin').int(0, SKIN.length - 1)
export type SkinTone = { b: string; s: string; d: string; hi: string; l: number }
/** Base, shade, deep, highlight and lightness of skin tone `i` (0–5). */
export function skinTone(i: number): SkinTone {
  const [l, c, h] = SKIN[i]!
  return {
    b: lch(l, c, h),
    s: lch(l - 0.075, c * 1.08, h - 5),
    d: lch(l - 0.17, c, h - 8),
    hi: lch(Math.min(0.97, l + 0.05), c * 0.8, h + 4),
    l,
  }
}

/**
 * 0 black, 1 dark brown, 2 brown, 3 auburn, 4 blond, 5 grey, 6 white, then (2.0) 7 copper, 8 light
 * brown, 9 strawberry blond, 10 platinum, 11 blue-black.
 */
const HAIRC = [
  [0.2, 0.015, 60],
  [0.29, 0.045, 50],
  [0.39, 0.07, 55],
  [0.47, 0.11, 40],
  [0.76, 0.09, 85],
  [0.66, 0.008, 250],
  [0.9, 0.006, 250],
  [0.58, 0.13, 45],
  [0.52, 0.065, 62],
  [0.74, 0.1, 62],
  [0.88, 0.035, 95],
  [0.24, 0.03, 265],
] as const
/** The `haircolor` option's name for each natural hair tone, by index. */
export const HAIR_NAMES = [
  'black',
  'darkbrown',
  'brown',
  'auburn',
  'blond',
  'grey',
  'white',
  'copper',
  'lightbrown',
  'strawberry',
  'platinum',
  'blueblack',
] as const
export type HairName = (typeof HAIR_NAMES)[number]
/** The seeded mix: dark tones most often, grey and white least. */
export const HAIR_DRAW: readonly number[] = [0, 0, 1, 1, 1, 2, 2, 8, 3, 7, 4, 4, 9, 10, 11, 5, 6]
/** Grey and white hair never come with a seeded beard. */
export const isGrey = (i: number): boolean => i === 5 || i === 6
export type HairTone = { b: string; s: string; hi: string; l: number; c: number; h: number }
export function hairTone(i: number): HairTone {
  const [l, c, h] = HAIRC[i]!
  return {
    b: lch(l, c, h),
    s: lch(l - 0.09, c, h - 4),
    hi: lch(Math.min(0.95, l + 0.17), c * 0.8, h + 5),
    l,
    c,
    h,
  }
}

/** Facial hair: the hair colour, but never paler than the skin around the mouth. */
export const beardOf = (ht: HairTone, sk: SkinTone): string =>
  lch(Math.min(ht.l, sk.l - 0.2), ht.c + 0.01, ht.h)

/** Round glasses: lenses at `xs`, bridge and arms. */
export function roundGlasses(
  xs: [number, number],
  y: number,
  r: number,
  color: string,
  w: number,
): string {
  const lenses = xs
    .map((x) => circle(x, y, r, '#fff', `fill-opacity=".14" stroke="${color}" stroke-width="${w}"`))
    .join('')
  const m = (xs[0] + xs[1]) / 2
  const gap = (xs[1] - xs[0]) / 2 - r
  return (
    lenses +
    line(`M${m - gap} ${y - 0.6}Q${m} ${y - 2} ${m + gap} ${y - 0.6}`, color, w) +
    line(
      `M${xs[0] - r * 1.1} ${y - 0.8}L${xs[0] - r * 1.1 - 4} ${y - 1.6}M${xs[1] + r * 1.1} ${y - 0.8}L${xs[1] + r * 1.1 + 4} ${y - 1.6}`,
      color,
      w,
    )
  )
}
