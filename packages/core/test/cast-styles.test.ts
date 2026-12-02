import { describe, expect, test } from 'vitest'
import { createAvatar, type Style } from '../src/index.ts'
import { CAST } from '../src/parts/cast.ts'
import { INK_GLASSES, INK_HAIR, INK_MOUTHS, INK_PROPS, inkwell } from '../src/styles/inkwell.ts'
import {
  ISO_BODIES,
  ISO_PATTERNS,
  ISO_PROPS,
  ISO_TOPPERS,
  isometric,
} from '../src/styles/isometric.ts'
import { MOJI_HAIR, MOJI_OUTFITS, moji } from '../src/styles/moji.ts'
import { morph } from '../src/styles/morph.ts'
import { TERRAINS, contour } from '../src/styles/contour.ts'

const seeds = (n: number, p = 's') => Array.from({ length: n }, (_, i) => `${p}-${i}`)
const strip = (svg: string) => svg.replace(/a[0-9a-z]{7}-/g, 'ID-')
const json = (s: Style<any>, o: Record<string, unknown>) =>
  createAvatar(s, o as never).toJSON() as Record<string, unknown>
const svgOf = (s: Style<any>, o: Record<string, unknown>) => createAvatar(s, o as never).svg

const STYLES: {
  name: string
  style: Style<any>
  tables: Record<string, object>
  counts: Record<string, number>
}[] = [
  {
    name: 'moji',
    style: moji,
    tables: { hair: MOJI_HAIR, outfit: MOJI_OUTFITS, expression: CAST },
    counts: { hair: 23, outfit: 15, expression: 26 },
  },
  {
    name: 'inkwell',
    style: inkwell,
    tables: {
      hair: INK_HAIR,
      glasses: INK_GLASSES,
      mouth: INK_MOUTHS,
      prop: INK_PROPS,
      expression: CAST,
    },
    counts: { hair: 27, glasses: 8, mouth: 25, prop: 17, expression: 26 },
  },
  {
    name: 'isometric',
    style: isometric,
    tables: {
      body: ISO_BODIES,
      topper: ISO_TOPPERS,
      prop: ISO_PROPS,
      pattern: ISO_PATTERNS,
      expression: CAST,
    },
    counts: { body: 12, topper: 14, prop: 11, pattern: 9, expression: 26 },
  },
  {
    name: 'contour',
    style: contour,
    tables: { terrain: TERRAINS },
    counts: { terrain: 4 },
  },
]

describe.each(STYLES)('$name', ({ style, tables, counts }) => {
  test('has the approved number of values', () => {
    for (const [opt, table] of Object.entries(tables))
      expect(Object.keys(table), opt).toHaveLength(counts[opt]!)
  })
  test('every value of every option draws cleanly', () => {
    for (const [opt, table] of Object.entries(tables))
      for (const v of Object.keys(table))
        for (const seed of seeds(6)) {
          const svg = svgOf(style, { seed, [opt]: v })
          expect(svg, `${opt} ${v}`).not.toMatch(/NaN|undefined|Infinity|null/)
          // At most three decimals: no float noise that engines could disagree on.
          expect(svg.match(/\.\d{4,}/), `${opt} ${v}`).toBeNull()
        }
  })
  test('a drawn value set by name changes no pick and no drawing', () => {
    for (const seed of seeds(200)) {
      const free = json(style, { seed })
      for (const opt of Object.keys(tables))
        if (free[opt] !== undefined) {
          expect(json(style, { seed, [opt]: free[opt] }), opt).toEqual(free)
          expect(strip(svgOf(style, { seed, [opt]: free[opt] })), `${opt} ${seed}`).toBe(
            strip(svgOf(style, { seed })),
          )
        }
    }
  })
  test('no option ever moves the skin', () => {
    for (const seed of seeds(60))
      for (const [opt, table] of Object.entries(tables))
        for (const v of Object.keys(table).slice(0, 5))
          expect(json(style, { seed, [opt]: v }).skin).toBe(json(style, { seed }).skin)
  })
  test('unknown values fall back', () => {
    for (const opt of [...Object.keys(tables), 'shape', 'palette'])
      for (const v of ['', 'toString', 'dragon'])
        expect(strip(svgOf(style, { seed: 'x', [opt]: v })), `${opt}=${v}`).toBe(
          strip(svgOf(style, { seed: 'x' })),
        )
  })
  test('draws any seed, the empty one included', () => {
    for (const seed of ['', ' ', '0', 'Zoë Nguyễn 😀', null, undefined, 7])
      expect(svgOf(style, { seed })).not.toMatch(/NaN|undefined/)
  })
  test('2,000 seeds, all different', () => {
    expect(new Set(seeds(2000).map((seed) => strip(svgOf(style, { seed })))).size).toBe(2000)
  }, 20_000)
  test('every id is scoped, used once, and every reference resolves', () => {
    for (const seed of seeds(60)) {
      const svg = svgOf(style, { seed, instance: 'i1' })
      const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]!)
      expect(ids.length).toBeGreaterThan(0)
      expect(new Set(ids).size).toBe(ids.length)
      for (const id of ids) expect(id).toMatch(/^a[0-9a-z]{7}-\w+-i1$/)
      for (const m of svg.matchAll(/url\(#([^)]+)\)/g)) expect(ids).toContain(m[1])
    }
  })
  test('its names are free of faith and nation words', () => {
    expect(JSON.stringify([tables, style.name])).not.toMatch(
      /scarf|hijab|turban|flag|cross\b|fez|feather|mohawk/i,
    )
  })
})

describe('moji', () => {
  const all = seeds(6000).map((seed) => json(moji, { seed }))
  test('skin is spread evenly', () => {
    for (let s = 0; s < 6; s++) expect(all.filter((j) => j.skin === s).length).toBeGreaterThan(800)
  })
  test('no pale facial hair on dark skin', () => {
    for (const j of all)
      if ((j.skin as number) >= 3 && j.facial !== 'none')
        expect(['blond', 'grey', 'pink']).not.toContain(j.tone)
  })
  test('the moustache is two thin strokes, never one shape that reads as a lip', () => {
    const seed = seeds(2000).find((s) => json(moji, { seed: s }).facial === 'moustache')!
    expect(svgOf(moji, { seed })).toContain('M51.4 58.4Q47 57 43.6 59.6M53.6 58.4Q58 57 61.4 59.6')
  })
  test('the circle is the default, and none has no ground', () => {
    expect(strip(svgOf(moji, { seed: 'a', shape: 'circle' }))).toBe(
      strip(svgOf(moji, { seed: 'a' })),
    )
    expect(svgOf(moji, { seed: 'a' })).toContain('r="46"')
    expect(svgOf(moji, { seed: 'a', shape: 'none' })).not.toContain('r="46"')
  })
})

describe('inkwell', () => {
  test('a moustache takes its own mouth, whatever is asked', () => {
    let seen = 0
    for (const seed of seeds(800)) {
      const j = json(inkwell, { seed })
      expect(j.mouth === undefined).toBe(j.facial === 'moustache')
      if (j.facial !== 'moustache') continue
      seen++
      expect(strip(svgOf(inkwell, { seed, mouth: 'laugh' }))).toBe(strip(svgOf(inkwell, { seed })))
    }
    expect(seen).toBeGreaterThan(20)
  })
  test('nothing that looks like smoking', () => {
    expect(Object.keys(INK_MOUTHS)).not.toContain('lolly')
  })
  test('the music note is never mirrored', () => {
    const left = seeds(400).find((seed) => json(inkwell, { seed }).facing === 'left')!
    const svg = svgOf(inkwell, { seed: left, expression: 'whistle', prop: 'none' })
    expect(svg).toContain('<g transform="translate(174 0) scale(-1 1)">')
  })
  test('shades keep their own lenses', () => {
    expect(json(inkwell, { seed: 'a', expression: 'cool', glasses: 'round' }).glasses).toBe('none')
  })
})

describe('isometric and contour', () => {
  test('a person keeps their hue', () => {
    for (const seed of seeds(100)) {
      expect(json(isometric, { seed }).hue).toBe(json(morph, { seed }).hue)
      expect(json(contour, { seed }).hue).toBe(json(morph, { seed }).hue)
    }
  })
  test('a palette changes colours and no other pick', () => {
    for (const style of [isometric, contour])
      for (const seed of seeds(40)) {
        const free = json(style, { seed })
        const mono = json(style, { seed, palette: 'mono' })
        expect([free.palette, mono.palette]).toEqual(['vivid', 'mono'])
        expect({ ...mono, palette: 0, hue: 0 }).toEqual({ ...free, palette: 0, hue: 0 })
        expect(svgOf(style, { seed, palette: 'mono' })).not.toBe(svgOf(style, { seed }))
      }
  })
  test('every seed draws at least three contour levels in every terrain', () => {
    for (const terrain of Object.keys(TERRAINS))
      for (const seed of seeds(500))
        expect(
          json(contour, { seed, terrain }).levels,
          `${terrain} ${seed}`,
        ).toBeGreaterThanOrEqual(3)
  })
  test('contour averages at most 6 KB', () => {
    const total = seeds(500).reduce((t, seed) => t + svgOf(contour, { seed }).length, 0)
    expect(total / 500).toBeLessThanOrEqual(6144)
  })
})
