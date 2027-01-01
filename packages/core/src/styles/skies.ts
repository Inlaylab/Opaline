import type { Style } from '../create.ts'
import { family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  form: [
    'orb',
    'squircle',
    'drop',
    'egg',
    'arch',
    'cloud',
    'gem',
    'petal',
    'heart',
    'pebble',
    'wave',
    'hill',
  ],
  scheme: ['own', 'sunrise', 'noon', 'sunset', 'dusk', 'night', 'aurora'],
  pattern: ['dawn', 'tide', 'ripple', 'slant'],
  terrain: ['hills', 'sea', 'pines', 'peaks', 'dunes', 'clouds', 'town', 'meadow'],
  extra: ['sun', 'moon', 'stars', 'birds', 'kite', 'none'],
  eyes: ['glow', 'rise', 'set', 'wink', 'wide', 'side', 'spark', 'rings'],
  mouth: ['none', 'curve', 'dawn', 'dot', 'wave', 'side'],
} as const
const FORMS = {
  orb: 'M50 14C72 14 88 30 88 52C88 74 72 90 50 90C28 90 12 74 12 52C12 30 28 14 50 14Z',
  squircle: 'M50 15C80 15 87 22 87 52C87 82 80 89 50 89C20 89 13 82 13 52C13 22 20 15 50 15Z',
  drop: 'M50 6C60 24 84 38 84 60C84 80 69 92 50 92C31 92 16 80 16 60C16 38 40 24 50 6Z',
  egg: 'M50 10C70 10 84 38 84 58C84 79 69 92 50 92C31 92 16 79 16 58C16 38 30 10 50 10Z',
  arch: 'M15 94V50C15 28 30 13 50 13C70 13 85 28 85 50V94Z',
  cloud: 'M26 84C6 84 2 58 20 52C18 30 42 20 54 32C66 20 86 32 82 50C98 56 96 84 76 84Z',
  gem: 'M50 9C56 9 90 44 90 51C90 58 56 93 50 93C44 93 10 58 10 51C10 44 44 9 50 9Z',
  petal:
    'M50 24C54 6 86 10 82 36C98 40 98 64 82 68C86 94 54 98 50 80C46 98 14 94 18 68C2 64 2 40 18 36C14 10 46 6 50 24Z',
  heart: 'M50 92C12 68 6 44 14 28C24 10 44 14 50 30C56 14 76 10 86 28C94 44 88 68 50 92Z',
  pebble: 'M38 20C62 10 90 26 90 52C90 78 66 86 42 86C20 86 8 72 10 54C12 36 22 26 38 20Z',
  wave: 'M12 34C24 18 38 22 50 20C66 16 78 14 88 30C92 46 84 56 88 72C84 90 66 84 50 88C36 92 18 92 12 74C16 58 8 48 12 34Z',
  hill: 'M6 104C6 50 24 18 50 18C76 18 94 50 94 104Z',
}

export type SkiesOptions = FamilyOptions<typeof PARTS>

/** Skies: a shape that holds a whole sky, in flat bands of light over a strip of land. */
export const skies: Style<SkiesOptions> = /* @__PURE__ */ family({
  name: 'skies',
  parts: PARTS,
  palettes: PRESETS.characters,
  draw({ g, p, h, inside }) {
    const turn = g.pick([1, -1]) * (9 + g.int(0, 8))
    const lean = g.next() * 14 - 7
    const N = 9
    const mix = (a: number, b: number, t: number) => a + (b - a) * t
    // The top of the sky and the light at the horizon: lightness, chroma, hue.
    const [hi, lo] = (
      {
        own: [
          [0.62, 0.15, h],
          [0.94, 0.07, h + turn * 8],
        ],
        sunrise: [
          [0.7, 0.11, 290],
          [0.94, 0.09, 430],
        ],
        noon: [
          [0.66, 0.13, 240],
          [0.95, 0.04, 205],
        ],
        sunset: [
          [0.5, 0.17, 318],
          [0.88, 0.14, 435],
        ],
        dusk: [
          [0.4, 0.13, 275],
          [0.8, 0.11, 365],
        ],
        night: [
          [0.24, 0.08, 272],
          [0.52, 0.11, 255],
        ],
        aurora: [
          [0.26, 0.08, 285],
          [0.84, 0.15, 158],
        ],
      } as unknown as Record<string, [Lch, Lch]>
    )[p.scheme]!
    const band = (i: number) => {
      const t = i / (N - 1)
      return lch(mix(hi[0], lo[0], t), mix(hi[1], lo[1], t), mix(hi[2], lo[2], t))
    }
    const each = (fn: (i: number) => string) => Array.from({ length: N }, (_, i) => fn(i)).join('')
    const flow = {
      ripple: () => each((i) => ci(44 - i * 1.5 + lean * 0.4, 46 - i * 1.6, 66 - i * 7.4, band(i))),
      dawn: () => each((i) => ci(50 + lean, 104, 104 - i * 10.6, band(i))),
      tide: () =>
        each((i) =>
          path(
            `M-10 ${4 + i * 11}C16 ${-6 + i * 11} 34 ${14 + i * 11} 54 ${5 + i * 11}S92 ${-4 + i * 11} 112 ${6 + i * 11}V120H-10Z`,
            band(i),
          ),
        ),
      slant: () =>
        each(
          (i) =>
            `<g transform="rotate(${34 + lean} 50 50)">${path(`M-40 ${-16 + i * 14.4}H140V150H-40Z`, band(i))}</g>`,
        ),
    }[p.pattern]()
    const dark = (hi[0] + lo[0]) / 2 < 0.45
    const ink = dark ? '#fff6e0' : lch(0.22, 0.07, hi[2])
    const late = p.scheme === 'night' || p.scheme === 'aurora' || p.scheme === 'dusk'
    const H = hi[2]
    const far = lch(late ? 0.36 : 0.66, 0.1, H - 20)
    const land = lch(late ? 0.22 : 0.48, 0.09, H - 40)
    const snow = lch(0.96, 0.02, H)
    const LAND = {
      hills: () =>
        path('M-4 84Q20 66 48 80T104 76V108H-4Z', far) +
        path('M-4 92Q30 74 62 88T104 86V108H-4Z', land),
      sea: () =>
        path('M-4 77H104V108H-4Z', far) +
        ln('M14 82H34M46 86H70M24 91H52M62 80H82', band(8), 1.8) +
        path('M-4 95Q50 89 104 95V108H-4Z', land),
      pines: () =>
        path('M-4 86Q50 76 104 86V108H-4Z', far) +
        [10, 24, 37, 64, 78, 91]
          .map((x, i) => path(`M${x} ${70 + (i % 3) * 4}L${x + 8} 96H${x - 8}Z`, land))
          .join('') +
        path('M-4 92H104V108H-4Z', land),
      peaks: () =>
        path('M-4 96L22 66L40 84L62 62L104 98V108H-4Z', far) +
        path('M22 66L15 74L21 73L25 77L30 74ZM62 62L53 71L60 70L65 75L72 71Z', snow) +
        path('M-4 94Q50 84 104 94V108H-4Z', land),
      dunes: () =>
        path('M-4 82C20 66 40 82 104 74V108H-4Z', lch(late ? 0.5 : 0.8, 0.1, 70)) +
        path('M-4 96C34 74 66 96 104 84V108H-4Z', lch(late ? 0.38 : 0.68, 0.12, 58)),
      clouds: () =>
        [
          [14, 90, 14],
          [34, 84, 15],
          [56, 88, 15],
          [76, 83, 15],
          [92, 92, 13],
        ]
          .map(([x, y, r]) => ci(x!, y!, r!, late ? lch(0.66, 0.08, H) : '#ffffff'))
          .join('') + path('M-4 90H104V108H-4Z', late ? lch(0.66, 0.08, H) : '#ffffff'),
      town: () =>
        path(
          'M-4 88H8V76H20V84H28V70H34L38 64L42 70V80H54V74H66V86H74V68H86V80H104V108H-4Z',
          land,
        ) +
        [
          [13, 80],
          [34, 76],
          [60, 79],
          [79, 73],
          [79, 79],
          [34, 84],
          [13, 88],
          [60, 88],
        ]
          .map(([x, y]) => path(`M${x} ${y}h3v3.4h-3Z`, lch(0.9, 0.13, 88)))
          .join(''),
      meadow: () =>
        path('M-4 82Q50 70 104 82V108H-4Z', lch(late ? 0.4 : 0.72, 0.14, 140)) +
        [
          [16, 86],
          [30, 92],
          [44, 84],
          [60, 91],
          [74, 85],
          [86, 90],
        ]
          .map(
            ([x, y], i) =>
              ci(x!, y!, 2.6, i % 2 ? '#ffffff' : lch(0.72, 0.17, h)) +
              ci(x!, y!, 1, lch(0.86, 0.15, 90)),
          )
          .join(''),
    }
    const LIGHT = {
      sun: () =>
        ci(68, 27, 9, lch(0.92, 0.13, 92)) +
        ci(
          68,
          27,
          12.6,
          'none',
          `stroke="${lch(0.92, 0.13, 92)}" stroke-width="1.6" stroke-opacity=".6"`,
        ),
      moon: () => path('M70 17A11 11 0 1 0 79 33A9 9 0 0 1 70 17Z', lch(0.95, 0.06, 95)),
      stars: () =>
        [
          [30, 28, 1.7],
          [44, 20, 1.3],
          [60, 25, 2],
          [73, 33, 1.4],
          [24, 42, 1.2],
          [78, 46, 1.6],
        ]
          .map(([x, y, r]) => ci(x!, y!, r!, '#fff8dc'))
          .join(''),
      birds: () =>
        ln('M56 26q3 -4 6 0q3 -4 6 0M68 34q2.4 -3 4.8 0q2.4 -3 4.8 0', late ? '#fff8ea' : ink, 1.9),
      kite: () =>
        path('M68 18L76 27L68 39L60 27Z', lch(0.66, 0.2, 25)) +
        path('M68 18L76 27H60Z', lch(0.86, 0.15, 88)) +
        ln('M68 39Q74 46 69 52T72 62', late ? '#fff8ea' : ink, 1.2),
      none: () => '',
    }
    const mid = lch(dark ? 0.3 : 0.42, 0.13, h + turn * 3)
    const lit = lch(0.72, 0.14, h + turn * 6)
    // The eye is its own small sunrise: three steps from dark to light.
    const glow = (x: number, k: number, dx = 0) =>
      ell(x, 50, 6.4 * k, 8.6 * k, ink) +
      ell(x + dx, 50 + 2.4 * k, 4.6 * k, 5.6 * k, mid) +
      ell(x + dx, 50 + 4 * k, 3 * k, 3.4 * k, lit) +
      ci(x - 1.8 * k + dx, 50 - 3.4 * k, 2 * k, '#ffffff')
    const moon = (x: number, up: boolean) =>
      path(
        up
          ? `M${x - 8} 54C${x - 7} 42 ${x + 7} 42 ${x + 8} 54C${x + 4} 48.6 ${x - 4} 48.6 ${x - 8} 54Z`
          : `M${x - 8} 47C${x - 7} 59 ${x + 7} 59 ${x + 8} 47C${x + 4} 52.4 ${x - 4} 52.4 ${x - 8} 47Z`,
        ink,
      )
    const spark = (x: number) =>
      path(
        `M${x} 39C${x + 1.4} 47 ${x + 3} 48.6 ${x + 9} 50C${x + 3} 51.4 ${x + 1.4} 53 ${x} 61C${x - 1.4} 53 ${x - 3} 51.4 ${x - 9} 50C${x - 3} 48.6 ${x - 1.4} 47 ${x} 39Z`,
        ink,
      )
    const ring = (x: number) =>
      ci(x, 50, 8.4, ink) +
      ci(x, 50, 6, lit) +
      ci(x, 50, 3.6, ink) +
      ci(x - 1.2, 48.6, 1.3, '#ffffff')
    const eyes = {
      glow: () => glow(36, 1) + glow(64, 1),
      rise: () => moon(36, true) + moon(64, true),
      set: () => moon(36, false) + moon(64, false),
      wink: () => glow(36, 1) + moon(64, true),
      wide: () => glow(35, 1.28) + glow(65, 1.28),
      side: () => glow(38, 1, 1.5) + glow(66, 1, 1.5),
      spark: () => spark(36) + spark(64),
      rings: () => ring(36) + ring(64),
    }[p.eyes]()
    const mouth = {
      none: '',
      curve: path('M41 64C45 70 55 70 59 64C56 74 44 74 41 64Z', ink),
      dawn:
        path('M39 64H61C61 76 39 76 39 64Z', ink) +
        path('M43 72C45 67.4 55 67.4 57 72C54 74.4 46 74.4 43 72Z', lit),
      dot: ell(50, 68, 3, 3.8, ink),
      wave: ln('M40 67Q45 62 50 67T60 67', ink, 3),
      side: path('M46 68C52 71 58 69 61 63C62 72 52 76 46 68Z', ink),
    }[p.mouth]
    const dx = 8
    const dy =
      { drop: 10, egg: 6, heart: -2, hill: 6, arch: 2, cloud: 8, gem: 2 }[p.form as string] ?? 2
    return {
      body:
        inside(FORMS[p.form], flow + LIGHT[p.extra]() + LAND[p.terrain]()) +
        `<g transform="translate(${dx} ${dy}) scale(.84)">${eyes}${mouth}</g>`,
    }
  },
})
