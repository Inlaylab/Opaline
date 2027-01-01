import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { hexToOklch } from '../src/color.ts'
import { createAvatar, type Style } from '../src/index.ts'
import { beardOf, hairTone, SKIN_LCH, skinTone } from '../src/parts/people.ts'
import { PX_BEARDY } from '../src/parts/sprite.ts'
import { BEARDABLE as FOLK_BEARDABLE } from '../src/styles/folk.ts'
import { INK_BEARDABLE } from '../src/styles/inkwell.ts'
import { MOJI_BEARDABLE } from '../src/styles/moji.ts'
import { STUDIO_BEARDABLE } from '../src/styles/studio.ts'

const N = 5000
const seeds = Array.from({ length: N }, (_, i) => `people-${i}`)
/** Styles with their own list of the short cuts a seeded beard may come with. */
const SHORT: Record<string, readonly string[]> = {
  folk: FOLK_BEARDABLE,
  moji: MOJI_BEARDABLE,
  inkwell: INK_BEARDABLE,
  pixel: [...PX_BEARDY],
  studio: STUDIO_BEARDABLE,
}
const GREY = [hairTone(5).b, hairTone(6).b].map((c) => c.toLowerCase())
const all = Object.entries(STYLES) as [string, Style<any>][]
const picks = (style: Style<any>) =>
  seeds.map((seed) => {
    const a = createAvatar(style, { seed })
    return [a.toJSON() as Record<string, unknown>, a.svg.toLowerCase()] as const
  })

for (const [name, style] of all.filter(([, s]) => s.options && 'beard' in s.options))
  test(`${name}: no seeded beard on feminine-reading people or with grey hair`, () => {
    for (const [j, svg] of picks(style)) {
      if (j.beard === 'none') continue
      const why = `${name} ${j.seed} ${j.beard}`
      expect(j.variant, why).not.toBe('women')
      if (SHORT[name]) expect(SHORT[name], why).toContain(j.hair)
      if (name === 'moji') {
        expect(['grey', 'pink'], why).not.toContain(j.tone)
        if (j.tone === 'blond') expect(j.skin as number, why).toBeLessThan(3)
      }
      for (const g of GREY) expect(svg.includes(g), `${why} grey hair`).toBe(false)
    }
  })

for (const [name, style] of all) {
  if (!seeds.slice(0, 20).some((seed) => 'skin' in createAvatar(style, { seed }).toJSON())) continue
  test(`${name}: skin tones spread evenly and do not follow hair`, () => {
    const count = new Map<number, number>()
    const byHair = new Map<string, Set<number>>()
    let n = 0
    for (const [j] of picks(style)) {
      n++
      const s = j.skin as number
      count.set(s, (count.get(s) ?? 0) + 1)
      const h = JSON.stringify(j.hair ?? j.variant)
      if (!byHair.has(h)) byHair.set(h, new Set())
      byHair.get(h)!.add(s)
    }
    const tones = [...count.keys()]
    expect(tones.length, name).toBeGreaterThanOrEqual(6)
    expect(Math.min(...count.values()), name).toBeGreaterThan((n / tones.length) * 0.5)
    // The commonest cut still comes in nearly every tone.
    const big = [...byHair.values()].sort((a, b) => b.size - a.size)[0]!
    expect(big.size, name).toBeGreaterThanOrEqual(Math.ceil(tones.length * 0.8))
  })
}

test('a beard is never paler than the skin around it', () => {
  for (let h = 0; h < 12; h++)
    for (let s = 0; s < SKIN_LCH.length; s++) {
      const beard = hexToOklch(beardOf(hairTone(h), skinTone(s))).l
      expect(beard, `hair ${h} skin ${s}`).toBeLessThan(skinTone(s).l - 0.19)
    }
})
