import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { createAvatar, type Style } from '../src/index.ts'

// Distinct seeded values per pick, by seeds alone. Styles drawn with `family` are in family.test.ts.
const TARGETS: Record<string, Record<string, number>> = {
  gradient: { form: 9, expression: 24 },
  aura: { form: 3 },
  initials: { backdrop: 3 },
  plush: { accessory: 18, expression: 24 },
  critters: { animal: 27 },
  cosmos: { object: 24 },
  folk: { hair: 24, outfit: 10, beard: 6, glasses: 4 },
  doodle: { nose: 7, extra: 10, expression: 27 },
  moji: { hair: 33, outfit: 24, beard: 6, wears: 10 },
  inkwell: { hair: 41, clothes: 14, glasses: 12, prop: 26, beard: 6 },
  isometric: { body: 18, topper: 21, prop: 17, pattern: 14 },
  contour: { terrain: 7 },
}

for (const [name, want] of Object.entries(TARGETS))
  test(`${name} reaches its pools on 3000 seeds`, () => {
    const style = STYLES[name as keyof typeof STYLES] as Style<any>
    const seen: Record<string, Set<string>> = {}
    for (let i = 0; i < 3000; i++) {
      const j = createAvatar(style, { seed: `p-${i}` }).toJSON() as Record<string, unknown>
      for (const k in want) (seen[k] ??= new Set()).add(JSON.stringify(j[k]))
    }
    for (const [k, n] of Object.entries(want))
      expect(seen[k]!.size, `${name} ${k}`).toBeGreaterThanOrEqual(n)
  })
