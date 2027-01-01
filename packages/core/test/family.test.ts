import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { contrast } from '../src/color.ts'
import { createAvatar, type Style } from '../src/index.ts'
import { lineOn } from '../src/parts/family.ts'
import { skinTone } from '../src/parts/people.ts'
import { gradient } from '../src/styles/gradient.ts'

// The rules in docs/avatar-rules.md that a machine can check.

// Every style drawn with `family`, which gives it its hue, colours, tones and background.
const FAMILY =
  'automata beaks beam blueprint clay crew faces glass grain halftone impasto mascots massing minis morph mugs offset orbits paws pip pockets postage rovers sketch skies sleeves socks softies studio vapor'
const all = FAMILY.split(' ').map(
  (name) => [name, STYLES[name as keyof typeof STYLES] as Style<any>] as const,
)
/** Those whose body is one colour, which takes `--avatar-c1`. */
const BODIED = 'automata clay glass mascots morph mugs pip pockets rovers socks softies'.split(' ')
const json = (style: Style<any>, o: object) =>
  createAvatar(style, o as never).toJSON() as Record<string, unknown>

test('one name keeps one hue in every style of the family, and in the styles before them', () => {
  for (let i = 0; i < 60; i++) {
    const hues = [gradient as Style<any>, ...all.map(([, s]) => s)].map((s) =>
      Math.round(Number(json(s, { seed: `hue-${i}` }).hue)),
    )
    expect(new Set(hues).size, `hue-${i}: ${hues}`).toBe(1)
  }
})

test('face lines reach 3:1 on every skin tone, in light and in shade', () => {
  for (let i = 0; i < 10; i++) {
    const t = skinTone(i)
    for (const bg of [t.b, t.s]) expect(contrast(lineOn(t.b), bg), `tone ${i}`).toBeGreaterThan(3)
  }
})

const RARE: Record<string, string[]> = {
  studio: ['glasses', 'beard', 'extra'],
  socks: ['nose', 'wear'],
  pockets: ['prop', 'extra'],
  softies: ['accessory'],
  minis: ['prop', 'extra'],
}
test('extras are rare: 5 to 40% of seeds', () => {
  for (const [name, keys] of Object.entries(RARE))
    for (const k of keys) {
      const n = Array.from({ length: 1000 }, (_, i) =>
        json(STYLES[name as 'studio'], { seed: `r${i}` }),
      )
      const share = n.filter((j) => j[k] !== 'none').length / 1000
      expect(share, `${name} ${k}`).toBeGreaterThan(0.05)
      expect(share, `${name} ${k}`).toBeLessThan(0.4)
    }
})

// The main part, the eyes and the mouth of each style. Sleeves has no face; Rovers has no mouth; an
// animal's eyes come with its species and mood, and a mug's face is one painting.
const PARTS: Record<string, [string, number][]> = {
  studio: [
    ['hair', 8],
    ['eyes', 6],
    ['mouth', 5],
  ],
  paws: [
    ['species', 9],
    ['coat', 16],
    ['mood', 6],
  ],
  socks: [
    ['knit', 8],
    ['eyes', 6],
    ['mouth', 5],
  ],
  mugs: [
    ['form', 8],
    ['glaze', 8],
    ['face', 6],
  ],
  automata: [
    ['head', 8],
    ['eyes', 6],
    ['mouth', 5],
  ],
  morph: [
    ['body', 8],
    ['eyes', 6],
    ['mouth', 5],
  ],
  rovers: [
    ['head', 8],
    ['eyes', 6],
    ['move', 5],
  ],
  sleeves: [
    ['art', 8],
    ['vinyl', 5],
  ],
  pockets: [
    ['animal', 28],
    ['material', 8],
    ['eyes', 6],
  ],
  softies: [
    ['animal', 8],
    ['eyes', 6],
    ['mouth', 5],
  ],
  minis: [
    ['hair', 16],
    ['eyes', 6],
    ['setting', 8],
  ],
  skies: [
    ['form', 8],
    ['terrain', 8],
    ['eyes', 6],
  ],
  orbits: [
    ['object', 16],
    ['eyes', 6],
    ['prop', 5],
  ],
}
test.each(all)('%s has enough parts, and seeds reach every one', (name, style) => {
  const seen = new Map<string, Set<unknown>>()
  for (let i = 0; i < 2000; i++)
    for (const [k, v] of Object.entries(json(style, { seed: `p${i}` })))
      seen.set(k, (seen.get(k) ?? new Set()).add(v))
  for (const [k, n] of PARTS[name] ?? []) {
    const list = style.options![k]!
    expect(list.length, `${name} ${k}`).toBeGreaterThanOrEqual(n)
    expect([...seen.get(k)!].sort(), `${name} ${k}`).toEqual([...list].sort())
  }
})

test('no two styles share an eye list', () => {
  const eyes = all.flatMap(([, s]) => (s.options!.eyes ? [s.options!.eyes.join()] : []))
  expect(new Set(eyes).size).toBe(eyes.length)
})

test('shape none drops the background; color and tone change only the colours', () => {
  for (const [name, style] of all) {
    const tile = createAvatar(style, { seed: 'a' }).svg
    const bare = createAvatar(style, { seed: 'a', shape: 'none' }).svg
    expect(tile, name).toContain('M0 0H100V100H0Z')
    expect(bare, name).not.toContain('M0 0H100V100H0Z')
    const { hue: _, ...base } = json(style, { seed: 'a' })
    const { hue: __, color, ...set } = json(style, { seed: 'a', color: 'teal' })
    expect(color).toBe('teal')
    expect(set).toEqual(base)
  }
})

test('paws: every animal takes every coat, mark, mood, neckwear and ears, in any pair', () => {
  const o = STYLES.paws.options!
  const parts = ['coat', 'mark', 'mood', 'wear', 'ears']
  const draw = (set: object) => createAvatar(STYLES.paws, { seed: 'pairs', ...set } as never).svg
  for (const species of o.species!)
    for (const a of parts)
      for (const b of parts)
        if (a !== b)
          for (const fixed of o[a]!) {
            const drawn = o[b]!.map((v) => draw({ species, [a]: fixed, [b]: v }))
            expect(new Set(drawn).size, `${species} ${a}=${fixed}: ${b}`).toBe(drawn.length)
          }
})

test('a page can set the background everywhere, and the body where it has one colour', () => {
  for (const [name, style] of all)
    for (let i = 0; i < 20; i++) {
      const avatar = createAvatar(style, { seed: `css-${i}` })
      const svg = avatar.svg
      const picks = avatar.toJSON()
      expect(svg, name).toMatch(/<path d="M0 0H100V100H0Z" fill="var\(--avatar-bg, #[0-9a-f]{6}\)"/)
      // A mug can be clear glass, which has no colour of its own.
      if (BODIED.includes(name) && !/"form":"glass"/.test(JSON.stringify(picks)))
        expect(svg, `${name} css-${i}`).toMatch(/fill="var\(--avatar-c1, #[0-9a-f]{6}\)"/)
    }
})
