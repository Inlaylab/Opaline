import type { Rendered, Style } from '../create.ts'
import {
  ci,
  clip,
  ell,
  f1,
  framed,
  lch,
  lg,
  ln,
  p,
  pk,
  rg,
  shapeOf,
  SHAPE_NAMES,
  st,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type MassingForm =
  | 'twist'
  | 'sway'
  | 'bloom'
  | 'vault'
  | 'ring'
  | 'twins'
  | 'terraces'
  | 'spire'
  | 'helix'
  | 'cantilever'
  | 'dome'
  | 'loop'
export type MassingScheme = 'pearl' | 'champagne' | 'graphite' | 'copper' | 'jade' | 'aurora'
export type MassingBackdrop = 'dawn' | 'day' | 'dusk' | 'night'
export type MassingSite = 'plaza' | 'water' | 'garden'
export type MassingOptions = {
  form?: MassingForm
  /** The building's glass and edges. */
  scheme?: MassingScheme
  /** The sky and its light: glass glows after sunset. */
  backdrop?: MassingBackdrop
  /** What the building stands on. */
  site?: MassingSite
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const MASSING_FORMS: readonly MassingForm[] = [
  'twist',
  'sway',
  'bloom',
  'vault',
  'ring',
  'twins',
  'terraces',
  'spire',
  'helix',
  'cantilever',
  'dome',
  'loop',
]
type L3 = readonly [number, number, number]
/** [edge, glass] */
const SCHEMES: Record<MassingScheme, readonly [L3, L3]> = {
  pearl: [
    [0.97, 0.008, 85],
    [0.5, 0.075, 225],
  ],
  champagne: [
    [0.93, 0.05, 82],
    [0.42, 0.06, 235],
  ],
  graphite: [
    [0.72, 0.02, 265],
    [0.27, 0.035, 262],
  ],
  copper: [
    [0.8, 0.1, 50],
    [0.36, 0.06, 215],
  ],
  jade: [
    [0.94, 0.03, 165],
    [0.5, 0.085, 178],
  ],
  aurora: [
    [0.95, 0.02, 300],
    [0.52, 0.13, 285],
  ],
}
/** [horizon, zenith, ground] */
const SKIES: Record<MassingBackdrop, readonly [L3, L3, L3]> = {
  dawn: [
    [0.9, 0.055, 50],
    [0.8, 0.085, 20],
    [0.87, 0.04, 40],
  ],
  day: [
    [0.95, 0.025, 220],
    [0.82, 0.065, 235],
    [0.91, 0.018, 215],
  ],
  dusk: [
    [0.76, 0.12, 45],
    [0.45, 0.12, 300],
    [0.42, 0.075, 295],
  ],
  night: [
    [0.42, 0.08, 265],
    [0.2, 0.05, 272],
    [0.26, 0.045, 268],
  ],
}
export const MASSING_SCHEMES = Object.keys(SCHEMES) as readonly MassingScheme[]
export const MASSING_BACKDROPS = Object.keys(SKIES) as readonly MassingBackdrop[]
export const MASSING_SITES: readonly MassingSite[] = ['plaza', 'water', 'garden']

/** A screen point and its depth (larger is nearer). */
type Q3 = readonly [number, number, number]
type Ring = number | ((a: number) => number | readonly [number, number])
/** A floor plan: its outline, turn, and offset. */
type Plan = readonly [Ring, number, number, number]
type StackOpts = {
  n?: number
  z0?: number
  edge?: number
  key?: number
  roof?: boolean
  fins?: number
}
const TAU = 6.28319

/**
 * Futuristic buildings as fine study models. Each is worked out in 3D as floors, ribs or facets
 * that turn, sway, swell or step with height, then drawn from the ground up under one light.
 */
export const massing: Style<MassingOptions> = {
  name: 'massing',
  defaults: { shape: 'squircle' },
  options: {
    form: MASSING_FORMS,
    scheme: MASSING_SCHEMES,
    backdrop: MASSING_BACKDROPS,
    site: MASSING_SITES,
    palette: PRESETS.scene,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('massing-forms')
    const form = pk(g, opts.form, MASSING_FORMS)
    const scheme = pk(g, opts.scheme, MASSING_SCHEMES)
    const sky = pk(g, opts.backdrop, MASSING_BACKDROPS)
    const site = pk(g, opts.site, MASSING_SITES)
    const a0 = g.float(0, TAU)
    const v1 = g.float(0, 1)
    const v2 = g.float(0, 1)
    const dir = g.pick([-1, 1])
    const hs = g.float(-8, 8)
    // The form's own counts (lobes, tiers) and the night's stars come from their own forks.
    const gf = rng.fork('massing-detail')
    const [E, G] = SCHEMES[scheme]
    const late = sky === 'dusk' || sky === 'night'
    const dk = sky === 'night' ? -0.16 : sky === 'dusk' ? -0.07 : 0
    const C = (c: L3, d: number, k = 1) =>
      lch(Math.max(0.06, Math.min(0.99, c[0] + d)), c[1] * k, c[2] + hs)
    const S2 = 0.4
    const C2 = 0.917
    const GY = 79
    const az = 0.62 + v2 * 0.3
    const ca = Math.cos(az)
    const sa = Math.sin(az)
    const P = (x: number, y: number, z: number): Q3 => {
      const X = x * ca - y * sa
      const D = x * sa + y * ca
      return [50 + X, GY + D * S2 - z * C2, D]
    }
    const s2 = (q: readonly number[]) => f1(q[0]!) + ' ' + f1(q[1]!)
    // Light comes from the left; glass runs from a bright edge to a deep one, and glows after sunset.
    const gl = late
      ? st(0, C(G, 0.06 + dk)) +
        st(0.3, C(G, 0.2 + dk, 0.8)) +
        st(0.46, lch(0.86, 0.1, 80)) +
        st(0.56, lch(0.8, 0.12, 68)) +
        st(0.74, C(G, 0.02 + dk)) +
        st(1, C(G, -0.14 + dk))
      : st(0, C(G, 0.16)) + st(0.24, C(G, 0.34, 0.55)) + st(0.4, C(G, 0.08)) + st(1, C(G, -0.16))
    const defs: string[] = [
      lg(id('gl'), 0, 0, 1, 0, gl),
      lg(
        id('ed'),
        0,
        0,
        1,
        0,
        st(0, C(E, -0.02 + dk)) +
          st(0.28, C(E, 0.03 + dk, 0.7)) +
          st(0.62, C(E, -0.1 + dk)) +
          st(1, C(E, -0.27 + dk, 1.3)),
      ),
      lg(id('tp'), 0, 0, 1, 1, st(0, C(E, 0.03 + dk * 0.8, 0.8)) + st(1, C(E, -0.08 + dk))),
    ]
    const GL = `url(#${id('gl')})`
    const ED = `url(#${id('ed')})`
    const TP = `url(#${id('tp')})`

    // Floors: a stack of plans, drawn back to front by key.
    const items: [number, string][] = []
    const put = (k: number, d: string) => items.push([k, d])
    const outline = (f: Plan, z: number, n: number): Q3[] =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * TAU
        const [r, tn, dx, dy] = f
        const c = Math.cos(tn)
        const q = Math.sin(tn)
        const R = typeof r === 'function' ? r(a) : r
        const [x, y] = typeof R === 'number' ? [R * Math.cos(a), R * Math.sin(a)] : R
        return P(dx + x * c - y * q, dy + x * q + y * c, z)
      })
    const grow = (f: Plan, k: number): Plan => {
      const r = f[0]
      return [
        typeof r === 'function'
          ? (a: number) => {
              const v = r(a)
              return typeof v === 'number' ? v * k : ([v[0] * k, v[1] * k] as const)
            }
          : r * k,
        f[1],
        f[2],
        f[3],
      ]
    }
    const wide = (f: Plan) => {
      const v = typeof f[0] === 'function' ? f[0](0.4) : f[0]
      return typeof v === 'number' ? v : Math.hypot(v[0], v[1])
    }
    const path = (Q: readonly Q3[]) => 'M' + Q.map(s2).join('L') + 'Z'
    const ends = (Q: readonly Q3[]) => {
      let l = 0
      let r = 0
      for (let i = 1; i < Q.length; i++) {
        if (Q[i]![0] < Q[l]![0]) l = i
        if (Q[i]![0] > Q[r]![0]) r = i
      }
      return [l, r] as const
    }
    const my = (a: readonly Q3[]) => a.reduce((s, q) => s + q[1], 0) / a.length
    /** The picture of an outline pushed straight up: its near half stays, its far half rises. */
    const sweep = (Q: readonly Q3[], dz: number) => {
      const n = Q.length
      const [l, r] = ends(Q)
      const h = dz * C2
      const A: Q3[] = []
      const B: Q3[] = []
      for (let i = l; ; i = (i + 1) % n) {
        A.push(Q[i]!)
        if (i === r) break
      }
      for (let i = r; ; i = (i + 1) % n) {
        B.push(Q[i]!)
        if (i === l) break
      }
      const up = (q: Q3) => s2([q[0], q[1] - h])
      return (
        'M' +
        (my(A) > my(B) ? [...A.map(s2), ...B.map(up)] : [...A.map(up), ...B.map(s2)]).join('L') +
        'Z'
      )
    }
    /** The near half of an outline, left to right. */
    const near = (Q: readonly Q3[]) => {
      const n = Q.length
      const [l, r] = ends(Q)
      const A: Q3[] = []
      const B: Q3[] = []
      for (let i = l; ; i = (i + 1) % n) {
        A.push(Q[i]!)
        if (i === r) break
      }
      for (let i = l; ; i = (i + n - 1) % n) {
        B.push(Q[i]!)
        if (i === r) break
      }
      return my(A) > my(B) ? A : B
    }
    /** `fins`: fine vertical blades that follow the building up, so a turn or a sway reads. */
    const stack = (
      plan: (t: number) => Plan,
      H: number,
      N: number,
      { n = 20, z0 = 0, edge = 0.8, key = 0, roof = true, fins = 0 }: StackOpts = {},
    ) => {
      const h = H / N
      let d = ''
      for (let i = 0; i < N; i++) {
        const f = plan(i / (N - 1 || 1))
        const z = z0 + i * h
        const nx = i < N - 1 ? plan((i + 1) / (N - 1)) : null
        const T = outline(f, z + h, n)
        d += p(sweep(outline(grow(f, 0.97), z, n), h), GL)
        d +=
          !nx || wide(f) - wide(nx) > 0.8 || Math.hypot(nx[2] - f[2], nx[3] - f[3]) > 0.7
            ? p(path(T), TP, `stroke="${ED}" stroke-width="${edge}" stroke-linejoin="round"`)
            : ln('M' + near(T).map(s2).join('L'), ED, edge)
      }
      if (fins) {
        let L1 = ''
        for (let k = 0; k < fins; k++) {
          let on = false
          for (let i = 0; i <= 11; i++) {
            const t = i / 11
            const m = grow(plan(t), 1.01)
            const a = (k / fins) * TAU
            const v = typeof m[0] === 'function' ? m[0](a) : m[0]
            const [x, y] = typeof v === 'number' ? [v * Math.cos(a), v * Math.sin(a)] : v
            const c = Math.cos(m[1])
            const q = Math.sin(m[1])
            const X = x * c - y * q
            const Y = x * q + y * c
            const see = X * sa + Y * ca > -0.6
            if (see) L1 += (on ? 'L' : 'M') + s2(P(m[2] + X, m[3] + Y, z0 + t * H))
            on = see
          }
        }
        d += ln(L1, C(E, 0.02 + dk), 0.5, 'opacity=".85"')
      }
      if (roof)
        d += p(
          path(outline(grow(plan(1), 0.62), z0 + H, 14)),
          late ? lch(0.84, 0.1, 80) : C(G, 0.1),
          `opacity="${late ? 0.85 : 0.5}"`,
        )
      put(key, d)
    }
    const sg = (v: number, e: number) => Math.sign(v) * Math.pow(Math.abs(v), e)
    const sq =
      (R: number, e = 0.45, b = R) =>
      (a: number) =>
        [R * sg(Math.cos(a), e), b * sg(Math.sin(a), e)] as const
    const oval = (a1: number, b1: number) => (a: number) =>
      (a1 * b1) / Math.hypot(b1 * Math.cos(a), a1 * Math.sin(a))
    const lobes =
      (R: number, m: number, k: number, ph = 0) =>
      (a: number) =>
        R * (1 + k * Math.cos(m * a + ph))
    const mast = (x: number, y: number, z: number, h: number, w = 0.9) => {
      const a = P(x, y, z)
      const b = P(x, y, z + h)
      return p(
        `M${f1(a[0] - w)} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}L${f1(a[0] + w)} ${f1(a[1])}Z`,
        ED,
      )
    }
    const base = (R: number, k = 2) =>
      stack(() => [R, 0, 0, 0], k, 1, { key: -50, n: 26, roof: false })
    const glow = (k: number) => (late ? lch(0.84, 0.11, 75) : C(G, k))
    let foot = 20
    const FORMS: Record<MassingForm, () => void> = {
      twist: () => {
        const H = 50 + v1 * 8
        const tw = dir * (1.3 + v2 * 0.9)
        stack(
          (t) => [sq(10.8 * (1 - 0.3 * t + 0.08 * Math.sin(t * 3.14)), 0.4), a0 + tw * t, 0, 0],
          H,
          19,
          { z0: 3, n: 20, fins: 16 },
        )
        base(19, 3)
        foot = 19
      },
      sway: () => {
        const H = 48 + v1 * 8
        const am = 3.4 + v2 * 1.6
        stack(
          (t) => [
            oval(13.4 - 3 * t, 8.6 - 1.8 * t),
            0.3 + dir * 0.9 * t,
            am * Math.sin(t * 5.2 + a0) - am * Math.sin(a0) * (1 - t),
            am * 0.7 * Math.cos(t * 4.4 + a0) - am * 0.7 * Math.cos(a0) * (1 - t),
          ],
          H,
          17,
          { z0: 2, n: 16, fins: 8 },
        )
        base(20, 2)
        foot = 20
      },
      bloom: () => {
        const m = gf.pick([5, 7, 9])
        const H = 24 + v1 * 6
        stack(
          (t) => [
            lobes(8 + 17 * Math.pow(t, 1.7) + 2 * (1 - t), m, 0.05 + 0.12 * t, a0),
            dir * 0.5 * t,
            0,
            0,
          ],
          H,
          9,
          { z0: 2, n: m * 4, roof: false },
        )
        const Q = (r: number, z: number) =>
          outline([lobes(r, m, 0.17, a0), dir * 0.5, 0, 0], z, m * 4)
        const c = P(0, 0, H - 0.6)
        put(
          5,
          p(path(Q(20.6, H + 1.2)), GL) +
            p(path(Q(18.8, H - 0.4)), C(G, -0.1 + dk)) +
            Array.from({ length: m }, (_, i) => {
              const a = (i * TAU - a0) / m + dir * 0.5
              const q = P(0, 0, H - 1)
              const w = P(24.6 * Math.cos(a), 24.6 * Math.sin(a), H + 2)
              return ln(`M${s2(q)}L${s2(w)}`, C(E, dk), 1.1)
            }).join('') +
            ell(c[0], c[1], 5, 2.2, late ? lch(0.88, 0.12, 80) : C(E, dk)),
        )
        base(17, 2)
        foot = 20
      },
      vault: () => {
        // A hall of ribs whose arches swell and lean.
        const N = 15
        const L = 27
        const sec = (i: number) => {
          const t = i / (N - 1)
          return [
            -L + 2 * L * t,
            8 + 11 * Math.sin(Math.PI * (0.1 + 0.82 * t)),
            (11 + 29 * Math.pow(Math.sin(Math.PI * (0.12 + 0.62 * t)), 1.5)) * (1 + 0.14 * v1),
            dir * 4 * Math.sin(t * 3.14),
          ] as const
        }
        const arch = (i: number, k: number, q = 13): Q3[] => {
          const [y, w, h, lean] = sec(i)
          return Array.from({ length: q }, (_, j) => {
            const c = Math.cos((Math.PI * j) / (q - 1))
            const z = P(
              w * k * Math.sign(c) * Math.pow(Math.abs(c), 0.8),
              y,
              h * k * Math.sin((Math.PI * j) / (q - 1)),
            )
            return [z[0] + lean * 0.3, z[1], z[2]] as const
          })
        }
        const band = (A: Q3[], B: Q3[]) =>
          'M' + A.map(s2).join('L') + 'L' + B.slice().reverse().map(s2).join('L') + 'Z'
        let d = ''
        for (let i = 0; i < N; i++) {
          if (i) d += p(band(arch(i - 1, 0.95), arch(i, 0.95)), GL, 'opacity=".92"')
          d += p(band(arch(i, 1), arch(i, 0.88)), ED)
        }
        const F = arch(N - 1, 0.88)
        const [F0, F12] = [F[0]!, F[12]!]
        d +=
          p(path(F), GL) +
          F.slice(2, -2)
            .filter((_, i) => i % 2)
            .map((q) =>
              ln(
                `M${s2(q)}V${f1(F0[1] + (F12[1] - F0[1]) * ((q[0] - F0[0]) / (F12[0] - F0[0])))}`,
                C(E, dk - 0.05),
                0.6,
              ),
            )
            .join('')
        put(0, d)
        foot = 25
      },
      ring: () => {
        const R = 22 + v1 * 2
        const w = 6.6
        const N = 5
        const tl = 0.16 + v2 * 0.12
        const ring = (r: number, z: number, n = 24) =>
          Array.from({ length: n }, (_, i) => {
            const a = (i / n) * TAU
            return P(r * Math.cos(a), r * Math.sin(a), z + 10 + tl * r * Math.cos(a - a0))
          })
        const hole = (r: number, z: number) => 'M' + ring(r, z).reverse().map(s2).join('L') + 'Z'
        let d = ''
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * TAU + a0
          const x = (R - 3) * Math.cos(a)
          const y = (R - 3) * Math.sin(a)
          d += ln(
            `M${s2(P(x, y, 0))}L${s2(P(x, y, 10 + tl * R * Math.cos(a - a0)))}`,
            C(E, -0.1 + dk),
            1.8,
          )
        }
        for (let i = 0; i < N; i++) {
          const z = i * 2.5
          const out = R * (1 + 0.035 * Math.sin((i / (N - 1)) * 3.14))
          const h = hole(R - w, z)
          d +=
            p(path(ring(out, z)) + h, GL) +
            p(path(ring(out * 0.99, z + 1)) + h, GL) +
            p(path(ring(out, z + 1.9)) + h, ED)
        }
        d +=
          p(path(ring(R, N * 2.5)) + hole(R - w, N * 2.5), TP) +
          ln(
            path(ring(R - w * 0.5, N * 2.5)),
            late ? lch(0.86, 0.12, 80) : C(G, 0.12),
            1.2,
            'opacity=".8"',
          )
        put(0, d)
        stack((t) => [4.4 - 1.2 * t, 0, 0, 0], 7, 3, { key: -5, n: 14 })
        foot = 22
      },
      twins: () => {
        const H = 46 + v1 * 10
        const H2 = H * (0.76 + v2 * 0.1)
        const gap = (t: number) => 9.4 - 3.6 * Math.sin(t * 3.14 * 0.9)
        stack(
          (t) => [oval(8.2 - 2 * t, 6.2 - 1.2 * t), 0.2 - dir * 0.8 * t, -gap(t), gap(t) * 0.5],
          H,
          14,
          {
            z0: 2,
            key: 1,
            n: 12,
            fins: 6,
          },
        )
        stack(
          (t) => [oval(8.6 - 2.4 * t, 6.4 - 1.4 * t), 0.2 + dir * 0.8 * t, gap(t), -gap(t) * 0.5],
          H2,
          11,
          {
            z0: 2,
            key: 0,
            n: 12,
            fins: 6,
          },
        )
        // Two sky bridges between the towers.
        for (let k = 0; k < 2; k++) {
          const z = H2 * 0.6 + k * 2.6
          const a = [gap(0.6) * 0.8, -gap(0.6) * 0.4] as const
          put(
            0.5,
            ln(
              `M${s2(P(a[0], a[1] + 1.4, z))}L${s2(P(-a[0], -a[1] + 1.4, z))}`,
              k ? C(E, -0.03 + dk) : glow(0.05),
              k ? 1.5 : 2.6,
            ),
          )
        }
        base(21, 2)
        foot = 21
      },
      terraces: () => {
        const m = gf.pick([3, 4, 5])
        const H = 25 + v1 * 8
        const N = 10
        const h = H / N
        const pl = (t: number): Plan => [
          (a) =>
            (25 - 17 * t) *
            (1 + 0.13 * Math.cos(m * a + a0) + 0.07 * Math.cos((m + 2) * a + a0 * 2)),
          dir * 0.5 * t,
          3 * t * Math.cos(a0),
          3 * t * Math.sin(a0),
        ]
        let d = ''
        for (let i = 0; i < N; i++) {
          const f = pl(i / (N - 1))
          const z = i * h
          d +=
            p(sweep(outline(grow(f, 0.95), z, 26), h * 0.7), GL) +
            p(sweep(outline(f, z + h * 0.66, 26), h * 0.34), ED) +
            p(
              path(outline(f, z + h, 26)),
              i % 2 ? lch(0.66 + dk, 0.1, 145) : lch(0.72 + dk, 0.1, 138),
            )
        }
        put(0, d)
        const q = P(3 * Math.cos(a0), 3 * Math.sin(a0), H)
        const cap = `M${f1(q[0] - 5.6)} ${f1(q[1])}A5.6 6 0 0 1 ${f1(q[0] + 5.6)} ${f1(q[1])}`
        put(
          1,
          ell(q[0], q[1], 5.6, 2.4, GL) + ln(cap, C(E, dk), 0.9) + p(cap + 'Z', GL, 'opacity=".7"'),
        )
        foot = 25
      },
      spire: () => {
        const H = 54 + v1 * 5
        stack(
          (t) => [
            lobes(12.4 * Math.pow(1 - t, 0.72) + 1.5, 3, 0.24 - 0.1 * t),
            a0 + dir * 0.7 * t,
            0,
            0,
          ],
          H,
          20,
          { z0: 2, n: 18, roof: false, fins: 9 },
        )
        put(1, mast(0, 0, H + 1.6, 11))
        base(19, 2)
        foot = 19
      },
      helix: () => {
        const H = 48 + v1 * 7
        const tn = dir * (8 + v2 * 3)
        const a = P(0, 0, 0)
        const b = P(0, 0, H + 5)
        put(
          -1,
          p(
            `M${f1(a[0] - 3)} ${f1(a[1])}L${f1(b[0] - 2.4)} ${f1(b[1])}H${f1(b[0] + 2.4)}L${f1(a[0] + 3)} ${f1(a[1])}Z`,
            ED,
          ),
        )
        stack(
          (t) => [
            10.6 - 3.4 * t,
            0,
            (6 - 1.6 * t) * Math.cos(a0 + tn * t),
            (6 - 1.6 * t) * Math.sin(a0 + tn * t),
          ],
          H,
          18,
          { z0: 2, n: 16 },
        )
        base(20, 2)
        foot = 20
      },
      cantilever: () => {
        const n = gf.pick([4, 5])
        const h = n === 4 ? 11.4 : 9.4
        let z = 2
        for (let i = 0; i < n; i++) {
          const L = (i % 2 ? 17 : 19.5) - i * 1.1
          const tn = (i % 2 ? 1.5708 : 0) + dir * (0.1 + v1 * 0.22) * i
          const sh = (i % 2 ? 5 : 3.4) * (i % 4 > 1 ? -1 : 1) * dir
          stack(
            () => [sq(L, 0.16, 6.6 - 0.3 * i), tn, sh * Math.cos(tn), sh * Math.sin(tn)],
            h,
            3,
            {
              z0: z,
              n: 16,
              key: i,
              edge: 1,
              roof: i === n - 1,
            },
          )
          z += h + 0.3
        }
        base(17, 2)
        foot = 20
      },
      dome: () => {
        const R = 25 + v1 * 2
        const m = 16
        const rows = 6
        const V = (i: number, j: number) => {
          const b = (j / rows) * 1.5708
          const a = ((i + (j % 2) * 0.5) / m) * TAU + a0 * 0.1
          return P(
            R * Math.cos(b) * Math.cos(a),
            R * Math.cos(b) * Math.sin(a),
            R * 0.98 * Math.sin(b),
          )
        }
        defs.push(
          rg(
            id('dm'),
            0.34,
            0.26,
            0.85,
            late
              ? st(0, lch(0.92, 0.09, 85)) + st(0.4, lch(0.76, 0.12, 65)) + st(1, C(G, -0.08 + dk))
              : st(0, C(G, 0.4, 0.4)) + st(0.4, C(G, 0.16, 0.8)) + st(1, C(G, -0.12)),
          ),
        )
        const T = Array.from({ length: 19 }, (_, i) => {
          const a = (Math.PI * i) / 18
          return [50 - R * Math.cos(a), GY - R * Math.sin(a)] as const
        })
        let d = p(
          'M' + T.map(s2).join('L') + `A${f1(R)} ${f1(R * S2)} 0 0 1 ${f1(50 - R)} ${GY}Z`,
          `url(#${id('dm')})`,
        )
        let L1 = ''
        for (let j = 0; j < rows; j++)
          for (let i = 0; i < m; i++) {
            const A = V(i, j)
            if (A[2] <= -4 - j * 1.5) continue
            if (j < rows - 1)
              L1 += `M${s2(V(i + (j % 2 ? 0 : -1), j + 1))}L${s2(A)}L${s2(V(i + (j % 2 ? 1 : 0), j + 1))}`
            const A2 = V(i + 1, j)
            if (j && A2[2] > -4 - j * 1.5) L1 += `M${s2(A)}L${s2(A2)}`
          }
        d +=
          ln(L1, C(E, 0.02 + dk), 0.75) +
          ln(`M${f1(50 - R)} ${GY}A${f1(R)} ${f1(R * S2)} 0 0 0 ${f1(50 + R)} ${GY}`, ED, 2.2)
        put(0, d)
        foot = 27
      },
      loop: () => {
        // One building bent into a leaning arch.
        const N = 30
        const Rx = 19 + v1 * 3
        const Hh = 40 + v2 * 8
        const lean = dir * 7
        type Seg = { x: number; y: number; z: number; w: number; nx: number; nz: number }
        const Q: Seg[] = Array.from({ length: N + 1 }, (_, i) => {
          const a = Math.PI * (i / N)
          const tx = -Math.sin(a) * Rx
          const tz = Math.cos(a) * Hh * 0.9
          const L = Math.hypot(tx, tz) || 1
          return {
            x: Rx * Math.cos(a),
            y: lean * Math.sin(a),
            z: Hh * Math.pow(Math.sin(a), 0.82),
            w: 6.8 - 2.4 * Math.sin(a),
            nx: tz / L,
            nz: -tx / L,
          }
        })
        const sc = (q: Seg, k = 1) =>
          [
            [1, 1],
            [1, -1],
            [-1, -1],
            [-1, 1],
          ].map(([a, b]) =>
            P(
              q.x + q.nx * q.w * k * a! * 0.8,
              q.y + b! * q.w * k,
              Math.max(0, q.z + q.nz * q.w * k * a! * 0.8),
            ),
          )
        const cr = (o: Q3, a: Q3, b: Q3) =>
          (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
        const half = (arr: Q3[]) => {
          const h: Q3[] = []
          for (const q of arr) {
            while (h.length > 1 && cr(h[h.length - 2]!, h[h.length - 1]!, q) <= 0) h.pop()
            h.push(q)
          }
          h.pop()
          return h
        }
        const hull = (pts: Q3[]) => {
          const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1])
          return half(s).concat(half(s.slice().reverse()))
        }
        const seg = Array.from({ length: N }, (_, i) => i).sort((a, b) => Q[a]!.z - Q[b]!.z)
        let d = ''
        for (const i of seg) {
          const A = Q[i]!
          const B = Q[i + 1]!
          const [lo, hi] = A.z < B.z ? [A, B] : [B, A]
          const mix = (u: number, v: number) => u + (v - u) * 0.62
          const md: Seg = {
            x: mix(lo.x, hi.x),
            y: mix(lo.y, hi.y),
            z: mix(lo.z, hi.z),
            w: (A.w + B.w) / 2,
            nx: (A.nx + B.nx) / 2,
            nz: (A.nz + B.nz) / 2,
          }
          d +=
            p(path(hull([...sc(lo, 0.94), ...sc(md, 0.94)])), GL) +
            p(path(hull([...sc(md), ...sc(hi)])), ED)
        }
        put(0, d)
        base(26, 1.6)
        foot = 26
      },
    }
    FORMS[form]()

    // Sky, ground, shadow, water.
    const [k1, k2, k3] = SKIES[sky]
    const L = (c: L3, d = 0, k = 1) =>
      lch(Math.max(0.05, Math.min(0.99, c[0] + d)), c[1] * k, c[2] + hs)
    defs.push(
      lg(id('sk'), 0, 0, 0, 1, st(0, L(k2)) + st(0.78, L(k1))),
      lg(id('gd'), 0, 0, 0, 1, st(0, L(k3, 0.03)) + st(1, L(k3, -0.07))),
      lg(id('sh'), 0, 0, 1, 0, st(0, '#0d0a1c', late ? 0.42 : 0.3) + st(1, '#0d0a1c', 0)),
    )
    const sun = [22 + v1 * 56, 24 + v2 * 14] as const
    const hz = 66
    const gs = rng.fork('massing-stars')
    let s = `<rect width="100" height="100" fill="url(#${id('sk')})"/>`
    if (sky === 'night')
      s +=
        Array.from({ length: 9 }, () =>
          ci(gs.float(4, 96), gs.float(4, 44), gs.float(0.25, 0.6), '#fff', 'opacity=".8"'),
        ).join('') + ci(sun[0], sun[1] - 4, 5, lch(0.93, 0.03, 95), 'opacity=".92"')
    else {
      const day = sky === 'day'
      const c = day ? '#fff' : lch(0.93, 0.09, 75)
      s +=
        ci(sun[0], sun[1], day ? 9 : 12, c, `opacity="${day ? 0.5 : 0.6}"`) +
        ci(sun[0], sun[1], day ? 15 : 20, c, 'opacity=".18"')
    }
    s += p(`M0 ${hz}Q50 ${hz - 3} 100 ${hz}V100H0Z`, `url(#${id('gd')})`)
    const drawn = items
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1])
      .join('')
    const big = ['spire', 'twist', 'sway', 'helix'].includes(form) ? 1 : 1.12
    let w = ''
    if (site === 'water') {
      w += ell(50, GY + 2, foot + 17, (foot + 17) * 0.4, lch(late ? 0.4 + dk : 0.8, 0.06, 225))
      defs.push(
        `<clipPath id="${id('wa')}">${ell(50, GY + 2, foot + 16, (foot + 16) * 0.4, '#000')}</clipPath>`,
      )
    } else {
      w += ell(50, GY + 1, foot + 13, (foot + 13) * 0.4, L(k3, late ? 0.07 : 0.05))
      w +=
        site === 'plaza'
          ? [4, 8]
              .map((k) =>
                ell(
                  50,
                  GY + 1,
                  foot + k,
                  (foot + k) * 0.4,
                  'none',
                  `stroke="${L(k3, late ? -0.05 : -0.1)}" stroke-width=".5"`,
                ),
              )
              .join('')
          : ell(50, GY + 1, foot + 11, (foot + 11) * 0.4, lch(0.7 + dk * 1.6, 0.09, 142))
    }
    const shadow = p(
      `M50 ${f1(GY - foot * 0.36)}L98 ${f1(GY - foot * 0.2 + 4)}L98 ${f1(GY + foot * 0.14 + 8)}L50 ${f1(GY + foot * 0.4)}Z`,
      `url(#${id('sh')})`,
    )
    // The ring stands on legs, so nothing hides the shadow's top: it stays on the ground disc.
    if (form === 'ring') {
      const r = foot + (site === 'water' ? 17 : 13)
      defs.push(`<clipPath id="${id('sd')}">${ell(50, GY + 1, r, r * 0.4, '#000')}</clipPath>`)
      w += `<g clip-path="url(#${id('sd')})">${shadow}</g>`
    } else w += shadow
    if (site === 'water')
      w +=
        `<g clip-path="url(#${id('wa')})">` +
        Array.from({ length: 6 }, (_, i) =>
          ln(
            `M${f1(50 - foot * 0.8 + i * 1.8)} ${f1(GY + foot * 0.4 + 1 + i * 1.7)}H${f1(50 + foot * 0.62 - i * 2)}`,
            i % 2 ? C(E, dk) : glow(0.1),
            0.8,
            `opacity="${(0.55 - i * 0.07).toFixed(2)}"`,
          ),
        ).join('') +
        '</g>'
    const tree = (a: number, r: number) => {
      const x = 50 + (foot + 7) * Math.cos(a)
      const y = GY + 1 + (foot + 7) * 0.4 * Math.sin(a)
      return (
        ln(`M${f1(x)} ${f1(y)}V${f1(y - r * 1.5)}`, lch(0.4, 0.05, 60), 0.6) +
        ci(x, y - r * 2.1, r, lch(0.56 + dk, 0.1, 148)) +
        ci(x - r * 0.3, y - r * 2.4, r * 0.55, lch(0.68 + dk, 0.11, 140))
      )
    }
    let back = ''
    let front = ''
    if (site === 'garden')
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * 6.283 + a0
        const t = tree(a, 1.5 + (i % 3) * 0.4)
        if (Math.sin(a) < 0) back += t
        else front += t
      }
    return framed(
      id,
      shapeOf(opts.shape, 'squircle'),
      L(k3),
      defs,
      s +
        `<g transform="translate(50 ${big > 1 ? 84 : 86}) scale(${big}) translate(-50 -${GY + 4})">${w + back + drawn + front}</g>`,
      { form, scheme, backdrop: sky, site },
    )
  },
}
