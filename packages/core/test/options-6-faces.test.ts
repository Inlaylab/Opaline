import { expect, test } from 'vitest'
import { createAvatar, type Style } from '../src/index.ts'
import { HAIR_NAMES, SKIN_NAMES } from '../src/parts/people.ts'
import { faces } from '../src/styles/faces.ts'
import { lids, LIDS_COLORS } from '../src/styles/lids.ts'
import { pixel } from '../src/styles/pixel.ts'

const SEEDS = ['ada', 'kofi', 'mei', 'noor', 'sam', 'priya']
const idsOk = (svg: string) => {
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
  expect(new Set(ids).size).toBe(ids.length)
  for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g)) expect(ids).toContain(ref)
}

for (const style of [faces, pixel] as Style<any>[]) {
  const n = style.name

  test(`${n}: lists the shared skin and hair names`, () => {
    expect([...style.options!.skin!].sort()).toEqual([...SKIN_NAMES].sort())
    expect(style.options!.haircolor).toEqual(expect.arrayContaining([...HAIR_NAMES]))
  })

  if (style === pixel)
    test(`${n}: unset picks carry no haircolor`, () => {
      for (const seed of SEEDS) {
        const base = createAvatar(style, { seed })
        expect(base.toJSON()).not.toHaveProperty('haircolor')
      }
    })

  test(`${n}: each option changes the drawing, keeps ids unique and every url(#…) resolves`, () => {
    for (const seed of SEEDS)
      for (const o of [{ haircolor: 'copper' }] as const) {
        const a = createAvatar(style, { seed, ...o })
        expect(a.svg).not.toBe(createAvatar(style, { seed }).svg)
        expect(a.toJSON()).toMatchObject(o)
        idsOk(a.svg)
      }
  })

  test(`${n}: a set skin draws that tone and keeps every other pick`, () => {
    for (const seed of SEEDS) {
      const base = createAvatar(style, { seed }).toJSON()
      for (const [i, skin] of SKIN_NAMES.entries()) {
        const a = createAvatar(style, { seed, skin }).toJSON()
        expect(a.skin).toBe(i)
        for (const k of ['hair', 'mouth', 'eyes', 'outfit'] as const) expect(a[k]).toEqual(base[k])
      }
    }
  })
}

test('faces: a set haircolor keeps the seeded moustache, which never comes with grey hair', () => {
  for (let i = 0; i < 200; i++) {
    const seed = `m${i}`
    const drawn = createAvatar(faces, { seed }).toJSON()
    const at = (haircolor: 'copper' | 'grey') =>
      createAvatar(faces, { seed, haircolor }).toJSON().moustache
    expect(at('grey')).toBe('none')
    if (!['grey', 'white'].includes(String(drawn.haircolor)))
      expect(at('copper')).toBe(drawn.moustache)
  }
})

test('lids: color names the head, and only the head colour and its tile move', () => {
  const plain = (svg: string) => svg.replace(/#?[a-z0-9]{8}-|#[0-9a-f]{6}/g, '')
  for (const seed of SEEDS) {
    const base = createAvatar(lids, { seed })
    const all = LIDS_COLORS.map((color) => createAvatar(lids, { seed, color }))
    expect(new Set(all.map((a) => a.svg)).size).toBe(LIDS_COLORS.length)
    for (const [i, a] of all.entries()) {
      expect(a.toJSON()).toEqual({ ...base.toJSON(), color: LIDS_COLORS[i] })
      expect(plain(a.svg)).toBe(plain(base.svg))
    }
    idsOk(createAvatar(lids, { seed, color: 'mint', finish: 'gummy' }).svg)
  }
})
