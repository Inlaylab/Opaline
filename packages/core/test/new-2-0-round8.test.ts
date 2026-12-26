import { describe, expect, test } from 'vitest'
import { createAvatar, type Style } from '../src/index.ts'
import { guild } from '../src/styles/guild.ts'
import { massing } from '../src/styles/massing.ts'

const svgOf = (s: Style<any>, o: Record<string, unknown>) => createAvatar(s, o as never).svg
const strip = (svg: string) => svg.replace(/ id="[^"]+"|#a[\w-]+/g, '')

describe.each([
  ['massing', massing],
  ['guild', guild],
] as const)('%s', (name, style) => {
  test('500 seeds: under 1% repeats and under 14 KB on average', () => {
    const all = Array.from({ length: 500 }, (_, i) => svgOf(style, { seed: `${name}-${i}` }))
    expect(500 - new Set(all.map(strip)).size).toBeLessThan(5)
    expect(all.reduce((n, s) => n + s.length, 0) / 500 / 1024).toBeLessThan(14)
  })
})
