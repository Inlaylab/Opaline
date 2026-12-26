import { describe, expect, test } from 'vitest'
import { createAvatar, hexToOklch, type LookOptions, type Style } from '../src/index.ts'
import { beardOf, hairTone, skinTone } from '../src/parts/people.ts'
import {
  AUTOMATA_BODIES,
  AUTOMATA_HEADS,
  AUTOMATA_STATES,
  automata,
} from '../src/styles/automata.ts'
import {
  BEASTIES_EYES,
  BEASTIES_MOUTHS,
  BEASTIES_PATTERNS,
  beasties,
} from '../src/styles/beasties.ts'
import {
  FACES_EYES,
  FACES_HAIR,
  FACES_MOUSTACHES,
  FACES_MOUTHS,
  faces,
} from '../src/styles/faces.ts'
import { GLASS_FORMS, glass, glassMark } from '../src/styles/glass.ts'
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
  ['beasties', beasties],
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
    for (const eyes of FACES_EYES)
      for (const mouth of FACES_MOUTHS)
        for (const moustache of FACES_MOUSTACHES)
          clean(svgOf(faces, { seed: 'f', eyes, mouth, moustache }))
    for (const hair of FACES_HAIR) clean(svgOf(faces, { seed: 'f', hair }))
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

  test('the skin fills the tile, with no sticker rim', () => {
    for (const shape of ['squircle', 'none']) {
      const svg = svgOf(faces, { seed: 'f', shape })
      expect(svg).toMatch(/<rect width="100" height="100" fill="url\(#[^"]*sk\)"\/>/)
      expect(svg).not.toContain('stroke-width="7"')
    }
  })
})

describe('automata', () => {
  test('every head × body × state draws clean', () => {
    for (const head of AUTOMATA_HEADS)
      for (const body of AUTOMATA_BODIES)
        for (const state of Object.keys(AUTOMATA_STATES))
          clean(svgOf(automata, { seed: 'a', head, body, state }))
  })

  test('state changes only colours, never the face or the picks', () => {
    const shapes = (svg: string) => svg.replace(/#?[a-z0-9]{8}-|#[0-9a-f]{3,8}\b/g, '')
    for (const seed of seeds(40)) {
      const idle = json(automata, { seed, state: 'idle' })
      const done = json(automata, { seed, state: 'done' })
      expect({ ...done, state: 'idle' }).toEqual(idle)
      for (const state of Object.keys(AUTOMATA_STATES).slice(1)) {
        const svg = svgOf(automata, { seed, state })
        expect(svg).not.toBe(svgOf(automata, { seed }))
        expect(shapes(svg), `${seed} ${state}`).toBe(shapes(svgOf(automata, { seed })))
      }
    }
  })
})

describe('beasties', () => {
  test('every eyes × mouth × pattern draws clean', () => {
    for (const eyes of BEASTIES_EYES)
      for (const mouth of BEASTIES_MOUTHS)
        for (const pattern of BEASTIES_PATTERNS)
          clean(svgOf(beasties, { seed: 'b', eyes, mouth, pattern }))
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
    for (const form of GLASS_FORMS) clean(svgOf(glass, { seed: 'g', form }))
    const svg = svgOf(glass, { seed: 'g', text: '<b>&' })
    expect(svg).toContain('&lt;')
    expect(svg).not.toContain('<b>')
    expect(svgOf(glass, { seed: '  ' })).toContain('>·</text>')
  })
})

test('LookOptions takes every 1.5 option beside the older ones', () => {
  const all: LookOptions[] = [
    {
      eyes: 'heart',
      brows: 'arch',
      mouth: 'bigd',
      moustache: 'brush',
      extra: 'mole',
      hair: 'curls',
    },
    { head: 'tv', eyes: 'visor', mouth: 'wave', antenna: 'dish', ears: 'headset', body: 'arms' },
    { state: 'thinking', tone: 'pro', material: 'metal' },
    {
      body: 'ghost',
      top: 'horns',
      eyes: 'googly',
      mouth: 'fangs',
      pattern: 'spots',
    },
    { form: 'liquid', text: 'Northwind Labs' },
    { tone: 1, material: 'flat', ears: 'bunny', mouth: 'wide', hair: 'afro', form: 'heart' },
  ]
  expect(all).toHaveLength(6)
})
