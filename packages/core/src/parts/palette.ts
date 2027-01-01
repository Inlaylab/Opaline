import type { Rng } from '../prng.ts'

/** The seven palettes some styles draw natively; every style can also take them through `recolor`. */
export type NativePalette = 'vivid' | 'pastel' | 'electric' | 'muted' | 'warm' | 'cool' | 'mono'
/** A colour preset. The 2.0 additions exist only as a pass over the finished drawing. */
export type PaletteName = NativePalette | 'gray' | 'bold' | 'inverted' | 'earth' | 'duo'
export const PALETTE_NAMES: readonly PaletteName[] = [
  'vivid',
  'pastel',
  'electric',
  'muted',
  'warm',
  'cool',
  'mono',
  'gray',
  'bold',
  'inverted',
  'earth',
  'duo',
]
export type Palette = { l: number; c: number; hues: readonly number[] }

const ANCHORS = [18, 42, 70, 145, 172, 205, 238, 268, 300, 335]

/** OKLCH lightness and chroma per palette, so every hue in one palette reads equally light. */
export const PALETTES: Record<NativePalette, Palette> = {
  vivid: { l: 0.74, c: 0.16, hues: ANCHORS },
  pastel: { l: 0.87, c: 0.08, hues: ANCHORS },
  electric: { l: 0.7, c: 0.25, hues: [0, 30, 140, 190, 255, 290, 320] },
  muted: { l: 0.7, c: 0.055, hues: ANCHORS },
  warm: { l: 0.76, c: 0.15, hues: [15, 30, 48, 65, 85] },
  cool: { l: 0.72, c: 0.13, hues: [165, 190, 215, 240, 265, 285] },
  mono: { l: 0.66, c: 0.035, hues: [262] },
}

/** The ten anchor hues by name, for styles that let you set the body colour. */
export const BODY_COLORS = {
  coral: 18,
  orange: 42,
  gold: 70,
  green: 145,
  teal: 172,
  sky: 205,
  blue: 238,
  periwinkle: 268,
  purple: 300,
  pink: 335,
} as const
export type BodyColor = keyof typeof BODY_COLORS
export const BODY_COLOR_NAMES = /* @__PURE__ */ Object.keys(BODY_COLORS) as readonly BodyColor[]

/** The body colour: a set `color` names the hue, the palette keeps its lightness and chroma. */
export function pickBase(
  rng: Rng,
  palette: NativePalette,
  color?: unknown,
): { h: number; l: number; c: number } {
  const p = PALETTES[palette]
  const g = rng.fork('color')
  const drawn = g.pick(p.hues) + g.float(-9, 9)
  const h = BODY_COLOR_NAMES.includes(color as BodyColor) ? BODY_COLORS[color as BodyColor] : drawn
  return { h: (h + 360) % 360, l: p.l + g.float(-0.03, 0.03), c: p.c }
}

/** Which presets suit which kind of style (see PLAN-2.0.0: people keep skin, scenes keep their world). */
export const PRESETS = {
  /** Skin and natural hair keep their colours; `inverted`, `electric`, `mono` and `duo` fight skin. */
  people: ['vivid', 'pastel', 'muted', 'warm', 'cool', 'bold', 'earth', 'gray'],
  /** `inverted` and `duo` hide the face; `gray` drains them (art review). */
  characters: ['vivid', 'pastel', 'electric', 'muted', 'warm', 'cool', 'mono', 'bold', 'earth'],
  /** Line, print and abstract styles with no skin: everything but `gray`, which flattens them. */
  all: /* @__PURE__ */ PALETTE_NAMES.filter((p) => p !== 'gray'),
  /** Soft glows turn to mud on `inverted` and `gray`. */
  glow: /* @__PURE__ */ PALETTE_NAMES.filter((p) => p !== 'inverted' && p !== 'gray'),
  /** Styles whose own colours are the point. */
  scene: ['vivid', 'gray', 'muted', 'bold'],
} as const satisfies Record<string, readonly PaletteName[]>
