import type { Rendered, Style } from '../create.ts'
import { contours } from '../parts/contour.ts'
import { line, path } from '../parts/draw.ts'
import { known } from '../parts/known.ts'
import {
  PALETTES,
  pickBase,
  PALETTE_NAMES,
  type NativePalette,
  type PaletteName,
} from '../parts/palette.ts'
import { tiled } from '../parts/persona.ts'
import { SHAPES, type Shape } from '../parts/tile.ts'
import { lch } from './paint.ts'

export type Terrain = 'layers' | 'island' | 'lakes' | 'thermal' | 'lines' | 'dunes' | 'night'
export type ContourOptions = {
  /** How the land is drawn. Unset: drawn from the seed. */
  terrain?: Terrain
  palette?: PaletteName
  /** The tile. Default `square`. */
  shape?: Shape
}
export const TERRAINS: Record<Terrain, true> = {
  layers: true,
  island: true,
  lakes: true,
  thermal: true,
  lines: true,
  dunes: true,
  night: true,
}
const NAMES = Object.keys(TERRAINS) as Terrain[]
const GRID = 20

const r1 = (v: number) => Math.round(v * 10) / 10
/** A smooth path through every other point of a contour. */
function smooth(line: number[]): string {
  const last = line.length - 2
  const closed = line[0] === line[last] && line[1] === line[last + 1]
  const pts: [number, number][] = []
  for (let i = 0; i <= last; i += 4) pts.push([line[i]!, line[i + 1]!])
  if (!closed && last % 4) pts.push([line[last]!, line[last + 1]!])
  if (closed && last % 4 === 0) pts.pop()
  const mid = (a: [number, number], b: [number, number]) =>
    `${r1((a[0] + b[0]) / 2)} ${r1((a[1] + b[1]) / 2)}`
  const at = (p: [number, number]) => `${r1(p[0])} ${r1(p[1])}`
  const end = pts.at(-1)!
  if (closed)
    return (
      pts.reduce(
        (d, p, i) => `${d}Q${at(p)} ${mid(p, pts[(i + 1) % pts.length]!)}`,
        `M${mid(end, pts[0]!)}`,
      ) + 'Z'
    )
  let d = `M${at(pts[0]!)}`
  for (let i = 1; i < pts.length - 1; i++) d += `Q${at(pts[i]!)} ${mid(pts[i]!, pts[i + 1]!)}`
  return `${d}L${at(end)}`
}

/** Contour lines of a landscape the seed builds. No face. */
export const contour: Style<ContourOptions> = {
  name: 'contour',
  defaults: { palette: 'vivid', shape: 'square' },
  options: { terrain: NAMES, palette: PALETTE_NAMES, shape: Object.keys(SHAPES) },
  native: Object.keys(PALETTES) as NativePalette[],
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    const base = pickBase(rng, palette)
    const h = base.h
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('contour')
    const drawn = g.pick(NAMES)
    const turn = g.pick([-70, -45, 50, 80, 120])
    const cool = g.pick([165, 205, 250, 285])
    const hills = Array.from({ length: g.int(5, 7) }, (_, i) => [
      g.float(0.12, 0.88),
      g.float(0.12, 0.88),
      g.float(0.09, 0.19),
      i % 3 === 1 ? -g.float(0.5, 0.8) : g.float(0.6, 1),
    ]) as [number, number, number, number][]
    const wx = g.float(0, 6)
    const wy = g.float(0, 6)
    const freq = g.float(3, 6)
    const terrain = known(TERRAINS, opts.terrain) ?? drawn
    const isle = terrain === 'island' || terrain === 'layers'
    // Filled land runs to a cool top: red layers look medical.
    // `warm` and `cool` keep to their own side of the wheel, whatever the seed turns to.
    const temper = palette === 'warm' || palette === 'cool'
    const h2 =
      isle && palette !== 'warm'
        ? h + (((((cool - h) % 360) + 540) % 360) - 180)
        : isle
          ? 60
          : h + (temper ? turn * 0.35 : turn)
    const sea = palette === 'cool' ? 215 : h2 + 150
    // Chroma follows the palette; 0.16 is vivid's.
    const k = PALETTES[palette].c / 0.16
    const col = (l: number, c: number, hue: number) => lch(l, c * k, hue)

    const N = GRID + 1
    const field = new Float64Array(N * N)
    // Filled bands need closed contours, or open ones get shut by a straight chord: the grid
    // reaches one cell past the frame, and that rim is set to the lowest height.
    const closed = terrain === 'dunes' || terrain === 'thermal'
    const span = closed ? GRID - 2 : GRID
    const from = closed ? 1 : 0
    let min = Infinity
    let max = -Infinity
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const x0 = (i - from) / span
        const y0 = (j - from) / span
        const x = x0 + 0.09 * Math.sin(y0 * freq * 1.7 + wx)
        const y = y0 + 0.09 * Math.sin(x0 * freq * 1.5 + wy)
        let v =
          0.24 * Math.sin(x * freq * 1.5 + wx + y * 4) + 0.2 * Math.cos(y * freq * 1.6 + wy - x * 3)
        for (const [a, b, s, w] of hills)
          v += w * Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * s * s))
        if (isle) v = (v * 0.75 + 0.85) * (1 - (Math.hypot(x0 - 0.5, y0 - 0.5) * 2) ** 3) - 0.22
        // Engines differ in the last digit of sin and exp; rounding first keeps every contour the same.
        v = Math.round(v * 1e6) / 1e6
        field[j * N + i] = v
        if (v < min) min = v
        if (v > max) max = v
      }

    if (closed)
      for (let j = 0; j < N; j++)
        for (let i = 0; i < N; i++) if (!i || !j || i === GRID || j === GRID) field[j * N + i] = min

    const count = isle ? 7 : 9
    const lo = isle ? 0.02 : min + (max - min) * 0.06
    const hi = max - (max - min) * 0.05
    const ground = {
      layers: col(0.96, 0.025, h),
      island: col(0.86, 0.06, sea),
      lakes: col(0.74, 0.09, cool),
      thermal: col(0.84, 0.12, temper ? h - 40 : h - 30),
      lines: col(0.97, 0.018, h),
      dunes: col(0.93, 0.045, 85),
      night: col(0.22, 0.05, temper ? h : h + 200),
    }[terrain]
    let out = ''
    let levels = 0
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1)
      const d = contours(field, GRID, lo + (hi - lo) * (i / count))
        .filter((c) => c.length > 8)
        .map(smooth)
        .join('')
      if (!d) continue
      levels++
      const hue = h + (h2 - h) * t
      if (terrain === 'layers')
        out +=
          path(
            d,
            col(0.3, 0.06, h),
            'fill-rule="evenodd" opacity=".16" transform="translate(.7 1.3)"',
          ) + path(d, col(0.88 - 0.46 * t, 0.07 + 0.09 * t, hue), 'fill-rule="evenodd"')
      else if (terrain === 'thermal')
        // Every band its own hue, kept light so no band reads as blood red.
        out += path(
          d,
          col(0.82 - 0.14 * t, 0.14, temper ? h - 40 + 80 * t : h + 260 * t),
          'fill-rule="evenodd" stroke="#fff" stroke-width=".7" stroke-opacity=".8"',
        )
      else if (terrain === 'lines')
        // A survey map: thin lines, every fourth one heavier.
        out += line(d, col(0.42, 0.1, hue), i % 4 === 0 ? 1.5 : 0.8)
      else if (terrain === 'dunes')
        // Sand ridges: a cast shadow, then pale sand deepening to amber, each crest lit.
        out +=
          path(
            d,
            col(0.4, 0.08, 45),
            'fill-rule="evenodd" opacity=".2" transform="translate(1.2 1.6)"',
          ) +
          path(
            d,
            col(0.88 - 0.34 * t, 0.07 + 0.08 * t, 82 - 36 * t),
            `fill-rule="evenodd" stroke="${col(0.97, 0.03, 85)}" stroke-width=".6" stroke-opacity=".75"`,
          )
      else if (terrain === 'night')
        // Glowing lines on a dark ground.
        out += line(d, col(0.72 + 0.18 * t, 0.15, temper ? hue : hue + 60 * t), 1.1)
      else {
        // Island and lakes: water under the shore level (ripples on lakes), a beach on it, land above.
        const s = isle ? 0 : 3
        const shore = col(0.93, 0.04, isle ? sea : cool)
        if (i < s) out += line(d, '#fff', 0.8, 'opacity=".55"')
        else {
          if (i === s)
            out += path(
              d,
              shore,
              `fill-rule="evenodd" stroke="${shore}" stroke-width="5" stroke-linejoin="round"`,
            )
          out += path(
            d,
            i === s ? col(0.9, 0.07, 90) : col(0.82 - 0.34 * t, 0.12, h + (h2 - h) * t * 0.5),
            `fill-rule="evenodd" stroke="${col(0.36, 0.07, h)}" stroke-width=".55" stroke-opacity=".5"`,
          )
        }
      }
    }

    // The rim cells sit outside the frame: scale the grid's inner span back to 0 to 100.
    // x' = (x - 5) × 20/18 for a 20-cell grid.
    if (closed) out = `<g transform="matrix(1.111 0 0 1.111 -5.556 -5.556)">${out}</g>`
    const shape = known(SHAPES, opts.shape) ?? 'square'
    const defs: string[] = []
    const body = tiled(
      `<rect width="100" height="100" fill="${ground}"/>`,
      out,
      defs,
      id,
      shape,
      null,
    )
    const picks: Record<string, unknown> = { palette, hue: Math.round(h), terrain, levels }
    if (shape !== 'square') picks.shape = shape
    return { defs: defs.join(''), body, picks }
  },
}
