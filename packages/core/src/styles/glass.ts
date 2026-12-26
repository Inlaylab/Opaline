import type { Rendered, Style } from '../create.ts'
import { path, tidy } from '../parts/draw.ts'
import { drawOr, known } from '../parts/known.ts'
import { pickBase, PRESETS, type PaletteName } from '../parts/palette.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { linear, radial, stop } from '../parts/shapes.ts'
import { SHAPES } from '../parts/tile.ts'
import type { Rng } from '../prng.ts'
import { escapeXml } from '../svg.ts'
import { FONT, letters } from './initials.ts'
import { lch } from './paint.ts'

/** The glass texture behind the mark; each fills the whole tile. */
export type GlassForm = 'crystal' | 'facets' | 'stained' | 'hammered' | 'waves' | 'liquid'
export type GlassOptions = {
  /** A team or company name. One word shows its first letter; several show the first and last. */
  text?: string
  form?: GlassForm
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const GLASS_FORMS: readonly GlassForm[] = [
  'crystal',
  'facets',
  'stained',
  'hammered',
  'waves',
  'liquid',
]

type Pt = readonly [number, number]
const r1 = (n: number) => Math.round(n * 10) / 10
const poly = (pts: readonly Pt[]) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L') + 'Z'

/** Voronoi cells of `sites` over the tile (with a margin), by clipping a square per site. */
function cells(sites: readonly Pt[]): Pt[][] {
  return sites.map((a, i) => {
    let c: Pt[] = [
      [-4, -4],
      [104, -4],
      [104, 104],
      [-4, 104],
    ]
    sites.forEach((b, j) => {
      if (i === j || c.length < 3) return
      const nx = b[0] - a[0]
      const ny = b[1] - a[1]
      const k = (nx * (a[0] + b[0])) / 2 + (ny * (a[1] + b[1])) / 2
      const side = (q: Pt) => q[0] * nx + q[1] * ny - k
      const out: Pt[] = []
      c.forEach((q, n) => {
        const r = c[(n + 1) % c.length]!
        const sq = side(q)
        const sr = side(r)
        if (sq <= 0) out.push(q)
        if (sq * sr < 0) {
          const t = sq / (sq - sr)
          out.push([q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t])
        }
      })
      c = out
    })
    return c
  })
}
/** Seeded sites on a jittered `n`×`n` grid. */
const grid = (g: Rng, n: number, jit: number): Pt[] =>
  Array.from({ length: n * n }, (_, i) => [
    ((i % n) + 0.5 + g.float(-jit, jit)) * (100 / n),
    (Math.floor(i / n) + 0.5 + g.float(-jit, jit)) * (100 / n),
  ])
/** A polygon pulled toward its centre by `k` units, with the corners rounded off. */
function pebble(c: readonly Pt[], k: number): string {
  const cx = c.reduce((s, q) => s + q[0], 0) / c.length
  const cy = c.reduce((s, q) => s + q[1], 0) / c.length
  const q = c.map(([x, y]): Pt => {
    const d = Math.hypot(x - cx, y - cy) || 1
    return [x - ((x - cx) / d) * k, y - ((y - cy) / d) * k]
  })
  const m = q.map((a, i): Pt => {
    const b = q[(i + 1) % q.length]!
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  })
  const last = m[m.length - 1]!
  return (
    `M${r1(last[0])} ${r1(last[1])}` +
    q.map((a, i) => `Q${r1(a[0])} ${r1(a[1])} ${r1(m[i]![0])} ${r1(m[i]![1])}`).join('') +
    'Z'
  )
}

/** Each texture, drawn from its own fork in the seed's hue `h`. */
const TEXTURES: Record<GlassForm, (g: Rng, h: number, U: (n: string) => string) => string> = {
  // Cut gems: stones split into lit and shaded facets around an off-centre table.
  crystal: (g, h) => {
    let s = `<rect width="100" height="100" fill="${lch(0.3, 0.12, h + 10)}"/>`
    for (let i = 0; i < 7; i++) {
      const cx = g.float(-5, 105)
      const cy = g.float(-5, 105)
      const r = g.float(16, 30)
      const rot = g.float(0, Math.PI)
      const dh = g.float(-30, 30)
      const n = g.pick([4, 5, 6])
      const v: Pt[] = Array.from({ length: n }, (_, k) => {
        const a = rot + (k / n) * 2 * Math.PI
        const rr = r * (k % 2 ? 0.7 : 1)
        return [cx + rr * Math.cos(a), cy + rr * Math.sin(a) * 1.15]
      })
      const t: Pt = [cx + g.float(-3, 3), cy + g.float(-3, 3)]
      v.forEach((a, k) => {
        s += path(poly([t, a, v[(k + 1) % n]!]), lch(0.42 + ((k * 3) % 5) * 0.08, 0.15, h + dh))
      })
      s +=
        path(poly([t, v[0]!, v[1]!]), '#fff', 'opacity=".3"') +
        path(poly(v), 'none', 'stroke="#fff" stroke-opacity=".4" stroke-width=".5"')
    }
    return s
  },
  // Low-poly: a jittered grid cut into triangles, light falling from the top left.
  facets: (g, h) => {
    const n = 6
    const P: Pt[] = []
    for (let y = 0; y <= n; y++)
      for (let x = 0; x <= n; x++)
        P.push([
          (x * 100) / n + (x % n ? g.float(-5, 5) : 0),
          (y * 100) / n + (y % n ? g.float(-5, 5) : 0),
        ])
    let s = ''
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const a = P[y * (n + 1) + x]!
        const b = P[y * (n + 1) + x + 1]!
        const c = P[(y + 1) * (n + 1) + x]!
        const d = P[(y + 1) * (n + 1) + x + 1]!
        const tris =
          g.next() < 0.5
            ? [
                [a, b, d],
                [a, d, c],
              ]
            : [
                [a, b, c],
                [b, d, c],
              ]
        for (const tri of tris) {
          const mx = (tri[0]![0] + tri[1]![0] + tri[2]![0]) / 3
          const my = (tri[0]![1] + tri[1]![1] + tri[2]![1]) / 3
          const l = 0.84 - (mx + my) * 0.0022 + g.float(-0.07, 0.07)
          s += path(
            poly(tri),
            lch(l, 0.06 + (1 - l) * 0.18, h + (mx - my) * 0.15),
            'stroke="#fff" stroke-opacity=".2" stroke-width=".3"',
          )
        }
      }
    return s
  },
  // Stained glass: leaded panes in neighbouring hues.
  stained: (g, h) => {
    let s = '<rect width="100" height="100" fill="#1d1b22"/>'
    for (const c of cells(grid(g, 4, 0.38))) {
      const d = poly(c)
      s +=
        path(d, lch(g.float(0.5, 0.78), 0.15, h + g.pick([-50, -25, 0, 25, 50, 160]))) +
        path(d, 'none', 'stroke="#1d1b22" stroke-width="1.6" stroke-linejoin="round"')
    }
    return s
  },
  // Hammered glass: rounded pebbles, each with its own highlight, over a dark gap.
  hammered: (g, h, U) => {
    let s = `<rect width="100" height="100" fill="${lch(0.32, 0.08, h + 20)}"/>`
    for (const c of cells(grid(g, 5, 0.4))) {
      const d = pebble(c, 1.4)
      s += path(d, lch(g.float(0.55, 0.75), 0.13, h + g.float(-40, 40))) + path(d, U('gh'))
    }
    return s
  },
  // Paper waves: bands stacked from the top, each casting a soft shadow on the next.
  waves: (g, h) => {
    let s = `<rect width="100" height="100" fill="${lch(0.78, 0.09, h)}"/>`
    for (let i = 0; i < 5; i++) {
      const y = 8 + i * 20 + g.float(-4, 4)
      const a = g.float(6, 12)
      const ph = g.float(0, 40)
      const d = `M-10 ${r1(y)}C${r1(15 + ph)} ${r1(y - a)} ${r1(45 + ph / 2)} ${r1(y + a)} ${r1(70 + ph / 3)} ${r1(y)}S110 ${r1(y - a / 2)} 110 ${r1(y)}V110H-10Z`
      s +=
        path(d, '#000', 'opacity=".12" transform="translate(0 -1.6)"') +
        path(d, lch(0.72 - i * 0.08, 0.11 + i * 0.02, h + i * 8))
    }
    return s
  },
  // Liquid: broad glossy swirls in neighbouring hues, a few bubbles riding them.
  liquid: (g, h, U) => {
    let s = `<rect width="100" height="100" fill="${lch(0.72, 0.1, h + 40)}"/>`
    for (let i = 0; i < 4; i++) {
      const x = -20 + i * 30 + g.float(-6, 6)
      const b = g.float(10, 22)
      const d = `M${r1(x)} -10C${r1(x + 40)} ${r1(20 + b)} ${r1(x - 10)} ${r1(60 - b)} ${r1(x + 34)} 110H130V-10Z`
      s +=
        path(d, lch(0.74 - i * 0.07, 0.12 + i * 0.015, h + i * 24)) +
        path(d, U('gq'), 'opacity=".5"') +
        path(d, 'none', 'stroke="#fff" stroke-opacity=".55" stroke-width="1.2"')
    }
    for (let i = 0; i < 3; i++)
      s += `<circle cx="${r1(g.float(10, 90))}" cy="${r1(g.float(10, 90))}" r="${r1(g.float(1.2, 2.6))}" fill="#fff" opacity=".35"/>`
    return s
  },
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

/** Monograms on glass textures for teams, orgs and workspaces: crystal, facets, stained, hammered, waves, liquid. */
export const glass: Style<GlassOptions> = {
  name: 'glass',
  defaults: { shape: 'squircle' },
  options: {
    form: GLASS_FORMS, // Pastel and duo lift the glass too close to its white letters.
    palette: PRESETS.glow.filter((x) => x !== 'pastel' && x !== 'duo'),
    shape: [...Object.keys(SHAPES), 'none'],
  },
  render({ rng, id, seed }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('glass')
    const h = pickBase(rng, 'vivid').h
    const form = drawOr(g, opts.form, GLASS_FORMS)
    const U = (n: string) => `url(#${id(n)})`
    const mark = glassMark(seed, opts.text) || '·'
    const defs = [
      radial(
        id('gh'),
        0.35,
        0.3,
        0.7,
        stop(0, '#fff', 0.7) + stop(0.5, '#fff', 0.12) + stop(1, '#fff', 0),
      ) +
        linear(
          id('gq'),
          1,
          0,
          stop(0, '#fff', 0.8) + stop(0.3, '#fff', 0) + stop(1, '#000', 0.12),
        ) +
        linear(
          id('gg'),
          0,
          1,
          stop(0, '#fff', 0.35) + stop(0.5, '#fff', 0.04) + stop(1, '#fff', 0),
        ),
    ]
    const fs = [...mark].length > 1 ? 40 : 50
    const text = (fill: string) =>
      `<text x="50" y="50" dy=".35em" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="${fs}" letter-spacing="-1" fill="${fill}">${escapeXml(mark)}</text>`
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'squircle')
    // With no glass behind it, the mark takes the glass colour: white would vanish on a white page.
    const fig =
      shape === 'none'
        ? text(lch(0.56, 0.16, h))
        : `<rect width="100" height="56" fill="${U('gg')}"/>` +
          `<g opacity=".35" transform="translate(0 2)">${text('#000')}</g>` +
          text('#fff')
    // The texture draws from its own fork, so a new texture never moves the form pick.
    const tex = TEXTURES[form](rng.fork('glass-' + form), h, U)
    const body = tiled(tex, fig, defs, id, shape, null)
    if (shape === 'none') defs.length = 0
    const picks: Record<string, unknown> = { form, text: mark }
    if (shape !== 'squircle') picks.shape = shape
    return { defs: defs.join(''), body: tidy(body), picks }
  },
}
