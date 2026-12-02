import type { Style } from '@inlaylab/opaline'
import { createAvatar } from '@inlaylab/opaline'
import { aura } from '@inlaylab/opaline/aura'
import { clay } from '@inlaylab/opaline/clay'
import { cosmos } from '@inlaylab/opaline/cosmos'
import { critters } from '@inlaylab/opaline/critters'
import { doodle } from '@inlaylab/opaline/doodle'
import { folk } from '@inlaylab/opaline/folk'
import { gradient } from '@inlaylab/opaline/gradient'
import { initials } from '@inlaylab/opaline/initials'
import { inkwell } from '@inlaylab/opaline/inkwell'
import { isometric } from '@inlaylab/opaline/isometric'
import { moji } from '@inlaylab/opaline/moji'
import { morph } from '@inlaylab/opaline/morph'
import { pip } from '@inlaylab/opaline/pip'
import { plush } from '@inlaylab/opaline/plush'
import { contour } from '@inlaylab/opaline/contour'

/** Every style by id, for pages that draw with the core directly (at build time or in the browser). */
export const STYLES: Record<string, Style<any>> = {
  gradient,
  morph,
  aura,
  clay,
  initials,
  plush,
  pip,
  critters,
  cosmos,
  folk,
  doodle,
  moji,
  inkwell,
  isometric,
  contour,
}

const PEOPLE = new Set(['folk', 'doodle', 'moji', 'inkwell'])
/** Styles that draw their own tile unless told `shape: 'none'`. */
const OWN_TILE = new Set([...PEOPLE, 'isometric'])

/** The people styles: their pages and cards use ink text. */
export const isPerson = (look: string) => PEOPLE.has(look)
/** On a colour tile a style stands without its own tile; Contour, always a tile, turns round. */
export const onTile = (look: string) =>
  OWN_TILE.has(look) ? { shape: 'none' } : look === 'contour' ? { shape: 'circle' } : {}
/** Among round and free shapes, a style with its own tile gets a circle. */
export const inCrowd = (look: string) =>
  OWN_TILE.has(look) || look === 'contour' ? { shape: 'circle' } : {}

/**
 * The hue the site's chrome takes for a seed. Most styles report their own; Moji and Inkwell colour
 * each part on its own, so they take the hue Gradient gives the same name.
 */
export function hueOf(json: Record<string, unknown>, seed: string): number {
  return typeof json.hue === 'number'
    ? json.hue
    : (createAvatar(gradient, { seed }).toJSON().hue as number)
}
