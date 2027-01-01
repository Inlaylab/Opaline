import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { createAvatar, type Style } from '../src/index.ts'
import { SKIN_LCH, SKIN_NAMES } from '../src/parts/people.ts'
import { PX_BEARDY, type PxHair } from '../src/parts/sprite.ts'

/** People styles with a pool of cuts for women and one for men. */
const REFRESHED = ['monoline', 'chibi', 'pixel'] as const
/** Every style that draws a person in a skin tone. */
const PEOPLE = [
  ...REFRESHED,
  'studio',
  'sketch',
  'halftone',
  'crew',
  'offset',
  'vapor',
  'faces',
  'minis',
]
const REJECTED = [
  'tendril',
  'ringlets',
  'twinbuns',
  'topknot',
  'twists',
  'thinning',
  'bun',
  'buns',
  'manbun',
  'spacebuns',
  'puffs',
  'victory',
]
const style = (name: string) => (STYLES as Record<string, Style<any>>)[name]!
const seeds = (n: number, k = 'r8') => Array.from({ length: n }, (_, i) => `${k}-${i}`)
const hairOf = (name: string) => style(name).options!.hair as readonly string[]

for (const name of REFRESHED)
  test(`${name}: offers and draws none of the rejected cuts`, () => {
    for (const cut of REJECTED) expect(hairOf(name), `${name} ${cut}`).not.toContain(cut)
    for (const seed of seeds(400)) {
      const { hair } = createAvatar(style(name), { seed }).toJSON()
      expect(REJECTED, `${name} ${seed}`).not.toContain(hair)
    }
  })

test('the people styles do not share one list of cuts', () => {
  const lists = PEOPLE.map((name) => hairOf(name).join())
  expect(new Set(lists).size).toBe(lists.length)
})

/** The picture with every colour, and the per-options id prefix, taken out. */
const shape = (svg: string) =>
  svg
    .replace(/\ba[0-9a-z]{7}-/g, 'id-')
    .replace(/#[0-9a-f]{3,8}\b/gi, '#')
    .replace(/(rgba?|oklch)\([^)]*\)/g, 'c')

for (const name of PEOPLE) {
  const s = style(name)
  if (!s.options?.skin) continue
  test(`${name}: skin changes colours only`, () => {
    // Deep skin takes finer, softer lines and whites to the eyes, so each group is compared alone.
    const groups = [0, 1].map((deep) =>
      SKIN_NAMES.filter((_, i) => Number(SKIN_LCH[i]![0] < 0.5) === deep),
    )
    for (const seed of seeds(6, 'r8-skin'))
      for (const group of groups)
        for (const haircolor of s.options!.haircolor ? ['black', 'blond'] : [undefined]) {
          const pics = group.map((skin) => shape(createAvatar(s, { seed, skin, haircolor }).svg))
          expect(new Set(pics).size, `${name} ${seed} ${haircolor}`).toBe(1)
        }
  })
}

// A seed draws as many different women's cuts as men's in every refreshed style.
const MEN = new Set(['men', 'boys'])
for (const name of REFRESHED)
  test(`${name}: seeds women's and men's cuts in equal numbers`, () => {
    const w = new Set<string>()
    const m = new Set<string>()
    for (const seed of seeds(1500, 'bal')) {
      const p = createAvatar(style(name), { seed }).toJSON() as Record<string, unknown>
      const hair = String(p.hair)
      const man = name === 'pixel' ? PX_BEARDY.has(hair as PxHair) : MEN.has(String(p.variant))
      ;(man ? m : w).add(hair)
    }
    expect(
      [...w].filter((c) => m.has(c)),
      name,
    ).toEqual([])
    expect(w.size, `${name} women ${[...w]} men ${[...m]}`).toBe(m.size)
  })
