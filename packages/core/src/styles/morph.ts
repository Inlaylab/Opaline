import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  body: [
    'blob',
    'flower',
    'squircle',
    'arch',
    'drop',
    'cloud',
    'pebble',
    'gem',
    'bean',
    'ghost',
    'egg',
    'clover',
    'sun',
    'bun',
  ],
  eyes: ['open', 'happy', 'wink', 'sleepy', 'left', 'right', 'up', 'wide', 'half'],
  mouth: ['smile', 'small', 'gasp', 'flat', 'side', 'grin', 'tongue', 'cat'],
  pattern: ['plain', 'half', 'spots', 'band', 'cap', 'stripes'],
} as const
export type MorphOptions = FamilyOptions<typeof PARTS>

/** A closed wave round the middle: `n` lobes of depth `a`. */
const lobes = (n: number, r: number, a: number): string =>
  Array.from({ length: 97 }, (_, i) => {
    const t = (i / 96) * Math.PI * 2
    const q = r + a * Math.cos(t * n)
    return `${i ? 'L' : 'M'}${(50 + q * Math.sin(t)).toFixed(1)} ${(50 - q * Math.cos(t)).toFixed(1)}`
  }).join('') + 'Z'
/** Each body, and how far its face sits below the middle. */
const BODIES: Record<(typeof PARTS.body)[number], string | (() => string)> = {
  blob: 'M52 9C76 7 93 26 91 50C89 77 72 93 48 91C23 89 7 72 10 48C12 26 29 11 52 9Z',
  flower: () => lobes(8, 37, 4.4),
  clover: () => lobes(4, 36.5, 6),
  sun: () => lobes(14, 38, 3),
  squircle: 'M50 11C80 11 89 20 89 50C89 80 80 89 50 89C20 89 11 80 11 50C11 20 20 11 50 11Z',
  arch: 'M50 9C74 9 86 26 86 48V82C86 87 83 90 78 90H22C17 90 14 87 14 82V48C14 26 26 9 50 9Z',
  drop: 'M50 4C58 18 88 34 88 58C88 78 72 92 50 92C28 92 12 78 12 58C12 34 42 18 50 4Z',
  cloud:
    'M30 84C14 84 6 74 8 62C9 53 16 48 22 47C20 30 32 16 50 16C66 16 76 26 78 40C90 41 96 52 94 64C92 76 84 84 72 84Z',
  pebble: 'M34 18C58 8 92 22 92 50C92 74 74 86 50 86C24 86 6 72 8 50C10 34 20 24 34 18Z',
  gem: 'M36 10H64C69 10 72 12 75 16L90 42C92 46 92 50 90 54L64 86C56 94 44 94 36 86L10 54C8 50 8 46 10 42L25 16C28 12 31 10 36 10Z',
  bean: 'M34 10C56 4 66 22 76 34C92 50 94 78 70 88C46 98 16 82 10 54C6 32 16 15 34 10Z',
  ghost:
    'M50 9C74 9 86 26 86 48V90C80 90 78 82 72 82C66 82 65 90 58 90C52 90 54 82 50 82C46 82 48 90 42 90C35 90 34 82 28 82C22 82 20 90 14 90V48C14 26 26 9 50 9Z',
  egg: 'M50 7C68 7 85 34 85 57C85 78 70 92 50 92C30 92 15 78 15 57C15 34 32 7 50 7Z',
  bun: 'M50 20C78 20 94 36 94 58C94 78 82 84 50 84C18 84 6 78 6 58C6 36 22 20 50 20Z',
}

/** Flat shapes: the home of the Opaline pill eye, on a face that tilts and wanders. */
export const morph: Style<MorphOptions> = /* @__PURE__ */ family({
  name: 'morph',
  parts: PARTS,
  palettes: PRESETS.characters,
  draw({ g, p, h, m, deep, inside, form }) {
    const fx = g.int(0, 4) * 3 - 6
    const fy = g.int(0, 4) * 3 - 4
    const tilt = g.int(0, 6) * 4 - 12
    const size = g.pick([0.9, 1, 1.12, 1.22])
    const gap = g.pick([10, 12, 14])
    const fill: Lch = [deep ? 0.78 : 0.7, 0.155, m]
    const ink = lch(0.2, 0.03, h)
    const two = col([fill[0] + 0.1, 0.12, m + 40])
    const art = {
      plain: () => '',
      half: () => path('M-4 64C30 50 70 80 104 60V106H-4Z', two),
      spots: () =>
        ci(24, 30, 7, two) +
        ci(36, 20, 4.4, two) +
        ci(76, 74, 8, two) +
        ci(64, 84, 4.4, two) +
        ci(20, 70, 4, two),
      band: () => path('M-4 18L104 -4V14L-4 36Z', two),
      cap: () => path('M-4 -4H104V24C88 34 80 18 66 24C52 30 46 18 32 24C18 30 10 22 -4 28Z', two),
      stripes: () => ln('M-4 73H104M-4 85H104', two, 5),
    }[p.pattern]()

    // The pill eye: white, a tall pupil, the own colour lit along its lower edge, a glint top left.
    const pill = (x: number) => {
      const dx = p.eyes === 'left' ? -1.8 : p.eyes === 'right' ? 1.8 : 0
      const dy = p.eyes === 'up' ? -1.8 : 0
      const wide = p.eyes === 'wide'
      const r = wide ? 4 : 4.7
      const pupil = `M${x - r + dx} ${dy - 2}a${r} ${r} 0 0 1 ${2 * r} 0v4a${r} ${r} 0 0 1 ${-2 * r} 0Z`
      return (
        ell(x, 0, wide ? 8 : 7.2, wide ? 10 : 9.2, '#ffffff') +
        path(pupil, ink) +
        inside(pupil, ci(x + 1 + dx, 10 + dy, 7.3, lch(0.82, 0.11, h))) +
        ci(x - 1.7 + dx, dy - 3.1, 1.75, '#ffffff') +
        (p.eyes === 'half'
          ? path(`M${x - 8.4} -10.6H${x + 8.4}V-1.6H${x - 8.4}Z`, col(fill)) +
            ln(`M${x - 7} -1.6H${x + 7}`, ink, 2.6)
          : '')
      )
    }
    const shut = (x: number, up: boolean) =>
      ln(
        up ? `M${x - 5.6} 2.4Q${x} -6.4 ${x + 5.6} 2.4` : `M${x - 5.6} 0Q${x} 5.4 ${x + 5.6} 0`,
        ink,
        3.4,
      )
    const eyes =
      p.eyes === 'happy' || p.eyes === 'sleepy'
        ? shut(-gap, p.eyes === 'happy') + shut(gap, p.eyes === 'happy')
        : pill(-gap) + (p.eyes === 'wink' ? shut(gap, true) : pill(gap))
    const tongue = lch(0.68, 0.16, 15)
    const line = (d: string) => ln(d, ink, 3)
    const mouth = {
      smile: () => line('M-8 15Q0 22 8 15'),
      small: () => line('M-4.4 16Q0 19.6 4.4 16'),
      side: () => line('M-6 17.6Q3 19 8 13.6'),
      flat: () => line('M-5.6 17H5.6'),
      cat: () => line('M-7 15Q-3.6 19.6 0 15.6Q3.6 19.6 7 15'),
      gasp: () => ell(0, 17, 4.6, 5, ink) + ell(0, 20, 2.8, 1.9, tongue),
      grin: () =>
        path('M-9 13H9Q8 23 0 23Q-8 23 -9 13Z', ink) + path('M-6.4 14.4H6.4V16.6H-6.4Z', '#ffffff'),
      tongue: () => path('M-3 15H6V20C6 25.4 -3 25.4 -3 20Z', tongue) + line('M-8 15H8'),
    }[p.mouth]()
    const body = BODIES[p.body]
    const drop = p.body === 'drop' || p.body === 'egg' || p.body === 'bun' ? 6 : 0
    return {
      main: fill,
      body:
        form(typeof body === 'string' ? body : body(), fill, art) +
        `<g transform="translate(${50 + fx} ${48 + fy + drop}) rotate(${tilt}) scale(${size})">${eyes}${mouth}</g>`,
    }
  },
})
