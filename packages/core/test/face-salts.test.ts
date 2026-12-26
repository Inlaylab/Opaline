import { expect, test } from 'vitest'
import { createAvatar, type Style } from '../src/index.ts'
import { clay } from '../src/styles/clay.ts'
import { cosmos } from '../src/styles/cosmos.ts'
import { critters } from '../src/styles/critters.ts'
import { gradient } from '../src/styles/gradient.ts'
import { morph } from '../src/styles/morph.ts'
import { plush } from '../src/styles/plush.ts'

// Each face style draws its expression from its own salt, so one seed wears a different face in
// each, while the seed's colour stays the same across them.
const seeds = Array.from({ length: 2000 }, (_, i) => `user-${i}`)
const picks = (style: Style<any>) => seeds.map((seed) => createAvatar(style, { seed }).toJSON())
const same = (a: Record<string, unknown>[], b: Record<string, unknown>[]) =>
  a.filter((p, i) => p.expression === b[i]!.expression).length / a.length

test('Morph, Gradient, Plush and Clay rarely share a seed’s expression, and always its hue', () => {
  const all = [morph, gradient, plush, clay].map(picks)
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++)
      expect(same(all[i]!, all[j]!), `${i}/${j}`).toBeLessThan(0.1)
  for (let s = 0; s < seeds.length; s++)
    expect(new Set(all.map((p) => p[s]!.hue)).size, seeds[s]).toBe(1)
}, 120_000)

test('Critters and Cosmos rarely share a seed’s expression', () => {
  expect(same(picks(critters), picks(cosmos))).toBeLessThan(0.1)
}, 120_000)
