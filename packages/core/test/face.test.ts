import { expect, test } from 'vitest'
import { oklchToHex } from '../src/color.ts'
import { createRng } from '../src/prng.ts'
import { EXPRESSIONS, ALL_EXPRESSIONS, JOLLY, face, type Expression } from '../src/parts/face.ts'

const at = { x: 50, y: 50, r: 30, hue: 200 }

test('32 expressions grouped by mood', () => {
  const byMood: Record<string, string[]> = {}
  for (const name of ALL_EXPRESSIONS) (byMood[EXPRESSIONS[name].mood] ??= []).push(name)
  expect(byMood).toEqual({
    happy: [
      'beam',
      'content',
      'proud',
      'starry',
      'love',
      'laugh',
      'cool',
      'nice',
      'toothy',
      'yum',
      'adore',
    ],
    calm: ['dreamy', 'hmm', 'shy', 'sleepy', 'yawn', 'skeptic', 'whistle', 'pout', 'flustered'],
    surprised: ['curious', 'oh', 'wow', 'gasp'],
    playful: ['cheeky', 'wink', 'giggle', 'smug', 'kiss', 'dizzy', 'buck', 'blep'],
  })
})

test('2.0: seeds reach every expression; pools and moods still hold', () => {
  const seen = new Set<string>()
  for (let i = 0; i < 2000; i++) {
    seen.add(face(createRng('f' + i), at, {}).expression)
    expect(EXPRESSIONS[face(createRng('f' + i), at, { mood: 'happy' }).expression].mood).toBe(
      'happy',
    )
    expect(JOLLY).toContain(face(createRng('f' + i), at, { pool: JOLLY }).expression)
    expect(
      EXPRESSIONS[face(createRng('f' + i), at, { pool: JOLLY, mood: 'calm' }).expression].mood,
    ).toBe('calm')
  }
  expect(seen.size).toBe(ALL_EXPRESSIONS.length)
})

test('blush: true adds blush to an expression without it', () => {
  const n = (s: string) => (s.match(/<ellipse/g) ?? []).length
  const plain = face(createRng('b'), at, { expression: 'wink' }).svg
  expect(n(face(createRng('b'), at, { expression: 'wink', blush: true }).svg)).toBe(n(plain) + 2)
})

test.each(Object.keys(EXPRESSIONS) as Expression[])('%s renders without NaN', (name) => {
  expect(face(createRng('n'), at, { expression: name }).svg).not.toMatch(/NaN|undefined/)
})

test('mood narrows the expressions', () => {
  for (let i = 0; i < 200; i++) {
    const { expression } = face(createRng('m' + i), at, { mood: 'calm' })
    expect(EXPRESSIONS[expression].mood).toBe('calm')
  }
})

test('a forced expression is used', () => {
  for (let i = 0; i < 20; i++)
    expect(face(createRng('w' + i), at, { expression: 'wink' }).expression).toBe('wink')
})

test('forcing an expression keeps spread and tilt', () => {
  const free = face(createRng('k'), at, {})
  const forced = face(createRng('k'), at, { expression: free.expression })
  expect(forced.svg).toBe(free.svg)
})

// The 1.2 set: later eyes (sparkle, shine, half...) draw their own lights.
test.each(ALL_EXPRESSIONS.slice(0, 12))('%s: two catch-lights per open eye', (name) => {
  const { svg } = face(createRng('c'), at, { expression: name })
  const open = EXPRESSIONS[name].eyes.filter((e) => e === 'dot' || e === 'round').length
  const catchLights = [...svg.matchAll(/<circle [^>]*r="([\d.]+)" fill="#fff"/g)].filter(
    (m) => Number(m[1]) < 3,
  )
  expect(catchLights).toHaveLength(open * 2)
})

test('ink is a dark shade of the body hue, never pure black', () => {
  const { svg } = face(createRng('i'), at, { expression: 'beam' })
  expect(svg).not.toContain('#000000')
  expect(svg).toContain(oklchToHex({ l: 0.24, c: 0.035, h: 200 }))
})

test('face sits slightly above the inscribed center', () => {
  const { svg } = face(createRng('p'), at, {})
  expect(svg).toMatch(/translate\(50 47\.6\)/)
})
