import { expect, test } from 'vitest'
import { createAvatar } from '../src/index.ts'
import { plush } from '../src/styles/plush.ts'
import { rides } from '../src/styles/rides.ts'

const make = (o: Record<string, unknown>) => createAvatar(rides, o as never)
const seeds = Array.from({ length: 50 }, (_, i) => `rides-${i}@example.com`)
const OPTS = ['ride', 'paint', 'setting', 'scheme'] as const

test('every option value renders and shows in picks', () => {
  for (const [k, vals] of Object.entries(rides.options!))
    for (const v of vals) {
      const a = make({ seed: 'ada', [k]: v })
      expect(a.svg).toContain('<svg')
      // The defaults (circle, vivid) stay out of picks.
      if (k === 'shape') expect(a.toJSON().shape ?? 'circle').toBe(v)
      else if (k === 'palette') expect(a.toJSON().palette ?? 'vivid').toBe(v)
      else expect(a.toJSON()[k], `${k}=${v}`).toBe(v)
    }
})

test('same seed, same svg; ids unique and every url(#…) resolves; no banned tags', () => {
  for (const seed of seeds) {
    const svg = make({ seed }).svg
    expect(make({ seed }).svg).toBe(svg)
    const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
    expect(new Set(ids).size).toBe(ids.length)
    for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g)) expect(ids).toContain(ref)
    expect(svg).not.toMatch(/<(mask|filter|image|style|script)\b|mix-blend|@import/)
  }
})

test('a set option keeps every other pick', () => {
  for (const seed of seeds.slice(0, 20)) {
    const base = make({ seed }).toJSON()
    for (const k of OPTS)
      for (const v of rides.options![k]!) {
        const j = make({ seed, [k]: v }).toJSON()
        for (const o of [...OPTS, 'hue'] as const) if (o !== k) expect(j[o]).toBe(base[o])
      }
  }
})

test('the seed keeps its hue and body colour across styles', () => {
  const c1 = (svg: string) => /--avatar-c1, (#[0-9a-f]{6})/.exec(svg)?.[1]
  for (const seed of seeds) {
    for (const palette of ['vivid', 'pastel', 'warm', 'mono'] as const)
      expect(make({ seed, palette }).toJSON().hue).toBe(
        createAvatar(plush, { seed, palette }).toJSON().hue,
      )
    expect(c1(make({ seed }).svg)).toBeDefined()
    expect(c1(make({ seed }).svg)).toBe(c1(createAvatar(plush, { seed, face: false }).svg))
  }
})

test('200 seeds give many distinct picks', () => {
  const picks = Array.from({ length: 200 }, (_, i) => {
    const j = make({ seed: `r-${i}` }).toJSON()
    return OPTS.map((k) => j[k]).join('/')
  })
  expect(new Set(picks).size).toBeGreaterThan(180)
  expect(new Set(picks.map((p) => p.split('/')[0])).size).toBe(15)
})
