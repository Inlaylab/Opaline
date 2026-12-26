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
import { el } from '../svg.ts'
import { colorVars, lch, sheen, spot } from './paint.ts'

export type AuraForm = 'orb' | 'horizon' | 'twin' | 'aurora' | 'foil'
export type AuraOptions = {
  /** The composition: soft spots, a low sun, two glows, two ribbons of light or holographic foil. */
  form?: AuraForm
  palette?: PaletteName
  shape?: Shape
}
export const AURA_FORMS: readonly AuraForm[] = ['orb', 'horizon', 'twin', 'aurora', 'foil']

/** Faceless milky-glass orb: soft colour light, the sheen and a faint rim. */
export const aura: Style<AuraOptions> = {
  name: 'aura',
  defaults: { palette: 'vivid', shape: 'circle' },
  options: { form: AURA_FORMS, palette: PRESETS.glow, shape: Object.keys(SHAPES) },
  native: Object.keys(PALETTES) as NativePalette[],
  render({ rng, id }, opts) {
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    const shape = known(SHAPES, opts.shape) ?? 'circle'
    const b = pickBase(rng, palette)
    const g = rng.fork('aura')
    // Its own fork, so the 1.x orb keeps every draw.
    const form = drawOr(rng.fork('aura-form'), opts.form, AURA_FORMS)
    const color = colorVars()
    const d = tile(shape)
    const side = g.next() < 0.5 ? 1 : -1
    const hues = [
      b.h + side * g.float(45, 95),
      b.h - side * g.float(25, 60),
      b.h + 180 + g.float(-30, 30),
    ]
    const hexes: string[] = []
    const at: [number, number, number][] = []
    for (const h of hues) {
      hexes.push(lch(b.l + g.float(-0.06, 0.08), b.c * g.float(0.9, 1.15), h))
      at.push([g.float(0.1, 0.9), g.float(0.1, 0.9), g.float(0.45, 0.75)])
    }
    const fill = (n: string) => el('path', { d, fill: `url(#${id(n)})` })
    const stops = (s: [number, string, number][]) =>
      s
        .map(([offset, hex, o]) =>
          el('stop', { offset, 'stop-color': color(hex), ...(o < 1 ? { 'stop-opacity': o } : {}) }),
        )
        .join('')
    // --avatar-c1 is always the body.
    const base = color(lch(b.l, b.c, b.h))
    /** One of the three hues, lighter by `dl` and with chroma scaled by `k`. */
    const tone = (i: number, dl: number, k = 1) => lch(Math.min(0.97, b.l + dl), b.c * k, hues[i]!)
    let defs = ''
    let layers = ''
    if (form === 'orb') {
      defs = hexes.map((hex, i) => spot(id('b' + i), color(hex), hex, ...at[i]!)).join('')
      layers = ['b0', 'b1', 'b2'].map(fill).join('')
    } else if (form === 'horizon') {
      // A sky that fades down into a low sun.
      defs =
        el(
          'linearGradient',
          { id: id('h'), x1: 0, y1: 0, x2: 0, y2: 1 },
          el('stop', { offset: 0, 'stop-color': color(hexes[2]!) }) +
            el('stop', { offset: 1, 'stop-color': hexes[2]!, 'stop-opacity': 0 }),
        ) + spot(id('b0'), color(hexes[0]!), hexes[0]!, 0.3 + at[0]![0]! * 0.4, 0.72, 0.42)
      layers = fill('h') + fill('b0')
    } else if (form === 'aurora') {
      // Aurora: two ribbons of light crossing a deeper sky, each a soft arc with a light core.
      // An arc is a ring of a radial gradient centred far below the tile, so both edges stay soft.
      defs = el(
        'linearGradient',
        { id: id('k'), x1: 0, y1: 0, x2: 0, y2: 1 },
        stops([
          [0, lch(Math.max(0.3, b.l - 0.14), b.c * 0.9, b.h + side * 20), 0.75],
          [0.9, lch(b.l, b.c, b.h), 0],
        ]),
      )
      layers = fill('k')
      for (let i = 0; i < 2; i++) {
        const y = (i ? 62 : 42) + g.float(-5, 5)
        const cx = 50 + (i ? -side : side) * g.float(25, 55)
        const cy = y + g.float(85, 120)
        const r = Math.hypot(cx - 50, cy - y)
        const R = r + 30
        const u = (x: number) => (r + x) / R
        const glow = tone(i, 0.1, 1.05)
        defs += el(
          'radialGradient',
          { id: id('a' + i), gradientUnits: 'userSpaceOnUse', cx, cy, r: R },
          stops([
            [u(-12), glow, 0],
            [u(-3), glow, 0.75],
            [u(0), tone(i, 0.17, 0.75), 1],
            [u(3), glow, 0.75],
            [u(18), glow, 0],
          ]),
        )
        layers += fill('a' + i)
      }
    } else if (form === 'foil') {
      // Holographic foil: a soft prism across the tile, a second film of colour crossing it, one glint.
      const pale = lch(0.95, b.c * 0.4, b.h + side * 40)
      const ax = side > 0 ? 0 : 1
      const diag = { x1: ax, y1: 0, x2: 1 - ax, y2: 1 }
      const at0 = (g.next() < 0.5 ? 0.22 : 0.62) + at[0]![0]! * 0.08
      defs =
        el(
          'linearGradient',
          { id: id('p'), ...diag },
          stops([
            [0.05, hexes[0]!, 1],
            [0.35, pale, 1],
            [0.62, hexes[1]!, 1],
            [0.95, hexes[2]!, 1],
          ]),
        ) +
        el(
          'linearGradient',
          { id: id('q'), x1: 1 - ax, y1: 0, x2: ax, y2: 1 },
          stops([
            [0, hexes[2]!, 0.6],
            [0.5, hexes[2]!, 0],
            [0.5, hexes[0]!, 0],
            [1, hexes[0]!, 0.6],
          ]),
        ) +
        el(
          'linearGradient',
          { id: id('w'), ...diag },
          [
            [at0 - 0.1, 0],
            [at0 - 0.02, 0.4],
            [at0, 0.6],
            [at0 + 0.02, 0.4],
            [at0 + 0.08, 0],
            [at0 + 0.12, 0],
            [at0 + 0.15, 0.3],
            [at0 + 0.18, 0],
          ]
            .map(([offset, o]) => el('stop', { offset, 'stop-color': '#fff', 'stop-opacity': o }))
            .join(''),
        )
      layers = fill('p') + fill('q') + fill('w')
    } else {
      // Two glows leaning into each other.
      defs =
        spot(id('b0'), color(hexes[0]!), hexes[0]!, 0.3, 0.36 + at[0]![1]! * 0.1, 0.5) +
        spot(id('b1'), color(hexes[1]!), hexes[1]!, 0.7, 0.58 + at[1]![1]! * 0.1, 0.5)
      layers = fill('b0') + fill('b1')
    }
    const body = el('path', { d, fill: base }) + layers + fill('s') + rim(shape)
    return {
      defs: defs + sheen(id('s')),
      body,
      picks: { palette, hue: Math.round(b.h), form, shape },
    }
  },
}
