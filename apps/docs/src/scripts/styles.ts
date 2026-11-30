import type { Style } from '@inlaylab/opaline'
import { aura } from '@inlaylab/opaline/aura'
import { clay } from '@inlaylab/opaline/clay'
import { cosmos } from '@inlaylab/opaline/cosmos'
import { critters } from '@inlaylab/opaline/critters'
import { doodle } from '@inlaylab/opaline/doodle'
import { folk } from '@inlaylab/opaline/folk'
import { gradient } from '@inlaylab/opaline/gradient'
import { initials } from '@inlaylab/opaline/initials'
import { morph } from '@inlaylab/opaline/morph'
import { pip } from '@inlaylab/opaline/pip'
import { plush } from '@inlaylab/opaline/plush'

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
}

/** Folk and Doodle sit on a square tile by default; the site drops or rounds it. */
export const isPerson = (look: string) => look === 'folk' || look === 'doodle'
/** On a colour tile a person stands without their own square. */
export const onTile = (look: string) => (isPerson(look) ? { shape: 'none' } : {})
/** Among round and free shapes, a person gets a circle. */
export const inCrowd = (look: string) => (isPerson(look) ? { shape: 'circle' } : {})
