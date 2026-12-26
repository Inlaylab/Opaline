import { contrast } from '../color.ts'
import type { Style } from '../create.ts'
import { drawOr, known } from '../parts/known.ts'
import {
  PALETTES,
  pickBase,
  PRESETS,
  type NativePalette,
  type PaletteName,
} from '../parts/palette.ts'
import { rim, SHAPES, tile, type Shape } from '../parts/tile.ts'
import { el, escapeXml } from '../svg.ts'
import { colorVars, lch, sheen } from './paint.ts'

export type InitialsBackdrop = 'sheen' | 'split' | 'band'
export type InitialsOptions = {
  /** The tile behind the letters: the opaline sheen, two diagonal tones, or a soft band. */
  backdrop?: InitialsBackdrop
  palette?: PaletteName
  shape?: Shape
  /** Letters to show instead of the ones taken from the seed. Up to 3 characters, used as given. */
  text?: string
}

const WORDS = /[\s._+-]+/
const STARTS_WITH_LETTER = /^[\p{L}\p{N}]/u
export const FONT = 'system-ui,-apple-system,Segoe UI,Roboto,sans-serif'

/**
 * The letters an initials avatar shows. `text` wins when it has any; otherwise the first letter
 * of the first and last word of the seed (the part before `@` for an email). Code points, not
 * graphemes: grapheme rules follow each engine's Unicode tables, so they could differ by browser.
 */
export function letters(seed: string, text?: string): string {
  const own = typeof text === 'string' ? text.trim() : ''
  if (own) return Array.from(own).slice(0, 3).join('')
  const at = seed.lastIndexOf('@')
  const words = (at > 0 ? seed.slice(0, at) : seed)
    .split(WORDS)
    .filter((w) => STARTS_WITH_LETTER.test(w))
  if (!words.length) return ''
  const first = Array.from(words[0]!)[0]!
  const last = words.length > 1 ? Array.from(words[words.length - 1]!)[0]! : ''
  return (first + last).toUpperCase()
}

export const INITIALS_BACKDROPS: readonly InitialsBackdrop[] = ['sheen', 'split', 'band']

/**
 * The letter color: a deep shade of the tile's own hue, stepped darker until it clears WCAG AA
 * (4.5:1) against every tone under the letters. Every built-in palette gets dark letters; white
 * only wins on a tile dark enough for it.
 */
export function ink(tones: readonly string[], h: number): string {
  const worst = (c: string) => Math.min(...tones.map((t) => contrast(t, c)))
  let dark = ''
  for (const l of [0.32, 0.27, 0.22, 0.17]) {
    dark = lch(l, 0.06, h)
    if (worst(dark) >= 4.5) break
  }
  return worst(dark) >= worst('#fff') ? dark : '#fff'
}

/** Initials on a seeded tile with the opaline sheen. */
export const initials: Style<InitialsOptions> = {
  name: 'initials',
  defaults: { palette: 'vivid', shape: 'circle' },
  options: { backdrop: INITIALS_BACKDROPS, palette: PRESETS.glow, shape: Object.keys(SHAPES) },
  native: Object.keys(PALETTES) as NativePalette[],
  render({ rng, id, seed }, opts) {
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    const shape = known(SHAPES, opts.shape) ?? 'circle'
    const b = pickBase(rng, palette)
    // Its own fork, so the 1.x sheen tile keeps every draw.
    const backdrop = drawOr(rng.fork('initials'), opts.backdrop, INITIALS_BACKDROPS)
    const text = letters(seed, opts.text)
    const d = tile(shape)
    const color = colorVars()
    // --avatar-c1 is always the body hue, so it is named first.
    const c1 = color(lch(b.l, b.c, b.h))
    const base = lch(b.l, b.c, b.h)
    // The second tone under the letters, for the split and the band.
    const other =
      backdrop === 'split'
        ? lch(b.l - 0.07, b.c * 1.05, b.h + 12)
        : backdrop === 'band'
          ? lch(Math.min(b.l + 0.07, 0.95), b.c * 0.8, b.h - 24)
          : base
    const ground =
      backdrop === 'split'
        ? el('path', { d, fill: c1 }) +
          `<g clip-path="url(#${id('c')})">${el('path', { d: 'M100 0V100H0Z', fill: color(other) })}</g>`
        : backdrop === 'band'
          ? el('path', { d, fill: c1 }) + el('path', { d, fill: `url(#${id('g')})` })
          : el('path', { d, fill: c1 }) + el('path', { d, fill: `url(#${id('s')})` })
    const defs =
      backdrop === 'split'
        ? el('clipPath', { id: id('c') }, el('path', { d }))
        : backdrop === 'band'
          ? el(
              'linearGradient',
              { id: id('g'), x1: 0, y1: 0, x2: 0, y2: 1 },
              el('stop', { offset: 0, 'stop-color': other }) +
                el('stop', { offset: 1, 'stop-color': other, 'stop-opacity': 0 }),
            )
          : sheen(id('s'))
    const body =
      ground +
      rim(shape) +
      (text
        ? el(
            'text',
            {
              x: 50,
              y: 50,
              dy: '0.35em',
              'text-anchor': 'middle',
              'font-family': FONT,
              'font-size': Array.from(text).length > 2 ? 30 : 40,
              'font-weight': 600,
              fill: `var(--avatar-fg, ${ink([base, other], b.h)})`,
            },
            escapeXml(text),
          )
        : '')
    return { defs, body, picks: { palette, hue: Math.round(b.h), backdrop, shape, text } }
  },
}
