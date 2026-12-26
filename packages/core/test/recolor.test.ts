import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { hexToOklch } from '../src/color.ts'
import { createAvatar, type Style } from '../src/index.ts'
import type { PaletteName } from '../src/parts/palette.ts'
import { createRng } from '../src/prng.ts'
import { recolor } from '../src/recolor.ts'

const SEEDS = ['ada', 'kofi', 'mei', 'noor', 'tomasz', 'priya']
const HEX = /(?<![\w(#]|href=")#([0-9a-f]{6}|[0-9a-f]{3})(?![\w-])/gi
const hexes = (svg: string) => new Set([...svg.matchAll(HEX)].map((m) => m[0].toLowerCase()))
/** What `render` asks to keep: skin and natural hair. */
const keepOf = (style: Style<any>, seed: string, opts: object) =>
  (style.render({ rng: createRng(seed), id: (n: string) => `k-${n}`, seed }, opts).keep ?? []).map(
    (k) => k.toLowerCase(),
  )
const native = (style: Style<any>) =>
  (typeof style.native === 'function' ? style.native({}) : style.native) ?? []

for (const [name, style] of Object.entries(STYLES) as [string, Style<any>][]) {
  const presets = ((style.options?.palette ?? []) as PaletteName[]).filter(
    (p) => p !== 'vivid' && !native(style).includes(p),
  )
  if (!presets.length) continue

  // Faces presets dye seeded hair (it has nothing else to recolour); a set haircolor is kept.
  const opts = name === 'faces' ? { haircolor: 'blond' } : {}
  test(`${name}: every preset keeps skin and hair (except gray and duo) and every link`, () => {
    for (const seed of SEEDS) {
      const keep = keepOf(style, seed, opts).filter((k) =>
        hexes(createAvatar(style, { seed, ...opts }).svg).has(k),
      )
      for (const palette of presets) {
        const svg = createAvatar(style, { seed, palette, ...opts }).svg
        const found = hexes(svg)
        if (palette !== 'gray' && palette !== 'duo')
          for (const k of keep) expect(found, `${name} ${palette} ${seed} keeps ${k}`).toContain(k)
        // Every url(#id) and href="#id" still points at an id in the same drawing.
        for (const [, ref] of svg.matchAll(/(?:url\(#|href="#)([\w-]+)/g))
          expect(svg, `${name} ${palette} ${seed} -> #${ref}`).toContain(`id="${ref}"`)
      }
    }
  })

  if (presets.includes('gray'))
    test(`${name}: gray leaves no coloured hex`, () => {
      for (const seed of SEEDS)
        for (const hex of hexes(createAvatar(style, { seed, palette: 'gray' }).svg))
          expect(hexToOklch(hex).c, `${name} ${seed} ${hex}`).toBeLessThan(0.01)
    })
}

test('faces: a preset dyes seeded hair and keeps the skin', () => {
  const { faces } = STYLES
  for (const seed of SEEDS) {
    const look = { hair: 'bangs' } as const
    const used = hexes(createAvatar(faces, { seed, ...look }).svg)
    const set = new Set(keepOf(faces, seed, { ...look, haircolor: 'white' }))
    const all = keepOf(faces, seed, look).filter((k) => used.has(k))
    const skin = all.filter((k) => set.has(k))
    const hair = all.filter((k) => !set.has(k))
    expect(skin.length, seed).toBeGreaterThan(0)
    for (const palette of ['pastel', 'muted', 'warm', 'cool', 'bold', 'earth'] as const) {
      const found = hexes(createAvatar(faces, { seed, ...look, palette }).svg)
      expect(
        skin.filter((k) => !found.has(k)),
        `${seed} ${palette}`,
      ).toEqual([])
      expect(
        hair.some((k) => !found.has(k)),
        `${seed} ${palette} hair`,
      ).toBe(true)
    }
  }
})

test('recolor rewrites colours, never the #id of a link', () => {
  const svg =
    '<g id="a-1"/><rect fill="url(#a-1)"/><use href="#abc-2"/><path fill="#ff0000" stroke="#0f0"/>'
  for (const p of ['gray', 'duo', 'inverted', 'earth'] as const) {
    const out = recolor(svg, p, createRng('x'))
    expect(out).toContain('fill="url(#a-1)"')
    expect(out).toContain('href="#abc-2"')
    expect(out).not.toContain('#ff0000')
  }
  expect(recolor(svg, 'vivid', createRng('x'))).toBe(svg)
  expect(recolor(svg, 'warm', createRng('x'), ['#FF0000'])).toContain('#ff0000')
})
