import type { Rendered, Style } from '../create.ts'
import { ci, f1, framed, lch, numOr, p, pk, shapeOf, SHAPE_NAMES } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type TilesScheme = 'terracotta' | 'primary' | 'pastel' | 'forest' | 'night'
export type TilesCount = 2 | 3 | 4
export type TilesPattern =
  'circle' | 'quarter' | 'half' | 'triangle' | 'stripes' | 'leaf' | 'ring' | 'dot' | 'blank'
export type TilesWeight = 'clean' | 'bold'
export type TilesOptions = {
  scheme?: TilesScheme
  /** Cells per side. */
  count?: TilesCount
  /** One motif in every cell; unset, each cell draws its own (picks say `mixed`). */
  pattern?: TilesPattern
  weight?: TilesWeight
  palette?: PaletteName
  /** Default `square`. */
  shape?: PersonaShape
}

type C3 = readonly [number, number, number]
const PAL: Record<TilesScheme, readonly C3[]> = {
  terracotta: [
    [0.95, 0.015, 70],
    [0.66, 0.13, 40],
    [0.28, 0.08, 265],
    [0.56, 0.08, 200],
    [0.8, 0.14, 75],
  ],
  primary: [
    [0.96, 0.01, 90],
    [0.6, 0.2, 28],
    [0.46, 0.16, 262],
    [0.86, 0.16, 92],
    [0.3, 0.02, 260],
  ],
  pastel: [
    [0.95, 0.02, 300],
    [0.8, 0.09, 300],
    [0.72, 0.1, 250],
    [0.82, 0.09, 160],
    [0.8, 0.1, 30],
  ],
  forest: [
    [0.95, 0.02, 110],
    [0.5, 0.09, 155],
    [0.7, 0.12, 85],
    [0.36, 0.06, 180],
    [0.82, 0.07, 40],
  ],
  night: [
    [0.24, 0.04, 265],
    [0.6, 0.16, 300],
    [0.78, 0.12, 200],
    [0.86, 0.14, 90],
    [0.5, 0.18, 20],
  ],
}
export const TILES_SCHEMES = Object.keys(PAL) as readonly TilesScheme[]
export const TILES_COUNTS: readonly TilesCount[] = [2, 3, 4]
export const TILES_PATTERNS: readonly TilesPattern[] = [
  'circle',
  'quarter',
  'half',
  'triangle',
  'stripes',
  'leaf',
  'ring',
  'dot',
  'blank',
]
export const TILES_WEIGHTS: readonly TilesWeight[] = ['clean', 'bold']

/** Faceless tile patterns of quarter circles, half discs, leaves, rings and stripes. */
export const tiles: Style<TilesOptions> = {
  name: 'tiles',
  defaults: { shape: 'square' },
  options: {
    scheme: TILES_SCHEMES,
    count: TILES_COUNTS,
    pattern: TILES_PATTERNS,
    weight: TILES_WEIGHTS,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // The lab's salt, kept so every seed keeps its picture. Every draw is always taken, in order.
    const g = rng.fork('bauhaus')
    const scheme = pk(g, opts.scheme, TILES_SCHEMES)
    const n = numOr(g, opts.count, [2, 3, 3, 4]) as TilesCount
    const weight = pk(g, opts.weight, ['clean', 'clean', 'bold'] as const)
    const asked = TILES_PATTERNS.includes(opts.pattern as TilesPattern) ? opts.pattern : undefined
    const P = PAL[scheme].map((c) => lch(c[0], c[1], c[2]))
    const K =
      weight === 'bold'
        ? `stroke="${scheme === 'night' ? '#f2efe6' : '#15141b'}" stroke-width="${f1(3.2 / n + 0.6)}" stroke-linejoin="round"`
        : ''
    const U = 100 / n
    const qc = (cx: number, cy: number, r: number, q: number) => {
      const a = (
        [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ] as const
      )[q]!
      return `M${f1(cx)} ${f1(cy)}L${f1(cx + a[0] * r)} ${f1(cy)}A${f1(r)} ${f1(r)} 0 0 ${q % 2 ? 0 : 1} ${f1(cx)} ${f1(cy + a[1] * r)}Z`
    }
    let s = ''
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        const x = c * U
        const y = r * U
        const bi = g.int(0, 4)
        const f = P[bi]!
        const drawn = g.pick(TILES_PATTERNS)
        const m = asked ?? drawn
        const m2 = P[(bi + g.int(1, 4)) % 5]!
        const k = g.int(0, 3)
        const cx = x + U / 2
        const cy = y + U / 2
        s += p(`M${f1(x)} ${f1(y)}h${f1(U)}v${f1(U)}h${f1(-U)}Z`, f, K)
        const cn = (
          [
            [x, y, 2],
            [x + U, y, 3],
            [x + U, y + U, 0],
            [x, y + U, 1],
          ] as const
        )[k]!
        const H = f1(U / 2)
        s += {
          circle: () => ci(cx, cy, U * 0.36, m2, K),
          quarter: () => p(qc(cn[0], cn[1], U, cn[2]), m2, K),
          half: () =>
            p(
              k % 2
                ? `M${f1(x)} ${f1(cy)}A${H} ${H} 0 0 1 ${f1(x + U)} ${f1(cy)}Z`
                : `M${f1(cx)} ${f1(y)}A${H} ${H} 0 0 1 ${f1(cx)} ${f1(y + U)}Z`,
              m2,
              K,
            ),
          triangle: () =>
            p(
              k % 2
                ? `M${f1(x)} ${f1(y + U)}L${f1(x + U)} ${f1(y)}V${f1(y + U)}Z`
                : `M${f1(x)} ${f1(y)}H${f1(x + U)}L${f1(x)} ${f1(y + U)}Z`,
              m2,
              K,
            ),
          stripes: () =>
            [0.2, 0.45, 0.7]
              .map((t) =>
                p(
                  k % 2
                    ? `M${f1(x + U * t)} ${f1(y)}h${f1(U * 0.14)}v${f1(U)}h${f1(-U * 0.14)}Z`
                    : `M${f1(x)} ${f1(y + U * t)}h${f1(U)}v${f1(U * 0.14)}h${f1(-U)}Z`,
                  m2,
                  K,
                ),
              )
              .join(''),
          leaf: () =>
            p(
              `M${f1(x)} ${f1(y + U)}A${f1(U)} ${f1(U)} 0 0 1 ${f1(x + U)} ${f1(y)}A${f1(U)} ${f1(U)} 0 0 1 ${f1(x)} ${f1(y + U)}Z`,
              m2,
              K,
            ),
          ring: () =>
            ci(cx, cy, U * 0.34, 'none', `stroke="${m2}" stroke-width="${f1(U * 0.16)}"`) +
            (K ? ci(cx, cy, U * 0.42, 'none', K) + ci(cx, cy, U * 0.26, 'none', K) : ''),
          dot: () => ci(cx, cy, U * 0.14, m2, K),
          blank: () => '',
        }[m]()
      }
    if (weight === 'bold') s += p('M0 0H100V100H0Z', 'none', K)
    const picks = { scheme, count: n, pattern: asked ?? 'mixed', weight }
    return framed(id, shapeOf(opts.shape, 'square'), P[0]!, [], s, picks, undefined, 'square')
  },
}
