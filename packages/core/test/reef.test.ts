import { describe, expect, test } from 'vitest'
import { createAvatar } from '../src/index.ts'
import { plush } from '../src/styles/plush.ts'
import { reef } from '../src/styles/reef.ts'

const draw = (seed: string, o: Record<string, unknown> = {}) =>
  createAvatar(reef, { seed, ...o } as never)
const seeds = Array.from({ length: 50 }, (_, i) => `reef-${i}@example.com`)
const OPTS = ['creature', 'markings', 'setting', 'scheme'] as const

describe('reef', () => {
  test('every option value renders and shows in the picks', () => {
    for (const k of [...OPTS, 'shape'] as const)
      for (const v of reef.options![k]!) {
        const a = draw('val', { [k]: v })
        expect(a.svg).toContain('<svg')
        if (k !== 'shape' || v !== 'circle') expect(a.toJSON()[k], `${k}=${v}`).toBe(v)
      }
  })

  test('same seed, same svg; ids unique; every url(#…) resolves; no banned tags', () => {
    for (const seed of seeds) {
      const { svg } = draw(seed)
      expect(draw(seed).svg).toBe(svg)
      const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
      expect(new Set(ids).size).toBe(ids.length)
      for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g)) expect(ids).toContain(ref)
      expect(svg).not.toMatch(/<(mask|filter|image|style|script)\b|mix-blend/)
    }
  })

  test('a set option keeps every other pick', () => {
    for (const seed of seeds.slice(0, 20)) {
      const base = draw(seed).toJSON()
      for (const k of OPTS)
        for (const v of reef.options![k]!) {
          const j = draw(seed, { [k]: v }).toJSON()
          for (const o of OPTS) if (o !== k) expect(j[o], `${seed} ${k}=${v} ${o}`).toBe(base[o])
          expect(j.hue).toBe(base.hue)
        }
    }
  })

  test('shares the seed hue and body colour with other styles', () => {
    const c1 = (svg: string) => /--avatar-c1, (#[0-9a-f]{6})/.exec(svg)?.[1]
    for (const seed of seeds) {
      expect(draw(seed).toJSON().hue).toBe(createAvatar(plush, { seed }).toJSON().hue)
      expect(c1(draw(seed).svg)).toBeDefined()
      expect(c1(draw(seed).svg)).toBe(c1(createAvatar(plush, { seed, face: false } as never).svg))
    }
  })

  test('200 seeds give many distinct looks', () => {
    const looks = new Set(
      Array.from({ length: 200 }, (_, i) => {
        const j = draw(`s${i}`).toJSON()
        return OPTS.map((k) => j[k]).join('/')
      }),
    )
    expect(looks.size).toBeGreaterThan(150)
    for (const k of OPTS)
      expect(new Set(Array.from({ length: 200 }, (_, i) => draw(`s${i}`).toJSON()[k])).size).toBe(
        reef.options![k]!.length,
      )
  })
})
