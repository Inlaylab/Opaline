import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { createAvatar, type Style } from '../src/index.ts'
import { aura } from '../src/styles/aura.ts'
import { gradient } from '../src/styles/gradient.ts'
import { initials } from '../src/styles/initials.ts'
import { plush } from '../src/styles/plush.ts'

const seeds = ['ada@inlay.dev', 'Grace', '42', 'Zoë']
const cases = [
  [gradient, { finish: 'flat', palette: 'vivid', face: true, backdrop: 'none' }],
  [aura, { palette: 'vivid', shape: 'circle' }],
  [initials, { palette: 'vivid', shape: 'circle' }],
  [plush, { palette: 'vivid', face: true, backdrop: 'none' }],
] as const

for (const [style, defaults] of cases)
  for (const [key, value] of Object.entries(defaults))
    test(`${style.name}: ${key}: ${JSON.stringify(value)} gives exactly the unset output`, () => {
      for (const seed of seeds)
        expect(createAvatar(style as Style, { seed, [key]: value } as never).svg).toBe(
          createAvatar(style as Style, { seed }).svg,
        )
    })

test('option order never matters', () => {
  const a = createAvatar(gradient, { seed: 'a', form: 'egg', finish: 'gloss', palette: 'cool' }).svg
  const b = createAvatar(gradient, { palette: 'cool', finish: 'gloss', seed: 'a', form: 'egg' }).svg
  expect(a).toBe(b)
})

test('a numeric seed equals its string form in every style', () => {
  for (const style of Object.values(STYLES))
    expect(createAvatar(style as Style, { seed: 42 }).svg).toBe(
      createAvatar(style as Style, { seed: '42' }).svg,
    )
})
