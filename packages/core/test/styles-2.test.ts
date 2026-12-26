import { describe, expect, test } from 'vitest'
import { createAvatar, type Style } from '../src/index.ts'

declare global {
  interface ImportMeta {
    glob(pattern: string, options: { eager: true }): Record<string, unknown>
  }
}

// Every style module, found on disk, so a new style is tested the moment its file exists.
const mods = import.meta.glob('../src/styles/*.ts', { eager: true }) as Record<
  string,
  Record<string, unknown>
>
const isStyle = (v: unknown): v is Style<any> =>
  !!v &&
  typeof v === 'object' &&
  typeof (v as Style).render === 'function' &&
  typeof (v as Style).name === 'string'
const ALL = new Map<string, Style<any>>()
for (const m of Object.values(mods))
  for (const v of Object.values(m)) if (isStyle(v)) ALL.set(v.name, v)
/** Styles with option metadata: every 2.0 style, and the 1.x styles once they gain it. */
const WITH_OPTIONS = [...ALL.values()].filter((s) => s.options).map((s) => [s.name, s] as const)
const ONLY = process.env.STYLE

const svgOf = (s: Style<any>, o: Record<string, unknown>) => createAvatar(s, o as never).svg
const json = (s: Style<any>, o: Record<string, unknown>) =>
  createAvatar(s, o as never).toJSON() as Record<string, unknown>
const clean = (svg: string, motion = false) => {
  expect(svg).not.toMatch(/NaN|undefined|Infinity|null|\[object/)
  // Only `motion: 'idle'` may carry its one scoped <style> (checked in options-6-motion.test.ts).
  expect(motion ? svg.replace(/<style>.*?<\/style>/s, '') : svg).not.toMatch(
    /<filter|<mask|mix-blend|<image|<script|@import|<style/,
  )
  // Every reference points inside the drawing, and no id repeats.
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
  expect(new Set(ids).size).toBe(ids.length)
  for (const m of svg.matchAll(/(?:url\(#|href="#)([^")]+)/g)) expect(ids).toContain(m[1])
}
const seeds = (n: number, p = 's') => Array.from({ length: n }, (_, i) => `${p}-${i}`)
const ODD = ['', '  ', 'a', 'rhea@acme.io', 'Zoë Nguyễn', '😀 team', '<b>&', '0', 'x'.repeat(300)]

describe.each(WITH_OPTIONS.filter(([n]) => !ONLY || n === ONLY))('%s', (name, style) => {
  const opts = style.options!

  test('odd seeds, every shape and 24px draw clean', () => {
    for (const seed of [...ODD, ...seeds(40)])
      for (const shape of [undefined, ...(opts.shape ?? [])]) clean(svgOf(style, { seed, shape }))
    clean(svgOf(style, { seed: 'tiny', size: 24, status: 'online' }))
  })

  test('deterministic, unique ids per instance, picks name the style', () => {
    expect(svgOf(style, { seed: 'q' })).toBe(svgOf(style, { seed: 'q' }))
    const a = svgOf(style, { seed: 'q', instance: 'one' }).match(/ id="[^"]+"/g) ?? []
    const b = new Set(svgOf(style, { seed: 'q', instance: 'two' }).match(/ id="[^"]+"/g) ?? [])
    expect(a.filter((i) => b.has(i))).toEqual([])
    expect(json(style, { seed: 'p' }).style).toBe(name)
  })

  test('varied: 300 seeds, under 1% repeats', () => {
    const all = seeds(300, name).map((seed) =>
      svgOf(style, { seed }).replace(/ id="[^"]+"|#a[\w-]+/g, ''),
    )
    expect(300 - new Set(all).size).toBeLessThan(3)
  })

  test('every option value draws clean and changes the picture', () => {
    for (const [o, values] of Object.entries(opts)) {
      if (o === 'shape' || o === 'palette') continue
      // Twelve seeds, so an option shown only on some bodies (ears on a hood) still meets one.
      const SEEN = ['ada', 'kofi', 'sam', ...seeds(9, 'v')]
      const seen = SEEN.map(() => new Set<string>())
      for (const v of values)
        SEEN.forEach((seed, j) => {
          const svg = svgOf(style, { seed, [o]: v })
          clean(svg, o === 'motion' && v === 'idle')
          seen[j]!.add(svg)
        })
      if (values.length > 1)
        expect(
          seen.some((s) => s.size > 1),
          `${name}.${o} changes nothing`,
        ).toBe(true)
    }
  })

  test('a set option keeps every other pick', () => {
    for (const [o, values] of Object.entries(opts)) {
      // The variant picks the pool other parts are drawn from (hair for women or men), so it may move them.
      // Automata's tone does the same for its eyes, mouths and materials.
      if (o === 'shape' || o === 'palette' || o === 'variant') continue
      if (name === 'automata' && o === 'tone') continue
      // Clay's ears show only on the hood, so setting them picks that body.
      if (name === 'clay' && o === 'ears') continue
      // Coats, ears and plumage belong to one animal, so the species, coat, ears or plumage may move the others.
      if (
        (name === 'paws' || name === 'beaks') &&
        ['species', 'coat', 'ears', 'plumage'].includes(o)
      )
        continue
      for (const seed of seeds(12, o)) {
        const base = json(style, { seed })
        const set = json(style, { seed, [o]: values[values.length - 1] })
        for (const k of Object.keys(base)) {
          // A set option may hide a part (ears off the hood, eyewear off a faceless plush, a beard
          // under long hair), but never swaps it for another.
          if (!(k in set) || set[k] === 'none' || base[k] === 'none') continue
          // Respect rule: Sketch turns a hat over a long cut into headphones, so hair may move extra.
          // Inkwell draws its mouth from the expression's own set, so the expression may move it.
          if (
            k !== o &&
            k in opts &&
            k !== 'shape' &&
            !(name === 'sketch' && k === 'extra') &&
            !(name === 'inkwell' && o === 'expression' && k === 'mouth') &&
            // Wings: a wing or hind pattern only exists on a butterfly.
            !(name === 'wings' && (o === 'wing' || o === 'hind') && k === 'insect')
          )
            expect(set[k], `${name}: setting ${o} moved ${k}`).toEqual(base[k])
        }
      }
    }
  })

  test('bad option values fall back to the drawn ones', () => {
    const bad: Record<string, unknown> = {}
    for (const o of Object.keys(opts)) bad[o] = o === 'shape' ? 'blob' : '__proto__'
    for (const seed of seeds(20, name))
      expect(json(style, { seed, ...bad })).toEqual(json(style, { seed, shape: 'blob' }))
  })

  test('every supported preset draws, and changes the colours', () => {
    for (const palette of opts.palette ?? []) {
      if (palette === 'vivid') continue
      const svg = svgOf(style, { seed: 'ada', palette })
      clean(svg)
      expect(svg, `${name} ${palette}`).not.toBe(svgOf(style, { seed: 'ada' }))
    }
    // An unsupported preset draws exactly the default (apart from its ids).
    const off = ['gray', 'bold', 'inverted', 'earth', 'duo'].find((p) => !opts.palette?.includes(p))
    if (off) {
      const strip = (s: string) => s.replace(/ id="[^"]+"|#a[\w-]+/g, '')
      expect(strip(svgOf(style, { seed: 'ada', palette: off }))).toBe(
        strip(svgOf(style, { seed: 'ada' })),
      )
    }
  })

  test('size: under 14 KB and 4 ms a drawing', () => {
    const t = performance.now()
    let bytes = 0
    for (const seed of seeds(100, 'z')) bytes += svgOf(style, { seed }).length
    expect(bytes / 100 / 1024).toBeLessThan(14)
    expect((performance.now() - t) / 100).toBeLessThan(4)
  })
})
