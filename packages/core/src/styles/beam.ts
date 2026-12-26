import type { Rendered, Style } from '../create.ts'
import {
  ci,
  ell,
  f1,
  framed,
  hueOf,
  lch,
  ln,
  p,
  pk,
  rr,
  shapeOf,
  SHAPE_NAMES,
  smooth,
  type Pt,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type BeamBody =
  | 'circle'
  | 'bubble'
  | 'sun'
  | 'striped'
  | 'squircle'
  | 'drop'
  | 'heart'
  | 'cloud'
  | 'flower'
  | 'capsule'
  | 'hex'
  | 'scallop'
export type BeamScheme = 'yellow' | 'orange' | 'green' | 'pink' | 'sky' | 'lilac' | 'mint'
export type BeamEyes =
  'dots' | 'arcs' | 'wink' | 'closed' | 'wide' | 'hearts' | 'sparkle' | 'spiral' | 'side' | 'shades'
export type BeamMouth =
  'smile' | 'laugh' | 'grin' | 'o' | 'flat' | 'smirk' | 'tongue' | 'kiss' | 'wavy'
export type BeamExtra =
  'none' | 'blush' | 'hearts' | 'zzz' | 'crown' | 'sparkle' | 'sweat' | 'party' | 'notes'
export type BeamOptions = {
  body?: BeamBody
  scheme?: BeamScheme
  eyes?: BeamEyes
  mouth?: BeamMouth
  extra?: BeamExtra
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const BEAM_BODY: readonly BeamBody[] = [
  'circle',
  'bubble',
  'sun',
  'striped',
  'squircle',
  'drop',
  'heart',
  'cloud',
  'flower',
  'capsule',
  'hex',
  'scallop',
]
const COLS: Record<BeamScheme, readonly [number, number, number]> = {
  yellow: [0.86, 0.16, 92],
  orange: [0.78, 0.15, 65],
  green: [0.74, 0.14, 150],
  pink: [0.78, 0.12, 355],
  sky: [0.8, 0.09, 230],
  lilac: [0.78, 0.1, 300],
  mint: [0.84, 0.11, 165],
}
export const BEAM_SCHEME = Object.keys(COLS) as readonly BeamScheme[]
export const BEAM_EYES: readonly BeamEyes[] = [
  'dots',
  'arcs',
  'wink',
  'closed',
  'wide',
  'hearts',
  'sparkle',
  'spiral',
  'side',
  'shades',
]
export const BEAM_MOUTH: readonly BeamMouth[] = [
  'smile',
  'laugh',
  'grin',
  'o',
  'flat',
  'smirk',
  'tongue',
  'kiss',
  'wavy',
]
export const BEAM_EXTRA: readonly BeamExtra[] = [
  'none',
  'blush',
  'hearts',
  'zzz',
  'crown',
  'sparkle',
  'sweat',
  'party',
  'notes',
]

const xy = (r: number, a: number, cx: number, cy: number): Pt => [
  cx + r * Math.cos(a),
  cy + r * Math.sin(a),
]
const xp = (q: Pt) => f1(q[0]) + ' ' + f1(q[1])
const polyOf = (pts: readonly Pt[]) => 'M' + pts.map(xp).join('L') + 'Z'
const polar = (fn: (t: number) => number) =>
  polyOf(
    Array.from({ length: 72 }, (_, i) => {
      const t = (i / 72) * Math.PI * 2
      return xy(fn(t), t, 50, 52)
    }),
  )
const superE = (t: number, n: number) =>
  Math.pow(Math.pow(Math.abs(Math.cos(t)), n) + Math.pow(Math.abs(Math.sin(t)), n), -1 / n)
const heart = (x: number, y: number, k: number, c: string) =>
  p(
    `M${f1(x)} ${f1(y + 3.6 * k)}C${f1(x - 5.6 * k)} ${f1(y - 0.4 * k)} ${f1(x - 3.6 * k)} ${f1(y - 5 * k)} ${f1(x)} ${f1(y - 2 * k)}C${f1(x + 3.6 * k)} ${f1(y - 5 * k)} ${f1(x + 5.6 * k)} ${f1(y - 0.4 * k)} ${f1(x)} ${f1(y + 3.6 * k)}Z`,
    c,
  )

/** Flat two-tone emoji, lit on the left and shaded on the right, on twelve silhouettes. */
export const beam: Style<BeamOptions> = {
  name: 'beam',
  defaults: { shape: 'squircle' },
  options: {
    body: BEAM_BODY,
    scheme: BEAM_SCHEME,
    eyes: BEAM_EYES,
    mouth: BEAM_MOUTH,
    extra: BEAM_EXTRA,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('beam')
    const h = hueOf(rng)
    const body = pk(g, opts.body, BEAM_BODY)
    const drawnCol = g.pick([
      'yellow',
      'yellow',
      'yellow',
      'orange',
      'green',
      'pink',
      'sky',
      'lilac',
      'mint',
    ] as const)
    const col = BEAM_SCHEME.includes(opts.scheme!) ? opts.scheme! : drawnCol
    const eyes = pk(g, opts.eyes, BEAM_EYES)
    const mouth = pk(g, opts.mouth, BEAM_MOUTH)
    const drawnExtra = g.pick([
      'none',
      'none',
      'blush',
      'hearts',
      'zzz',
      'crown',
      'sparkle',
      'sweat',
      'party',
      'notes',
    ] as const)
    const extra = BEAM_EXTRA.includes(opts.extra!) ? opts.extra! : drawnExtra
    const [l, c, hh] = COLS[col]
    const main = lch(l, c, hh)
    const shade = lch(l - 0.06, c * 1.05, hh - 8)
    const lite = lch(Math.min(0.97, l + 0.08), c * 0.6, hh + 6)
    const ink = lch(0.3, 0.05, 60)
    const bg = lch(0.97, 0.012, h)
    const red = lch(0.62, 0.2, 20)
    const B = {
      circle: 'M50 22A30 30 0 1 1 49.9 22Z',
      bubble: rr(20, 22, 60, 50, 15) + 'M30 70L27 86L43 70Z',
      heart:
        'M50 84C30 71 16 59 16 43C16 30 25 22 35.5 22C42 22 47 26 50 31C53 26 58 22 64.5 22C75 22 84 30 84 43C84 59 70 71 50 84Z',
      cloud:
        'M30 76C19 76 13 68 16 60C10 54 15 44 25 45C24 34 36 27 46 32C51 23 66 24 70 34C80 33 88 42 84 51C91 56 89 69 80 72C77 76 72 76 70 76Z',
      flower: () => polar((t) => 23 + 9 * Math.abs(Math.cos(3 * t))),
      capsule: rr(17, 32, 66, 42, 21),
      hex: () =>
        polyOf(
          Array.from({ length: 6 }, (_, i) => xy(33, (i / 6) * Math.PI * 2 - Math.PI / 2, 50, 53)),
        ),
      scallop: () =>
        smooth(
          Array.from({ length: 32 }, (_, i) =>
            xy(i % 2 ? 28 : 31.5, (i / 32) * Math.PI * 2, 50, 52),
          ),
        ),
      sun: 'M50 28A24 24 0 1 1 49.9 28Z',
      striped: 'M50 22A30 30 0 1 1 49.9 22Z',
      squircle: () => polar((t) => 29 * superE(t, 4.2)),
      drop: 'M50 16C58 30 78 42 78 60C78 76 66 86 50 86C34 86 22 76 22 60C22 42 42 30 50 16Z',
    }[body]
    const d = typeof B === 'function' ? B() : B
    const bl = id('bl')
    const bb = id('bb')
    const defs = [
      `<clipPath id="${bl}"><rect width="50" height="100"/></clipPath>`,
      `<clipPath id="${bb}"><path d="${d}"/></clipPath>`,
    ]
    let s = ''
    if (body === 'sun') {
      let r = ''
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2
        r += `M${xp(xy(29, a, 50, 52))}L${xp(xy(36, a, 50, 52))}`
      }
      s += ln(r, shade, 3.4)
    }
    // Lit on the left: the whole shape in shade, then its left half in the main colour.
    s += p(d, shade) + `<g clip-path="url(#${bl})">${p(d, main)}</g>`
    if (body === 'striped')
      s += `<g clip-path="url(#${bb})">${[28, 40, 64, 76].map((y) => p(`M10 ${y}H90V${y + 5}H10Z`, lite)).join('')}</g>`
    const cy =
      (
        {
          bubble: 46,
          drop: 60,
          heart: 50,
          cloud: 57,
          capsule: 53,
          flower: 52,
          scallop: 53,
        } as Record<string, number>
      )[body] ?? 54
    const ey = cy - 5
    const my = cy + 6
    // The face is drawn larger about its centre, so it still reads at 32px.
    const f0 = s.length
    if (eyes !== 'shades')
      for (const x of [41, 59]) {
        s +=
          eyes === 'dots'
            ? ell(x, ey, 2.2, 3, ink)
            : eyes === 'arcs'
              ? ln(`M${x - 3.6} ${ey + 1.4}Q${x} ${ey - 3.8} ${x + 3.6} ${ey + 1.4}`, ink, 2.2)
              : eyes === 'wink'
                ? x < 50
                  ? ell(x, ey, 2.2, 3, ink)
                  : ln(`M${x - 3.6} ${ey + 1.2}Q${x} ${ey - 3.4} ${x + 3.6} ${ey + 1.2}`, ink, 2.2)
                : eyes === 'closed'
                  ? ln(`M${x - 3.6} ${ey}Q${x} ${ey + 3} ${x + 3.6} ${ey}`, ink, 2.2)
                  : eyes === 'wide'
                    ? ci(x, ey, 4.4, '#fff') + ci(x + 0.6, ey + 0.4, 2.2, ink)
                    : eyes === 'hearts'
                      ? heart(x, ey, 1, red)
                      : eyes === 'sparkle'
                        ? p(
                            `M${x} ${ey - 4.6}Q${x + 0.9} ${ey - 0.9} ${x + 4.6} ${ey}Q${x + 0.9} ${ey + 0.9} ${x} ${ey + 4.6}Q${x - 0.9} ${ey + 0.9} ${x - 4.6} ${ey}Q${x - 0.9} ${ey - 0.9} ${x} ${ey - 4.6}Z`,
                            ink,
                          )
                        : eyes === 'spiral'
                          ? ln(
                              'M' +
                                Array.from({ length: 25 }, (_, i) => {
                                  const t = i / 24
                                  return xp(
                                    xy(0.4 + 3.6 * t, (x < 50 ? 1 : -1) * t * Math.PI * 4, x, ey),
                                  )
                                }).join('L'),
                              ink,
                              1.3,
                            )
                          : ln(`M${x - 3.8} ${ey - 1.2}H${x + 3.6}`, ink, 2) +
                            ell(x + 1.5, ey + 0.9, 1.9, 1.7, ink)
      }
    else
      s +=
        p(rr(32.5, ey - 4.2, 15.5, 8.6, 3.8) + rr(52, ey - 4.2, 15.5, 8.6, 3.8), ink) +
        ln(`M47 ${ey - 1.4}Q50 ${ey - 3} 53 ${ey - 1.4}`, ink, 1.8) +
        ln(
          `M35.5 ${ey - 1.6}L38.5 ${ey - 2.6}M55 ${ey - 1.6}L58 ${ey - 2.6}`,
          '#fff',
          1.1,
          'opacity=".7"',
        )
    const tongueC = lch(0.7, 0.15, 15)
    s += {
      smile: () => ln(`M43 ${my}Q50 ${my + 5.6} 57 ${my}`, ink, 2.2),
      laugh: () =>
        p(`M42 ${my - 1}H58Q58 ${my + 9} 50 ${my + 9}Q42 ${my + 9} 42 ${my - 1}Z`, ink) +
        ell(50, my + 6, 4, 2.2, tongueC),
      grin: () =>
        p(`M41 ${my - 1}H59Q59 ${my + 8} 50 ${my + 8}Q41 ${my + 8} 41 ${my - 1}Z`, ink) +
        p(rr(42.6, my - 1, 14.8, 3, 1.2), '#fff'),
      o: () => ell(50, my + 2, 2.6, 3.2, ink),
      flat: () => ln(`M45 ${my + 1.4}H55`, ink, 2.2),
      smirk: () => ln(`M44 ${my + 1.6}Q51 ${my + 3.6} 56.6 ${my - 1}`, ink, 2.2),
      tongue: () =>
        ln(`M43 ${my}Q50 ${my + 5.2} 57 ${my}`, ink, 2.2) +
        p(
          `M46.8 ${my + 3}V${my + 6.2}A3.2 3.2 0 0 0 53.2 ${my + 6.2}V${my + 3}Z`,
          tongueC,
          `stroke="${ink}" stroke-width="1.3"`,
        ),
      kiss: () =>
        ln(
          `M48.4 ${my - 1.6}Q53.4 ${my - 1} 50 ${my + 1.4}Q53.4 ${my + 2.6} 48.4 ${my + 4.4}`,
          ink,
          2,
        ),
      wavy: () =>
        ln(
          `M42 ${my + 1.2}Q44.7 ${my - 1.4} 47.4 ${my + 1.2}T52.6 ${my + 1.2}T58 ${my + 1.2}`,
          ink,
          2,
        ),
    }[mouth]()
    s =
      s.slice(0, f0) +
      `<g transform="translate(50 ${cy}) scale(1.15) translate(-50 ${-cy})">${s.slice(f0)}</g>`
    const blush = lch(0.72, 0.14, 15)
    const gold = lch(0.74, 0.15, 70)
    if (extra === 'blush')
      s +=
        ell(35, cy + 2, 4, 2.4, blush, 'opacity=".55"') +
        ell(65, cy + 2, 4, 2.4, blush, 'opacity=".55"')
    if (extra === 'hearts')
      s += heart(22, 26, 1.2, red) + heart(80, 30, 1, red) + heart(76, 74, 0.8, red)
    if (extra === 'zzz') s += ln('M70 16H77L70 23H77M80 8H85L80 13H85', ink, 1.6)
    const topY =
      ({ heart: 7, capsule: 10, sun: 6, cloud: 3, flower: 1 } as Record<string, number>)[body] ?? 0
    const TY = (x: string) => (topY ? `<g transform="translate(0 ${topY})">${x}</g>` : x)
    if (extra === 'crown')
      s += TY(p('M41 22L41 12L46 17L50 10L54 17L59 12L59 22Z', gold, 'stroke-linejoin="round"'))
    if (extra === 'sparkle') s += p('M80 14Q81 20 87 21Q81 22 80 28Q79 22 73 21Q79 20 80 14Z', gold)
    if (extra === 'sweat')
      s += p(
        'M74 28C70.6 33.4 70 36.6 74 37.2C78 36.6 77.4 33.4 74 28Z',
        lch(0.84, 0.08, 230),
        `stroke="${lch(0.5, 0.1, 240)}" stroke-width="1"`,
      )
    if (extra === 'party') {
      const hc = lch(0.66, 0.18, (hh + 150) % 360)
      s += TY(
        p('M38 24L49 4L60 22Z', hc, `stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"`) +
          ln('M42.6 17L55 15M45.8 11L52.6 10', lch(0.95, 0.05, 90), 1.6) +
          ci(49, 4, 3, lch(0.86, 0.15, 95), `stroke="${ink}" stroke-width="1"`),
      )
    }
    if (extra === 'notes')
      s +=
        ln('M76 30V17L85 14V27', ink, 1.5) +
        ell(73.6, 30, 2.6, 2, ink, 'transform="rotate(-18 73.6 30)"') +
        ell(82.6, 27, 2.6, 2, ink, 'transform="rotate(-18 82.6 27)"')
    return framed(id, shapeOf(opts.shape), bg, defs, s, { body, scheme: col, eyes, mouth, extra })
  },
}
