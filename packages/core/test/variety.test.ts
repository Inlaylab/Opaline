import { expect, test } from 'vitest'
import { bareSvg, figure } from '../scripts/variety.ts'
import { createAvatar } from '../src/index.ts'
import { blueprint } from '../src/styles/blueprint.ts'

const draw = (seed: string) => createAvatar(blueprint, { seed }).svg

test('two seeds with the same drawing match once their ids are gone', () => {
  const [a, b] = [draw('user7@example.com'), draw('user115@example.com')]
  expect(a).not.toBe(b)
  expect(bareSvg(a)).toBe(bareSvg(b))
  expect(bareSvg(a)).not.toBe(bareSvg(draw('user8@example.com')))
})

test('an SVG without ids is unchanged', () => {
  expect(bareSvg('<svg><path d="M0 0"/></svg>')).toBe('<svg><path d="M0 0"/></svg>')
})

test('figures round to what the sample supports', () => {
  expect(figure(1000, 100)).toEqual({ about: 5000 }) // 4,995
  expect(figure(1000, 10)).toEqual({ about: 50_000 }) // 49,950
  expect(figure(100_000, 0)).toEqual({ over: 1_000_000_000 }) // 1.67 billion
  expect(figure(100_000, 9)).toEqual({ over: 300_000_000 }) // 318 million
})
