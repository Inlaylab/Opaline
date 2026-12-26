import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { createAvatar, type Style } from '../src/index.ts'

// The 2.0 pool targets (PLAN-2.0.0 §3): distinct seeded values per pick, by seeds alone.
const TARGETS: Record<string, Record<string, number>> = {
  morph: { family: 12, expression: 24 },
  gradient: { form: 9, expression: 24 },
  aura: { form: 3 },
  clay: { body: 3, ears: 6, expression: 24 },
  initials: { backdrop: 3 },
  plush: { accessory: 18, expression: 24 },
  pip: { form: 15 },
  critters: { animal: 27 },
  cosmos: { object: 24 },
  folk: { hair: 24, outfit: 10, beard: 6, glasses: 4 },
  doodle: { nose: 7, extra: 10, expression: 27 },
  moji: { hair: 33, outfit: 24, beard: 6, wears: 10 },
  inkwell: { hair: 41, clothes: 14, glasses: 12, prop: 26, beard: 6 },
  isometric: { body: 18, topper: 21, prop: 17, pattern: 14 },
  contour: { terrain: 7 },
  faces: { eyes: 17, mouth: 22, moustache: 9, hair: 16, extra: 10 },
  automata: { head: 20, eyes: 18, mouth: 12, antenna: 12, ears: 11 },
  beasties: { eyes: 16, mouth: 11, pattern: 12 },
  glass: { form: 6 },
}

for (const [name, want] of Object.entries(TARGETS))
  test(`${name} reaches its 2.0 pools on 3000 seeds`, () => {
    const style = STYLES[name as keyof typeof STYLES] as Style<any>
    const seen: Record<string, Set<string>> = {}
    for (let i = 0; i < 3000; i++) {
      const j = createAvatar(style, { seed: `p-${i}` }).toJSON() as Record<string, unknown>
      for (const k in want) (seen[k] ??= new Set()).add(JSON.stringify(j[k]))
    }
    for (const [k, n] of Object.entries(want))
      expect(seen[k]!.size, `${name} ${k}`).toBeGreaterThanOrEqual(n)
  })
