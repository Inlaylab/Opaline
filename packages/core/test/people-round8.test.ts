import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { createAvatar, type Style } from '../src/index.ts'
import { PX_BEARDY, type PxHair } from '../src/parts/sprite.ts'

/** The nine people styles refreshed in Round 8. */
const REFRESHED = [
  'studio',
  'sketch',
  'halftone',
  'crew',
  'monoline',
  'offset',
  'vapor',
  'chibi',
  'pixel',
] as const
const BUSTS = ['studio', 'sketch', 'halftone', 'crew'] as const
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

test('Studio, Sketch, Halftone and Crew share no cut', () => {
  for (const a of BUSTS)
    for (const b of BUSTS) {
      if (a >= b) continue
      const shared = hairOf(a).filter((h) => hairOf(b).includes(h))
      expect(shared, `${a} and ${b}`).toEqual([])
    }
})

/** The picture with every colour, and the per-options id prefix, taken out. */
const shape = (svg: string) =>
  svg
    .replace(/\ba[0-9a-z]{7}-/g, 'id-')
    .replace(/#[0-9a-f]{3,8}\b/gi, '#')
    .replace(/(rgba?|oklch)\([^)]*\)/g, 'c')

for (const name of REFRESHED) {
  const s = style(name)
  if (!s.options?.skin) continue
  test(`${name}: skin changes colours only`, () => {
    // Halftone prints skin as dot size and tint, so those two follow the skin by design.
    const pic = (o: object) => {
      const d = shape(createAvatar(s, o).svg)
      return name === 'halftone'
        ? d.replace(/ r="[\d.]+"/, '').replace(/ opacity="[\d.]+"/g, '')
        : d
    }
    for (const seed of seeds(6, 'r8-skin')) {
      const base = pic({ seed })
      for (const skin of s.options!.skin!)
        expect(pic({ seed, skin }), `${name} ${seed} ${skin}`).toBe(base)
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
