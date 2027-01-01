import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, p as path } from '../parts/kit.ts'
import { FONT, letters } from '../parts/letters.ts'
import { PRESETS } from '../parts/palette.ts'
import { escapeXml } from '../svg.ts'

const PARTS = {
  form: [
    'stained',
    'facets',
    'lattice',
    'fan',
    'petals',
    'scales',
    'slants',
    'orbs',
    'waves',
    'ripple',
  ],
  card: ['round', 'gem', 'soft', 'band'],
  variant: ['dark', 'light', 'own'],
  scheme: ['own', 'mate', 'jewel', 'frost', 'dusk'],
  texture: ['clear', 'ribbed', 'bubbles', 'frosted'],
} as const
export type GlassOptions = FamilyOptions<typeof PARTS> & {
  /** A team or company name. One word shows its first letter; several show the first and last. */
  text?: string
}

type Pt = readonly [number, number]
const f = (n: number) => +n.toFixed(1)
const poly = (pts: readonly Pt[]) => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z'
const at = (x: number, y: number, r: number, a: number): Pt => [
  x + r * Math.cos(a),
  y + r * Math.sin(a),
]

/** The pane around each of `sites`: a square cut back to the points nearest its own site. */
function cells(sites: readonly Pt[]): Pt[][] {
  return sites.map((a) => {
    let c: Pt[] = [
      [-4, -4],
      [104, -4],
      [104, 104],
      [-4, 104],
    ]
    for (const b of sites) {
      if (a === b || c.length < 3) continue
      const nx = b[0] - a[0]
      const ny = b[1] - a[1]
      const k = (nx * (a[0] + b[0]) + ny * (a[1] + b[1])) / 2
      const side = (q: Pt) => q[0] * nx + q[1] * ny - k
      c = c.flatMap((q, n) => {
        const r = c[(n + 1) % c.length]!
        const [s, e] = [side(q), side(r)]
        const t = s / (s - e)
        const cut: Pt[] = s * e < 0 ? [[q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t]] : []
        return s <= 0 ? [q, ...cut] : cut
      })
    }
    return c
  })
}

/**
 * The 1 or 2 letters Glass shows. Own `text` splits at whitespace: one word gives its first
 * letter, several give the first and last. Without text, the Initials rule on the seed. Code points,
 * like Initials, so every engine agrees.
 */
export function glassMark(seed: string, text?: string): string {
  const words = typeof text === 'string' ? text.trim().split(/\s+/).filter(Boolean) : []
  if (!words.length) return letters(seed)
  const first = Array.from(words[0]!)[0]!
  const last = words.length > 1 ? Array.from(words[words.length - 1]!)[0]! : ''
  return (first + last).toUpperCase()
}

/** Glass: a monogram for teams and workspaces, on a plate set into a window of leaded panes. */
export const glass: Style<GlassOptions> = /* @__PURE__ */ family({
  name: 'glass',
  parts: PARTS,
  frame: 'squircle',
  palettes: PRESETS.glow,
  draw({ g, p, h, o, tone, seed, opts }) {
    const lead = col([0.24, 0.04, h])
    // Five panes of colour; neighbours take the next one along, so no two alike ever touch.
    const panes: Lch[] = {
      own: [0.62, 0.8, 0.7, 0.54, 0.87].map((l, i): Lch => [l, 0.14, h + [0, 12, -22, 20, -8][i]!]),
      mate: [0.62, 0.8, 0.72, 0.56, 0.88].map((l, i): Lch => [l, 0.13, i % 2 ? o : h]),
      jewel: [0.62, 0.78, 0.66, 0.74, 0.6].map((l, i): Lch => [l, 0.16, h + i * 72]),
      frost: [0.84, 0.92, 0.79, 0.88, 0.75].map((l, i): Lch => [l, 0.06, i % 2 ? o : h]),
      // Evening: violets and blues, with the own hue glowing between them.
      dusk: [
        [0.36, 0.12, 285],
        [0.62, 0.15, h],
        [0.3, 0.1, 265],
        [0.44, 0.14, 315],
        [0.52, 0.13, h + 20],
      ] as Lch[],
    }[p.scheme]
    const first = g.int(0, 4)
    const lift = { pale: 0.08, mid: 0, deep: -0.1 }[tone]
    const hue = (i: number, d = 0): string => {
      const [l, c, a] = panes[(i + first) % 5]!
      return col([Math.min(0.95, l + lift + d), c, a])
    }
    const tint = (i: number) => hue(i)
    const edge = `stroke="${lead}" stroke-width="2" stroke-linejoin="round"`
    const pane = (d: string, i: number) => path(d, tint(i), edge)
    const list = (n: number, draw: (i: number) => string) =>
      Array.from({ length: n }, (_, i) => draw(i)).join('')
    const turn = g.float(0, 1)
    const x = g.float(-1, 1)
    /** Panes between two rings of a wheel, `n` to the turn. */
    const wheel = (cx: number, cy: number, r0: number, r1: number, n: number, k = 0) =>
      list(n, (i) => {
        const [a, b] = [i, i + 1].map((q) => ((q + turn) / n) * 2 * Math.PI)
        return pane(
          poly([at(cx, cy, r0, a!), at(cx, cy, r1, a!), at(cx, cy, r1, b!), at(cx, cy, r0, b!)]),
          i * 2 + k,
        )
      })

    const back = {
      stained: () =>
        cells(
          Array.from({ length: 12 }, (_, i): Pt => [
            ((i % 4) + 0.5 + g.float(-0.34, 0.34)) * 25,
            (Math.floor(i / 4) + 0.5 + g.float(-0.34, 0.34)) * 33.4,
          ]),
        )
          .map((c, i) => pane(poly(c), i * 2 + Math.floor(i / 4)))
          .join(''),
      // A cut stone seen from above: each facet is lit by the way it faces.
      facets: () =>
        [
          [44, 90, 12, 0],
          [0, 44, 12, 1],
        ]
          .map(([r0, r1, n, k]) =>
            list(n! * 2, (i) => {
              const a = ((i / 2 + turn) / n!) * 2 * Math.PI
              const b = a + Math.PI / n!
              const lit = Math.cos(a + 2.2) * 0.12
              const tri: Pt[] =
                i % 2
                  ? [at(50, 50, r0!, a), at(50, 50, r1!, b), at(50, 50, r1!, a - Math.PI / n!)]
                  : [at(50, 50, r1!, a), at(50, 50, r0!, b), at(50, 50, r0!, a - Math.PI / n!)]
              return path(
                poly(tri),
                hue(i + k!, lit),
                `stroke="#ffffff" stroke-opacity=".4" stroke-width=".8"`,
              )
            }),
          )
          .join(''),
      lattice: () =>
        list(36, (i) => {
          const row = Math.floor(i / 6)
          const cx = (i % 6) * 24 - 10 + (row % 2) * 12
          const cy = row * 24 - 10
          return pane(
            `M${f(cx)} ${cy - 24}L${f(cx + 12)} ${cy}L${f(cx)} ${cy + 24}L${f(cx - 12)} ${cy}Z`,
            i + row,
          )
        }),
      fan: () => wheel(50, 106, 62, 140, 22) + wheel(50, 106, 0, 62, 22, 1),
      petals: () =>
        wheel(50, 50, 0, 90, 12, 2) +
        list(12, (i) => {
          const a = (i / 12) * 2 * Math.PI + turn
          const [u, v, w] = [at(50, 50, 46, a), at(50, 50, 32, a - 0.3), at(50, 50, 32, a + 0.3)]
          return pane(
            `M50 50C${f(v[0])} ${f(v[1])} ${f(v[0])} ${f(v[1])} ${f(u[0])} ${f(u[1])}C${f(w[0])} ${f(w[1])} ${f(w[0])} ${f(w[1])} 50 50Z`,
            i * 2,
          )
        }),
      scales: () =>
        list(42, (i) => {
          const row = Math.floor(i / 6)
          const cx = (i % 6) * 22 + (row % 2 ? 11 : 0) - 6
          const cy = 108 - row * 17
          return ci(cx, cy, 15, tint(i + row), edge) + ci(cx, cy, 8, tint(i + row + 2), edge)
        }),
      slants: () => {
        let u = -50
        return list(9, (i) => {
          const w = g.float(12, 26)
          const d = `M${f(u)} 104L${f(u + 54)} -4H${f(u + 54 + w)}L${f(u + w)} 104Z`
          u += w
          return pane(d, i)
        })
      },
      // No lead here: blown discs that colour each other where they cross.
      orbs: () =>
        list(7, (i) => {
          const [cx, cy] = at(50, 50, i ? 40 : 6, ((i + turn) / 6) * 2 * Math.PI)
          return ci(f(cx), f(cy), f(g.float(20, 32)), tint(i), 'fill-opacity=".72"')
        }),
      waves: () =>
        list(6, (i) => {
          const y = -4 + i * 19
          const a = 9 + x * 5
          return pane(
            `M-6 ${y}C14 ${f(y - a)} 32 ${f(y - a)} 50 ${y}S86 ${f(y + a)} 106 ${y}V108H-6Z`,
            i,
          )
        }),
      ripple: () =>
        list(7, (i) => ci(f(50 + x * 26), f(22 + turn * 56), 92 - i * 13, tint(i), edge)),
    }[p.form]()

    const white = (d: string, a: number) => path(d, '#ffffff', `fill-opacity="${a}"`)
    const texture = {
      clear: () => '',
      ribbed: () =>
        list(10, (i) => white(`M${i * 10} 0h3v100h-3Z`, 0.26)) +
        list(10, (i) => path(`M${i * 10 + 7} 0h3v100h-3Z`, '#000000', 'fill-opacity=".14"')),
      bubbles: () =>
        list(12, (i) =>
          ci(
            f(g.float(4, 96)),
            f(i % 2 ? g.float(3, 24) : g.float(76, 97)),
            f(g.float(1.4, 3.4)),
            '#ffffff',
            'fill-opacity=".6"',
          ),
        ),
      frosted: () => white('M0 0H100V12L0 88Z', 0.34),
    }[p.texture]()
    // The light from a window, lying across the whole pane.
    const shine = white('M8 100L66 0H78L20 100Z', 0.2) + white('M27 100L85 0H89L31 100Z', 0.2)

    const ink: Lch = p.variant === 'light' ? [0.3, 0.09, h] : [1, 0, 0]
    const fill = (
      { dark: [0.25, 0.06, h], light: [0.97, 0.015, h], own: [0.44, 0.13, h] } satisfies Record<
        string,
        Lch
      >
    )[p.variant]
    const rim = p.variant === 'light' ? lead : col([0.96, 0.03, h])
    const plate = {
      round: 'M50 21A29 29 0 1 1 50 79A29 29 0 1 1 50 21Z',
      gem: 'M38 21H62L79 38V62L62 79H38L21 62V38Z',
      soft: 'M50 22C73 22 78 27 78 50C78 73 73 78 50 78C27 78 22 73 22 50C22 27 27 22 50 22Z',
      band: 'M-6 30H106V70H-6Z',
    }[p.card]
    const mark = glassMark(seed, opts.text) || '·'
    const two = [...mark].length > 1
    return {
      main: fill,
      body:
        (opts.shape === 'none' ? '' : back + texture + shine) +
        path(plate, col(fill), `stroke="${rim}" stroke-width="2.6" stroke-linejoin="round"`) +
        `<text x="50" y="50" dy=".35em" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="${two ? 27 : 38}" letter-spacing="-.5" fill="${col(ink)}">${escapeXml(mark)}</text>`,
      picks: { text: mark },
      // These two presets lift or heat the plate until the letters fade, so it keeps its own colour.
      ...(/pastel|electric/.test(opts.palette ?? '') && { keep: [col(fill), col(ink)] }),
    }
  },
})
