import type { Style } from '../create.ts'
import { box, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  eyes: ['one', 'two', 'three', 'scope', 'wink', 'sleepy', 'wide'],
  head: ['pod', 'wide', 'can', 'lens', 'box', 'dome', 'egg', 'drum'],
  body: ['lamp', 'lights', 'heart', 'dial', 'vent'],
  move: ['wheels', 'tracks', 'jet', 'legs', 'ball', 'spring'],
  limbs: ['up', 'claws', 'down', 'wave'],
  antenna: ['rod', 'twin', 'dish', 'none'],
  scheme: ['own', 'mate', 'light', 'deep'],
} as const
export type RoversOptions = FamilyOptions<typeof PARTS>

const HEADS = {
  pod: 'M34 14H66C80 14 86 24 86 38C86 54 80 62 66 62H34C20 62 14 54 14 38C14 24 20 14 34 14Z',
  wide: 'M20 20H80C88 20 92 26 92 38C92 50 88 56 80 56H20C12 56 8 50 8 38C8 26 12 20 20 20Z',
  can: 'M30 10H70C76 10 79 13 79 19V58C79 63 76 65 70 65H30C24 65 21 63 21 58V19C21 13 24 10 30 10Z',
  lens: 'M50 9C68 9 80 20 80 37C80 54 68 66 50 66C32 66 20 54 20 37C20 20 32 9 50 9Z',
  box: 'M24 14H76C81 14 84 17 84 22V54C84 59 81 62 76 62H24C19 62 16 59 16 54V22C16 17 19 14 24 14Z',
  dome: 'M50 9C72 9 84 24 84 44V56C84 60 82 62 78 62H22C18 62 16 60 16 56V44C16 24 28 9 50 9Z',
  egg: 'M50 8C66 8 78 24 80 42C82 56 70 66 50 66C30 66 18 56 20 42C22 24 34 8 50 8Z',
  drum: 'M22 18C34 12 66 12 78 18C84 30 84 46 78 58C66 65 34 65 22 58C16 46 16 30 22 18Z',
}

/** Little rovers: they look at you through camera lenses, one to three of them. */
export const rovers: Style<RoversOptions> = /* @__PURE__ */ family({
  name: 'rovers',
  parts: PARTS,
  palettes: PRESETS.characters,
  draw({ p, h, o, deep, form }) {
    const shell: Lch = (
      {
        own: [0.68, 0.15, h],
        mate: [0.7, 0.13, o],
        light: [0.94, 0.02, h],
        deep: [deep ? 0.62 : 0.42, 0.1, h],
      } satisfies Record<string, Lch>
    )[p.scheme]
    const pop = lch(0.8, 0.15, o + 10)
    const metal = deep ? lch(0.86, 0.06, h) : lch(0.36, 0.09, h)
    const iris = lch(0.74, 0.15, o + 40)
    const rim = lch(0.2, 0.03, h)
    const lens = (x: number, y: number, r: number) =>
      ci(x, y, r, rim) +
      ci(x, y, r * 0.72, iris) +
      ci(x, y, r * 0.42, lch(0.14, 0.02, h)) +
      ci(x - r * 0.34, y - r * 0.36, r * 0.2, '#ffffff')
    /** A shutter over the top of a lens; `k` 1 closes it. */
    const shutter = (x: number, y: number, r: number, k: number) =>
      k === 1
        ? ci(x, y, r, rim) +
          ln(`M${x - r * 0.56} ${y + 1}Q${x} ${y - r * 0.5} ${x + r * 0.56} ${y + 1}`, iris, 3.2)
        : lens(x, y, r) +
          path(`M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}Z`, rim) +
          ln(`M${x - r + 2} ${y}H${x + r - 2}`, iris, 2)
    const eyes = {
      one: () => lens(50, 37, 15),
      two: () => lens(35, 38, 10.6) + lens(65, 38, 10.6),
      three: () => lens(50, 31, 10) + lens(33, 43, 6.4) + lens(67, 43, 6.4),
      scope: () => lens(40, 37, 13) + lens(65, 42, 6.4) + ci(65, 28, 3, pop),
      wink: () => lens(35, 38, 10.6) + shutter(65, 38, 10.6, 1),
      sleepy: () => shutter(35, 38, 10.6, 0) + shutter(65, 38, 10.6, 0),
      wide: () => box(23, 26, 54, 24, 12, rim) + lens(38, 38, 10) + lens(62, 38, 10),
    }[p.eyes]()
    const move = {
      wheels: () => [28, 50, 72].map((x) => ci(x, 91, 8, metal) + ci(x, 91, 3.2, pop)).join(''),
      tracks: () =>
        box(20, 84, 60, 14, 7, metal) +
        [31, 43.6, 56.4, 69].map((x) => ci(x, 91, 3.8, pop)).join(''),
      jet: () =>
        path('M38 84L50 103L62 84Z', lch(0.82, 0.16, 75)) +
        path('M44 84L50 95L56 84Z', lch(0.95, 0.08, 95)),
      legs: () =>
        ln('M34 82Q20 84 16 100M66 82Q80 84 84 100M44 84L40 100M56 84L60 100', metal, 4.4),
      ball: () => ci(50, 90, 12, metal) + ln('M39 87Q50 93 61 87', pop, 3),
      spring: () => ln('M50 86L40 89L60 93L40 97L60 101', metal, 3.6),
    }[p.move]()
    const limbs = {
      up: () =>
        ln('M31 74Q13 74 11 58M69 74Q87 74 89 58', metal, 4.2) +
        ci(11, 56, 4.8, metal) +
        ci(89, 56, 4.8, metal),
      claws: () =>
        ln(
          'M31 74Q16 78 12 70M69 74Q84 78 88 70M12 70L6 66M12 70L14 62M88 70L94 66M88 70L86 62',
          metal,
          4,
        ),
      down: () => ln('M31 74Q18 78 18 90M69 74Q82 78 82 90', metal, 4.2),
      wave: () => ln('M31 74Q18 78 18 90M69 74Q86 76 88 60', metal, 4.2) + ci(88, 58, 4.8, metal),
    }[p.limbs]()
    const chest = {
      lamp: () => box(40, 72, 20, 6, 3, pop),
      lights: () => ci(42, 76, 3, pop) + ci(50, 76, 3, '#ffffff') + ci(58, 76, 3, pop),
      heart: () => path('M50 82C42 76 46 70 50 74C54 70 58 76 50 82Z', pop),
      dial: () => ci(50, 76, 6, '#ffffff') + ln('M50 76L53 73', rim, 2),
      vent: () => ln('M42 73H58M42 79H58', pop, 2.8),
    }[p.body]()
    const antenna = {
      rod: () => ln('M50 14V6', metal, 3) + ci(50, 5, 4, pop),
      twin: () =>
        ln('M36 16L31 7M64 16L69 7', metal, 3) + ci(31, 6, 3.4, pop) + ci(69, 6, 3.4, pop),
      dish: () => ln('M50 16V9', metal, 3) + path('M38 2C40 11 60 11 62 2Z', pop),
      none: () => '',
    }[p.antenna]()
    return {
      main: shell,
      body:
        limbs +
        move +
        form(
          'M32 64H68C72 64 73 67 72 71L69 84C68 87 66 88 62 88H38C34 88 32 87 31 84L28 71C27 67 28 64 32 64Z',
          [shell[0] + (shell[0] > 0.6 ? -0.2 : 0.16), shell[1] * 0.9, shell[2]],
        ) +
        chest +
        antenna +
        form(HEADS[p.head], shell) +
        eyes,
    }
  },
})
