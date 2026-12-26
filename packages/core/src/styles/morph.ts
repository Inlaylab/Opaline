import { el } from '../svg.ts'
import { ALL_EXPRESSIONS } from '../parts/face.ts'
import { FINISHES } from '../parts/finish.ts'
import { BODY_COLOR_NAMES, PRESETS, type NativePalette } from '../parts/palette.ts'
import { ALL_FAMILIES } from '../parts/shape.ts'
import { SHAPES } from '../parts/tile.ts'
import { blobStyle, type BlobOptions } from './blob.ts'
import { lch } from './paint.ts'

export type MorphOptions = BlobOptions

/** Blob options shared by Morph and Gradient (`mood` is left out: it filters `expression`). */
export const BLOB_OPTIONS = {
  face: [true, false],
  expression: ALL_EXPRESSIONS,
  backdrop: ['none', 'tint'],
  finish: Object.keys(FINISHES),
  color: BODY_COLOR_NAMES,
  palette: PRESETS.characters,
  shape: Object.keys(SHAPES),
} as const
/** The seven palettes the blob styles draw themselves. */
export const BLOB_NATIVE: readonly NativePalette[] = [
  'vivid',
  'pastel',
  'electric',
  'muted',
  'warm',
  'cool',
  'mono',
]

const blob = blobStyle(
  'morph',
  (_ctx, d, b, color) => ({
    defs: '',
    body: el('path', { d, fill: color(lch(b.l, b.c, b.h)) }),
  }),
  undefined,
  { look: 'plain' },
)
/** Flat seeded blob with a face: plain dots and lines, no lights. */
export const morph = {
  ...blob,
  options: { family: ALL_FAMILIES, ...BLOB_OPTIONS },
  native: BLOB_NATIVE,
}
