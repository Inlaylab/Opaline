import { expect, test } from 'vitest'
import { createAvatar } from '../src/index.ts'
import { pip } from '../src/styles/pip.ts'
import { plush } from '../src/styles/plush.ts'
import { wings, type WingsOptions } from '../src/styles/wings.ts'

const make = (o: Record<string, unknown>) =>
  createAvatar(wings, o as WingsOptions & { seed: string })
const seeds = Array.from({ length: 50 }, (_, i) => `wings-${i}@example.com`)
const c1 = (svg: string) => /--avatar-c1, (#[0-9a-f]{6})/.exec(svg)?.[1]

test('every option value renders and shows in the picks', () => {
  for (const [name, values] of Object.entries(wings.options!))
    for (const v of values) {
      const a = make({ seed: 'ada', [name]: v })
      expect(a.svg).toMatch(/^<svg/)
      const want =
        name === 'palette' && v === 'vivid'
          ? undefined
          : name === 'shape' && v === 'circle'
            ? undefined
            : v
      if (want !== undefined) expect(a.toJSON()[name], `${name}=${v}`).toBe(v)
    }
})

test('same seed, same svg; ids unique and every reference resolves; no banned tags', () => {
  for (const seed of seeds)
    for (const shape of ['circle', 'squircle', 'square', 'none']) {
      const svg = make({ seed, shape }).svg
      expect(make({ seed, shape }).svg).toBe(svg)
      const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
      expect(new Set(ids).size).toBe(ids.length)
      for (const [, ref] of svg.matchAll(/(?:url\(#|href="#)([^)"]+)/g)) expect(ids).toContain(ref)
      expect(svg).not.toMatch(/<(mask|filter|image|style|script)\b|mix-blend|@import/)
    }
})

test('a set option keeps every other pick', () => {
  for (const seed of seeds.slice(0, 20)) {
    const base = make({ seed }).toJSON()
    for (const [name, values] of Object.entries(wings.options!)) {
      // A butterfly part asked for without an insect draws a butterfly, so those two may change it.
      if (name === 'wing' || name === 'hind' || name === 'palette' || name === 'shape') continue
      for (const v of values) {
        const { [name]: _, ...rest } = make({ seed, [name]: v }).toJSON()
        const { [name]: __, ...was } = base
        if (name === 'insect') {
          ;(delete rest.wing, delete rest.hind, delete was.wing, delete was.hind)
        }
        expect(rest, `${seed} ${name}=${v}`).toEqual(was)
      }
    }
  }
})

test('the seed keeps its hue and body colour from other styles', () => {
  for (const seed of seeds) {
    expect(make({ seed }).toJSON().hue).toBe(createAvatar(pip, { seed }).toJSON().hue)
    expect(c1(make({ seed }).svg)).toBe(c1(createAvatar(plush, { seed, face: false }).svg))
    expect(c1(make({ seed, scheme: 'gilt' }).svg)).toBeTruthy()
  }
})

test('200 seeds give many different cards', () => {
  const all = Array.from({ length: 200 }, (_, i) =>
    JSON.stringify(make({ seed: `w${i}` }).toJSON()),
  )
  const picks = all.map((j) => {
    const { seed: _, ...p } = JSON.parse(j)
    return JSON.stringify(p)
  })
  expect(new Set(picks).size).toBeGreaterThan(180)
})
