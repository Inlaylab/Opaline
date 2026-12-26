import { describe, expect, test } from 'vitest'
import { createAvatar, type Style } from '../src/index.ts'
import { forRaster } from '../src/raster.ts'
import { AUTOMATA_STATES, automata } from '../src/styles/automata.ts'
import { socks } from '../src/styles/socks.ts'
import { visor } from '../src/styles/visor.ts'

const svgOf = (s: Style<any>, o: Record<string, unknown>) => createAvatar(s, o as never).svg
const seeds = Array.from({ length: 12 }, (_, i) => `m-${i}`)
const ids = (svg: string) => [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]!)
// The id hash covers the options, so idle and none differ in ids; the groups add no paint.
const still = (svg: string) => svg.replace(/<\/?g( id="[^"]*")?>/g, '').replace(/\ba\w{7}-/g, 'a-')

describe.each([
  ['automata', automata],
  ['visor', visor],
  ['socks', socks],
] as [string, Style<any>][])('%s motion', (_, style) => {
  test("unset and 'none' are byte-identical, and pick nothing", () => {
    for (const seed of seeds) {
      expect(svgOf(style, { seed, motion: 'none' })).toBe(svgOf(style, { seed }))
      expect(createAvatar(style, { seed, motion: 'nope' } as never).toJSON()).toEqual(
        createAvatar(style, { seed }).toJSON(),
      )
      expect(svgOf(style, { seed })).not.toContain('<style')
      expect(createAvatar(style, { seed }).toJSON()).not.toHaveProperty('motion')
    }
  })

  test('idle: one scoped <style> of keyframes, off under reduced motion', () => {
    for (const seed of seeds)
      for (const state of style === automata ? Object.keys(AUTOMATA_STATES) : [undefined]) {
        const svg = svgOf(style, { seed, state, motion: 'idle', instance: 'one' })
        const css = svg.match(/<style>(.*?)<\/style>/s)
        expect(svg.match(/<style/g)).toHaveLength(1)
        expect(css![1]).toMatch(
          /^@media \(prefers-reduced-motion:no-preference\)\{.*@keyframes .*\}$/,
        )
        expect(css![1]).not.toMatch(/@import|url\(|[<>&]/)
        // Transform and opacity only.
        for (const [, prop] of css![1]!.matchAll(/[{;]([\w-]+):/g))
          expect([
            'transform',
            'transform-box',
            'transform-origin',
            'animation',
            'opacity',
          ]).toContain(prop)
        // Every selector and keyframes name is an element id of this instance.
        const own = new Set(ids(svg))
        const names = [...css![1]!.matchAll(/(?:#|@keyframes |animation:)([\w-]+)/g)].map(
          (m) => m[1],
        )
        expect(names.length).toBeGreaterThan(0)
        for (const n of names) expect(own, n).toContain(n)
        for (const n of names) expect(n).toMatch(/-one$/)
        // ids unique, every reference resolves.
        expect(new Set(ids(svg)).size).toBe(ids(svg).length)
        for (const m of svg.matchAll(/(?:url\(#|href="#)([^")]+)/g)) expect(own).toContain(m[1])
        expect(createAvatar(style, { seed, state, motion: 'idle' } as never).toJSON().motion).toBe(
          'idle',
        )
      }
  })

  test('two instances never share an id or a keyframes name', () => {
    const a = svgOf(style, { seed: 'q', motion: 'idle', instance: 'one' })
    const b = svgOf(style, { seed: 'q', motion: 'idle', instance: 'two' })
    const bs = new Set(ids(b))
    expect(ids(a).filter((i) => bs.has(i))).toEqual([])
  })

  test('forRaster gives the still motion: none frame', () => {
    for (const seed of seeds) {
      const idle = forRaster(svgOf(style, { seed, motion: 'idle' }), { size: 256 })
      expect(idle).not.toMatch(/<style|@keyframes|animation/)
      expect(still(idle)).toBe(still(forRaster(svgOf(style, { seed }), { size: 256 })))
    }
  })
})
