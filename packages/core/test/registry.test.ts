import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { NEW_IN_2, STYLES } from '../src/all.ts'
import { OPTION_NAMES, PALETTE_NAMES } from '../src/index.ts'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
  exports: Record<string, unknown>
}

test('every style is registered under its own name, with a package entry', () => {
  for (const [k, s] of Object.entries(STYLES)) {
    expect(s.name).toBe(k)
    expect(pkg.exports[`./${k}`], k).toBeDefined()
  }
  expect(Object.keys(STYLES)).toHaveLength(61)
  expect(NEW_IN_2).toHaveLength(42)
})

test('every style lists its options, and only real presets', () => {
  for (const s of Object.values(STYLES)) {
    expect(s.options, s.name).toBeDefined()
    for (const p of s.options!.palette ?? []) expect(PALETTE_NAMES).toContain(p)
    if (Array.isArray(s.native)) for (const p of s.native) expect(s.options!.palette).toContain(p)
  }
})

test('OPTION_NAMES holds every option any style takes', () => {
  const used = new Set(Object.values(STYLES).flatMap((s) => Object.keys(s.options ?? {})))
  for (const o of used) expect(OPTION_NAMES, o).toContain(o)
})
