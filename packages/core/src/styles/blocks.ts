import type { Rendered, Style } from '../create.ts'
import { ci, framed, lch, ln, p, pk, shapeOf, SHAPE_NAMES } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type BlocksEyes = 'look' | 'wide' | 'sleepy' | 'half' | 'side'
export type BlocksBackdrop = 'paper' | 'tint' | 'dark'
export type BlocksOptions = {
  eyes?: BlocksEyes
  backdrop?: BlocksBackdrop
  /** The block colour by name; the seed picks one when unset. */
  color?: BlocksColor
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const BLOCKS_EYES: readonly BlocksEyes[] = ['look', 'wide', 'sleepy', 'half', 'side']
export const BLOCKS_BACKDROPS: readonly BlocksBackdrop[] = ['paper', 'tint', 'dark']
export type BlocksColor = 'violet' | 'pink' | 'orange' | 'blue' | 'lime' | 'green' | 'coral' | 'sky'
/** In the seed's draw order. */
export const BLOCKS_COLORS: readonly BlocksColor[] = [
  'violet',
  'pink',
  'orange',
  'blue',
  'lime',
  'green',
  'coral',
  'sky',
]
const COLORS: readonly (readonly [number, number, number])[] = [
  [0.7, 0.14, 285],
  [0.68, 0.2, 350],
  [0.78, 0.16, 65],
  [0.66, 0.16, 255],
  [0.88, 0.17, 110],
  [0.74, 0.19, 148],
  [0.7, 0.17, 25],
  [0.76, 0.12, 200],
]

/** A block silhouette grown on a 4×4 grid, with two googly eyes: an identicon with a personality. */
export const blocks: Style<BlocksOptions> = {
  name: 'blocks',
  defaults: { shape: 'squircle' },
  options: {
    eyes: BLOCKS_EYES,
    backdrop: BLOCKS_BACKDROPS,
    color: BLOCKS_COLORS,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('blocks')
    const eyes = pk(g, opts.eyes, BLOCKS_EYES)
    const asked = BLOCKS_COLORS.indexOf(opts.color as BlocksColor)
    const drawnC = g.int(0, 7)
    const ci2 = asked >= 0 ? asked : drawnC
    const backdrop = pk(g, opts.backdrop, ['paper', 'paper', 'tint', 'dark'] as const)
    const N = 4
    const U = 16
    const X0 = 18
    const Y0 = 18
    const on = Array.from({ length: N }, () => Array<number>(N).fill(1))
    const er = g.int(0, 1)
    const ec = g.int(0, 2)
    // The 2×2 under the eyes stays whole, so both eyes sit fully inside the block.
    const keep = (r: number, c: number) => (r === er || r === er + 1) && (c === ec || c === ec + 1)
    // Every block stays joined to the eyes.
    const joined = () => {
      const seen = new Set<number>()
      const todo: [number, number][] = [[er, ec]]
      while (todo.length) {
        const [r, c] = todo.pop()!
        const k = r * N + c
        if (seen.has(k) || r < 0 || c < 0 || r >= N || c >= N || !on[r]![c]) continue
        seen.add(k)
        todo.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1])
      }
      return seen.size === on.flat().filter(Boolean).length
    }
    const target = g.int(4, 7)
    let removed = 0
    for (let tries = 0; removed < target && tries < 60; tries++) {
      const r = g.int(0, N - 1)
      const c = g.int(0, N - 1)
      if (!on[r]![c] || keep(r, c)) continue
      if (r !== 0 && r !== N - 1 && c !== 0 && c !== N - 1 && g.next() < 0.7) continue
      on[r]![c] = 0
      if (joined()) removed++
      else on[r]![c] = 1
    }
    const col = COLORS[ci2]!
    const C = lch(...col)
    const bg =
      backdrop === 'dark'
        ? lch(0.22, 0.03, 270)
        : backdrop === 'tint'
          ? lch(0.95, 0.03, col[2])
          : lch(0.97, 0.008, 90)
    const pupil = lch(0.16, 0.02, 40)
    let s = ''
    for (let r = 0; r < N; r++)
      for (let c = 0; c < N; c++)
        if (on[r]![c])
          s += p(
            `M${X0 + c * U} ${Y0 + r * U}h${U}v${U}h-${U}Z`,
            C,
            `stroke="${C}" stroke-width=".6"`,
          )
    const y = Y0 + (er + 1) * U
    const x1 = X0 + ec * U + 9
    const x2 = X0 + ec * U + 23
    const R = eyes === 'wide' ? 6.8 : 6.2
    const look =
      eyes === 'side' ? [2.2, 0] : eyes === 'wide' ? [0, 0] : [g.float(-1.6, 1.6), g.float(-1, 1.4)]
    s += [x1, x2]
      .map((x, i) => {
        let e =
          ci(x, y, R, '#fff') + ci(x + look[0]!, y + look[1]!, eyes === 'wide' ? 2.4 : 3.3, pupil)
        if (eyes === 'sleepy' || (eyes === 'half' && i === 1))
          e +=
            p(
              `M${x - R - 0.3} ${y + 0.6}A${R + 0.3} ${R + 0.3} 0 0 1 ${x + R + 0.3} ${y + 0.6}Z`,
              C,
            ) + ln(`M${x - R - 1} ${y + 0.6}H${x + R + 1}`, pupil, 1.1)
        return e
      })
      .join('')
    return framed(id, shapeOf(opts.shape), bg, [], s, {
      eyes,
      backdrop,
      ...(asked >= 0 && { color: opts.color }),
    })
  },
}
