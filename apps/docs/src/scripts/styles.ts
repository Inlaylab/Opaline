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
import { faces } from '@inlaylab/opaline/faces'
import { automata } from '@inlaylab/opaline/automata'
import { beasties } from '@inlaylab/opaline/beasties'
import { glass } from '@inlaylab/opaline/glass'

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
  faces,
  automata,
  beasties,
  glass,
}

const PEOPLE = new Set(['folk', 'doodle', 'moji', 'inkwell'])
/** Styles that draw their own tile unless told `shape: 'none'`. */
const OWN_TILE = new Set([...PEOPLE, 'isometric', 'automata', 'beasties'])
/** Styles that are always a tile (a map, a face, a monogram): on a colour tile they turn round. */
const ROUND = new Set(['contour', 'faces', 'glass'])

/** The people styles: their pages and cards use ink text. */
export const isPerson = (look: string) => PEOPLE.has(look)
/** On a colour tile a style stands without its own tile; Contour, Faces and Glass turn round. */
export const onTile = (look: string) =>
  OWN_TILE.has(look) ? { shape: 'none' } : ROUND.has(look) ? { shape: 'circle' } : {}
/** Among round and free shapes, a style with its own tile gets a circle. */
export const inCrowd = (look: string) =>
  OWN_TILE.has(look) || ROUND.has(look) ? { shape: 'circle' } : {}

/**
 * The hue the site's chrome takes for a seed. Most styles report their own; Moji and Inkwell colour
 * each part on its own, so they take the hue Gradient gives the same name.
 */
export function hueOf(json: Record<string, unknown>, seed: string): number {
  return typeof json.hue === 'number'
    ? json.hue
    : (createAvatar(gradient, { seed }).toJSON().hue as number)
}

/**
 * Where hero face `i` of `n` sits, in % of the crowd: slot 0 in the centre, the rest evenly on an
 * ellipse from -110°, large and small in turn. Fewer faces get larger ones.
 */
export function ringSpot(i: number, n: number): { x: number; y: number; w: number } {
  if (i === 0) return { x: 50, y: 50, w: 47 }
  const m = n - 1
  const a = ((-110 + ((i - 1) * 360) / m) * Math.PI) / 180
  const big = m <= 5 ? 22 : 16
  const r = (v: number) => Math.round(v * 10) / 10
  return { x: r(50 + 41 * Math.cos(a)), y: r(50 + 40 * Math.sin(a)), w: i % 2 ? big : big - 2 }
}
/** The same spot as inline custom properties. */
export const spotStyle = (i: number, n: number) => {
  const { x, y, w } = ringSpot(i, n)
  return `--x:${x}%;--y:${y}%;--w:${w}%`
}

/** A kind filter: shows only the picked kind's cards, gliding where the browser can. */
export function filterByKind(filter: HTMLElement, wall: HTMLElement): void {
  filter.addEventListener('change', (e) => {
    const kind = (e.target as HTMLInputElement).value
    const show = () => {
      for (const c of wall.querySelectorAll<HTMLElement>('[data-kind]'))
        c.hidden = !!kind && c.dataset.kind !== kind
    }
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      document.startViewTransition(show)
    else show()
  })
}
