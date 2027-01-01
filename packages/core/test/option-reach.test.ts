import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { createAvatar, type Style } from '../src/index.ts'

const S = STYLES as Record<string, Style<any>>
const svg = (s: string, o: object) =>
  createAvatar(S[s]!, { instance: 'x', ...o } as never).svg.replace(/[a-z0-9]{8}-/g, '')
const SEEDS = ['a', 'b', 'c']

// Each set value must change the drawing for every species, insect or body.
test.each([
  ['paws', 'species', 'coat'],
  ['paws', 'species', 'wear'],
  ['beaks', 'species', 'plumage'],
  ['beaks', 'species', 'prop'],
  ['beaks', 'species', 'wear'],
  ['wings', 'insect', 'wing'],
  ['wings', 'insect', 'hind'],
  ['clay', 'body', 'ears'],
  ['origami', 'animal', 'mouth'],
  ['origami', 'animal', 'eyes'],
])('%s: every %s takes every %s', (style, axis, opt) => {
  const O = S[style]!.options as Record<string, string[]>
  for (const a of O[axis]!)
    for (const seed of SEEDS) {
      const n = new Set(O[opt]!.map((v) => svg(style, { seed, [axis]: a, [opt]: v }))).size
      expect(n, `${style} ${a} ${opt} ${seed}`).toBe(O[opt]!.length)
    }
})

test('beaks: every species takes every crest, and `own` is the one it has in life', () => {
  const O = S.beaks!.options as Record<string, string[]>
  const crests = O.crest!.filter((c) => c !== 'own')
  for (const species of O.species!) {
    const drawn = crests.map((crest) => svg('beaks', { seed: 'a', species, crest }))
    expect(new Set(drawn).size, species).toBe(crests.length)
    expect(drawn, species).toContain(svg('beaks', { seed: 'a', species, crest: 'own' }))
  }
})

test('beards follow a set hair colour', () => {
  for (const seed of SEEDS) {
    for (const [style, beard, colours] of [
      ['crew', 'full', ['black', 'copper', 'blond', 'own']],
      ['offset', 'beard', ['black', 'copper', 'blond', 'own', 'mate']],
      ['pixel', 'full', ['black', 'blond', 'grey', 'white', 'platinum']],
    ] as const) {
      const n = new Set(colours.map((h) => svg(style, { seed, beard, haircolor: h }))).size
      expect(n).toBe(colours.length)
    }
    // Pixel keeps an asked grey head grey under a set beard.
    expect(svg('pixel', { seed, beard: 'full', haircolor: 'grey' })).not.toBe(
      svg('pixel', { seed, beard: 'full', haircolor: 'darkbrown' }),
    )
  }
})

test('set glasses and props always draw', () => {
  for (let i = 0; i < 24; i++) {
    const seed = `reach-${i}`
    for (const extra of ['glasses', 'pencil', 'heart'])
      expect(createAvatar(S.sketch!, { seed, extra } as never).toJSON().extra).toBe(extra)
    for (const prop of ['pencil', 'phones'])
      expect(createAvatar(S.inkwell!, { seed, prop } as never).toJSON().prop).toBe(prop)
  }
})

test('color names the body colour and only moves the hue', () => {
  for (const style of ['morph', 'gradient', 'pip', 'clay', 'glass']) {
    const colors = S[style]!.options!.color as string[]
    for (const seed of SEEDS) {
      expect(new Set(colors.map((color) => svg(style, { seed, color }))).size).toBe(colors.length)
      const base = createAvatar(S[style]!, { seed } as never).toJSON()
      const set = createAvatar(S[style]!, { seed, color: colors[0] } as never).toJSON()
      expect(set.color).toBe(colors[0])
      for (const k of Object.keys(base)) if (k !== 'hue') expect(set[k]).toEqual(base[k])
    }
  }
})
