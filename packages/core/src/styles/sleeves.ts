import type { Rendered, Style } from '../create.ts'
import { escapeXml } from '../svg.ts'
import { known } from '../parts/known.ts'
import { ci, ell, f1, framed, ln, mixHex as mix, p, pk, poly } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import { SHAPES, type Shape } from '../parts/tile.ts'
import { FONT } from './initials.ts'

export type SleevesArt =
  | 'sunset'
  | 'arcs'
  | 'bloom'
  | 'stairs'
  | 'waves'
  | 'grid'
  | 'peaks'
  | 'halves'
  | 'rays'
  | 'pebbles'
export type SleevesVinyl = 'black' | 'colour' | 'split' | 'splatter' | 'marble'
export type SleevesView = 'sleeve' | 'disc'
export type SleevesScheme =
  'tangerine' | 'aqua' | 'plum' | 'cobalt' | 'moss' | 'rose' | 'mono' | 'night'
export type SleevesOptions = {
  art?: SleevesArt
  vinyl?: SleevesVinyl
  /** `sleeve` (the default): the record sliding out of its cover. `disc`: the record alone. */
  view?: SleevesView
  scheme?: SleevesScheme
  /** A title on the cover, up to 16 characters; on `disc`, two letters on the label. */
  text?: string
  palette?: PaletteName
  /** Unset: no tile. A shape lays it on a tile. */
  shape?: Shape
}

/** Cover ground, ink and three brights. */
const SCHEMES: Record<SleevesScheme, readonly [string, string, string, string, string]> = {
  tangerine: ['#f6dfb6', '#2a2433', '#ef6b2e', '#f4b62e', '#3f7f86'],
  aqua: ['#cfe9e4', '#12323f', '#168b97', '#f2765f', '#f5c654'],
  plum: ['#3c2147', '#f7e6d6', '#e2568c', '#f29f4b', '#8f6bd0'],
  cobalt: ['#2342b0', '#f6f1e4', '#f5b82f', '#f2694f', '#7fb6f2'],
  moss: ['#dfe0b6', '#24331f', '#5b8a3c', '#e2703a', '#f2c14b'],
  rose: ['#f6c4c8', '#4a1830', '#d23a5e', '#f7efe3', '#ef8a3d'],
  mono: ['#ece8e0', '#1c1b1f', '#6e6a72', '#b7b1b3', '#e5553f'],
  night: ['#17203c', '#f3e9d2', '#5b7bf0', '#ef7d8a', '#f2c25a'],
}
export const SLEEVES_ARTS: readonly SleevesArt[] = [
  'sunset',
  'arcs',
  'bloom',
  'stairs',
  'waves',
  'grid',
  'peaks',
  'halves',
  'rays',
  'pebbles',
]
export const SLEEVES_VINYLS: readonly SleevesVinyl[] = [
  'black',
  'colour',
  'split',
  'splatter',
  'marble',
]
export const SLEEVES_VIEWS: readonly SleevesView[] = ['sleeve', 'disc']
export const SLEEVES_SCHEMES = Object.keys(SCHEMES) as readonly SleevesScheme[]
// Black comes up twice as often as each coloured vinyl.
const VINYL_DRAW: readonly SleevesVinyl[] = [
  'black',
  'black',
  'colour',
  'split',
  'splatter',
  'marble',
]

const INK = '#14121c'
const lt = (c: string, t: number) => mix(c, '#ffffff', t)

/** Record covers with the vinyl sliding out. */
export const sleeves: Style<SleevesOptions> = {
  name: 'sleeves',
  options: {
    art: SLEEVES_ARTS,
    vinyl: SLEEVES_VINYLS,
    view: SLEEVES_VIEWS,
    scheme: SLEEVES_SCHEMES,
    palette: PRESETS.all,
    shape: Object.keys(SHAPES),
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('sleeves')
    const art = pk(g, opts.art, SLEEVES_ARTS)
    const vin = pk(g, opts.vinyl, VINYL_DRAW)
    const scheme = pk(g, opts.scheme, SLEEVES_SCHEMES)
    const view = SLEEVES_VIEWS.includes(opts.view as SleevesView) ? opts.view! : 'sleeve'
    const [G, K, A, B, C] = SCHEMES[scheme]
    const [X, Y, Z] = g.pick([
      [A, B, C],
      [B, C, A],
      [C, A, B],
      [A, C, B],
    ] as const)
    const r1 = g.next()
    const r2 = g.next()
    g.next()
    const turn = g.pick([0, 0, 1, 2, 3])
    const spin = g.float(0, 360)
    const pts = Array.from({ length: 16 }, () => [g.next(), g.next(), g.next()] as const)
    const slide = +g.float(63.5, 69).toFixed(1)
    const n = (l: number, h: number, r: number) => Math.round(l + (h - l) * r)
    const text = opts.text == null ? '' : String(opts.text).trim()
    const ground = p('M0 0H60V60H0Z', G)

    // The cover art, in a 60-unit square.
    const D: Record<SleevesArt, () => string> = {
      sunset: () => {
        const y = n(33, 41, r1)
        return (
          ground +
          ci(30, y, 19, X) +
          Array.from({ length: 7 }, (_, i) =>
            p(`M0 ${y + 1 + i * 4.6}H60v${f1(1.2 + i * 0.5)}H0Z`, G),
          ).join('') +
          p(`M0 ${y + 14}Q15 ${y + 8} 30 ${y + 13}T60 ${y + 11}V60H0Z`, Y) +
          p(`M0 ${y + 19}Q18 ${y + 13} 34 ${y + 18}T60 ${y + 17}V60H0Z`, K)
        )
      },
      arcs: () =>
        ground +
        [56, 45, 34, 23, 12]
          .map((r, i) => ci(r1 < 0.5 ? 0 : 30, 60, r * (r1 < 0.5 ? 1 : 0.86), [X, Y, Z, K, G][i]!))
          .join(''),
      bloom: () => {
        const k = n(6, 9, r1)
        return (
          p('M0 0H60V60H0Z', X) +
          Array.from(
            { length: k },
            (_, i) =>
              `<g transform="translate(30 30) rotate(${f1((i * 360) / k + r2 * 40)})">${ell(0, -15, r1 < 0.5 ? 7.6 : 6, 12.6, i % 2 && k % 2 === 0 ? Z : G)}</g>`,
          ).join('') +
          ci(30, 30, 8, Y) +
          ci(30, 30, 3.4, K)
        )
      },
      stairs: () =>
        p('M0 0H60V60H0Z', X) +
        [0, 1, 2, 3]
          .map((i) => p(`M${i * 15} ${45 - i * 12}H60V60H${i * 15}Z`, [Y, G, Z, K][i]!))
          .join('') +
        ci(15, 15, 7.6, G),
      waves: () =>
        ground +
        Array.from({ length: 8 }, (_, i) => {
          const y = 6 + i * 7.4
          const a = 5 + r1 * 5
          return ln(
            `M-4 ${f1(y)}C10 ${f1(y - a)} 20 ${f1(y + a)} 32 ${f1(y)}S52 ${f1(y - a)} 64 ${f1(y)}`,
            [X, K, Y, Z][i % 4]!,
            4,
          )
        }).join(''),
      grid: () =>
        ground +
        pts
          .map(([a, b], i) => {
            const x = (i % 4) * 15
            const y = (i >> 2) * 15
            const c = [X, Y, Z, K][Math.floor(b * 4)]!
            return a < 0.25
              ? p(`M${x} ${y}h15v15h-15Z`, c)
              : a < 0.5
                ? p(`M${x} ${y}h15A15 15 0 0 1 ${x} ${y + 15}Z`, c)
                : a < 0.75
                  ? ci(x + 7.5, y + 7.5, 6, c)
                  : p(`M${x} ${y + 15}L${x + 15} ${y}V${y + 15}Z`, c)
          })
          .join(''),
      peaks: () =>
        p('M0 0H60V60H0Z', X) +
        ci(n(16, 44, r1), 18, 9, Y) +
        p('M-6 60L18 22L42 60Z', Z) +
        p('M18 22L11 33L16 31L19.6 35L25 33Z', G) +
        p('M20 60L43 30L68 60Z', K) +
        p('M43 30L36.6 38.4L41 37L44 40.6L49.4 37.6Z', G),
      halves: () =>
        ground +
        p('M8 28A22 22 0 0 1 52 28Z', X) +
        p('M8 32A22 22 0 0 0 52 32Z', Y) +
        (r1 < 0.5
          ? p('M19 28A11 11 0 0 1 41 28Z', K) + p('M19 32A11 11 0 0 0 41 32Z', Z)
          : ci(19, 43, 4, K) + ci(41, 17, 4, Z)),
      rays: () => {
        const k = 9
        const cy = r1 < 0.5 ? 60 : 44
        return (
          ground +
          Array.from({ length: k }, (_, i) => {
            const a = ((180 + (i * 180) / k + 3) * Math.PI) / 180
            const b = ((180 + ((i + 0.62) * 180) / k + 3) * Math.PI) / 180
            return p(
              poly([
                [30, cy],
                [30 + 90 * Math.cos(a), cy + 90 * Math.sin(a)],
                [30 + 90 * Math.cos(b), cy + 90 * Math.sin(b)],
              ]),
              i % 2 ? X : Z,
            )
          }).join('') +
          (cy < 60 ? p('M0 44H60V60H0Z', K) : '') +
          p(`M14 ${cy}A16 16 0 0 1 46 ${cy}Z`, Y)
        )
      },
      pebbles: () =>
        ground +
        (
          [
            [20, 50, 17, 6, K],
            [34, 39, 14, 5.6, X],
            [25, 28.6, 11, 5, Y],
            [33, 19.6, 8, 4.2, Z],
            [29, 12.4, 5, 3, K],
          ] as const
        )
          .map(([x, y, a, b, c], i) => ell(x + (pts[i]![0] - 0.5) * 5 + 3, y, a, b, c))
          .join(''),
    }

    const rec = (cx: number, cy: number, r: number): string => {
      const base =
        vin === 'black'
          ? '#1d1b21'
          : vin === 'colour' || vin === 'split'
            ? X
            : vin === 'splatter'
              ? lt(Z, 0.35)
              : Y
      const dkv = vin === 'black'
      let s = ci(cx, cy, r, base)
      if (vin === 'split')
        s += `<g transform="rotate(${f1(spin)} ${cx} ${cy})">${p(`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z`, Y)}</g>`
      if (vin === 'splatter')
        s += pts
          .map(([a, b, q], i) => {
            const t = (i / 16) * 6.283 + a
            const d = r * (0.46 + b * 0.34)
            return `<g transform="translate(${f1(cx + d * Math.cos(t))} ${f1(cy + d * Math.sin(t))}) rotate(${f1(t * 57.3)})">${ell(0, 0, r * (0.04 + q * 0.1), r * (0.025 + q * 0.035), i % 2 ? K : X)}</g>`
          })
          .join('')
      if (vin === 'marble')
        s +=
          `<g transform="rotate(${f1(spin)} ${cx} ${cy})">` +
          ln(
            `M${f1(cx - r * 0.8)} ${f1(cy - r * 0.42)}C${f1(cx - r * 0.2)} ${f1(cy - r)} ${f1(cx + r * 0.1)} ${f1(cy - r * 0.1)} ${f1(cx + r * 0.78)} ${f1(cy - r * 0.46)}`,
            lt(Y, 0.5),
            f1(r * 0.17),
          ) +
          ln(
            `M${f1(cx - r * 0.78)} ${f1(cy + r * 0.4)}C${f1(cx - r * 0.2)} ${f1(cy)} ${f1(cx + r * 0.2)} ${f1(cy + r * 0.95)} ${f1(cx + r * 0.76)} ${f1(cy + r * 0.4)}`,
            X,
            f1(r * 0.2),
          ) +
          '</g>'
      s += [0.92, 0.8, 0.68, 0.56]
        .map(
          (k) =>
            `<circle cx="${cx}" cy="${cy}" r="${f1(r * k)}" fill="none" stroke="${dkv ? '#ffffff' : INK}" stroke-opacity="${dkv ? 0.16 : 0.17}" stroke-width="${f1(Math.max(0.5, r * 0.022))}"/>`,
        )
        .join('')
      // Light on the grooves.
      const wedge = (a: number, w: number) => {
        const [q0, q1] = [a - w, a + w].map((z) => (z * Math.PI) / 180) as [number, number]
        return `M${cx} ${cy}L${f1(cx + r * Math.cos(q0))} ${f1(cy + r * Math.sin(q0))}A${r} ${r} 0 0 1 ${f1(cx + r * Math.cos(q1))} ${f1(cy + r * Math.sin(q1))}Z`
      }
      s += p(wedge(-52, 13) + wedge(128, 13), '#ffffff', `opacity="${dkv ? 0.17 : 0.28}"`)
      const L = r * 0.4
      const plain = vin === 'colour' || vin === 'split'
      s +=
        ci(cx, cy, L, plain ? G : X) +
        p(`M${f1(cx - L)} ${cy}A${f1(L)} ${f1(L)} 0 0 0 ${f1(cx + L)} ${cy}Z`, plain ? K : Y)
      const T = [...text].slice(0, 2).join('').toUpperCase()
      if (T && view === 'disc')
        s +=
          ci(cx, cy, L * 0.72, '#fffaf0') +
          `<text x="${cx}" y="${cy}" font-family="${FONT}" font-size="${f1(L * (T.length > 1 ? 0.72 : 0.95))}" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="#1d1b21">${escapeXml(T)}</text>`
      else s += ci(cx, cy, r * 0.055, '#fffaf0')
      return (
        s +
        `<circle cx="${cx}" cy="${cy}" r="${f1(r - 0.5)}" fill="none" stroke="${INK}" stroke-opacity=".28"/>`
      )
    }

    const picks: Record<string, unknown> = { art, vinyl: vin, scheme, view }
    const tile = known(SHAPES, opts.shape)
    if (tile) picks.shape = tile
    if (view === 'disc') {
      const body = rec(50, 50, tile ? 44 : 49)
      return tile
        ? framed(id, tile, G, [], body, picks, undefined, tile)
        : { defs: '', body, picks }
    }
    const CL = id('sl')
    const turned =
      art === 'grid' || art === 'waves' || art === 'stairs' || art === 'halves' ? turn * 90 : 0
    const title = [...text].slice(0, 16).join('')
    const cover =
      `<g transform="translate(3 17) scale(1.1)"><g clip-path="url(#${CL})">` +
      `<g transform="rotate(${turned} 30 30)">${D[art]()}</g>` +
      (title
        ? p('M0 0H60V13H0Z', G) +
          `<text x="4" y="7" font-family="${FONT}" font-size="${f1(Math.min(8.4, 88 / Math.max(6, [...title].length)))}" font-weight="800" dominant-baseline="central" fill="${K}">${escapeXml(title)}</text>`
        : '') +
      p('M0 0H2.4V60H0Z', '#ffffff', 'opacity=".3"') +
      p('M2.4 0H3.2V60H2.4Z', INK, 'opacity=".16"') +
      p('M60 0V60H56Z', INK, 'opacity=".1"') +
      `</g><path d="M.5 .5H59.5V59.5H.5Z" fill="none" stroke="${INK}" stroke-opacity=".22"/></g>`
    const body =
      ell(50, 85.4, 44, 2.6, INK, 'opacity=".16"') +
      rec(slide, 50, 30) +
      p('M69 18.6L72.6 21V80L69 82.4Z', INK, 'opacity=".3"') +
      cover
    const defs = [`<clipPath id="${CL}"><path d="M0 0H60V60H0Z"/></clipPath>`]
    if (!tile) return { defs: defs.join(''), body, picks }
    return framed(
      id,
      tile,
      lt(X, 0.55),
      defs,
      `<g transform="translate(8 8.6) scale(.84)">${body}</g>`,
      picks,
      undefined,
      tile,
    )
  },
}
