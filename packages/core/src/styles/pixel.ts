import type { Rendered, Style } from '../create.ts'
import { framed, HAIR_NAMES, keepOf, shapeOf, SHAPE_NAMES, SKIN_OPTION } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'
import {
  PX_BEARDS,
  PX_EXTRAS,
  PX_GLASSES,
  PIXEL_CUTS,
  PX_MOUTHS,
  PX_OUTFITS,
  PX_VARIANTS,
  pxRects,
  pxSprite,
  type SpriteOptions,
} from '../parts/sprite.ts'

export type {
  PxBeard as PixelBeard,
  PxExtra as PixelExtra,
  PxGlasses as PixelGlasses,
  PxMouth as PixelMouth,
  PxOutfit as PixelOutfit,
  PxVariant as PixelVariant,
} from '../parts/sprite.ts'
export type PixelHair = (typeof PIXEL_CUTS)[number]
export type PixelOptions = Omit<SpriteOptions, 'hair'> & {
  hair?: PixelHair
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const PIXEL_HAIR: readonly PixelHair[] = PIXEL_CUTS
export const PIXEL_OUTFIT = PX_OUTFITS
export const PIXEL_MOUTH = PX_MOUTHS
export const PIXEL_GLASSES = PX_GLASSES
export const PIXEL_BEARD = PX_BEARDS
export const PIXEL_EXTRA = PX_EXTRAS
/** `8bit` drops to a 4-tone palette: no shades, highlights or blush. */
export const PIXEL_VARIANT = PX_VARIANTS

/** A 16×16 sprite, one colour per cell, hard edges. */
export const pixel: Style<PixelOptions> = {
  name: 'pixel',
  defaults: { shape: 'squircle' },
  options: {
    hair: PIXEL_HAIR,
    outfit: PIXEL_OUTFIT,
    mouth: PIXEL_MOUTH,
    glasses: PIXEL_GLASSES,
    beard: PIXEL_BEARD,
    extra: PIXEL_EXTRA,
    variant: PIXEL_VARIANT,
    skin: SKIN_OPTION,
    haircolor: HAIR_NAMES,
    palette: PRESETS.people,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    const { G, C, sk, t, lo, picks } = pxSprite(rng, opts, PIXEL_HAIR)
    return framed(
      id,
      shapeOf(opts.shape),
      C.bg!,
      [],
      `<g shape-rendering="crispEdges">${pxRects(G, C, 0, 0, 6.25)}</g>`,
      { ...picks, variant: lo ? '8bit' : '16bit' },
      [...keepOf(sk, t), C.bd!],
    )
  },
}
