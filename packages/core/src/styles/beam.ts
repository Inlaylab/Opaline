import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  body: [
    'bulb',
    'lighthouse',
    'desk',
    'lantern',
    'torch',
    'candle',
    'street',
    'disco',
    'firefly',
    'projector',
    'moonlamp',
    'traffic',
    'neon',
    'headlight',
  ],
  scheme: ['warm', 'cool', 'own', 'mate', 'rose', 'mint'],
  eyes: ['glow', 'wide', 'happy', 'dim', 'wink', 'side', 'up', 'spark', 'bars', 'sleepy'],
  mouth: ['smile', 'open', 'filament', 'small', 'smirk', 'grin', 'hum', 'tongue', 'none'],
  backdrop: ['rays', 'ring', 'cone', 'sparks', 'steps', 'moths'],
  extra: ['none', 'moth', 'switch', 'bow', 'hat', 'plug', 'muffler', 'leaf', 'badge'],
} as const
const WHITE = '#fffdf2'

export type BeamOptions = FamilyOptions<typeof PARTS>

/** Beam: everything that gives off light, switched on and pleased about it. */
export const beam: Style<BeamOptions> = /* @__PURE__ */ family({
  name: 'beam',
  parts: PARTS,
  rare: { extra: 0.5 },
  palettes: PRESETS.characters,
  draw({ g, p, h, m, o, deep, tone, form }) {
    const turn = g.int(0, 30)
    const L: Lch = (
      {
        warm: [0.91, 0.13, 92],
        cool: [0.9, 0.07, 215],
        own: [0.86, 0.12, h],
        mate: [0.87, 0.12, o],
        rose: [0.85, 0.11, 5],
        mint: [0.9, 0.1, 160],
      } satisfies Record<string, Lch>
    )[p.scheme]
    const lit = col(L)
    const core = lch(0.97, 0.05, L[2])
    const ray =
      tone === 'deep'
        ? lch(0.56, 0.12, h + 12)
        : tone === 'mid'
          ? lch(0.9, 0.09, h)
          : lch(0.98, 0.035, 95)
    const ray2 =
      tone === 'deep'
        ? lch(0.7, 0.12, h + 24)
        : tone === 'mid'
          ? lch(0.95, 0.06, h)
          : lch(0.86, 0.1, h)
    const K: Lch = deep ? [0.76, 0.14, m] : [0.55, 0.16, m]
    const k = col(K)
    const k2 = col([K[0] - 0.12, K[1], m])
    const steel: Lch = [0.84, 0.02, h]
    const ink = lch(0.26, 0.06, L[2] - 30)
    const dot = (x: number, y: number, r: number): string =>
      `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`
    const glass = (d: string, x: number, y: number, r: number) =>
      form(d, L, ci(x - r * 0.1, y - r * 0.1, r * 0.82, core))
    // [drawing, face x, y, scale, where the light comes from]
    type Obj = [string, number, number, number, number, number]
    const [art, fx, fy, s, lx, ly] = (
      {
        bulb: () => [
          path('M38 72H62V90C62 96 56 100 50 100C44 100 38 96 38 90Z', col(steel)) +
            ln('M38 79H62M38 86H62', lch(0.64, 0.03, h), 2.6) +
            glass(
              'M50 8C72 8 84 24 84 41C84 58 68 62 64 76H36C32 62 16 58 16 41C16 24 28 8 50 8Z',
              50,
              40,
              30,
            ),
          50,
          41,
          1.06,
          50,
          42,
        ],
        lighthouse: () => [
          path('M4 96C20 86 80 86 96 96V108H4Z', lch(0.45, 0.06, 240)) +
            form(
              'M36 46H64L72 96H28Z',
              [0.97, 0.01, 90],
              path('M30 58H70L72 70H28ZM26 82H74V94H24Z', lch(0.6, 0.2, 26)),
            ) +
            path('M30 41H70V47H30Z', k2) +
            glass('M33 18H67V41H33Z', 50, 30, 17) +
            path('M28 20L50 2L72 20Z', k) +
            ci(50, 2, 3, k2),
          50,
          31,
          0.7,
          50,
          30,
        ],
        desk: () => [
          path('M28 92H74V99H28Z', k2) +
            ln('M50 92L28 64L44 34', k2, 5) +
            ci(28, 64, 5, k) +
            `<g transform="rotate(24 54 38)">${glass(dot(56, 46, 23), 56, 46, 23)}${form('M26 44C26 18 86 18 86 44Z', K)}${path('M50 14H62V24H50Z', k2)}</g>`,
          53,
          51,
          0.72,
          52,
          54,
        ],
        lantern: () => [
          ln('M32 22C32 0 68 0 68 22', k2, 4) +
            path('M30 20H70L76 30H24Z', k) +
            glass('M26 30H74V80H26Z', 50, 55, 26) +
            path('M22 80H78V90H22Z', k) +
            ln('M26 30V80M74 30V80', k2, 4),
          50,
          53,
          0.96,
          50,
          55,
        ],
        torch: () => [
          `<g transform="rotate(-24 50 60)">${form('M38 58H62V104H38Z', K, ln('M38 74H62M38 81H62M38 88H62', k2, 3))}${path('M45 64H55V70H45Z', WHITE)}${form('M22 30H78L64 60H36Z', [K[0] + 0.08, K[1], m])}${glass(dot(50, 28, 28), 50, 28, 28)}<circle cx="50" cy="28" r="28" fill="none" stroke="${k2}" stroke-width="4.4"/></g>`,
          37,
          31,
          1,
          37,
          31,
        ],
        candle: () => [
          path('M18 92C18 84 82 84 82 92C82 102 18 102 18 92Z', k) +
            form(
              'M30 46H70V94H30Z',
              [0.96, 0.03, 88],
              path(
                'M30 46H70V54C66 54 66 64 62 64C58 64 58 54 54 54H46C42 54 42 60 38 60C34 60 34 54 30 54Z',
                lch(0.9, 0.05, 88),
              ),
            ) +
            ln('M50 46V36', ink, 2.6) +
            path(
              'M50 4C60 18 66 24 66 33C66 42 59 46 50 46C41 46 34 42 34 33C34 24 40 18 50 4Z',
              lch(0.8, 0.16, L[2] - 15),
            ) +
            path(
              'M50 18C56 26 59 29 59 35C59 41 55 44 50 44C45 44 41 41 41 35C41 29 44 26 50 18Z',
              core,
            ),
          50,
          71,
          0.72,
          50,
          30,
        ],
        street: () => [
          path('M46 54H54V104H46Z', k2) +
            path('M38 98H62V104H38Z', k) +
            glass('M26 24H74L66 58H34Z', 50, 40, 20) +
            path('M20 24C26 8 74 8 80 24Z', k) +
            ci(50, 9, 4, k2) +
            path('M34 56H66V62H34Z', k),
          50,
          40,
          0.76,
          50,
          40,
        ],
        disco: () => [
          ln('M50 -4V16', k2, 2.4) +
            form(
              dot(50, 52, 36),
              [0.72, 0.1, h],
              Array.from({ length: 49 }, (_, i) => {
                const x = i % 7
                const y = Math.floor(i / 7)
                return path(
                  `M${13 + x * 10.8} ${15 + y * 10.8}h9.6v9.6h-9.6Z`,
                  [lit, lch(0.8, 0.11, m), lch(0.66, 0.13, h), core, lch(0.76, 0.12, o)][
                    (x * 3 + y * 2 + ((x * y) % 3)) % 5
                  ]!,
                )
              }).join(''),
            ) +
            path('M44 12H56V20H44Z', k2) +
            ci(50, 52, 23, core),
          50,
          52,
          0.84,
          50,
          52,
        ],
        firefly: () => [
          two(
            path('M44 44C24 20 0 26 4 42C8 56 30 56 44 50Z', WHITE, 'fill-opacity=".8"') +
              ln('M44 22C42 12 36 8 30 8', k2, 2.8) +
              ci(29, 8, 3, k2),
          ) +
            glass(
              'M50 56C66 56 74 66 74 78C74 92 64 100 50 100C36 100 26 92 26 78C26 66 34 56 50 56Z',
              50,
              78,
              20,
            ) +
            ln('M30 70H70M28 82H72', lch(0.72, 0.14, L[2] - 14), 2.4) +
            form(
              'M50 16C66 16 74 26 74 39C74 52 64 60 50 60C36 60 26 52 26 39C26 26 34 16 50 16Z',
              [0.86, 0.09, m],
            ),
          50,
          38,
          0.8,
          50,
          78,
        ],
        projector: () => [
          ci(32, 20, 13, k2) +
            ci(66, 18, 15, k2) +
            ci(32, 20, 4, lit) +
            ci(66, 18, 5, lit) +
            form('M14 32H80V84H14Z', K) +
            glass(dot(47, 58, 20), 47, 58, 20) +
            `<circle cx="47" cy="58" r="21" fill="none" stroke="${k2}" stroke-width="4"/>` +
            ln('M26 84L20 102M68 84L74 102', k2, 5) +
            ci(74, 40, 2.6, lit),
          47,
          58,
          0.72,
          47,
          58,
        ],
        moonlamp: () => [
          path('M26 86H74V95H26Z', lch(0.62, 0.09, 60)) +
            ln('M32 86L38 78M68 86L62 78', lch(0.5, 0.08, 55), 4) +
            form(
              dot(50, 47, 35),
              L,
              ci(46, 43, 30, core) +
                [
                  [30, 30, 6],
                  [72, 34, 5],
                  [30, 66, 5],
                  [68, 68, 6.4],
                ]
                  .map(([x, y, r]) => ci(x!, y!, r!, lch(0.84, 0.09, L[2] - 8)))
                  .join(''),
            ),
          50,
          47,
          1,
          50,
          47,
        ],
        traffic: () => [
          path('M45 88H55V108H45Z', k2) +
            form(
              'M30 6H70C74 6 76 8 76 12V84C76 88 74 90 70 90H30C26 90 24 88 24 84V12C24 8 26 6 30 6Z',
              [0.3, 0.03, h],
            ) +
            two(path('M24 18L10 20L24 30ZM24 46L10 48L24 58Z', lch(0.3, 0.03, h))) +
            ci(50, 20, 10, lch(0.45, 0.13, 25)) +
            ci(50, 76, 10, lch(0.45, 0.09, 150)) +
            glass(dot(50, 48, 18), 50, 48, 18),
          50,
          48,
          0.68,
          50,
          48,
        ],
        neon: () => [
          path('M8 20H92V84H8Z', lch(0.24, 0.05, h)) +
            ln('M24 20V4M76 20V4', k2, 2.4) +
            ln('M18 30H82V74H18Z', lch(0.62, 0.17, L[2] - 10), 5.4) +
            ln('M18 30H82V74H18Z', core, 2),
          50,
          52,
          0.92,
          50,
          52,
        ],
        headlight: () => [
          form('M4 60C4 40 20 26 50 26C80 26 96 40 96 60V82H4Z', K) +
            path('M4 78H96V86H4Z', col(steel)) +
            two(ci(10, 74, 3.4, lch(0.78, 0.17, 55))) +
            path('M14 86H30V98H14ZM70 86H86V98H70Z', '#23202a') +
            glass(
              'M16 60C16 46 32 38 50 38C68 38 84 46 84 60C84 72 70 74 50 74C30 74 16 72 16 60Z',
              50,
              56,
              28,
            ),
          50,
          54,
          0.82,
          50,
          56,
        ],
      } satisfies Record<(typeof PARTS.body)[number], () => Obj>
    )[p.body]()
    const wedge = (n: number, w: number, f: string, r = 110) =>
      Array.from(
        { length: n },
        (_, i) =>
          `<path d="M${lx} ${ly}L${lx - w} ${ly - r}H${lx + w}Z" fill="${f}" transform="rotate(${turn + (i * 360) / n} ${lx} ${ly})"/>`,
      ).join('')
    const back = {
      rays: wedge(9, 15, ray),
      ring: [62, 50, 39]
        .map((r, i) => ci(lx, ly, r, [ray, ray2, ray][i]!, i === 1 ? 'fill-opacity=".7"' : ''))
        .join(''),
      cone:
        path(`M${lx - 12} ${ly}L-20 -30H-30V110H${lx - 20}Z`, ray) +
        path(`M${lx + 12} ${ly}L120 -30H130V110H${lx + 20}Z`, ray),
      sparks: ln(
        Array.from({ length: 12 }, (_, i) => {
          const a = ((turn + i * 30) * Math.PI) / 180
          const r = i % 2 ? 44 : 48
          return `M${(50 + Math.cos(a) * r * 0.9).toFixed(1)} ${(50 + Math.sin(a) * r * 0.9).toFixed(1)}L${(50 + Math.cos(a) * r * 1.16).toFixed(1)} ${(50 + Math.sin(a) * r * 1.16).toFixed(1)}`
        }).join(''),
        ray2,
        3.6,
      ),
      steps: [0, 1, 2, 3]
        .map((i) =>
          path(
            `M${lx - 62 + i * 13} ${ly - 62 + i * 13}h${124 - i * 26}v${124 - i * 26}h${-124 + i * 26}Z`,
            i % 2 ? ray2 : ray,
            `fill-opacity=".6" transform="rotate(${turn} ${lx} ${ly})"`,
          ),
        )
        .join(''),
      moths:
        wedge(5, 20, ray) +
        [
          [12, 24],
          [88, 30],
          [14, 76],
        ]
          .map(([x, y]) => path(`M${x} ${y}l-6 -5v8ZM${x} ${y}l6 -5v8Z`, ray2))
          .join(''),
    }[p.backdrop]
    // Eyes are switched on: a dark socket with a lamp inside, or the filament bent into a look.
    const on = p.body === 'neon' ? core : ink
    const hot = p.body === 'neon' ? lch(0.62, 0.17, L[2] - 10) : ''
    const wire = (d: string, w = 3.2) => (hot ? ln(d, hot, w + 3.2) : '') + ln(d, on, w)
    const lamp = (x: number, r = 1, dx = 0, dy = 0) =>
      hot
        ? wire(
            `M${x - 5 * r} ${dy}a${5 * r} ${6 * r} 0 1 1 ${10 * r} 0a${5 * r} ${6 * r} 0 1 1 ${-10 * r} 0`,
            2.4,
          ) + ci(x + dx, dy, 1.6, core)
        : ell(x + dx * 0.4, dy, 5.4 * r, 7 * r, ink) +
          ell(x + dx, dy + 1.6 * r, 3.2 * r, 4 * r, lch(0.76, 0.17, L[2] - 22)) +
          ci(x + dx, dy + 2.2 * r, 1.7 * r, core) +
          ci(x - 1.7 * r + dx * 0.4, dy - 3.4 * r, 1.2 * r, WHITE)
    const arc = (x: number, up: boolean) =>
      wire(up ? `M${x - 6} 2.4Q${x} -7 ${x + 6} 2.4` : `M${x - 6} -1Q${x} 6 ${x + 6} -1`)
    const X = 11.5
    const eyes = {
      glow: () => lamp(-X) + lamp(X),
      wide: () => lamp(-X, 1.3) + lamp(X, 1.3),
      happy: () => arc(-X, true) + arc(X, true),
      dim: () =>
        lamp(-X) +
        lamp(X) +
        (hot
          ? ''
          : path(
              `M${-X - 7} -9h14v8h-14ZM${X - 7} -9h14v8h-14Z`,
              p.body === 'firefly' ? lch(0.8, 0.1, m) : core,
            ) + wire(`M${-X - 6} -1h12M${X - 6} -1h12`, 2.6)),
      wink: () => lamp(-X) + arc(X, true),
      side: () => lamp(-X, 1, 2) + lamp(X, 1, 2),
      up: () => lamp(-X, 1, 0, -2) + lamp(X, 1, 0, -2),
      spark: () =>
        wire(
          [-X, X]
            .map(
              (x) => `M${x} -6.6V6.6M${x - 5.7} -3.3L${x + 5.7} 3.3M${x - 5.7} 3.3L${x + 5.7} -3.3`,
            )
            .join(''),
          2.5,
        ),
      bars: () => wire(`M${-X} -5V5M${X} -5V5`, 4.6),
      sleepy: () => arc(-X, false) + arc(X, false),
    }[p.eyes]()
    const mouth = {
      smile: wire('M-7 11Q0 18 7 11', 2.9),
      open: hot
        ? wire('M-7 11H7Q6 19 0 19Q-6 19 -7 11', 2.4)
        : path('M-7 10.6Q0 13 7 10.6Q6 20 0 20Q-6 20 -7 10.6Z', ink) +
          ell(0, 18, 3.6, 1.7, lch(0.7, 0.17, 20)),
      filament: wire('M-9 13L-6 13C-6 9 -2 9 -2 13C-2 17 2 17 2 13C2 9 6 9 6 13L9 13', 2.3),
      small: wire('M-3 12.6Q0 15.4 3 12.6', 2.7),
      smirk: wire('M-5 14Q3 15.4 8 10', 2.9),
      grin: hot
        ? wire('M-8 11H8Q7 18 0 18Q-7 18 -8 11M0 11V18', 2.2)
        : path(
            'M-8 10.6H8Q7.4 19 0 19Q-7.4 19 -8 10.6Z',
            WHITE,
            `stroke="${ink}" stroke-width="2"`,
          ),
      hum: wire('M-6 13H6', 2.9),
      tongue:
        wire('M-7 11.4Q0 15.6 7 11.4', 2.7) +
        path('M0 14H6V17.4C6 21 0 21 0 17.4Z', lch(0.7, 0.17, 20)),
      none: '',
    }[p.mouth]
    const cheeks = hot
      ? ''
      : ell(-20, 7.6, 3.8, 2.5, lch(0.74, 0.16, 30), 'fill-opacity=".65"') +
        ell(20, 7.6, 3.8, 2.5, lch(0.74, 0.16, 30), 'fill-opacity=".65"')
    const extra = {
      none: '',
      moth: `<g transform="translate(84 24) rotate(-18)">${path('M0 2C-4 -10 -16 -10 -14 0C-13 6 -4 6 0 2ZM0 2C4 -10 16 -10 14 0C13 6 4 6 0 2Z', k)}${path('M-1.6 -4H1.6V8H-1.6Z', k2)}${ln('M-1 -4L-4 -9M1 -4L4 -9', k2, 1.4)}</g>`,
      switch:
        ln('M82 104V82', k2, 2.4) +
        path('M77 72H87V86H77Z', WHITE) +
        path('M79.4 74H84.6V79H79.4Z', lch(0.66, 0.16, 145)),
      bow:
        path('M50 94L37 86V103ZM50 94L63 86V103Z', lch(0.62, 0.2, 18)) +
        ci(50, 94, 4, lch(0.5, 0.18, 18)),
      hat:
        p.body === 'bulb' || p.body === 'moonlamp'
          ? path('M36 14L50 -12L64 14Q50 20 36 14Z', k) + ci(50, -11, 4, WHITE)
          : '',
      plug:
        ln('M12 104C4 92 14 88 16 80', k2, 3) +
        path('M10 68H22V81H10Z', WHITE) +
        ln('M13.4 68V62M18.6 68V62', col([0.6, 0.03, h]), 2.4),
      muffler:
        path('M34 88Q50 97 66 88V96Q50 105 34 96Z', lch(0.62, 0.2, 18)) +
        path('M54 94H63V108H54Z', lch(0.52, 0.18, 18)),
      leaf:
        path('M84 100C72 96 70 84 76 78C86 82 90 92 84 100Z', lch(0.66, 0.15, 142)) +
        ln('M84 100L78 84', lch(0.48, 0.12, 145), 1.6),
      badge: ci(18, 84, 9, k) + path('M20 77L13.4 86H17.6L16 91.4L22.6 82.4H18.4Z', lit),
    }[p.extra]
    return {
      body:
        back +
        art +
        `<g transform="translate(${fx} ${fy - 2}) scale(${s})">${cheeks}${eyes}${mouth}</g>` +
        extra,
    }
  },
})
