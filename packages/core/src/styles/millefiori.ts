import type { Rendered, Style } from '../create.ts'
import { ci, f1, framed, lch, lg, ln, p, pk, rg, shapeOf, SHAPE_NAMES, st } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'

export type MillefioriScale = 'bold' | 'classic' | 'fine'
export type MillefioriScheme =
  | 'lagoon'
  | 'ruby'
  | 'garden'
  | 'amethyst'
  | 'ink'
  | 'honey'
  | 'sea'
  | 'citrus'
  | 'rose'
  | 'forest'
  | 'dusk'
  | 'glacier'
export type MillefioriOptions = {
  scheme?: MillefioriScheme
  /** How big the cane slices are: a few bold ones or many fine ones. */
  scale?: MillefioriScale
  palette?: PaletteName
  shape?: Shape | 'none'
}

/** Hue, lightness and chroma: the ground first, then five glass colours. */
type HLC = readonly [number, number, number]
const SCHEMES: Record<MillefioriScheme, readonly HLC[]> = {
  lagoon: [
    [235, 0.36, 0.12],
    [200, 0.7, 0.12],
    [95, 0.88, 0.13],
    [20, 0.62, 0.2],
    [250, 0.55, 0.17],
    [170, 0.72, 0.12],
  ],
  ruby: [
    [15, 0.33, 0.12],
    [20, 0.56, 0.21],
    [60, 0.8, 0.15],
    [350, 0.75, 0.12],
    [285, 0.45, 0.16],
    [95, 0.9, 0.08],
  ],
  garden: [
    [155, 0.33, 0.075],
    [145, 0.62, 0.15],
    [350, 0.68, 0.18],
    [95, 0.88, 0.14],
    [300, 0.55, 0.17],
    [190, 0.68, 0.1],
  ],
  amethyst: [
    [300, 0.32, 0.13],
    [310, 0.6, 0.18],
    [210, 0.72, 0.11],
    [340, 0.72, 0.15],
    [85, 0.86, 0.12],
    [270, 0.5, 0.18],
  ],
  ink: [
    [265, 0.22, 0.05],
    [250, 0.52, 0.17],
    [90, 0.9, 0.05],
    [200, 0.74, 0.1],
    [35, 0.68, 0.18],
    [290, 0.52, 0.15],
  ],
  honey: [
    [50, 0.4, 0.095],
    [70, 0.76, 0.16],
    [35, 0.62, 0.18],
    [100, 0.92, 0.09],
    [165, 0.58, 0.1],
    [15, 0.52, 0.18],
  ],
  sea: [
    [190, 0.36, 0.07],
    [180, 0.68, 0.11],
    [230, 0.55, 0.14],
    [100, 0.92, 0.07],
    [45, 0.72, 0.15],
    [210, 0.8, 0.07],
  ],
  citrus: [
    [140, 0.38, 0.09],
    [95, 0.86, 0.17],
    [60, 0.74, 0.17],
    [130, 0.66, 0.16],
    [35, 0.66, 0.19],
    [105, 0.94, 0.06],
  ],
  rose: [
    [355, 0.36, 0.1],
    [0, 0.72, 0.13],
    [20, 0.84, 0.08],
    [340, 0.58, 0.17],
    [150, 0.7, 0.09],
    [80, 0.92, 0.07],
  ],
  forest: [
    [160, 0.27, 0.06],
    [140, 0.55, 0.12],
    [80, 0.82, 0.14],
    [30, 0.6, 0.14],
    [175, 0.7, 0.09],
    [110, 0.9, 0.07],
  ],
  dusk: [
    [275, 0.28, 0.09],
    [40, 0.74, 0.15],
    [350, 0.64, 0.16],
    [230, 0.6, 0.13],
    [80, 0.9, 0.1],
    [300, 0.55, 0.13],
  ],
  glacier: [
    [230, 0.42, 0.09],
    [215, 0.82, 0.07],
    [200, 0.62, 0.12],
    [250, 0.7, 0.1],
    [185, 0.9, 0.05],
    [35, 0.75, 0.1],
  ],
}
export const MILLEFIORI_SCHEMES = Object.keys(SCHEMES) as readonly MillefioriScheme[]
export const MILLEFIORI_SCALES: readonly MillefioriScale[] = ['bold', 'classic', 'fine']
const STEP: Record<MillefioriScale, number> = { bold: 31, classic: 22.5, fine: 16.5 }

/** `n` points on a circle of radius `r`, starting at angle `a0` (degrees). */
const ring = (n: number, r: number, a0 = -90): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + (i * 360) / n) * Math.PI) / 180
    return [r * Math.cos(a), r * Math.sin(a)]
  })
/** A lobed ring: round petals, never five, six or eight of them. */
const lobes = (n: number, r: number, k: number, tw = 0): string => {
  const q = ring(n, r, tw)
  const R = f1(r * Math.sin(Math.PI / n) * k)
  let d = `M${f1(q[0]![0])} ${f1(q[0]![1])}`
  q.forEach((_, i) => {
    const b = q[(i + 1) % n]!
    d += `A${R} ${R} 0 0 1 ${f1(b[0])} ${f1(b[1])}`
  })
  return d + 'Z'
}

/** Slices of patterned glass cane, packed like a paperweight. */
export const millefiori: Style<MillefioriOptions> = {
  name: 'millefiori',
  options: {
    scheme: MILLEFIORI_SCHEMES,
    scale: MILLEFIORI_SCALES,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('millefiori')
    const scheme = pk(g, opts.scheme, MILLEFIORI_SCHEMES)
    const scale = pk(g, opts.scale, MILLEFIORI_SCALES)
    const turn = g.float(0, 60)
    const ox = g.float(-6, 6)
    const oy = g.float(-6, 6)
    const pal = SCHEMES[scheme]
    const c = (i: number) => lch(pal[i]![1], pal[i]![2], pal[i]![0])
    const milk = lch(0.965, 0.02, pal[0]![0])
    const deep = c(0)
    const shuffle = <T>(a: readonly T[]): T[] => {
      const b = a.slice()
      for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(g.next() * (i + 1))
        ;[b[i], b[j]] = [b[j]!, b[i]!]
      }
      return b
    }
    const K = (n: string) => id('mi' + n)

    // Five of the seven cane designs, each 10 units in radius.
    const canes = shuffle([0, 1, 2, 3, 4, 5, 6])
      .slice(0, 5)
      .map((kind, j) => {
        const [A, B, D, F] = shuffle([1, 2, 3, 4, 5]).map(c) as [string, string, string, string]
        const n = g.pick([7, 9, 10])
        const tw = g.float(0, 50)
        const dots = (k: number, r: number, s: number, f: string, a = tw) =>
          ring(k, r, a)
            .map(([x, y]) => ci(x, y, s, f))
            .join('')
        const body = [
          () =>
            ci(0, 0, 10, A) +
            p(lobes(n, 7.3, 1.15, tw), milk) +
            p(lobes(n, 5.2, 1.15, tw), B) +
            ci(0, 0, 2.5, D),
          () => ci(0, 0, 10, milk) + dots(n, 7.2, 2.1, A) + ci(0, 0, 4.7, B) + ci(0, 0, 2.3, milk),
          () =>
            ci(0, 0, 10, A) +
            ci(0, 0, 8, milk) +
            ci(0, 0, 6.2, B) +
            ci(0, 0, 4.2, milk) +
            ci(0, 0, 2.4, D),
          () =>
            ci(0, 0, 10, B) +
            dots(n + 3, 8, 1.35, milk) +
            p(lobes(7, 4.6, 1.1, tw), D) +
            ci(0, 0, 2.6, milk) +
            ci(0, 0, 1.3, A),
          () =>
            ci(0, 0, 10, milk) +
            p(lobes(n, 7.6, 1.1, tw), A) +
            p(lobes(n, 5.6, 1.1, tw + 18), F) +
            ci(0, 0, 3, milk) +
            ci(0, 0, 1.5, A),
          () =>
            ci(0, 0, 10, F) +
            ring(n, 6.4, tw)
              .map(([x, y]) => ln(`M0 0L${f1(x)} ${f1(y)}`, milk, 2.5))
              .join('') +
            ci(0, 0, 2.7, B),
          // Round 9: two rings of dots, turned against each other.
          () =>
            ci(0, 0, 10, D) +
            dots(n, 7.4, 1.7, milk) +
            dots(n, 4.6, 1.4, A, tw + 180 / n) +
            ci(0, 0, 2.2, milk) +
            ci(0, 0, 1.1, B),
        ][kind]!()
        return `<g id="${K('k' + j)}">${body}</g>`
      })

    const S = STEP[scale]
    const a = (turn * Math.PI) / 180
    const pts: [number, number][] = []
    for (let r = -5; r <= 5; r++)
      for (let q = -5; q <= 5; q++) {
        const x = S * (q + r / 2)
        const y = S * r * 0.866
        const X = 50 + ox + x * Math.cos(a) - y * Math.sin(a)
        const Y = 50 + oy + x * Math.sin(a) + y * Math.cos(a)
        if (Math.hypot(X - 50, Y - 50) < 50 + S * 0.42) pts.push([X, Y])
      }
    let last = -1
    const slices = pts
      .map(([x, y]) => {
        let k = Math.floor(g.next() * 5)
        if (k === last) k = (k + 1) % 5
        last = k
        const s = (S / 20) * g.float(0.93, 1.04)
        return `<use href="#${K('k' + k)}" transform="translate(${f1(x + g.float(-0.7, 0.7))} ${f1(y + g.float(-0.7, 0.7))}) rotate(${Math.round(g.next() * 360)}) scale(${s.toFixed(2)})"/>`
      })
      .join('')

    const shape = shapeOf(opts.shape, 'circle')
    const round = shape === 'circle' || shape === 'none'
    const defs = [
      ...canes,
      rg(
        K('v'),
        0.42,
        0.38,
        0.66,
        st(0, '#ffffff', 0.16) +
          st(0.55, '#ffffff', 0) +
          st(0.8, deep, 0.12) +
          st(1, lch(Math.max(0.12, pal[0]![1] - 0.16), pal[0]![2], pal[0]![0]), 0.72),
      ),
      lg(K('h'), 0, 0, 0, 1, st(0, '#ffffff', 0.72) + st(1, '#ffffff', 0.04)),
    ]
    const gloss = round
      ? p(
          'M50 5C73 5 89 19 92 36C78 24 64 22 50 23S22 26 8 36C11 19 27 5 50 5Z',
          `url(#${K('h')})`,
          'opacity=".62"',
        ) + ln('M22 85A44 44 0 0 0 66 91.5', '#ffffff', 2.2, 'opacity=".4"')
      : p('M0 0H100V20Q50 30 0 44Z', `url(#${K('h')})`, 'opacity=".4"')
    return framed(
      id,
      shape,
      deep,
      defs,
      slices + `<path d="M0 0H100V100H0Z" fill="url(#${K('v')})"/>` + gloss,
      { scheme, scale },
      undefined,
      'circle',
    )
  },
}
