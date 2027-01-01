import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  object: [
    'sun',
    'galaxy',
    'black hole',
    'nebula',
    'comet',
    'moon',
    'crescent',
    'star',
    'quasar',
    'pulsar',
    'ufo',
    'rocket',
    'asteroid',
    'supernova',
    'satellite',
    'planet',
    'giant',
    'eclipse',
    'station',
    'alien',
    'meteor',
    'wormhole',
    'crystal',
    'binary',
  ],
  eyes: ['full', 'waxing', 'half', 'orbit', 'setting', 'rising', 'wink', 'eclipse'],
  mouth: ['smile', 'crater', 'grin', 'flat', 'smirk', 'tiny'],
  prop: ['moon', 'probe', 'rocket', 'comet', 'capsule', 'ringed', 'pair', 'none'],
  backdrop: ['dust', 'moons', 'trails'],
} as const
const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`
const spin = (n: number, d: string, k: string, cx = 50, cy = 52, a0 = 0) =>
  Array.from(
    { length: n },
    (_, i) =>
      `<g transform="rotate(${Math.round(a0 + (i * 360) / n)} ${cx} ${cy})">${path(d, k)}</g>`,
  ).join('')

export type OrbitsOptions = FamilyOptions<typeof PARTS>

/** Orbits: things from space with moons for eyes, and a traveller going round each one. */
export const orbits: Style<OrbitsOptions> = /* @__PURE__ */ family({
  name: 'orbits',
  parts: PARTS,
  palettes: PRESETS.characters,
  draw({ g, p, h, m, o, deep, form }) {
    const c: Lch = [0.74, 0.14, m]
    const u: Lch = [0.82, 0.13, o]
    const C = col(c)
    const U = col(u)
    const D = lch(0.56, 0.14, m)
    const night: Lch = [0.27, 0.07, h]
    const steel: Lch = [0.86, 0.02, h]
    const ball = (x: number, y: number, r: number, k: Lch, art = '') =>
      form(
        circle(x, y, r),
        k,
        art,
        `M${x + r * 0.34} ${y - r - 2}C${x + r * 0.8} ${y - r * 0.3} ${x + r * 0.7} ${y + r * 0.5} ${x} ${y + r + 2}H${x + r + 4}V${y - r - 2}Z`,
      )
    const flame = lch(0.78, 0.16, 62)
    const glow = lch(0.9, 0.13, 92)
    const bandsOf = (k: string) =>
      path('M0 34Q50 42 100 34V43Q50 51 0 43ZM0 62Q50 70 100 62V72Q50 80 0 72Z', k)
    const craters = [
      [30, 34, 6],
      [70, 36, 4.4],
      [26, 66, 5],
      [66, 76, 6.6],
      [46, 82, 3.4],
    ]
      .map(([x, y, r]) => ci(x!, y!, r!, D) + ci(x! + 0.8, y! + 1, r! * 0.72, lch(0.66, 0.13, m)))
      .join('')
    // [drawing, face x, y, scale, colour under the face]
    type Obj = [string, number, number, number, Lch]
    const body = (
      {
        sun: () => [
          spin(12, 'M44 22L50 3L56 22Z', U) + ball(50, 52, 31, [0.84, 0.15, 84]),
          50,
          52,
          1,
          [0.84, 0.15, 84],
        ],
        galaxy: () => [
          `<g transform="rotate(-20 50 52)">${ell(50, 52, 47, 24, lch(0.5, 0.14, m))}${path('M4 52C10 30 44 24 66 34C50 30 24 36 18 54C14 66 4 62 4 52ZM96 52C90 74 56 80 34 70C50 74 76 68 82 50C86 38 96 42 96 52Z', U)}</g>` +
            ball(50, 52, 20, [0.9, 0.09, 90]),
          50,
          52,
          0.72,
          [0.9, 0.09, 90],
        ],
        'black hole': () => [
          ci(50, 52, 37, flame) +
            ci(50, 52, 33, glow) +
            ball(50, 52, 29, [0.2, 0.04, h]) +
            `<g transform="rotate(-14 50 52)">${path('M2 62C14 76 86 76 98 62C90 88 10 88 2 62Z', flame)}${path('M8 66C24 78 76 78 92 66C80 82 20 82 8 66Z', glow)}</g>`,
          50,
          45,
          0.9,
          [0.2, 0.04, h],
        ],
        nebula: () => [
          [
            [28, 40, 18],
            [52, 28, 19],
            [74, 44, 18],
            [70, 68, 18],
            [44, 76, 19],
            [24, 62, 17],
          ]
            .map(([x, y, r], i) => ci(x!, y!, r!, i % 2 ? U : lch(0.62, 0.15, m)))
            .join('') + ball(50, 52, 27, c),
          50,
          52,
          0.95,
          c,
        ],
        comet: () => [
          path('M56 78L104 -4C80 6 54 14 30 32Z', lch(0.9, 0.06, o)) +
            path('M52 74L92 8C72 16 50 24 32 40Z', U) +
            ball(38, 60, 26, c),
          37,
          60,
          0.88,
          c,
        ],
        moon: () => [
          ball(
            50,
            52,
            36,
            [0.88, 0.03, h],
            [
              [28, 34, 7],
              [70, 32, 5],
              [78, 58, 6],
              [30, 74, 6],
              [60, 80, 7],
            ]
              .map(([x, y, r]) => ci(x!, y!, r!, lch(0.76, 0.04, h)))
              .join(''),
          ),
          50,
          52,
          1,
          [0.88, 0.03, h],
        ],
        crescent: () => [
          form(
            'M62 12C36 10 12 30 12 54C12 78 34 94 58 92C46 84 40 70 42 54C44 34 50 20 62 12Z',
            [0.88, 0.12, 92],
            '',
            'M30 96C60 90 40 50 60 10H100V104Z',
          ) +
            ci(78, 34, 5.4, U) +
            ci(70, 68, 3, U),
          27,
          54,
          0.62,
          [0.88, 0.12, 92],
        ],
        star: () => [
          `<g stroke="${U}" stroke-width="10" stroke-linejoin="round">${spin(7, 'M36 40L50 12L64 40Z', U)}</g>` +
            ball(50, 52, 26, u),
          50,
          52,
          0.92,
          u,
        ],
        quasar: () => [
          path('M44 52L36 -6H64L56 52ZM44 52L36 110H64L56 52Z', lch(0.9, 0.08, 210)) +
            ell(50, 52, 46, 15, lch(0.56, 0.15, m)) +
            ell(50, 52, 38, 10, U) +
            ball(50, 52, 22, c),
          50,
          52,
          0.78,
          c,
        ],
        pulsar: () => [
          [46, 38, 30]
            .map(
              (r, i) =>
                `<circle cx="50" cy="52" r="${r}" fill="none" stroke="${[D, U, lch(0.94, 0.05, o)][i]}" stroke-width="4"/>`,
            )
            .join('') + ball(50, 52, 24, c),
          50,
          52,
          0.84,
          c,
        ],
        ufo: () => [
          path('M30 76L14 110H86L70 76Z', lch(0.92, 0.1, 100), 'fill-opacity=".6"') +
            ball(50, 42, 24, [0.88, 0.07, 200]) +
            form('M4 62C4 50 96 50 96 62C96 74 74 80 50 80C26 80 4 74 4 62Z', c) +
            [18, 34, 50, 66, 82]
              .map((x, i) => ci(x, [63, 68, 70, 68, 63][i]!, 3.6, i % 2 ? U : '#ffffff'))
              .join(''),
          50,
          41,
          0.76,
          [0.88, 0.07, 200],
        ],
        rocket: () => [
          path('M38 80C36 92 44 100 50 108C56 100 64 92 62 80Z', flame) +
            path('M44 80C43 88 47 92 50 98C53 92 57 88 56 80Z', glow) +
            two(path('M30 58C16 64 12 78 14 88C22 82 30 80 36 80Z', D)) +
            form(
              'M50 2C68 16 74 38 72 58C71 70 66 80 62 84H38C34 80 29 70 28 58C26 38 32 16 50 2Z',
              steel,
              path('M20 0H80V24Q50 30 20 24Z', C) + path('M20 72H80V78H20Z', U),
            ) +
            ci(50, 48, 19, D) +
            ci(50, 48, 16, col([0.9, 0.05, 220])),
          50,
          48,
          0.56,
          [0.9, 0.05, 220],
        ],
        asteroid: () => [
          form(
            'M34 18L62 14L84 32L90 58L74 84L44 92L18 78L10 48Z',
            c,
            craters,
            'M62 10L66 50L44 96H100V10Z',
          ),
          50,
          52,
          1,
          c,
        ],
        supernova: () => [
          spin(11, 'M42 30L50 -6L58 30Z', flame) +
            spin(11, 'M44 32L50 8L56 32Z', glow, 50, 52, 16) +
            ball(50, 52, 25, [0.66, 0.19, 32]),
          50,
          52,
          0.88,
          [0.66, 0.19, 32],
        ],
        satellite: () => [
          ln('M12 52H88', col([0.6, 0.03, h]), 4) +
            [-2, 74]
              .map(
                (x) =>
                  path(`M${x} 36H${x + 28}V68H${x}Z`, lch(0.5, 0.13, m)) +
                  ln(`M${x + 9} 36V68M${x + 19} 36V68M${x} 52H${x + 28}`, lch(0.72, 0.1, m), 1.6),
              )
              .join('') +
            ln('M50 28V16', col([0.6, 0.03, h]), 3) +
            path('M36 12Q50 26 64 12Z', U) +
            form(
              'M34 28H66C70 28 72 30 72 34V72C72 76 70 78 66 78H34C30 78 28 76 28 72V34C28 30 30 28 34 28Z',
              steel,
            ),
          50,
          52,
          0.84,
          steel,
        ],
        planet: () => {
          const r = (q: string) => `<g transform="rotate(-18 50 52)">${path(q, U)}</g>`
          return [
            r('M0 52C0 36 100 36 100 52L92 52C88 43 12 43 8 52Z') +
              ball(50, 52, 29, c, bandsOf(lch(0.68, 0.14, m + 14))) +
              r('M0 52C0 72 100 72 100 52L92 52C88 64 12 64 8 52Z'),
            50,
            45,
            0.9,
            c,
          ]
        },
        giant: () => [
          ball(
            50,
            52,
            38,
            c,
            bandsOf(U) +
              path('M0 20Q50 28 100 20V26Q50 34 0 26Z', D) +
              ell(70, 76, 11, 6, lch(0.64, 0.17, 35)),
          ),
          50,
          52,
          1,
          c,
        ],
        eclipse: () => [
          spin(16, 'M47 20L50 2L53 20Z', glow) +
            ci(50, 52, 36, glow) +
            ci(54, 48, 33, '#fffdf2') +
            ball(50, 53, 31, night),
          50,
          53,
          0.98,
          night,
        ],
        station: () => [
          `<circle cx="50" cy="52" r="40" fill="none" stroke="${col(steel)}" stroke-width="9"/><circle cx="50" cy="52" r="40" fill="none" stroke="${C}" stroke-width="3" stroke-dasharray="7 6"/>` +
            ln('M10 52H90M50 12V92', col([0.72, 0.03, h]), 5) +
            ball(50, 52, 25, steel),
          50,
          52,
          0.86,
          steel,
        ],
        alien: () => [
          two(ln('M38 22C34 12 28 10 24 8', C, 3.6) + ci(23, 8, 5, U)) +
            form(
              'M50 14C76 14 90 32 84 52C79 70 62 92 50 92C38 92 21 70 16 52C10 32 24 14 50 14Z',
              c,
              [
                [34, 24],
                [64, 22],
                [50, 82],
              ]
                .map(([x, y]) => ci(x!, y!, 3.4, D))
                .join(''),
            ),
          50,
          48,
          1.06,
          c,
        ],
        meteor: () => [
          path('M30 50C40 20 70 6 100 -8C88 18 84 48 62 72Z', lch(0.64, 0.2, 30)) +
            path('M34 52C44 28 66 16 90 2C80 24 76 46 58 68Z', flame) +
            form(
              'M24 40L48 36L64 52L62 76L42 90L18 80L10 58Z',
              [0.58, 0.05, m],
              [
                [22, 56, 4],
                [52, 80, 5],
              ]
                .map(([x, y, r]) => ci(x!, y!, r!, lch(0.48, 0.05, m)))
                .join(''),
              'M50 30L48 60L30 96H80V30Z',
            ),
          38,
          60,
          0.72,
          [0.58, 0.05, m],
        ],
        wormhole: () => [
          [47, 39, 31]
            .map(
              (r, i) =>
                `<g transform="rotate(${i * 24} 50 52)">${ell(50, 52, r, r * 0.84, [lch(0.5, 0.16, m), lch(0.66, 0.16, m + 20), U][i]!)}</g>`,
            )
            .join('') + ball(50, 52, 23, night),
          50,
          52,
          0.84,
          night,
        ],
        crystal: () => [
          form(
            'M50 4L78 28L72 76L50 98L28 76L22 28Z',
            c,
            path('M50 4L22 28L50 34ZM22 28L50 34L28 76Z', lch(0.9, 0.08, m)) +
              path('M28 76L50 98L50 78Z', U),
            'M50 4L50 34L50 78L50 98H100V4Z',
          ) + path('M12 60L22 72L16 90L4 78ZM88 56L98 68L90 86L80 74Z', U),
          50,
          54,
          0.82,
          c,
        ],
        binary: () => [
          ell(
            50,
            54,
            46,
            22,
            'none',
            `stroke="${lch(0.7, 0.08, h)}" stroke-width="2" stroke-dasharray="4 4" transform="rotate(-24 50 54)"`,
          ) +
            ball(78, 26, 15, u) +
            ball(41, 60, 28, [0.84, 0.15, 84]),
          41,
          60,
          0.94,
          [0.84, 0.15, 84],
        ],
      } satisfies Record<string, () => unknown> as unknown as Record<string, () => Obj>
    )[p.object]!()
    const [art, fx, fy, k, under] = body
    const sky = deep ? lch(0.86, 0.06, h) : lch(0.64, 0.12, h)
    const seeds = Array.from({ length: 9 }, () => [g.next(), g.next(), g.next()])
    const back = {
      dust: () => seeds.map(([a, b, r]) => ci(a! * 100, b! * 100, 0.9 + r! * 1.5, sky)).join(''),
      moons: () =>
        ci(14, 22, 5, sky) +
        ci(86, 82, 6.4, sky) +
        ci(83.6, 79.6, 5, lch(deep ? 0.44 : 0.9, 0.05, h)) +
        ci(90, 20, 2.4, sky),
      trails: () => ln('M4 30L20 18M10 88L28 74M78 14L92 4M80 92L96 80', sky, 2.4),
    }[p.backdrop]()

    const dark = under[0] < 0.45
    const ink = dark ? '#fff7e2' : lch(0.24, 0.05, h)
    const lit = dark ? lch(0.9, 0.11, 92) : '#fffaf0'
    const shadow = dark ? lch(0.34, 0.08, h) : ink
    // Each eye is a moon: the phase is the look.
    const moon = (x: number, phase: string) => {
      const disc = ci(x, 0, 7.6, shadow)
      return {
        full: disc + ci(x, 0, 5.9, lit) + ci(x, 0.4, 3, shadow) + ci(x - 1.1, -0.8, 1.1, lit),
        waxing:
          disc +
          path(`M${x - 1.6} -5.6A5.8 5.8 0 1 1 ${x - 1.6} 5.6A7.4 7.4 0 0 0 ${x - 1.6} -5.6Z`, lit),
        half:
          disc + path(`M${x - 5.8} 0A5.8 5.8 0 0 0 ${x + 5.8} 0Z`, lit) + ci(x, 1.8, 1.9, shadow),
        orbit:
          disc +
          ci(x, 0, 2.6, lit) +
          ell(
            x,
            0,
            9.6,
            3,
            'none',
            `stroke="${lch(0.82, 0.14, o)}" stroke-width="1.8" transform="rotate(-24 ${x} 0)"`,
          ),
        setting: path(
          `M${x - 8} -1.6C${x - 5} 7.4 ${x + 5} 7.4 ${x + 8} -1.6C${x + 4} 2 ${x - 4} 2 ${x - 8} -1.6Z`,
          ink,
        ),
        rising: path(
          `M${x - 8} 3.6C${x - 5} -7.4 ${x + 5} -7.4 ${x + 8} 3.6C${x + 4} -0.6 ${x - 4} -0.6 ${x - 8} 3.6Z`,
          ink,
        ),
        eclipse:
          ci(x, 0, 7.8, lch(0.86, 0.15, 88)) +
          ci(x + 1, 0.6, 5.9, shadow) +
          ci(x - 1, -1.6, 1.3, '#ffffff'),
      }[phase]!
    }
    const eyes =
      p.eyes === 'wink'
        ? moon(-13, 'full') + moon(13, 'rising')
        : moon(-13, p.eyes) + moon(13, p.eyes)
    const mouth = {
      smile: ln('M-7 12Q0 19 7 12', ink, 2.8),
      crater: ell(0, 15, 4.2, 4.8, ink) + ell(0.4, 16.4, 2.6, 2.6, lch(0.62, 0.15, 15)),
      grin:
        path('M-9 11H9C9 21 4 22.6 0 22.6C-4 22.6 -9 21 -9 11Z', ink) +
        path('M-5.4 20C-3 16.6 3 16.6 5.4 20C3 23 -3 23 -5.4 20Z', lch(0.66, 0.16, 15)),
      flat: ln('M-5 14H5', ink, 2.8),
      smirk: ln('M-4 15Q4 16.6 8 10.6', ink, 2.8),
      tiny: ln('M-2.6 13.4Q0 15.8 2.6 13.4', ink, 2.6),
    }[p.mouth]
    // The traveller's path: its far half goes behind the body, its near half in front, below the mouth.
    const turn = g.pick([-22, 20])
    const near = g.next() < 0.6
    const track = deep ? lch(0.8, 0.09, o) : lch(0.5, 0.13, o)
    const arc = (front: boolean) =>
      `<g transform="rotate(${turn} 50 54)">${ln(front ? 'M7 54C7 86 93 86 93 54' : 'M7 54C7 22 93 22 93 54', track, 1.8, 'stroke-dasharray="1 4.4"')}</g>`
    const a = ((near ? g.pick([38, 142]) : g.pick([-38, -142])) * Math.PI) / 180
    const r = (turn * Math.PI) / 180
    const [ox, oy] = [43 * Math.cos(a), 24 * Math.sin(a)]
    const [tx, ty] = [
      f(50 + ox * Math.cos(r) - oy * Math.sin(r)),
      f(54 + ox * Math.sin(r) + oy * Math.cos(r)),
    ]
    const white = '#fffaf0'
    const small = {
      moon: () =>
        ci(0, 0, 7, white) +
        path('M1 -6.9A7 7 0 0 1 1 6.9C5 3 5 -3 1 -6.9Z', lch(0.8, 0.04, h)) +
        ci(-2.4, -1.6, 1.5, lch(0.8, 0.04, h)),
      probe: () =>
        path('M-13 -3.4H-5V3.4H-13ZM5 -3.4H13V3.4H5Z', lch(0.56, 0.14, 250)) +
        path('M-4.6 -4.6H4.6V4.6H-4.6Z', white) +
        ln('M0 -4.6V-8.6', white, 1.6) +
        ci(0, -9, 1.8, U),
      rocket: () =>
        `<g transform="rotate(${near ? 62 : -62})">${path('M-3 6L0 13L3 6Z', lch(0.8, 0.16, 62))}${path('M0 -11C6 -6 6 2 4 7H-4C-6 2 -6 -6 0 -11Z', white)}${path('M-4 7L-8 8L-5.2 0ZM4 7L8 8L5.2 0Z', lch(0.62, 0.19, 25))}${ci(0, -2, 2, lch(0.6, 0.13, 235))}</g>`,
      comet: () =>
        path('M0 -5L-20 -3L-5 1L-16 6L1 5Z', lch(0.88, 0.1, 90)) +
        ci(1, 0, 5.4, lch(0.72, 0.16, 50)),
      capsule: () =>
        path('M-7 5L-3.6 -6H3.6L7 5Z', white) +
        path('M-7.6 5H7.6L6 8H-6Z', lch(0.64, 0.18, 35)) +
        ci(0, -1, 2, lch(0.55, 0.12, 235)),
      ringed: () =>
        ell(0, 0, 11, 3.4, U, 'transform="rotate(-20)"') +
        ci(0, 0, 5.8, lch(0.66, 0.15, m + 40)) +
        path('M-10.3 3.8C-4 5.6 6 2 10.3 -3.8L8.4 -3C4 0.8 -3 3.2 -8.6 2.9Z', U),
      pair: () => ci(-4, 2, 5, white) + ci(6, -4, 3.2, U),
      none: () => '',
    }[p.prop]()
    const traveller = `<g transform="translate(${tx} ${ty}) scale(.9)">${small}</g>`
    const on = p.prop !== 'none'
    return {
      body:
        back +
        (on ? arc(false) + (near ? '' : traveller) : '') +
        `<g transform="translate(12 11) scale(.76)">${art}<g transform="translate(${fx} ${fy - 3 * k}) scale(${k})">${eyes}${mouth}</g></g>` +
        (on ? arc(true) + (near ? traveller : '') : ''),
    }
  },
})
const f = (n: number) => Math.round(n * 10) / 10
