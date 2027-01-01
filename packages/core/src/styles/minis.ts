import type { Style } from '../create.ts'
import { col, family, lineOn, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { clean, look, LOOKS } from '../parts/skin.ts'

const PARTS = {
  hair: [
    'bob',
    'twin',
    'wild',
    'long',
    'messy',
    'bell',
    'side',
    'drill',
    'short',
    'buns',
    'tail',
    'fluff',
    'hime',
    'swoop',
    'puffs',
    'locs',
    'shag',
    'bald',
  ],
  eyes: ['gem', 'soft', 'happy', 'wink', 'shine', 'calm', 'up', 'dot'],
  mouth: ['smile', 'open', 'cat', 'tiny', 'pout', 'grin'],
  outfit: ['hoodie', 'sailor', 'overalls', 'cape', 'jacket', 'dress', 'muffler', 'tee', 'raincoat'],
  setting: ['disc', 'cloud', 'meadow', 'board', 'books', 'moon', 'wave', 'cake'],
  prop: ['none', 'book', 'balloon', 'plant', 'wand', 'cup', 'bag', 'cat'],
  extra: ['none', 'clip', 'bow', 'ears', 'freckles', 'glasses', 'crown'],
} as const
const HEAD = 'M50 10C72 10 83 24 83 40C83 58 68 67 50 67C32 67 17 58 17 40C17 24 28 10 50 10Z'
const WHITE = '#ffffff'

export type MinisOptions = FamilyOptions<typeof PARTS & typeof LOOKS>

/** Minis: tiny whole people with cut-gem eyes, each on a stand that says what they love. */
export const minis: Style<MinisOptions> = /* @__PURE__ */ family({
  name: 'minis',
  parts: PARTS,
  more: LOOKS,
  rare: { prop: 0.45, extra: 0.42 },
  palettes: PRESETS.people,
  draw({ rng, g, p, opts, h, m, o, deep, form }) {
    const { skin, tone, hair, light, dark, keep, picks } = look(rng, g, opts, h, o, 0.3)
    const gemAt = g.pick([h, o, m, 45, 150, 230])
    const H = col(hair)
    const D = col(dark)
    const glint = (d: string) => path(d, col(light))
    const halo = glint(
      'M26 26C33 17 42 14 50 14C58 14 67 17 74 26C67 21.4 58 19.6 50 19.6C42 19.6 33 21.4 26 26Z',
    )
    const line = lineOn(tone.b)
    const top = (d: string) => form(d, hair)
    const K = clean(deep ? [0.84, 0.11, m] : [0.56, 0.16, m])
    const k = col(K)
    const k2 = col([K[0] - 0.1, K[1], m])
    const u = lch(0.8, 0.14, o)
    // Bangs are pointed clumps; every cut is its own row of them.
    const bangs = {
      even: 'M15 46C10 18 28 4 50 4C72 4 90 18 85 46C82 40 80 36 78 32L72 38L68 29L60 37L54 28L46 37L40 28L32 37L28 29L22 38C19 40 17 42 15 46Z',
      part: 'M15 48C10 18 28 4 50 4C72 4 90 18 85 48C80 42 76 38 72 30C64 34 56 28 50 18C44 28 36 34 28 30C24 38 20 42 15 48Z',
      sweep:
        'M15 46C10 18 28 4 52 4C74 4 90 18 85 46C82 40 80 36 76 30C66 40 46 38 34 24C32 34 22 38 15 46Z',
      wild: 'M14 46C4 40 8 30 12 27L2 20L16 17L14 4L29 9L36 -4L48 5L62 -4L68 8L84 3L82 17L97 20L88 28C92 34 92 40 86 46L78 33L71 40L66 29L56 39L50 28L40 39L34 29L26 40L21 33Z',
      flat: 'M14 48C9 18 28 4 50 4C72 4 91 18 86 48L82 36H18Z',
    }
    const ends = (d: string) => path(d, H)
    const [back, front]: [string, string] = (
      {
        bob: () => [
          ends('M50 3C88 3 92 32 88 62C84 72 74 70 70 66H30C26 70 16 72 12 62C8 32 12 3 50 3Z'),
          top(bangs.even) + halo,
        ],
        twin: () => [
          two(
            ends('M18 24C-4 20 -12 48 -4 82C2 78 4 74 6 70C10 76 12 80 16 82C18 64 22 44 24 34Z') +
              ci(16, 26, 4, u),
          ),
          top(bangs.part) + halo,
        ],
        wild: () => [
          ends(
            'M16 34C2 44 8 52 2 60C12 60 12 68 10 74C20 70 24 70 28 64H72C76 70 80 70 90 74C88 68 88 60 98 60C92 52 98 44 84 34Z',
          ),
          top(bangs.wild),
        ],
        long: () => [
          ends(
            'M50 3C90 3 94 34 92 60C91 76 96 86 92 98L82 92L76 100L70 90H30L24 100L18 92L8 98C4 86 9 76 8 60C6 34 10 3 50 3Z',
          ),
          top(bangs.even) + halo,
        ],
        messy: () => [
          '',
          top(
            'M14 48C6 36 10 26 14 22C10 16 14 10 20 11C20 2 34 -1 42 4C50 -3 66 -1 70 6C80 3 86 10 84 17C92 24 92 36 86 48L79 33L72 39L66 30L57 38L49 29L40 38L33 29L26 39L20 34Z',
          ) + halo,
        ],
        bell: () => [
          ends(
            'M50 3C84 3 90 26 90 44C92 56 100 60 98 70C84 76 76 70 72 64H28C24 70 16 76 2 70C0 60 8 56 10 44C10 26 16 3 50 3Z',
          ),
          top(bangs.part) + halo,
        ],
        side: () => ['', top(bangs.sweep) + halo],
        drill: () => [
          two(
            [40, 52, 63, 73]
              .map((y, i) =>
                ell(
                  9 + i,
                  y,
                  10 - i * 1.6,
                  7.6,
                  i % 2 ? D : H,
                  `transform="rotate(-18 ${9 + i} ${y})"`,
                ),
              )
              .join(''),
          ),
          top(bangs.even) + halo,
        ],
        short: () => [
          '',
          top(
            'M16 44C10 18 28 5 50 5C72 5 90 18 84 44L79 30L70 33L62 27L50 32L38 27L30 33L21 30Z',
          ) + halo,
        ],
        buns: () => [
          two(ci(20, 9, 13, H) + ln('M14 9a6 6 0 1 1 6 6', D, 2)),
          top(bangs.part) + halo,
        ],
        tail: () => [
          ends(
            'M70 8C94 -6 106 16 100 40C96 56 102 66 92 78C84 70 86 56 86 46C86 34 82 24 72 20Z',
          ) + ci(76, 12, 5, u),
          top(bangs.sweep) + halo,
        ],
        fluff: () => [
          [
            [14, 44, 11],
            [12, 28, 12],
            [22, 13, 13],
            [38, 5, 13],
            [56, 4, 13],
            [74, 11, 13],
            [87, 26, 12],
            [87, 43, 11],
          ]
            .map(([x, y, r]) => ci(x!, y!, r!, H))
            .join(''),
          [
            [24, 27, 9],
            [36, 23, 9],
            [50, 21, 10],
            [64, 23, 9],
            [76, 27, 9],
          ]
            .map(([x, y, r]) => ci(x!, y!, r!, H))
            .join('') + glint('M17 16C22 9 29 5 36 4C30 8 24 12 20 19Z'),
        ],
        hime: () => [
          ends('M50 3C90 3 92 30 92 50V98H8V50C8 30 10 3 50 3Z'),
          top(bangs.flat) + two(path('M14 34H24V62H13Z', H)) + halo,
        ],
        swoop: () => [
          '',
          top(
            'M15 46C8 24 18 10 30 7C44 -7 76 -6 90 8C82 8 82 12 84 18C90 28 88 38 85 46C82 38 80 34 76 30C62 36 42 34 32 26C26 34 20 38 15 46Z',
          ) + glint('M34 13C44 2 64 0 76 5C62 5 48 9 40 18Z'),
        ],
        puffs: () => [
          two(ci(10, 20, 15, H) + ci(6, 14, 6, D, 'fill-opacity=".5"')),
          top(bangs.part) + halo + two(ci(21, 18, 3.6, u)),
        ],
        locs: () => [
          two(
            [12, 19, 26]
              .map((x, i) =>
                ln(`M${x + 6} 24C${x - 4} 40 ${x - 6} 60 ${x - 6} ${80 - i * 4}`, i % 2 ? D : H, 7),
              )
              .join(''),
          ),
          top('M15 44C10 18 28 4 50 4C72 4 90 18 85 44C78 34 64 27 50 27C36 27 22 34 15 44Z') +
            ln('M36 7C32 14 30 20 30 27M50 5V26M64 7C68 14 70 20 70 27', D, 2),
        ],
        shag: () => [
          ends(
            'M50 3C86 3 92 30 88 50L96 62L84 64L86 76L74 68H26L14 76L16 64L4 62L12 50C8 30 14 3 50 3Z',
          ),
          top(bangs.wild),
        ],
        bald: () => ['', ell(36, 18, 8, 3.4, tone.hi, 'transform="rotate(-22 36 18)"')],
      } satisfies Record<(typeof PARTS.hair)[number], () => [string, string]>
    )[p.hair]()

    // Small body: sleeves, tunic, two legs and boots.
    const torso = 'M40 64H60C66 70 69 80 70 90C60 94 40 94 30 90C31 80 34 70 40 64Z'
    const fit = {
      hoodie:
        ell(50, 67, 14, 5, k2) +
        ln('M46 70V77M54 70V77', WHITE, 1.6) +
        path('M42 82H58L60 90H40Z', k2),
      sailor: path('M38 64L50 78L62 64L66 72L50 84L34 72Z', WHITE) + path('M50 78L43 86H57Z', u),
      overalls:
        path('M26 62H74V74H26Z', '#fff4e2') +
        ln('M42 62V78M58 62V78', k, 4) +
        ci(42, 77, 1.7, u) +
        ci(58, 77, 1.7, u),
      cape: path('M34 62H66L78 96H62L50 72L38 96H22Z', u) + ci(50, 69, 2.6, WHITE),
      jacket: path('M45 62H55V96H45Z', WHITE) + ln('M45 66V94M55 66V94', k2, 2),
      dress: [76, 84]
        .map((y) => ln(`M26 ${y}Q32 ${y + 5} 38 ${y}T50 ${y}T62 ${y}T74 ${y}`, WHITE, 2.2))
        .join(''),
      muffler:
        path('M34 62Q50 74 66 62L67 70Q50 80 33 70Z', u) +
        path('M56 70L64 68L66 86H57Z', lch(0.7, 0.14, o)),
      tee: path('M50 85C42 80 44 73 50 77C56 73 58 80 50 85Z', WHITE),
      raincoat: ln('M50 66V94', k2, 2.4) + ci(46, 74, 1.7, WHITE) + ci(46, 82, 1.7, WHITE),
    }[p.outfit]
    const arm = (d: string) => ln(d, k2, 8)
    const mitt = (x: number, y: number) => ci(x, y, 4.3, tone.b)
    const held = p.prop !== 'none'
    const arms =
      arm('M38 71L29 82') +
      mitt(27.6, 84) +
      (held ? arm('M62 71L72 76') + '' : arm('M62 71L71 82') + mitt(72.4, 84))
    const green = lch(0.64, 0.14, 145)
    const prop = {
      none: '',
      book:
        path('M66 70L77 73L88 70V85L77 88L66 85Z', WHITE) +
        path('M66 70L77 73V88L66 85Z', u) +
        mitt(68, 80),
      balloon:
        ln('M74 77C80 66 84 54 86 44', WHITE, 1.4) +
        path(
          'M88 14C98 14 102 26 98 34C95 41 90 44 87 44C82 43 77 36 77 28C77 20 82 14 88 14Z',
          u,
        ) +
        ell(83, 23, 2.4, 4, WHITE, 'fill-opacity=".7"') +
        mitt(74, 78),
      plant:
        path('M70 78H86L83 90H73Z', lch(0.62, 0.13, 42)) +
        path(
          'M78 78C70 74 68 66 70 61C76 64 78 70 78 78ZM78 78C80 68 86 64 91 65C90 72 86 77 78 78Z',
          green,
        ) +
        mitt(72, 83),
      wand:
        ln('M74 84L80 66', lch(0.62, 0.09, 65), 3) +
        path(
          'M82 70C70 62 74 52 82 58C90 52 94 62 82 70Z',
          lch(0.66, 0.2, 12),
          'transform="rotate(12 82 62)"',
        ) +
        mitt(74, 82),
      cup:
        path('M70 74H84L82 88H72Z', WHITE) +
        path('M70.6 78H83.4L82.8 83H71.2Z', u) +
        ln('M77 74L80 65', u, 2) +
        mitt(71, 81),
      bag:
        path('M66 78H84V92H66Z', u) +
        ln('M70 78C70 70 80 70 80 78', lch(0.6, 0.13, o), 2.4) +
        mitt(75, 74),
      cat:
        path('M69 74L70 66L75 70H81L86 66L87 74C90 84 84 90 78 90C72 90 66 84 69 74Z', '#f4e3cc') +
        ci(75, 77, 1.4, '#3a2420') +
        ci(81, 77, 1.4, '#3a2420') +
        ln('M76.6 80.6Q78 82 79.4 80.6', '#3a2420', 1.2) +
        mitt(68, 84),
    }[p.prop]
    const legs =
      path('M41 88H48V100H41ZM52 88H59V100H52Z', p.outfit === 'overalls' ? k : tone.s) +
      path(
        'M39 97C39 93 49 93 49 97V104H38ZM51 97C51 93 61 93 62 104H51Z',
        lch(deep ? 0.3 : 0.36, 0.08, o),
      )

    // The iris is a cut stone: a dark crown, a lit base and facets between.
    const G = (l: number, c = 0.15) => lch(l, c, gemAt)
    const gem = (x: number, s = 1, dy = 0, cut2 = 0) =>
      `<g transform="translate(${x} ${44 + dy}) scale(${s})">${ell(0, 0, 8, 10, WHITE)}${path('M-6.6 -2L-4 -8.6H4L6.6 -2L4.6 7L0 9.6L-4.6 7Z', G(0.36, 0.13))}${path('M-6.6 -1L0 2L6.6 -1L4.6 7L0 9.6L-4.6 7Z', G(0.62))}${path('M0 2L4.6 7L0 9.6L-4.6 7Z', G(0.82, 0.12))}${ell(0, -1, 2.6, 3.6, '#1c1016')}${ci(-3, -4.4, 2.5, WHITE)}${ci(3, 3.4, 1.2, WHITE)}${cut2 ? path(`M-10 -12H10V${cut2 + 1.4}Q0 ${cut2 - 4} -10 ${cut2 + 1.4}Z`, tone.s) : ''}${ln(cut2 ? `M-9 ${cut2 + 1.4}Q0 ${cut2 - 4} 9 ${cut2 + 1.4}` : 'M-8.6 -4Q-6 -11 0 -11Q6 -11 8.6 -4', '#2a1618', 2.6)}</g>`
    const arc = (x: number, up: boolean) =>
      ln(
        up
          ? `M${x - 8} 48Q${x} 36 ${x + 8} 48`
          : `M${x - 8} 44Q${x} 52 ${x + 8} 44M${x - 6} 47L${x - 8} 50M${x + 6} 47L${x + 8} 50`,
        line,
        3,
      )
    const eyes = {
      gem: () => gem(34) + gem(66),
      soft: () => gem(34, 1, 1, -4) + gem(66, 1, 1, -4) + two(ln('M26 31Q33 27 41 29', line, 2)),
      happy: () => arc(34, true) + arc(66, true),
      wink: () => gem(34) + arc(66, true),
      shine: () => gem(33, 1.16) + gem(67, 1.16),
      calm: () => arc(34, false) + arc(66, false),
      up: () => gem(34, 1, -1.6) + gem(66, 1, -1.6) + two(ln('M26 28Q33 25 40 28', line, 2)),
      dot: () =>
        two(
          (skin[0] < 0.5 ? ell(34, 45, 5.6, 7, WHITE) : '') +
            ell(34, 45, 4, 5.4, '#2a1618') +
            ci(32.6, 43, 1.3, WHITE),
        ),
    }[p.eyes]()
    const mouth = {
      smile: ln('M45 57Q50 61.6 55 57', line, 2.2),
      open:
        path('M44 56Q50 58.4 56 56Q55 63.6 50 63.6Q45 63.6 44 56Z', '#5a1822') +
        ell(50, 62, 3, 1.4, lch(0.72, 0.15, 14)),
      cat: ln('M44 57Q47 60.6 50 57.4Q53 60.6 56 57', line, 2.2),
      tiny: ln('M48 58.4H52', line, 2.4),
      pout: ln('M46.6 59.6Q50 56.4 53.4 59.6', line, 2.2),
      grin: path(
        'M43 56H57C57 61.6 43 61.6 43 56Z',
        WHITE,
        `stroke="${line}" stroke-width="1.6" stroke-linejoin="round"`,
      ),
    }[p.mouth]
    const extra = {
      none: '',
      clip: `<g transform="rotate(-24 72 24)">${path('M65 21H79V24.6H65ZM65 27H79V30.6H65Z', u)}</g>`,
      bow: path('M50 6L36 -3V15ZM50 6L64 -3V15Z', u) + ci(50, 6, 3.6, lch(0.66, 0.15, o)),
      ears: two(path('M18 20L18 -5L38 6Z', H) + path('M22 14L22 2L32 7Z', lch(0.8, 0.09, 12))),
      freckles: two(
        [
          [24, 54],
          [29, 56.6],
          [34, 55],
        ]
          .map(([x, y]) => ci(x!, y!, 1, tone.d))
          .join(''),
      ),
      glasses:
        two(`<circle cx="34" cy="44" r="12" fill="none" stroke="${k}" stroke-width="2.6"/>`) +
        ln('M46 43H54', k, 2.6),
      crown:
        path('M36 7L33 -8L43 -1L50 -10L57 -1L67 -8L64 7Z', lch(0.85, 0.15, 90)) + ci(50, 1, 2.2, u),
    }[p.extra]
    const dim = lch(deep ? 0.3 : 0.74, 0.08, h)
    const plate = (c: Lch) =>
      path('M20 88H80V93C80 101 20 101 20 93Z', col([c[0] - 0.14, c[1], c[2]])) +
      ell(50, 88, 30, 6.4, col(c))
    const stand = {
      disc: plate([0.95, 0.02, h]) + ell(50, 88, 24, 4.6, lch(0.84, 0.1, o)),
      cloud:
        [
          [26, 93, 11],
          [42, 96, 13],
          [60, 95, 13],
          [75, 93, 10],
        ]
          .map(([x, y, r]) => ci(x!, y!, r!, '#ffffff'))
          .join('') +
        ell(50, 89, 25, 5, '#ffffff') +
        ln('M30 97Q42 102 52 97', lch(0.86, 0.05, 240), 2),
      meadow:
        path('M-6 126C6 76 94 76 106 126Z', green) +
        [
          [22, 93],
          [80, 94],
          [70, 98],
        ]
          .map(
            ([x, y], i) =>
              ci(x!, y!, 2.6, i % 2 ? u : '#ffffff') + ci(x!, y!, 1, lch(0.84, 0.15, 88)),
          )
          .join('') +
        ln('M30 92l-2 -5M32 92l1 -5M66 91l-1 -5M68 91l2 -4', lch(0.5, 0.13, 145), 1.8),
      board:
        path('M12 84Q16 90 24 90H76Q84 90 88 84L91 86Q86 95 76 95H24Q14 95 9 86Z', u) +
        two(ci(30, 98, 4.2, '#fffaf0') + ci(30, 98, 1.6, lch(0.4, 0.05, h))),
      books:
        path('M22 95H80V102H22Z', lch(0.62, 0.16, 25)) +
        path('M26 88H76V95H26Z', lch(0.68, 0.12, 235)) +
        path('M70 96.4H80V100.6H70ZM66 89.4H76V93.6H66Z', '#fffaf0') +
        ln('M28 95V102M32 88V95', WHITE, 1.6),
      moon:
        path('M2 126C6 76 94 76 98 126Z', lch(0.88, 0.05, 95)) +
        [
          [28, 95, 5],
          [72, 96, 6],
          [54, 98, 3],
        ]
          .map(([x, y, r]) => ell(x!, y!, r!, r! * 0.5, lch(0.76, 0.06, 90)))
          .join('') +
        ln('M84 84V70', lch(0.6, 0.03, 260), 1.8) +
        path('M84 70L95 73L84 77Z', u),
      wave:
        path('M-4 92Q8 84 20 92T44 92T68 92T92 92T108 92V126H-4Z', lch(0.66, 0.12, 232)) +
        path('M14 89C30 84 70 84 90 86C80 93 30 95 14 89Z', u) +
        ln('M20 89Q52 86 84 87', '#ffffff', 1.4) +
        ln('M6 99Q14 95 22 99T38 99M58 100Q66 96 74 100T90 100', '#ffffff', 2),
      cake:
        path('M24 88H76V102H24Z', lch(0.86, 0.07, 75)) +
        ell(50, 88, 26, 5.6, '#fffaf0') +
        path(
          'M24 88H76V92Q72 97 68 92Q64 99 59 93Q54 98 50 93Q45 99 41 93Q36 97 32 92Q28 97 24 92Z',
          lch(0.8, 0.11, 5),
        ) +
        ell(50, 88, 26, 5, lch(0.84, 0.1, 5)),
    }[p.setting]
    return {
      body: `${p.setting === 'cloud' || p.setting === 'board' ? ell(50, 97, 24, 2.4, dim) : ''}<g transform="translate(0 -8)">${stand}</g><g transform="translate(13 5) scale(.74)">${back}${legs}${form(torso, K, fit)}${arms}${prop}${two(ci(17, 44, 4.6, tone.b))}${form(HEAD, skin)}${two(ell(25, 55, 4.8, 2.8, lch(0.68, 0.16, 18), 'fill-opacity=".5"'))}${mouth}${eyes}${front}${extra}</g>`,
      picks,
      keep,
    }
  },
})
