import { f1 } from '../parts/kit.ts'

/** x right, y away, z up in the model; x right, y up, z toward the viewer once seen. */
export type V3 = readonly [number, number, number]
type Rim = readonly V3[]
/**
 * What a model is built from. `prism` joins two outlines with the same number of points; `face` is a
 * flat panel, shown from one side only with `one`; `tube` a bent pipe; `ball` a sphere. `hollow` is the slot seen inside an open part. `k` is the colour slot and `e` the way the part
 * moves when the model is pulled apart.
 */
export type Part = { k: number; e?: V3; b?: number } & (
  | { t: 'prism'; lo: Rim; hi: Rim; facet?: boolean; hollow?: number }
  | { t: 'face'; at: Rim; one?: boolean }
  | { t: 'tube'; at: Rim; w: number; curve?: boolean }
  | { t: 'ball'; at: Rim; r: number }
)
export type View = { yaw: number; pitch: number; roll?: number; lens?: number }
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const unit = (a: V3): V3 => {
  const n = Math.hypot(...a) || 1
  return [a[0] / n, a[1] / n, a[2] / n]
}
const TAU = Math.PI * 2

/** An outline round `c`, facing `axis`. `q` squashes it and `teeth` cuts every other point in. */
export function rim(
  c: V3,
  r: number,
  n: number,
  axis: V3 = [0, 0, 1],
  turn = 0,
  q = 1,
  teeth = 0,
): V3[] {
  const a = unit(axis)
  const u = unit(cross(Math.abs(a[2]) > 0.9 ? [0, 1, 0] : [0, 0, 1], a))
  const v = cross(a, u)
  return Array.from({ length: n }, (_, i) => {
    const s = (i / n) * TAU + turn
    const R = teeth && i % 4 > 1 ? r - teeth : r
    return add(add(c, u, R * Math.cos(s)), v, R * q * Math.sin(s))
  })
}
export type Turned = {
  n?: number
  axis?: V3
  x?: number
  y?: number
  e?: number
  b?: number
  turn?: number
  q?: number
  teeth?: number
  hollow?: number
}
/** A turned part: `h` tall from `z`, `r0` wide at the foot and `r1` at the head. */
export function turned(
  z: number,
  h: number,
  r0: number,
  r1: number,
  k: number,
  o: Turned = {},
): Part {
  const a = unit(o.axis ?? [0, 0, 1])
  const c = add([o.x ?? 0, o.y ?? 0, 0], a, z)
  const n = o.n ?? Math.max(12, Math.min(20, Math.round(8 + Math.max(r0, r1) * 0.45)))
  const R = (d: number, r: number) => rim(add(c, a, d), r, n, a, o.turn, o.q, o.teeth)
  return {
    t: 'prism',
    lo: R(0, r0),
    hi: R(h, r1),
    k,
    e: [a[0] * (o.e ?? 0), a[1] * (o.e ?? 0), a[2] * (o.e ?? 0)],
    facet: n < 11,
    hollow: o.hollow,
    b: o.b,
  }
}
export function block(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  k: number,
  e: V3 = [0, 0, 0],
  turn = 0,
): Part {
  const c = Math.cos(turn)
  const s = Math.sin(turn)
  const at = (Z: number): V3[] =>
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([i, j]) => [x + (i! * w * c - j! * d * s) / 2, y + (i! * w * s + j! * d * c) / 2, Z])
  return { t: 'prism', lo: at(z), hi: at(z + h), k, e, facet: true }
}
export const tube = (at: Rim, w: number, k: number, e?: V3): Part => ({ t: 'tube', at, w, k, e })
export const face = (at: Rim, k: number, e?: V3, b = 0): Part => ({ t: 'face', at, k, e, b })
export const ball = (at: V3, r: number, k: number, e?: V3): Part => ({
  t: 'ball',
  at: [at],
  r,
  k,
  e,
})
/** A hoop, cut in four so the near side passes in front of what it goes round. */
export function hoop(c: V3, r: number, w: number, k: number, axis: V3 = [0, 0, 1], e?: V3): Part[] {
  const q = rim([0, 0, 0], r, 4, axis)
  return q.map((a, i) => {
    const b = q[(i + 1) % 4]!
    const at = [a, add(a, b, 0.5523), add(b, a, 0.5523), b].map((v) => add(c, v))
    return { t: 'tube', at, w, k, e, curve: true }
  })
}
/** A skin over a run of outlines, one panel at a time. `k` colours each panel. */
export function skin(
  rims: readonly Rim[],
  k: (i: number, j: number) => number,
  {
    open = false,
    both = false,
    b = 0,
    skip,
  }: { open?: boolean; both?: boolean; b?: number; skip?: (i: number, j: number) => boolean } = {},
): Part[] {
  const out: Part[] = []
  for (let i = 0; i < rims.length - 1; i++) {
    const [A, B] = [rims[i]!, rims[i + 1]!]
    for (let j = 0; j < A.length - (open ? 1 : 0); j++) {
      const m = (j + 1) % A.length
      if (!skip?.(i, j))
        out.push({ t: 'face', at: [A[j]!, A[m]!, B[m]!, B[j]!], k: k(i, j), one: !both, b })
    }
  }
  return out
}
/** `n` copies round the upright axis. */
export const around = (
  n: number,
  make: (c: number, s: number, i: number) => Part | Part[],
  turn = 0,
): Part[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * TAU + turn
    return make(Math.cos(a), Math.sin(a), i)
  }).flat()

/** Lit, turned away, in shade, or the top. */
export type Side = 'lit' | 'mid' | 'dark' | 'top'
export type Pen = {
  /** The fill of one side of a part, or '' for none. `n` counts the sides drawn so far. */
  fill(k: number, side: Side, n: number): string
  line: string
  /** Width of the ink round each part; 0 draws flat colour with no ink. */
  w: number
  /** See-through: the far edges show too. */
  ghost?: boolean
  /** One colour all over, so a round part needs a single outline. */
  flat?: boolean
  /** Which parts to draw, by their left and right edge on the tile. */
  only?: (x0: number, x1: number) => boolean
}
type P2 = readonly [number, number]
type Fit = { s: number; x: number; y: number }

/** An outline with each point given from the last: about a third shorter than full positions. */
export function trail(pts: readonly P2[], close = true, scale = 10, curve = false): string {
  let d = ''
  let first = true
  let [x, y] = [0, 0]
  pts.forEach((q, i) => {
    const [X, Y] = [Math.round(q[0] * scale), Math.round(q[1] * scale)]
    if (i && !curve && X === x && Y === y) return
    const n = (v: number, bare = false) => {
      const t = String(Math.round(v) / scale).replace(/^(-?)0\./, '$1.')
      return bare || t[0] === '-' ? t : ' ' + t
    }
    if (!i) d = 'M' + n(X, true) + n(Y)
    else {
      d += (first ? (curve ? 'c' : 'l') : '') + n(X - x, first) + n(Y - y)
      first = false
    }
    // A curve's points all count from its start.
    if (!i || !curve) [x, y] = [X, Y]
  })
  return d + (close ? 'Z' : '')
}
/** The outline that wraps all the points. */
export function wrap(pts: readonly P2[]): P2[] {
  const q = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const half = (list: readonly P2[]) => {
    const h: P2[] = []
    for (const v of list) {
      for (; h.length > 1; h.pop()) {
        const [a, b] = [h[h.length - 2]!, h[h.length - 1]!]
        if ((b[0] - a[0]) * (v[1] - a[1]) - (b[1] - a[1]) * (v[0] - a[0]) > 0) break
      }
      h.push(v)
    }
    return h.slice(0, -1)
  }
  return [...half(q), ...half([...q].reverse())]
}
const sideOf = (n: V3): Side => {
  const light = n[0] * -0.62 + n[1] * 0.5 + n[2] * 0.6
  return light > 0.8 ? 'top' : light > 0.5 ? 'lit' : light > 0.12 ? 'mid' : 'dark'
}

/** Turns the parts into flat shapes, sorts them from far to near and fits them to the tile. */
export function look(
  parts: readonly Part[],
  { yaw, pitch, roll = 0, lens = 260 }: View,
  apart = 0,
) {
  const [cy, sy, cp, sp, cr, sr] = [yaw, pitch, roll].flatMap((a) => [
    Math.cos(a),
    Math.sin(a),
  ]) as [number, number, number, number, number, number]
  const see = ([x, y, z]: V3): V3 => {
    const X = x * cy - y * sy
    const Y = x * sy + y * cy
    const up = z * cp + Y * sp
    return [X * cr - up * sr, X * sr + up * cr, z * sp - Y * cp]
  }
  const flat = ([x, y, z]: V3): P2 => {
    const s = lens / (lens - z)
    return [x * s, -y * s]
  }
  const seen = parts
    .map((part) => {
      const move = (q: Rim) => q.map((v) => see(part.e && apart ? add(v, part.e, apart) : v))
      const at = part.t === 'prism' ? [...move(part.lo), ...move(part.hi)] : move(part.at)
      return { part, at, z: at.reduce((s, v) => s + v[2], 0) / at.length + (part.b ?? 0) }
    })
    .sort((a, b) => a.z - b.z)
  const reach = (part: Part) => (part.t === 'ball' ? part.r : part.t === 'tube' ? part.w / 2 : 0)
  /** Scale and centre so the model fills a circle of radius `r` round (50, `y0`). */
  const fit = (r: number, y0 = 50): Fit => {
    const pts = seen.flatMap(({ part, at }) => at.map((v) => [...flat(v), reach(part)] as const))
    const mid = (i: 0 | 1) =>
      (Math.min(...pts.map((v) => v[i] - v[2])) + Math.max(...pts.map((v) => v[i] + v[2]))) / 2
    const [mx, my] = [mid(0), mid(1)]
    const s = r / Math.max(1, ...pts.map((v) => Math.hypot(v[0] - mx, v[1] - my) + v[2]))
    return { s, x: 50 - mx * s, y: y0 - my * s }
  }
  const on =
    (at: Fit) =>
    (v: V3): P2 => {
      const [x, y] = flat(v)
      return [x * at.s + at.x, y * at.s + at.y]
    }
  /** Every part as its bare outline, in one path: a light echo of the model. */
  const echo = (at: Fit) => seen.map(({ at: q }) => trail(wrap(q.map(on(at))), true, 1)).join('')
  const draw = (pen: Pen, at: Fit) => {
    const pt = on(at)
    const d = (q: Rim, close = true) => trail(q.map(pt), close)
    let count = 0
    const ink = (path: string) => `<path d="${path}" fill="none"/>`
    const plain = pen.w ? ' stroke="none"' : ''
    // Flat colour carries a hair of its own colour, or the tile would show between panels.
    const shape = (path: string, k: number, side: Side, inked = true) => {
      const fill = pen.fill(k, side, count++)
      return fill
        ? `<path d="${path}" fill="${fill}"${pen.w ? (inked ? '' : plain) : ` stroke="${fill}"`}/>`
        : inked && pen.w
          ? ink(path)
          : ''
    }
    const one = ({ part, at: q }: (typeof seen)[number]): string => {
      const k = part.k
      if (pen.only) {
        const xs = q.map((v) => pt(v)[0])
        const g = reach(part) * at.s + 1
        if (!pen.only(Math.min(...xs) - g, Math.max(...xs) + g)) return ''
      }
      if (part.t === 'ball') {
        const [x, y] = pt(q[0]!)
        const r = part.r * at.s * (lens / (lens - q[0]![2]))
        const c = `cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"`
        const shade = pen.fill(k, 'dark', count)
        return (
          `<circle ${c} fill="${pen.fill(k, 'lit', count++) || 'none'}"${pen.w ? '' : ' stroke="none"'}/>` +
          (shade &&
            `<path d="M${f1(x + r * 0.3)} ${f1(y - r * 0.95)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x - r * 0.5)} ${f1(y + r * 0.86)}A${f1(r * 1.3)} ${f1(r * 1.3)} 0 0 0 ${f1(x + r * 0.3)} ${f1(y - r * 0.95)}Z" fill="${shade}" stroke="none"/>`)
        )
      }
      if (part.t === 'tube') {
        const w = Math.max(part.w * at.s, 1)
        const path = trail(q.map(pt), false, 10, part.curve)
        const fill = pen.fill(k, 'lit', count++)
        const s = (c: string, v: number) =>
          `<path d="${path}" fill="none" stroke="${c}" stroke-width="${f1(v)}"/>`
        return pen.w && !fill
          ? s(pen.line, 1)
          : (pen.w ? s(pen.line, w + pen.w) : '') + s(fill, pen.w ? Math.max(w - pen.w, 0.9) : w)
      }
      if (part.t === 'face') {
        const n = unit(cross(add(q[2]!, q[0]!, -1), add(q[3] ?? q[0]!, q[1]!, -1)))
        const a = q.map(pt)
        const area = a.reduce(
          (t, v, i) => t + v[0] * a[(i + 1) % a.length]![1] - a[(i + 1) % a.length]![0] * v[1],
          0,
        )
        if (part.one && area > -0.02) return ''
        return shape(trail(a), k, sideOf(area > 0 ? [-n[0], -n[1], -n[2]] : n))
      }
      const n = q.length / 2
      const lo = q.slice(0, n)
      const hi = q.slice(n)
      const sides = lo.map((a, i): Side | '' => {
        const b = lo[(i + 1) % n]!
        const c = hi[i]!
        const e = hi[(i + 1) % n]!
        const [A, B, C, E] = [a, b, e, c].map(pt) as [P2, P2, P2, P2]
        if ((C[0] - A[0]) * (E[1] - B[1]) - (E[0] - B[0]) * (C[1] - A[1]) > -0.02) return ''
        const s = sideOf(unit(cross(add(e, a, -1), add(c, b, -1))))
        return s === 'top' || (pen.flat && !part.facet) ? 'lit' : s
      })
      /** Neighbouring sides that `same` joins, as one outline each. */
      const runs = (same: (i: number) => string): [number, number][] => {
        const first = sides.findIndex((_, i) => same(i) !== same((i + n - 1) % n))
        if (first < 0) return same(0) ? [[0, n]] : []
        const out: [number, number][] = []
        for (let i = first, end = first + n; i < end;) {
          let j = i + 1
          while (j < end && same(j % n) === same(i % n)) j++
          if (same(i % n)) out.push([i, j])
          i = j
        }
        return out
      }
      const wall = ([i, j]: [number, number]) => {
        const idx = Array.from({ length: j - i + 1 }, (_, m) => (i + m) % n)
        return [...idx.map((m) => lo[m]!), ...idx.reverse().map((m) => hi[m]!)]
      }
      const deep = (r: [number, number]) =>
        wall(r).reduce((s, v) => s + v[2], 0) / (2 * (r[1] - r[0] + 1))
      const body = runs((i) => (sides[i] ? sides[i]! + (part.facet ? i : '') : ''))
        .sort((a, b) => deep(a) - deep(b))
        .map((r) => shape(d(wall(r)), k, sides[r[0] % n] as Side, pen.flat || !!part.facet))
        .join('')
      const edge =
        part.facet || pen.flat || !pen.w
          ? ''
          : ink(
              runs((i) => (sides[i] ? 'x' : ''))
                .map((r) => d(wall(r)))
                .join(''),
            )
      const turnTo = (r: Rim) => {
        const s = r.map(pt)
        return s.reduce((t, a, i) => t + a[0] * s[(i + 1) % n]![1] - s[(i + 1) % n]![0] * a[1], 0)
      }
      const open = part.hollow
      const cap = (r: Rim, side: Side) => shape(d(r), open ?? k, open === undefined ? side : 'mid')
      return (
        (pen.ghost ? ink(d(lo) + d(hi)) : '') +
        body +
        edge +
        (turnTo(hi) < -0.5 ? cap(hi, 'top') : turnTo(lo) > 0.5 ? cap(lo, 'dark') : '')
      )
    }
    return `<g${pen.w ? ` stroke="${pen.line}"` : ''} stroke-width="${pen.w || 0.4}" stroke-linejoin="round" stroke-linecap="round">${seen.map(one).join('')}</g>`
  }
  return { seen, see, on, fit, draw, echo }
}
