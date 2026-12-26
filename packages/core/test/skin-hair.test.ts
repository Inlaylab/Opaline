import { expect, test } from 'vitest'
import { createAvatar, type Style } from '../src/index.ts'
import { STYLES } from '../src/all.ts'
import { SKIN_NAMES } from '../src/parts/people.ts'
import { MOJI_SKINS } from '../src/styles/moji.ts'

const PEOPLE = [
  'crew',
  'studio',
  'vapor',
  'sketch',
  'halftone',
  'monoline',
  'chibi',
  'moji',
  'offset',
]
const seeds = Array.from({ length: 6 }, (_, i) => `skin-hair-${i}`)

for (const name of PEOPLE) {
  const style = (STYLES as Record<string, Style<any>>)[name]!
  test(`${name}: an asked skin is the one drawn, and nothing else moves`, () => {
    const names: readonly string[] = name === 'moji' ? MOJI_SKINS : SKIN_NAMES
    for (const seed of seeds)
      for (const skin of style.options!.skin!) {
        const { skin: i, ...rest } = createAvatar(style, { seed, skin }).toJSON()
        expect(names[i as number], `${name} ${seed} ${skin}`).toBe(skin)
        const { skin: _, ...free } = createAvatar(style, { seed }).toJSON()
        // Moji keeps hair apart from the skin and its beard rules read the skin, by design.
        if (name === 'moji') for (const k of ['tone', 'beard']) (delete rest[k], delete free[k])
        expect(rest).toEqual(free)
      }
  })
  test(`${name}: every haircolor draws its own colour, or there is none`, () => {
    // Monoline and Halftone draw their hair colour from the seed only.
    if (name === 'monoline' || name === 'halftone')
      return expect(style.options!.haircolor).toBeUndefined()
    const values = style.options!.haircolor!
    // Some seeds draw a cut that hides the hair; the best seed must tell every colour apart,
    // except `natural`, which can match the seed's own natural colour.
    const best = Math.max(
      ...seeds.map(
        (seed) => new Set(values.map((v) => createAvatar(style, { seed, haircolor: v }).svg)).size,
      ),
    )
    expect(best).toBeGreaterThanOrEqual(values.length - (values.includes('natural') ? 1 : 0))
  })
}
