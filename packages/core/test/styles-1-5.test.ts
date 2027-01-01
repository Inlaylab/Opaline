import { describe, expect, test } from 'vitest'
import { createAvatar, hexToOklch, type Style } from '../src/index.ts'
import { contrast } from '../src/color.ts'
import { beardOf, hairTone, skinTone } from '../src/parts/people.ts'
import { automata } from '../src/styles/automata.ts'
import { faces } from '../src/styles/faces.ts'
import { glass, glassMark } from '../src/styles/glass.ts'
import { letters } from '../src/styles/initials.ts'

const seeds = (n: number, p = 's') => Array.from({ length: n }, (_, i) => `${p}-${i}`)
const svgOf = (s: Style<any>, o: Record<string, unknown>) => createAvatar(s, o as never).svg
const json = (s: Style<any>, o: Record<string, unknown>) =>
  createAvatar(s, o as never).toJSON() as Record<string, unknown>
const clean = (svg: string) => expect(svg).not.toMatch(/NaN|undefined|Infinity|null/)
const ids = (svg: string) => [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])

const ALL: [string, Style<any>][] = [
  ['faces', faces],
  ['automata', automata],
  ['glass', glass],
]
const ODD_SEEDS = [
  '',
  '  ',
  'a',
  'rhea@acme.io',
  'Zoë Nguyễn',
  '😀 team',
  '<b>&',
  '0',
  'x'.repeat(500),
]

describe.each(ALL)('%s', (name, style) => {
  test('odd seeds and every shape draw clean', () => {
    for (const seed of [...ODD_SEEDS, ...seeds(60)])
      for (const shape of [undefined, 'circle', 'square', 'squircle', 'none'])
        clean(svgOf(style, { seed, shape }))
  })

  test('is deterministic and unique ids per instance', () => {
    expect(svgOf(style, { seed: 'q' })).toBe(svgOf(style, { seed: 'q' }))
    const a = ids(svgOf(style, { seed: 'q', instance: 'one' }))
    const b = new Set(ids(svgOf(style, { seed: 'q', instance: 'two' })))
    expect(a.length).toBeGreaterThan(0)
    expect(a.filter((i) => b.has(i))).toEqual([])
    expect(new Set(a).size).toBe(a.length)
  })

  test('bad option values fall back to the drawn ones', () => {
    for (const seed of seeds(40, name)) {
      const drawn = json(style, { seed })
      const bad = json(style, {
        seed,
        eyes: 'Dot',
        mouth: 5,
        hair: 'Braids',
        body: '',
        top: null,
        form: '',
        head: 'toString',
        moustache: 'yes',
        state: '__proto__',
        shape: 'blob',
      })
      expect(bad).toEqual(drawn)
    }
  })

  test('24px draws', () => {
    clean(svgOf(style, { seed: 'tiny', size: 24, status: 'online' }))
  })

  test('picks name the style', () => {
    expect(json(style, { seed: 'p' }).style).toBe(name)
  })
})

describe('faces', () => {
  test('every eyes × mouth × moustache and hair draws clean', () => {
    for (const eyes of faces.options!.eyes!)
      for (const mouth of faces.options!.mouth!)
        for (const moustache of faces.options!.moustache!)
          clean(svgOf(faces, { seed: 'f', eyes, mouth, moustache }))
    for (const hair of faces.options!.hair!) clean(svgOf(faces, { seed: 'f', hair }))
  })

  test('a set option keeps every other pick', () => {
    for (const seed of seeds(40)) {
      const { eyes: _, ...rest } = json(faces, { seed })
      const { eyes, ...set } = json(faces, { seed, eyes: 'heart' })
      expect(eyes).toBe('heart')
      expect(set).toEqual(rest)
    }
  })

  test('the moustache is darker than every skin', () => {
    for (let s = 0; s < 6; s++)
      for (let h = 0; h < 5; h++) {
        const sk = skinTone(s)
        expect(hexToOklch(beardOf(hairTone(h), sk)).l).toBeLessThan(hexToOklch(sk.b).l)
      }
  })
})

describe('automata', () => {
  test('every head × scheme × state draws clean', () => {
    for (const head of automata.options!.head!)
      for (const scheme of automata.options!.scheme!)
        for (const state of automata.options!.state!)
          clean(svgOf(automata, { seed: 'a', head, scheme, state }))
  })

  test('state changes only colours, never the face or the picks', () => {
    const shapes = (svg: string) => svg.replace(/#?[a-z0-9]{8}-|#[0-9a-f]{3,8}\b/g, '')
    for (const seed of seeds(40)) {
      const idle = json(automata, { seed, state: 'idle' })
      const done = json(automata, { seed, state: 'done' })
      expect({ ...done, state: 'idle' }).toEqual(idle)
      for (const state of automata.options!.state!.slice(1)) {
        const svg = svgOf(automata, { seed, state })
        expect(svg).not.toBe(svgOf(automata, { seed }))
        expect(shapes(svg), `${seed} ${state}`).toBe(shapes(svgOf(automata, { seed })))
      }
    }
  })
})

describe('glass', () => {
  test('glassMark', () => {
    expect(glassMark('x', 'Northwind Labs')).toBe('NL')
    expect(glassMark('x', 'acme')).toBe('A')
    expect(glassMark('x', '  ')).toBe(letters('x'))
    expect(glassMark('x', 'Zoë Nguyễn')).toBe('ZN')
    expect(glassMark('x', '😀 team')).toBe('😀T')
    expect(glassMark('rhea@acme.io')).toBe('R')
    for (const t of [...ODD_SEEDS, 'a b c d', 'Ünal & Co'])
      expect([...glassMark('seed', t)].length).toBeLessThanOrEqual(2)
  })

  test('every form draws clean, text is escaped, no text never leaves the mark empty', () => {
    for (const form of glass.options!.form!) clean(svgOf(glass, { seed: 'g', form }))
    const svg = svgOf(glass, { seed: 'g', text: '<b>&' })
    expect(svg).toContain('&lt;')
    expect(svg).not.toContain('<b>')
    expect(svgOf(glass, { seed: '  ' })).toContain('>·</text>')
  })

  test('the letters reach 4.5:1 on their card with every preset and colour', () => {
    const o = glass.options as Record<string, string[]>
    for (const key of ['variant', 'scheme', 'palette', 'color', 'tone', 'card'])
      for (const v of o[key]!)
        for (const seed of seeds(12, key)) {
          const svg = svgOf(glass, { seed, [key]: v })
          const ink = /<text[^>]*fill="(#[0-9a-f]{6})"/.exec(svg)![1]!
          const card =
            /fill="var\(--avatar-c1, (#[0-9a-f]{6})\)" stroke="[^"]*" stroke-width="2.6"[^>]*\/><text/.exec(
              svg,
            )![1]!
          expect(contrast(ink, card), `${key}=${v} ${seed}`).toBeGreaterThan(4.5)
        }
  })
})
