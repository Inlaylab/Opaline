import { expect, test } from 'vitest'
import { contours } from '../src/parts/contour.ts'

const n = 24
const N = n + 1
const field = (f: (x: number, y: number) => number) =>
  Float64Array.from({ length: N * N }, (_, k) => f((k % N) / n, Math.floor(k / N) / n))

test('a cone gives one closed ring', () => {
  const lines = contours(
    field((x, y) => 1 - Math.hypot(x - 0.5, y - 0.5)),
    n,
    0.7,
  )
  expect(lines).toHaveLength(1)
  const ring = lines[0]!
  expect(ring.slice(0, 2)).toEqual(ring.slice(-2))
  for (let i = 0; i < ring.length; i += 2) {
    const r = Math.hypot(ring[i]! - 50, ring[i + 1]! - 50)
    expect(r).toBeGreaterThan(29)
    expect(r).toBeLessThan(31)
  }
})
test('a slope gives one open line from edge to edge', () => {
  const lines = contours(
    field((x) => x * n),
    n,
    11.5,
  )
  expect(lines).toHaveLength(1)
  const line = lines[0]!
  expect(line[0]).toBeCloseTo((11.5 / 24) * 100, 6)
  expect(line.at(-2)).toBeCloseTo(line[0]!, 6)
  expect(Math.abs(line[1]! - line.at(-1)!)).toBeCloseTo(100, 6)
})
test('two hills with a dip between them give two rings', () => {
  const hill = (x: number, y: number, a: number) =>
    Math.exp(-((x - a) ** 2 + (y - 0.5) ** 2) / 0.01)
  const lines = contours(
    field((x, y) => hill(x, y, 0.25) + hill(x, y, 0.75)),
    n,
    0.5,
  )
  expect(lines).toHaveLength(2)
})
test('every crossing is drawn once, saddles included', () => {
  // A checkerboard is all saddles: each of the 24 x 25 x 2 cell edges is crossed exactly once.
  const lines = contours(
    Float64Array.from({ length: N * N }, (_, k) => ((k % N) + Math.floor(k / N)) % 2),
    n,
    0.5,
  )
  const points = lines.reduce((t, l) => {
    const closed = l[0] === l.at(-2) && l[1] === l.at(-1) && l.length > 2
    return t + l.length / 2 - (closed ? 1 : 0)
  }, 0)
  expect(points).toBe(n * N * 2)
})
test('a flat field, and a level outside the field, give nothing', () => {
  expect(
    contours(
      field(() => 1),
      n,
      1,
    ),
  ).toEqual([])
  expect(
    contours(
      field((x) => x),
      n,
      5,
    ),
  ).toEqual([])
})
