import { hexToOklch, oklchToHex, type Oklch } from './color.ts'
import type { PaletteName } from './parts/palette.ts'
import type { Rng } from './prng.ts'

type Recipe = (c: Oklch) => Oklch
const clamp = (v: number) => Math.min(1, Math.max(0, v))
/** Hue `h` moved a share `k` of the way to `to`, the short way round. */
const toward = (h: number, to: number, k: number) => to + (((h - to + 540) % 360) - 180) * (1 - k)
/** Whites, blacks and greys: hue presets leave their hue alone. */
const NEUTRAL = 0.025

const RECIPES: Record<Exclude<PaletteName, 'vivid' | 'duo'>, Recipe> = {
  // Inks (dark) keep their lightness, so faces and lines keep their contrast.
  pastel: (c) => ({
    l: c.l < 0.4 ? c.l : 0.8 + (c.l - 0.4) * 0.27,
    c: Math.min(c.c, 0.1) * 0.8,
    h: c.h,
  }),
  electric: (c) => (c.c < NEUTRAL ? c : { l: 0.5 + c.l * 0.24, c: c.c * 1.7 + 0.05, h: c.h }),
  muted: (c) => ({ ...c, c: c.c * 0.4 }),
  warm: (c) => (c.c < NEUTRAL ? c : { ...c, h: toward(c.h, 50, 0.7) }),
  cool: (c) => (c.c < NEUTRAL ? c : { ...c, h: toward(c.h, 230, 0.7) }),
  mono: (c) => ({ l: c.l, c: Math.min(c.c, 0.035), h: 262 }),
  gray: (c) => ({ l: c.l, c: 0, h: 0 }),
  bold: (c) => ({ l: clamp(0.5 + (c.l - 0.5) * 1.3), c: c.c * 1.35, h: c.h }),
  inverted: (c) => ({ l: clamp(1.02 - c.l), c: c.c, h: c.h }),
  // Terracotta, ochre, moss and sand: the wheel folds into hue 30 to 130.
  earth: (c) =>
    c.c < NEUTRAL
      ? { l: c.l, c: Math.min(c.c, 0.012), h: 70 }
      : { l: c.l, c: Math.min(c.c * 0.75, 0.11), h: 30 + (c.h / 360) * 100 },
}

/** Two inks from the seed: every colour becomes a mix of them by its lightness. */
function duo(g: Rng): Recipe {
  const h1 = g.pick([18, 42, 205, 238, 268, 300, 335]) + g.float(-8, 8)
  const h2 = h1 + g.pick([150, 180, 200])
  const ink = { l: 0.3, c: 0.11, h: h1 }
  const paper = { l: 0.93, c: 0.06, h: h2 }
  const ab = (o: Oklch) => [
    o.c * Math.cos((o.h * Math.PI) / 180),
    o.c * Math.sin((o.h * Math.PI) / 180),
  ]
  const [a1, b1] = ab(ink)
  const [a2, b2] = ab(paper)
  return (c) => {
    const t = clamp((c.l - 0.2) / 0.72)
    const a = a1! + (a2! - a1!) * t
    const b = b1! + (b2! - b1!) * t
    return {
      l: ink.l + (paper.l - ink.l) * t,
      c: Math.hypot(a, b),
      h: (Math.atan2(b, a) * 180) / Math.PI,
    }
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
  const recipe = preset === 'duo' ? duo(g) : RECIPES[preset]
  const whole = preset === 'gray' || preset === 'duo'
  const kept = new Set(whole ? [] : keep.map((k) => k.toLowerCase()))
  const seen = new Map<string, string>()
  return svg.replace(HEX, (m) => {
    const k = m.toLowerCase()
    if (kept.has(k)) return m
    let out = seen.get(k)
    if (out === undefined) {
      const c = recipe(hexToOklch(k))
      out = oklchToHex({ l: clamp(c.l), c: Math.max(0, c.c), h: ((c.h % 360) + 360) % 360 })
      seen.set(k, out)
    }
    return out
  })
}
