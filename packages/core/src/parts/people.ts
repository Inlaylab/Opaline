import { lch } from '../styles/paint.ts'
import { circle, line } from './draw.ts'

/** Skin and hair tones of the 1.5 people styles. Their own draws, never tied to anything else. */
const SKIN = [
  [0.93, 0.035, 72],
  [0.85, 0.06, 64],
  [0.75, 0.085, 56],
  [0.63, 0.095, 48],
  [0.51, 0.085, 42],
  [0.39, 0.065, 36],
] as const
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

/** 0 black, 1 dark brown, 2 brown, 3 auburn, 4 blond, 5 grey, 6 white. */
const HAIRC = [
  [0.2, 0.015, 60],
  [0.29, 0.045, 50],
  [0.39, 0.07, 55],
  [0.47, 0.11, 40],
  [0.76, 0.09, 85],
  [0.66, 0.008, 250],
  [0.9, 0.006, 250],
] as const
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
