import { expect, test } from 'vitest'
import { createRng } from '../src/index.ts'
import { CAST, pickCast } from '../src/parts/cast.ts'

test('26 expressions, and boss is cocky, not angry', () => {
  expect(Object.keys(CAST)).toHaveLength(26)
  expect(CAST.boss).toEqual({ eyes: 'dot', brow: 'angry', mouth: 'smirk' })
})
test('an unknown name falls back to the drawn expression', () => {
  const drawn = pickCast(createRng('a'), undefined)
  for (const v of ['toString', '', 'dragon', 7, null])
    expect(pickCast(createRng('a'), v)).toBe(drawn)
  expect(pickCast(createRng('a'), 'oops')).toBe('oops')
})
test('one draw, whether or not a name is asked for', () => {
  const a = createRng('a')
  const b = createRng('a')
  pickCast(a, undefined)
  pickCast(b, 'wink')
  expect(a.next()).toBe(b.next())
})
