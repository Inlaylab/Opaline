import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { createAvatar, type Style } from '../src/index.ts'
import { CAST } from '../src/parts/cast.ts'
import { PERSONA } from '../src/parts/persona.ts'
import { starD } from '../src/parts/shapes.ts'
import { BEASTIES_EYES, BEASTIES_MOUTHS, BEASTIES_PATTERNS } from '../src/styles/beasties.ts'
import { FACES_MOUTHS } from '../src/styles/faces.ts'
import { SHAPELINGS_BODIES } from '../src/styles/shapelings.ts'

// Art-safety guards: no cross brows, clenched or sharp teeth, tears or five/six/eight-point stars.

test('cast and persona faces never use a cross brow or a clenched mouth', () => {
  for (const spec of [...Object.values(CAST), ...Object.values(PERSONA)]) {
    const s = JSON.stringify(spec)
    expect(s).not.toMatch(/"(angry|teeth|fangs|clench|grimace)"/)
  }
  const cast = Object.values(CAST).map((s) => JSON.stringify(s))
  expect(new Set(cast).size).toBe(cast.length)
  const persona = Object.values(PERSONA).map((s) => JSON.stringify(s))
  expect(new Set(persona).size).toBe(persona.length)
})

test('removed values stay removed', () => {
  const gone = ['tusks', 'chomp', 'grimace', 'teary', 'star', 'teeth']
  for (const list of [BEASTIES_EYES, BEASTIES_MOUTHS, BEASTIES_PATTERNS, FACES_MOUTHS])
    for (const v of gone) expect(list).not.toContain(v)
  expect(SHAPELINGS_BODIES).not.toContain('star')
  expect(SHAPELINGS_BODIES).toContain('sun')
})

/** On-curve end points of every subpath (control points are skipped). */
function outlines(d: string): [number, number][][] {
  const out: [number, number][][] = []
  const toks = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? []
  const ARGS: Record<string, number> = {
    m: 2,
    l: 2,
    h: 1,
    v: 1,
    q: 4,
    t: 2,
    c: 6,
    s: 4,
    a: 7,
    z: 0,
  }
  let i = 0
  let cmd = ''
  let x = 0
  let y = 0
  let sx = 0
  let sy = 0
  let cur: [number, number][] = []
  const close = () => {
    if (cur.length) out.push(cur)
    cur = []
  }
  while (i < toks.length) {
    if (/[a-zA-Z]/.test(toks[i]!)) cmd = toks[i++]!
    const k = cmd.toLowerCase()
    const rel = cmd !== cmd.toUpperCase()
    if (k === 'z') {
      x = sx
      y = sy
      close()
      continue
    }
    const n = ARGS[k]
    if (n === undefined) return out
    const a = toks.slice(i, i + n).map(Number)
    i += n
    if (a.length < n || a.some(Number.isNaN)) break
    if (k === 'h') x = (rel ? x : 0) + a[0]!
    else if (k === 'v') y = (rel ? y : 0) + a[0]!
    else {
      x = (rel ? x : 0) + a[n - 2]!
      y = (rel ? y : 0) + a[n - 1]!
    }
    if (k === 'm') {
      close()
      sx = x
      sy = y
      cmd = rel ? 'l' : 'L'
    }
    cur.push([x, y])
  }
  close()
  return out
}

/** Tip count if the points alternate between an outer and an inner radius round their centre, evenly spaced. */
function starTips(pts: [number, number][]): number {
  const p = pts.slice()
  const last = p[p.length - 1]!
  if (p.length > 1 && Math.hypot(last[0] - p[0]![0], last[1] - p[0]![1]) < 0.01) p.pop()
  const n = p.length
  if (n < 10 || n % 2) return 0
  const cx = p.reduce((s, q) => s + q[0], 0) / n
  const cy = p.reduce((s, q) => s + q[1], 0) / n
  const r = p.map(([a, b]) => Math.hypot(a - cx, b - cy))
  const ang = p.map(([a, b]) => Math.atan2(b - cy, a - cx))
  for (const off of [0, 1]) {
    const outer = r.filter((_, j) => j % 2 === off)
    const inner = r.filter((_, j) => j % 2 !== off)
    const ro = outer.reduce((s, v) => s + v, 0) / outer.length
    const ri = inner.reduce((s, v) => s + v, 0) / inner.length
    if (!(ri < ro * 0.8 && ri > 0)) continue
    if (outer.some((v) => Math.abs(v - ro) > ro * 0.15)) continue
    if (inner.some((v) => Math.abs(v - ri) > ri * 0.2)) continue
    const step = (2 * Math.PI) / n
    const even = ang.every((a, j) => {
      let dd = Math.abs(ang[(j + 1) % n]! - a) % (2 * Math.PI)
      if (dd > Math.PI) dd = 2 * Math.PI - dd
      return Math.abs(dd - step) < 0.2
    })
    if (even) return n / 2
  }
  return 0
}

const banned = (svg: string) =>
  [...svg.matchAll(/\sd="([^"]+)"/g)].flatMap((m) =>
    // A star needs ten or more corners, so twenty numbers: skip shorter paths without parsing them.
    m[1]!.length < 50
      ? []
      : outlines(m[1]!)
          .map(starTips)
          .filter((t) => t === 5 || t === 6 || t === 8),
  )

test('the star scanner finds a five-point star and passes a sparkle', () => {
  let five = ''
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const q = i % 2 ? 4 : 10
    five += `${i ? 'L' : 'M'}${(50 + q * Math.cos(a)).toFixed(2)} ${(50 + q * Math.sin(a)).toFixed(2)}`
  }
  expect(banned(`<path d="${five}Z"/>`)).toEqual([5])
  expect(banned(`<path d="${starD(50, 50, 10)}"/>`)).toEqual([])
})

test('starD draws exactly four tips', () => {
  const [pts] = outlines(starD(50, 50, 10))
  const tips = pts!.filter(([x, y]) => Math.abs(Math.hypot(x - 50, y - 50) - 10) < 0.01)
  expect(tips.length).toBe(5) // four tips, the first repeated where the path closes
  expect(new Set(tips.map((t) => t.join())).size).toBe(4)
})

test('no style draws a five-, six- or eight-point star', () => {
  const hits: string[] = []
  for (const [name, style] of Object.entries(STYLES) as [string, Style<any>][]) {
    const runs: Record<string, unknown>[] = Array.from({ length: 24 }, (_, i) => ({
      seed: `safe-${i}`,
    }))
    for (const [k, vals] of Object.entries(style.options ?? {}))
      if (k !== 'palette') for (const v of vals) runs.push({ seed: `opt-${k}`, [k]: v })
    for (const o of runs) {
      const tips = banned(createAvatar(style, o as never).svg)
      if (tips.length) hits.push(`${name} ${JSON.stringify(o)}: ${tips.join(',')}-point`)
    }
  }
  expect(hits).toEqual([])
}, 120_000)
