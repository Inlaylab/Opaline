import { describe, expect, test } from 'vitest'
import { createAvatar, type Style } from '../src/index.ts'
import { ALL_EXPRESSIONS } from '../src/parts/face.ts'
import { cosmos } from '../src/styles/cosmos.ts'
import { critters } from '../src/styles/critters.ts'
import { gradient } from '../src/styles/gradient.ts'
import { plush } from '../src/styles/plush.ts'

// Each of these styles has one set of eyes of its own. It is opt-in, so 2.x avatars never change.
const OWN: [Style<any>, string][] = [
  [critters, 'natural'],
  [plush, 'buttons'],
  [gradient, 'sunrise'],
  [cosmos, 'moons'],
]
// Bare Plush, so the seed's glasses never cover the eyes.
const draw = (style: Style<any>, o: Record<string, unknown>) =>
  createAvatar(style, { seed: 'ada', instance: 'x', accessory: 'none', ...o })

// Ids carry a hash of the options, so they differ between two calls that draw the same thing.
const art = (svg: string) => svg.replace(/\ba[0-9a-z]{6,8}-/g, 'id-')

describe.each(OWN)('%o', (style, eyes) => {
  test('unset, classic and unknown are the same avatar, and the seed never picks the new eyes', () => {
    const plain = art(draw(style, {}).svg)
    expect(art(draw(style, { eyes: 'classic' }).svg)).toBe(plain)
    expect(art(draw(style, { eyes: 'nope' }).svg)).toBe(plain)
    for (let i = 0; i < 200; i++)
      expect(createAvatar(style, { seed: 'u' + i }).toJSON().eyes).toBeUndefined()
  })

  test('changes the eyes and nothing else the seed chose', () => {
    for (const expression of ['beam', 'content', 'curious', 'adore', 'starry', 'toothy']) {
      const before = draw(style, { expression })
      const after = draw(style, { expression, eyes })
      expect(art(after.svg)).not.toBe(art(before.svg))
      expect(after.toJSON()).toEqual({ ...before.toJSON(), eyes })
    }
  })

  test.each(ALL_EXPRESSIONS)('draws %s cleanly', (expression) => {
    expect(draw(style, { expression, eyes }).svg).not.toMatch(/NaN|undefined|Infinity/)
  })
})
