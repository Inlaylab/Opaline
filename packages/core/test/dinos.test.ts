import { expect, test } from 'vitest'
import { createAvatar } from '../src/index.ts'
import { dinos } from '../src/styles/dinos.ts'
import { plush } from '../src/styles/plush.ts'

const seeds = Array.from({ length: 50 }, (_, i) => `dino-${i}`)
const opts = dinos.options as Record<string, readonly unknown[]>

test('every option value renders and shows in picks', () => {
  for (const [k, vals] of Object.entries(opts))
    for (const v of vals) {
      const a = createAvatar(dinos, { seed: 'rex', [k]: v } as never)
      expect(a.svg).toContain('<svg')
      if (v !== 'circle' && v !== 'vivid') expect(a.toJSON()[k as never], `${k}=${v}`).toBe(v)
    }
})

test('same seed, same svg; ids unique and every url(#...) resolves; no banned tags', () => {
  for (const seed of seeds) {
    const { svg } = createAvatar(dinos, { seed })
    expect(createAvatar(dinos, { seed }).svg).toBe(svg)
    const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
    expect(new Set(ids).size).toBe(ids.length)
    for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g)) expect(ids).toContain(ref)
    expect(svg).not.toMatch(/<(mask|filter|image|style|script)\b|mix-blend/)
    expect(svg).toContain('--avatar-c1')
  }
})

test('a set option keeps every other pick', () => {
  for (const seed of seeds.slice(0, 20)) {
    const base = createAvatar(dinos, { seed }).toJSON() as Record<string, unknown>
    for (const [k, vals] of Object.entries(opts)) {
      if (k === 'palette' || k === 'shape' || k === 'mood') continue
      const set = createAvatar(dinos, { seed, [k]: vals.at(-1) } as never).toJSON() as Record<
        string,
        unknown
      >
      for (const o in base) if (o !== k) expect(set[o], `${seed} ${k} -> ${o}`).toEqual(base[o])
    }
  }
})

test('the seed keeps its hue and body colour across styles', () => {
  const c1 = (svg: string) => /--avatar-c1, (#[0-9a-f]{6})/.exec(svg)?.[1]
  for (const seed of seeds) {
    expect(createAvatar(dinos, { seed }).toJSON().hue).toBe(
      createAvatar(plush, { seed }).toJSON().hue,
    )
    for (const palette of ['warm', 'mono'] as const)
      expect(createAvatar(dinos, { seed, palette }).toJSON().hue).toBe(
        createAvatar(plush, { seed, palette }).toJSON().hue,
      )
    expect(c1(createAvatar(dinos, { seed }).svg)).toBe(
      c1(createAvatar(plush, { seed, face: false }).svg),
    )
  }
})

test('200 seeds give many distinct looks', () => {
  const looks = new Set(
    Array.from({ length: 200 }, (_, i) =>
      JSON.stringify({ ...createAvatar(dinos, { seed: `s${i}` }).toJSON(), seed: 0 }),
    ),
  )
  expect(looks.size).toBeGreaterThan(190)
  const kinds = new Set(
    Array.from({ length: 200 }, (_, i) => createAvatar(dinos, { seed: `s${i}` }).toJSON().kind),
  )
  expect(kinds.size).toBe(11)
})
