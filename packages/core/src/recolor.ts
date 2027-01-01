import { hexToOklch, oklchToHex } from './color.ts'
import type { PaletteName } from './parts/palette.ts'
import type { Rng } from './prng.ts'

/** Lightness, chroma and hue, in and out. */
type Recipe = (l: number, c: number, h: number) => [number, number, number]
const clamp = (v: number) => Math.min(1, Math.max(0, v))
/** Hues moved a share of 0.7 of the way to `to`, the short way round. */
const toward =
  (to: number): Recipe =>
  (l, c, h) => [l, c, to + (((h - to + 540) % 360) - 180) * (1 - 0.7)]

const RECIPES: Record<Exclude<PaletteName, 'vivid' | 'duo'>, Recipe> = {
  // Inks (dark) keep their lightness, so faces and lines keep their contrast.
  pastel: (l, c, h) => [l < 0.4 ? l : 0.8 + (l - 0.4) * 0.27, Math.min(c, 0.1) * 0.8, h],
  electric: (l, c, h) => [0.5 + l * 0.24, c * 1.7 + 0.05, h],
  muted: (l, c, h) => [l, c * 0.4, h],
  warm: toward(50),
  cool: toward(230),
  mono: (l, c) => [l, Math.min(c, 0.035), 262],
  gray: (l) => [l, 0, 0],
  bold: (l, c, h) => [0.5 + (l - 0.5) * 1.3, c * 1.35, h],
  inverted: (l, c, h) => [1.02 - l, c, h],
  // Terracotta, ochre, moss and sand: the wheel folds into hue 30 to 130.
  earth: (l, c, h) => [l, Math.min(c * 0.75, 0.11), 30 + (h / 360) * 100],
}

/** Two inks from the seed: every colour becomes a mix of them by its lightness. */
function duo(g: Rng): Recipe {
  const h1 = g.pick([18, 42, 205, 238, 268, 300, 335]) + g.float(-8, 8)
  const h2 = h1 + g.pick([150, 180, 200])
  // Ink and paper: lightness 0.3 and 0.93, chroma 0.11 and 0.06.
  return (l) => {
    const t = clamp((l - 0.2) / 0.72)
    const [a, b] = [Math.cos, Math.sin].map((f) => {
      const from = 0.11 * f((h1 * Math.PI) / 180)
      return from + (0.06 * f((h2 * Math.PI) / 180) - from) * t
    }) as [number, number]
    return [0.3 + (0.93 - 0.3) * t, Math.hypot(a, b), (Math.atan2(b, a) * 180) / Math.PI]
  }
}

// A hex colour value, never the `#id` of `url(#id)` or `href="#id"` (IDs always carry a `-`).
const HEX = /(?<![\w(#]|href=")#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![\w-])/g

/**
 * Maps every colour of a finished drawing through a preset. `keep` (skin and natural hair) stays as
 * drawn, except in `gray` and `duo`, which recolour the whole picture.
 */
export function recolor(
  svg: string,
  preset: PaletteName,
  g: Rng,
  keep: readonly string[] = [],
): string {
  if (preset === 'vivid') return svg
  const whole = preset === 'gray' || preset === 'duo'
  const recipe = preset === 'duo' ? duo(g) : RECIPES[preset as 'gray']
  // Each colour is worked out once; skin and hair start out as themselves.
  const seen: Record<string, string> = {}
  if (!whole) for (const k of keep) seen[k.toLowerCase()] = ''
  return svg.replace(HEX, (m) => {
    const key = m.toLowerCase()
    if (!(key in seen)) {
      const { l, c, h } = hexToOklch(key)
      // Whites, blacks and greys: hue presets leave their hue alone.
      const grey = c < 0.025
      const [L, K, H] =
        grey && preset === 'earth'
          ? [l, Math.min(c, 0.012), 70]
          : grey && /electric|warm|cool/.test(preset)
            ? [l, c, h]
            : recipe(l, c, h)
      seen[key] = oklchToHex({ l: clamp(L), c: K, h: ((H % 360) + 360) % 360 })
    }
    return seen[key] || m
  })
}
