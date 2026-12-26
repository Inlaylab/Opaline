import type { Rendered, Style } from '../create.ts'
import { luminance as lum } from '../color.ts'
import { ci, ell, f1, framed, mir, mixHex as mx, pk, shapeOf, SHAPE_NAMES } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'

export type ImpastoSubject =
  | 'bouquet'
  | 'seascape'
  | 'meadow'
  | 'fruit'
  | 'hills'
  | 'boat'
  | 'orchard'
  | 'moonlight'
  | 'sunflower'
  | 'mountains'
  | 'cottage'
  | 'lilies'
  | 'teapot'
  | 'city'
  | 'koi'
  | 'birches'
export type ImpastoScheme = 'noon' | 'rose' | 'dusk' | 'sea' | 'olive' | 'violet' | 'clay'
export type ImpastoOptions = {
  subject?: ImpastoSubject
  scheme?: ImpastoScheme
  palette?: PaletteName
  shape?: Shape | 'none'
}

/** Air, air two, ground, ground two, dark, bright, bright two. */
type Scheme = readonly [string, string, string, string, string, string, string]
const SCHEMES: Record<ImpastoScheme, Scheme> = {
  noon: ['#8fcbe8', '#c3e6ee', '#7fb069', '#4f8a5a', '#2f4f5f', '#f6c445', '#ee6f4c'],
  rose: ['#f5b8b4', '#fbdcc8', '#c46a7c', '#8a3f5f', '#4d2540', '#ffe08a', '#f2f0e2'],
  dusk: ['#f59a62', '#fbc97d', '#7a4f8f', '#4a3673', '#2b2150', '#ffe7a0', '#e8506a'],
  sea: ['#bfe3dc', '#e9f3dc', '#2f8f9f', '#1d5f7f', '#173a54', '#fff1c4', '#f0895a'],
  olive: ['#e8dca8', '#f5edcb', '#93994a', '#5f6d35', '#38401f', '#e2683a', '#fdf6e0'],
  violet: ['#c5b6ec', '#e8dcf6', '#6f62b8', '#46408a', '#2a2558', '#f7cf5a', '#f28ab0'],
  clay: ['#f0c9a0', '#f9e6c9', '#b9623f', '#7f3b30', '#45211f', '#4f9c93', '#fbf0d8'],
}
export const IMPASTO_SUBJECTS: readonly ImpastoSubject[] = [
  'bouquet',
  'seascape',
  'meadow',
  'fruit',
  'hills',
  'boat',
  'orchard',
  'moonlight',
  'sunflower',
  'mountains',
  'cottage',
  'lilies',
  'teapot',
  'city',
  'koi',
  'birches',
]
export const IMPASTO_SCHEMES = Object.keys(SCHEMES) as readonly ImpastoScheme[]
const WET: readonly ImpastoSubject[] = ['seascape', 'boat', 'moonlight', 'lilies', 'koi']

const dk = (c: string, t: number) => mx(c, '#14121c', t)
const lt = (c: string, t: number) => mx(c, '#ffffff', t)
/** Paint coordinates snap to half units: the strokes are thick, and the output stays short. */
const h = (v: number) => Math.round(v * 2) / 2
const flat = 'stroke="none"'

/** Tiny paintings in a few thick strokes of a loaded brush. */
export const impasto: Style<ImpastoOptions> = {
  name: 'impasto',
  options: {
    subject: IMPASTO_SUBJECTS,
    scheme: IMPASTO_SCHEMES,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // The options are drawn first, always in this order; the strokes draw after them.
    const g = rng.fork('impasto')
    const sub = pk(g, opts.subject, IMPASTO_SUBJECTS)
    const sk = pk(g, opts.scheme, IMPASTO_SCHEMES)
    const flip = g.next() < 0.5
    const hz = g.float(-5, 5)
    const [A, A2, E0, E1, D, Y, R] = SCHEMES[sk]
    const wet = WET.includes(sub) && sk !== 'rose' && sk !== 'dusk' && sk !== 'violet'
    const E = wet ? mx(E0, '#2a86b4', 0.72) : E0
    const E2 = wet ? mx(E1, '#1c5688', 0.72) : E1
    const gold = lum(Y) > 0.72 || sk === 'clay' ? '#f2b83a' : Y
    const pot = lum(R) > 0.55 ? '#3f7fa6' : R
    const leafC =
      sk === 'noon' || sk === 'olive' || sk === 'clay' || sk === 'sea' ? '#5f9a4a' : '#4f8f6a'
    let hi = ''
    let lo = ''
    let out = ''

    /** A colour nudged lighter or darker, so no two strokes match. */
    const j = (c: string, t = 0.16) => {
      const v = g.float(-t, t)
      return mx(c, v < 0 ? '#1d1838' : '#ffffff', Math.abs(v))
    }
    /** Lays the ridges and grooves gathered since the last flush over the paint. */
    const flush = () => {
      out += `<path d="${lo}" stroke="#14121c" stroke-opacity=".2" stroke-width="1" fill="none"/><path d="${hi}" stroke="#ffffff" stroke-opacity=".42" stroke-width="1.05" fill="none"/>`
      hi = lo = ''
    }
    /** One stroke of a loaded brush: the paint, a lit ridge on its upper edge and a groove below. */
    const s = (x: number, y: number, l: number, w: number, a: number, c: string, b = 0) => {
      const r = (a * Math.PI) / 180
      const X = (Math.cos(r) * l) / 2
      const Z = (Math.sin(r) * l) / 2
      const nx = -Math.sin(r)
      const ny = Math.cos(r)
      const sg = ny < 0 ? -1 : 1
      const q = (k: number, m = 1) =>
        `M${h(x - X * m + nx * k)} ${h(y - Z * m + ny * k)}Q${h(x + nx * (k + b))} ${h(y + ny * (k + b))} ${h(x + X * m + nx * k)} ${h(y + Z * m + ny * k)}`
      out += `<path d="${q(0)}" stroke="${c}" stroke-width="${h(w)}"/>`
      hi += q(-w * 0.28 * sg, 0.8) + (w < 7 || w > 9.5 ? '' : q(0, 0.5))
      lo += q(w * 0.36 * sg, 0.88)
    }
    /** Rows of strokes filling a band, as a ground or a sky. */
    const field = (
      y0: number,
      y1: number,
      step: number,
      cs: readonly string[],
      w: number,
      l: number,
      a: number,
      b: number,
    ) => {
      step *= 1.12
      w *= 1.16
      l *= 1.08
      let k = 0
      for (let y = y0; y < y1; y += step)
        for (let x = k++ % 2 ? -4 : 6; x < 108; x += l * 0.86)
          s(
            x + g.float(-3, 3),
            y + g.float(-1.5, 1.5),
            l,
            w,
            a + g.float(-9, 9),
            j(g.pick(cs)),
            b * g.float(-1, 1),
          )
    }
    const flower = (x: number, y: number, r: number, c: string, m: string, n = 8) => {
      const a0 = g.float(0, 40)
      for (let i = 0; i < n; i++) {
        const a = a0 + (i * 360) / n
        const t = (a * Math.PI) / 180
        s(x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.62, r * 0.86, r * 0.46, a, j(c, 0.14))
      }
      flush()
      out += ci(x, y, r * 0.32, m) + ci(x - r * 0.08, y - r * 0.1, r * 0.14, lt(m, 0.35))
    }
    const pad = (x: number, y: number, r: number) => {
      out += ell(x, y, r, r * 0.42, dk(leafC, 0.25), flat)
      s(x - r * 0.1, y - r * 0.2, r * 1.4, r * 0.26, -3, j(lt(leafC, 0.22), 0.06), -2)
      s(x, y + r * 0.03, r * 1.7, r * 0.28, 0, j(leafC, 0.08), 1)
      s(x + r * 0.1, y + r * 0.24, r * 1.2, r * 0.2, 3, j(dk(leafC, 0.12), 0.06), 2)
      flush()
    }
    const ball = (x: number, y: number, R0: number, c: string) => {
      out += ci(x, y, R0, dk(c, 0.22), flat)
      const arc = (k: number, a: number, b: number, w: number, cl: string) => {
        const [t0, t1] = [a, b].map((z) => (z * Math.PI) / 180) as [number, number]
        const q = (m: number) =>
          `M${f1(x + Math.cos(t0) * R0 * m)} ${f1(y + Math.sin(t0) * R0 * m)}A${f1(R0 * m)} ${f1(R0 * m)} 0 0 1 ${f1(x + Math.cos(t1) * R0 * m)} ${f1(y + Math.sin(t1) * R0 * m)}`
        out += `<path d="${q(k)}" stroke="${cl}" stroke-width="${f1(w)}"/>`
        hi += q(k + 0.1)
        lo += q(k - 0.13)
      }
      arc(0.78, -20, 100, R0 * 0.36, j(dk(c, 0.08), 0.05))
      arc(0.78, 150, 290, R0 * 0.4, j(lt(c, 0.12), 0.06))
      arc(0.42, 20, 150, R0 * 0.38, j(c, 0.06))
      arc(0.42, 190, 330, R0 * 0.4, j(lt(c, 0.26), 0.06))
      s(x - R0 * 0.3, y - R0 * 0.42, R0 * 0.4, R0 * 0.2, -35, lt(c, 0.6))
      flush()
    }
    const vase = () => {
      const v = mx(E2, A, 0.35)
      out += `<path d="M37 62H63C61 70 68 76 66 86C64 95 36 95 34 86C32 76 39 70 37 62Z" fill="${j(R === Y ? E : v, 0.05)}" stroke="none"/>`
      s(44, 76, 26, 6, -86, lt(v, 0.32), 3)
      s(58, 80, 20, 6, -94, dk(v, 0.28), -3)
      s(50, 63, 25, 4.4, 0, lt(v, 0.2))
      flush()
    }

    const S: Record<ImpastoSubject, () => void> = {
      bouquet: () => {
        field(4, 74, 11, [A, A2], 11, 27, 14, 3)
        field(80, 104, 9, [E, E2], 10, 30, 0, 2)
        flush()
        for (const [x, y, a] of [
          [40, 58, 62],
          [50, 54, 90],
          [61, 58, 118],
          [32, 52, 40],
          [69, 52, 140],
        ] as const)
          s(x, y, 24, 3.6, a, j(E2))
        flush()
        for (const [x, y, r, c] of [
          [30, 40, 13, Y],
          [50, 27, 15, R],
          [70, 40, 13, Y],
          [42, 49, 11, R],
          [60, 50, 11, A2],
        ] as const)
          flower(x + g.float(-2, 2), y + g.float(-2, 2), r, c, D)
        vase()
      },
      seascape: () => {
        const y = 48 + hz
        field(2, y, 10, [A, A2, A2], 10, 30, 4, 3)
        flush()
        out += ci(66, 26, 9.4, Y)
        for (const a of [0, 60, 120]) s(66, 26, 15, 5, a + 20, j(Y, 0.1))
        flush()
        field(y + 3, 84, 7.4, [E, E2, E], 7.6, 28, -2, 4)
        for (let i = 0; i < 4; i++)
          s(66 + g.float(-6, 6), y + 7 + i * 8, 20 - i * 3, 4.4, 0, j(Y, 0.1), 2)
        flush()
        for (const [x, z] of [
          [18, 76],
          [42, 82],
          [70, 79],
          [92, 86],
        ] as const)
          s(x, z, 26, 5, -6, j('#fbfaf0', 0.05), -5)
        field(91, 106, 7, [Y, R], 8, 28, 5, 2)
        flush()
      },
      meadow: () => {
        const y = 42 + hz
        field(2, y, 10, [A, A2], 10, 28, -8, 4)
        flush()
        field(y + 4, 106, 9, [E, E2, E], 8.4, 22, -66, 5)
        flush()
        for (let i = 0; i < 16; i++) {
          const v = i / 16
          const z = y + 10 + v * 48
          s(g.float(2, 98), z, 4.4 + v * 5, 4 + v * 4.6, g.float(-20, 30), j(i % 3 ? R : Y, 0.12))
        }
        flush()
      },
      fruit: () => {
        field(2, 62, 11, [A, A2], 11, 28, -16, 4)
        field(66, 106, 9, [E, E2], 10, 30, 3, 2)
        flush()
        s(50, 87, 72, 6, 0, dk(E2, 0.35))
        flush()
        ball(31, 66, 16, R)
        ball(69, 67, 16, Y)
        ball(50, 55, 17, mx(R, Y, 0.45))
        for (const [x, y, a] of [
          [34, 48, -70],
          [53, 36, -60],
          [72, 49, -110],
        ] as const)
          s(x, y, 9, 2.4, a, D)
        s(61, 35, 13, 6, -14, j(E2), -3)
        flush()
      },
      hills: () => {
        field(2, 46, 10, [A, A2], 10, 28, -6, 4)
        flush()
        out += ci(30, 24, 9, Y)
        s(30, 24, 14, 5, 20, j(Y, 0.1))
        flush()
        ;(
          [
            [A, 56, -14],
            [E, 66, 12],
            [E2, 78, -12],
            [E, 91, 10],
            [D, 103, -6],
          ] as const
        ).forEach(([c, y, a], i) => {
          const z = i ? c : mx(A, E2, 0.45)
          out += `<path d="M-4 ${f1(y + hz * 0.5)}Q26 ${y - 13} 54 ${y}T106 ${y - 5}V108H-4Z" fill="${z}" stroke="none"/>`
          for (let x = 2; x < 104; x += 17)
            s(x, y + 1 + Math.sin(x / 16 + i) * 3.4, 21, 8, a + g.float(-10, 10), j(z, 0.18), 3)
          flush()
        })
        for (let i = 0; i < 4; i++) {
          const x = 16 + i * 22 + g.float(-5, 5)
          const y = 76 + (i % 2) * 7
          s(x, y + 9, 8, 2.6, -90, D)
          s(x - 2.6, y + 1, 9, 6, -70, j(D, 0.1))
          s(x + 2.6, y + 1, 9, 6, -110, j(mx(D, E, 0.4), 0.1))
          s(x, y - 5, 9, 5.6, -90, j(mx(D, E, 0.55), 0.1))
        }
        flush()
      },
      boat: () => {
        field(2, 50, 10, [A, A2], 10, 28, 6, 3)
        flush()
        field(54, 106, 7.6, [E, E2], 7.8, 28, 0, 3)
        flush()
        out += `<path d="M22 63H78L68 76H32Z" fill="${dk(R, 0.12)}" stroke="none"/>`
        s(50, 66, 54, 5.6, 0, j(R, 0.08))
        s(49, 72.6, 38, 5, 0, j(dk(R, 0.25), 0.05))
        s(50, 38, 50, 2.4, -90, D)
        flush()
        for (const q of [
          [58, 34, 40, 9, -108],
          [65, 41, 28, 9, -112],
          [70, 49, 14, 8, -116],
        ] as const)
          s(q[0], q[1], q[2], q[3], q[4], j('#fdf7e6', 0.05))
        for (const q of [
          [42, 42, 28, 8, -74],
          [36, 49, 14, 7, -70],
        ] as const)
          s(q[0], q[1], q[2], q[3], q[4], j(Y, 0.08))
        flush()
        for (const [x, y, l] of [
          [50, 82, 40],
          [46, 89, 26],
        ] as const)
          s(x, y, l, 4.4, 0, j(R, 0.12), 2)
        flush()
      },
      orchard: () => {
        field(2, 58, 10, [A, A2], 10, 28, -10, 4)
        field(66, 106, 8.4, [E, E2], 9, 26, -4, 3)
        flush()
        s(50, 74, 34, 8, -88, D)
        s(43, 56, 22, 4.4, -128, D)
        s(59, 55, 22, 4.4, -54, D)
        flush()
        for (let i = 0; i < 24; i++) {
          const a = i * 2.4
          const r = Math.sqrt(i / 24) * 27
          s(
            50 + Math.cos(a) * r * 1.1,
            38 + Math.sin(a) * r * 0.82,
            13,
            9.6,
            g.float(-60, 60),
            j(i % 4 === 3 ? E2 : i % 3 ? R : lt(R, 0.4), 0.15),
            2,
          )
        }
        flush()
        for (const [x, y] of [
          [30, 90],
          [62, 92],
          [74, 86],
          [44, 94],
        ] as const)
          s(x, y, 7, 4, g.float(-20, 20), j(R, 0.15))
        flush()
      },
      moonlight: () => {
        const N = mx(E2, D, 0.45)
        const y = 60 + hz
        out += `<path d="M0 0H100V100H0Z" fill="${N}" stroke="none"/>`
        for (const [r, c] of [
          [64, N],
          [48, E2],
          [34, mx(E2, A, 0.35)],
          [21, mx(E, A, 0.6)],
        ] as const) {
          const n = Math.max(11, Math.round(r * 0.3))
          for (let i = 0; i < n; i++) {
            const a = (i * 360) / n + r
            const t = (a * Math.PI) / 180
            s(
              62 + Math.cos(t) * r,
              28 + Math.sin(t) * r,
              ((r * 6.28) / n) * 1.02,
              17,
              a + 90,
              j(c, 0.13),
              -2,
            )
          }
          flush()
        }
        out += ci(62, 28, 11, Y)
        s(60, 25, 13, 6, -30, lt(Y, 0.4))
        s(64, 32, 13, 5, -30, j(Y, 0.08))
        flush()
        field(y + 8, 106, 8, [N, D, E2], 8.4, 28, 0, 3)
        for (let i = 0; i < 4; i++)
          s(62 + g.float(-4, 4), y + 10 + i * 8.4, 22 - i * 3, 4.6, 0, j(Y, 0.12), 2)
        flush()
        const lift = [3, 8, 5, 12, 6, 2]
        const tall = [16, 24, 18, 28, 18, 12]
        for (let i = 0; i < 6; i++) s(6 + i * 7, y + 2 - lift[i]!, tall[i]!, 7, -90, j(D, 0.08))
        flush()
      },
      sunflower: () => {
        field(4, 104, 11, [A, A2], 11, 28, -22, 4)
        flush()
        s(54, 92, 36, 6, -84, leafC)
        s(70, 88, 24, 10, -28, j(leafC), -5)
        s(36, 92, 22, 9, -150, j(leafC), -5)
        flush()
        for (const [n, r, l, w, c] of [
          [14, 29, 20, 8.6, mx(gold, '#d9622b', 0.42)],
          [12, 23, 19, 8, gold],
        ] as const) {
          for (let i = 0; i < n; i++) {
            const a = (i * 360) / n + (r === 23 ? 13 : 0)
            const t = (a * Math.PI) / 180
            s(50 + Math.cos(t) * r, 44 + Math.sin(t) * r, l, w, a + g.float(-6, 6), j(c, 0.14), 1)
          }
          flush()
        }
        out += ci(50, 44, 15, D, flat)
        for (let i = 0; i < 16; i++) {
          const a = i * 2.4
          const q = Math.sqrt(i / 16) * 12.6
          s(
            50 + Math.cos(a) * q,
            44 + Math.sin(a) * q,
            4,
            3.6,
            a * 57,
            j(i > 9 ? mx(D, R, 0.5) : mx(D, Y, 0.22), 0.1),
          )
        }
        flush()
      },
      mountains: () => {
        field(2, 56, 10, [A, A2], 10, 28, -5, 3)
        flush()
        for (const [x, y, w, c] of [
          [24, 36, 30, mx(E2, A, 0.4)],
          [72, 40, 30, mx(E2, A, 0.3)],
          [48, 20, 40, E2],
        ] as const) {
          out += `<path d="M${x - w} 78L${x} ${y}L${x + w} 78Z" fill="${dk(c, 0.15)}" stroke="none"/>`
          const slope = Math.atan2(78 - y, w) * 57.3
          for (let i = 0; i < 4; i++) {
            const k = (i + 0.8) / 4.4
            s(
              x - w * k * 0.5,
              y + (78 - y) * k * 0.94,
              (78 - y) * 0.4,
              8,
              -slope,
              j(lt(c, 0.22), 0.1),
            )
            s(x + w * k * 0.52, y + (78 - y) * k * 0.94, (78 - y) * 0.4, 8, slope, j(c, 0.1))
          }
          s(x - 3, y + 6, 13, 5.4, -58, '#fbfaf4')
          s(x + 3, y + 7, 12, 4.6, 58, lt(A, 0.6))
          s(x - 7, y + 13, 9, 4, -62, '#fbfaf4')
          flush()
        }
        field(76, 106, 8.4, [E, E2, E], 9, 26, -4, 3)
        for (let i = 0; i < 7; i++)
          s(g.float(4, 96), g.float(84, 98), 6, 4.4, g.float(-20, 20), j(i % 2 ? Y : R, 0.1))
        flush()
      },
      cottage: () => {
        field(2, 50, 10, [A, A2], 10, 28, 8, 4)
        flush()
        field(56, 106, 9, [E, E, E2], 10, 24, -8, 4)
        flush()
        for (const [x, y, r] of [
          [18, 50, 13],
          [86, 48, 15],
        ] as const)
          for (let i = 0; i < 6; i++)
            s(
              x + g.float(-r, r) * 0.6,
              y + g.float(-r, r) * 0.7,
              13,
              9,
              g.float(-70, 70),
              j(i % 2 ? leafC : dk(leafC, 0.2)),
              2,
            )
        flush()
        out += `<path d="M30 48H72V76H30Z" fill="#efe3cc" stroke="none"/>`
        ;[34, 42, 50, 58, 67].forEach((x, i) =>
          s(x, 62, 24, 7.4, -90, j(i > 3 ? '#cdbb9f' : '#fbf3e2', 0.05)),
        )
        flush()
        for (const [x, y, l] of [
          [51, 30, 34],
          [51, 36, 46],
          [51, 42, 54],
          [51, 47, 58],
        ] as const)
          s(x, y, l, 6.6, 0, j(R, 0.12))
        s(64, 27, 11, 5.4, -90, dk(R, 0.4))
        flush()
        s(43, 68, 14, 7, -90, D)
        s(60, 61, 8, 7.4, 0, Y)
        s(60, 61, 8, 1.2, 0, D)
        flush()
        for (const [x, y, l] of [
          [45, 82, 14],
          [49, 90, 20],
          [54, 99, 28],
        ] as const)
          s(x, y, l, 6, 6, j('#ecd9b4', 0.08))
        for (let i = 0; i < 6; i++)
          s(26 + i * 10, 79 + (i % 2) * 2, 5, 4.4, 20, j(i % 2 ? R : Y, 0.1))
        flush()
      },
      lilies: () => {
        field(3, 106, 8.4, [E, E2, E, mx(E, A, 0.4)], 9, 30, 0, 3)
        for (let i = 0; i < 6; i++)
          s(
            g.float(8, 92),
            6 + i * 17 + g.float(-3, 3),
            g.float(14, 24),
            3.4,
            g.float(-3, 3),
            j(i % 2 ? mx(A, '#ffffff', 0.3) : A2, 0.08),
          )
        flush()
        pad(30, 38, 20)
        pad(76, 34, 15)
        pad(66, 62, 23)
        pad(24, 72, 17)
        pad(70, 90, 18)
        const lily = (x: number, y: number, k: number, c: string) => {
          ;[-70, -38, 0, 38, 70].forEach((a, i) =>
            s(
              x + Math.sin(a / 57.3) * 7 * k,
              y - Math.cos(a / 57.3) * 6 * k,
              13 * k,
              6 * k,
              a - 90,
              j(i % 2 ? c : lt(c, 0.45), 0.06),
            ),
          )
          s(x, y - 2 * k, 6 * k, 4 * k, 0, Y)
          flush()
        }
        lily(32, 36, 1, R === E ? Y : lt(R, 0.25))
        lily(68, 60, 1.25, '#f6b9cf')
        lily(26, 71, 0.8, '#fdf6ea')
      },
      teapot: () => {
        field(2, 64, 11, [A, A2], 11, 28, -12, 4)
        field(70, 106, 9, [E, E2], 10, 30, 2, 2)
        flush()
        s(46, 86, 64, 6, 0, dk(E2, 0.35))
        flush()
        const c = pot
        out += `<path d="M26 46C8 44 8 74 30 72" stroke="${dk(c, 0.15)}" stroke-width="6"/><path d="M66 66C78 66 74 48 88 44" stroke="${j(c, 0.05)}" stroke-width="9"/><path d="M66 63C76 63 73 46 86 42" stroke="${lt(c, 0.3)}" stroke-width="2"/>`
        ball(47, 61, 22, c)
        s(47, 41, 26, 5, 0, lt(c, 0.18))
        s(47, 37, 16, 5, 0, j(c, 0.05))
        flush()
        out += ci(47, 31.6, 3.8, Y, flat)
        ;(
          [
            [40, 62],
            [50, 66],
            [56, 57],
          ] as const
        ).forEach(([x, y], i) => flower(x, y, 6.4, i % 2 ? A2 : '#fdf6ea', Y, 5))
        for (const [x, y, a] of [
          [87, 31, -72],
          [90, 22, -108],
          [87, 13, -72],
        ] as const)
          s(x, y, 9, 3, a, lt(A, 0.62), 2)
        flush()
      },
      city: () => {
        field(2, 46, 11, [A, A2], 11, 30, 0, 3)
        flush()
        out += ci(76 + g.float(-8, 8), 17, 7.4, gold, flat)
        const cs = [
          mx(E2, D, 0.4),
          mx(R, D, 0.25),
          mx(E, A, 0.35),
          mx(D, E2, 0.35),
          E2,
          mx(R, E, 0.45),
          mx(E2, D, 0.6),
        ]
        const tops = [34, 22, 42, 15, 36, 24, 40]
        let x = -2
        let win = ''
        let top = ''
        for (let i = 0; i < 7; i++) {
          const w = 13 + g.float(0, 4)
          const t = tops[i]! + g.float(-6, 6)
          const c = cs[i]!
          const k = g.int(0, 3)
          out += `<path d="M${f1(x)} ${f1(t)}h${f1(w + 0.6)}V76h${f1(-w - 0.6)}Z" fill="${c}" stroke="none"/>`
          top +=
            k === 1
              ? `M${f1(x + w * 0.5)} ${f1(t)}v-9`
              : k === 2
                ? `M${f1(x + w * 0.3)} ${f1(t - 2)}h${f1(w * 0.4)}`
                : ''
          s(x + w * 0.3, (t + 76) / 2, 70 - t, w * 0.4, -90, j(lt(c, 0.16), 0.05))
          for (let y = t + 6; y < 70; y += 7.6)
            for (const q of [0.18, 0.44, 0.7])
              if (g.next() < 0.6) win += `M${f1(x + w * q)} ${f1(y)}h2.6v3.8h-2.6Z`
          x += w
        }
        out += `<path d="${top || 'M0 0'}" stroke="${D}" stroke-width="2.4"/>`
        flush()
        out += `<path d="${win}" fill="${gold}" stroke="none"/>`
        field(79, 106, 9, [E2, mx(E2, D, 0.35)], 10, 30, 0, 2)
        for (let i = 0; i < 8; i++)
          s(8 + i * 12.4, 83 + (i % 3) * 6.4, 8 + (i % 2) * 4, 3, 0, j(gold, 0.12))
        flush()
      },
      koi: () => {
        field(3, 106, 8.6, [E, E2, mx(E, A, 0.3)], 9, 30, 10, 5)
        flush()
        const fish = (x: number, y: number, a: number, k: number, c: string, c2: string) => {
          const before = out
          out =
            '<path d="M27 5C20 15 -8 16 -30 6C-10 24 22 18 27 5Z" fill="#14121c" fill-opacity=".22" stroke="none"/>'
          for (const [fx, fy, fa] of [
            [-31, -5, 30],
            [-32, 0, 0],
            [-31, 5, -30],
          ] as const)
            s(fx, fy, 11, 4.6, fa, j(lt(c, 0.45), 0.06))
          s(6, -12, 9, 4.6, -128, lt(c, 0.5))
          s(6, 12, 9, 4.6, 128, lt(c, 0.5))
          s(-10, -8, 6, 3.6, -138, lt(c, 0.5))
          s(-10, 8, 6, 3.6, 138, lt(c, 0.5))
          flush()
          out += `<path d="M29 0C28 -8 16 -12 4 -11C-10 -10 -20 -5 -29 -2V2C-20 5 -10 10 4 11C16 12 28 8 29 0Z" fill="${c2}" stroke="none"/>`
          s(17, 0, 7, 11, 90, c, 1)
          s(3, -3.4, 11, 8, -6, j(c, 0.06), 1)
          s(-9, 2.2, 10, 6.4, 8, j(c, 0.06), 1)
          s(-21, 0, 6, 3.6, 0, j(c, 0.06))
          s(-2, 6.6, 20, 2.6, -6, '#ffffff')
          flush()
          out += ci(23.4, -5.4, 1.8, D, flat) + ci(23.4, 5.4, 1.8, D, flat)
          out = `${before}<g transform="translate(${x} ${y}) rotate(${f1(a)}) scale(${k})">${out}</g>`
        }
        fish(47, 34, 24 + g.float(-10, 10), 1.2, '#ea6334', '#fdf5e6')
        fish(50, 71, 204 + g.float(-10, 10), 1.05, '#f0a22c', '#fdf5e6')
        pad(84, 20, 13)
        pad(14, 80, 15)
        pad(92, 92, 11)
      },
      birches: () => {
        let bark = ''
        field(2, 60, 11, [A, A2, mx(A, Y, 0.4)], 10, 26, -80, 3)
        field(70, 106, 8.6, [E, E2, mx(E, R, 0.35)], 9, 24, -5, 3)
        flush()
        for (const [x, w, y] of [
          [14, 6, 82],
          [34, 9, 92],
          [56, 7, 84],
          [74, 10, 95],
          [92, 6, 82],
        ] as const) {
          out += `<path d="M${x} -4L${f1(x + g.float(-2, 2))} ${y}" stroke="#d6cfc4" stroke-width="${w}"/>`
          s(x - w * 0.22, y / 2, y, w * 0.5, -90, '#fdfaf2')
          for (let k = 0; k < 5; k++)
            bark += `M${f1(x + (k % 2 ? -0.05 : -0.5) * w)} ${f1(8 + (k * y) / 5.6 + g.float(-3, 3))}h${f1(w * 0.5)}`
        }
        flush()
        out += `<path d="${bark}" stroke="${D}" stroke-width="2"/>`
        for (let i = 0; i < 19; i++)
          s(
            g.float(0, 100),
            g.float(0, 36),
            12,
            7.4,
            g.float(-60, 60),
            j(i % 3 === 0 ? R : i % 3 === 1 ? Y : mx(Y, R, 0.5), 0.12),
            1,
          )
        flush()
        for (let i = 0; i < 9; i++)
          s(g.float(3, 97), g.float(82, 99), 6, 4, g.float(-20, 20), j(i % 2 ? R : Y, 0.12))
        flush()
      },
    }
    S[sub]()
    const art = `<g fill="none" stroke-linecap="round">${out}</g>`
    return framed(id, shapeOf(opts.shape, 'squircle'), A, [], flip ? mir(art) : art, {
      subject: sub,
      scheme: sk,
    })
  },
}
