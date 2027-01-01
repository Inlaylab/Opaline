import type { Style } from '../create.ts'
import { col, family, type FamilyOptions } from '../parts/family.ts'
import { ci, ell, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { look, LOOKS, lineFor, lipsFor } from '../parts/skin.ts'

const PARTS = {
  hair: [
    'wave',
    'bob',
    'flip',
    'quiff',
    'curls',
    'long',
    'short',
    'afro',
    'bun',
    'pixie',
    'pony',
    'fringe',
    'slick',
    'bald',
    'swirl',
    'locs',
    'crop',
    'volume',
  ],
  eyes: ['star', 'lash', 'wink', 'closed', 'side', 'wide', 'happy'],
  mouth: ['lips', 'grin', 'gasp', 'smirk', 'smile', 'pout', 'laugh', 'calm'],
  beard: ['none', 'stubble', 'full', 'moustache', 'goatee'],
  glasses: ['none', 'shades', 'round', 'cat'],
  outfit: [
    'collar',
    'dots',
    'stripes',
    'pearls',
    'jacket',
    'turtle',
    'bow',
    'muffler',
    'vest',
    'plain',
  ],
  backdrop: ['fade', 'burst', 'rings', 'split', 'bubble', 'zap'],
} as const
const SHORT = ['quiff', 'short', 'slick', 'bald', 'crop', 'afro', 'curls', 'swirl']
const HEAD = 'M27 42C27 24 37 15 51 15C66 15 75 25 75 42C75 62 66 80 51 80C37 80 27 62 27 42Z'
const INK = '#16121a'
const PAPER = '#fffaf0'

/**
 * Rows of round dots whose size changes row by row: a real halftone ramp. Each row is one line with a
 * round cap and a dash of nothing, so a whole screen of dots costs a few hundred bytes.
 */
const screen = (
  k: string,
  y0: number,
  y1: number,
  r0: number,
  r1: number,
  step = 5.2,
  x0 = -4,
  x1 = 106,
): string => {
  const n = Math.round((y1 - y0) / (step * 0.86))
  return (
    `<g stroke="${k}" stroke-linecap="round" stroke-dasharray="0 ${step}" fill="none">` +
    Array.from(
      { length: n },
      (_, i) =>
        `<path d="M${(x0 + (i % 2 ? step / 2 : 0)).toFixed(1)} ${(y0 + i * step * 0.86).toFixed(1)}H${x1}" stroke-width="${(r0 + ((r1 - r0) * i) / n).toFixed(2)}"/>`,
    ).join('') +
    '</g>'
  )
}

export type HalftoneOptions = FamilyOptions<typeof PARTS & typeof LOOKS>

/** Halftone: a panel from a pop comic, in black ink, flat colour and printed dots. */
export const halftone: Style<HalftoneOptions> = /* @__PURE__ */ family({
  name: 'halftone',
  parts: PARTS,
  more: LOOKS,
  rare: { beard: 0.45, glasses: 0.3 },
  palettes: PRESETS.people,
  draw({ rng, g, p, opts, h, m, o, deep, inside }) {
    const { skin, tone, hair, light, grey, keep, picks } = look(rng, g, opts, h, o, 0.35)
    if (!PARTS.beard.includes(opts.beard!) && (grey || !SHORT.includes(p.hair))) p.beard = 'none'
    const H = col(hair)
    const shine = col(light)
    const a = lch(deep ? 0.6 : 0.7, 0.17, h)
    const b = lch(0.84, 0.15, o)
    const K = lch(0.64, 0.18, m)
    const red = lipsFor(skin, lch(0.6, 0.22, 24))
    const ink = (d: string, w = 2.6) => ln(d, INK, w)
    const shape = (d: string, f: string, art = '') => path(d, f) + (art && inside(d, art)) + ink(d)
    const back = {
      fade: path('M-4 -4H104V104H-4Z', b) + screen(a, 0, 104, 0.6, 5.6, 7.4),
      burst:
        path('M-4 -4H104V104H-4Z', b) +
        Array.from(
          { length: 12 },
          (_, i) => `<path d="M50 48L44 -40H56Z" fill="${a}" transform="rotate(${i * 30} 50 48)"/>`,
        ).join(''),
      rings:
        path('M-4 -4H104V104H-4Z', a) + ci(50, 48, 46, b) + ci(50, 48, 36, a) + ci(50, 48, 26, b),
      split:
        path('M-4 -4H104V104H-4Z', b) +
        path('M104 -4V104H-4Z', a) +
        inside('M104 -4V104H-4Z', screen(b, 30, 104, 0.4, 3.4, 7)),
      bubble:
        path('M-4 -4H104V104H-4Z', a) +
        screen(b, 0, 104, 4, 0.6, 7.4) +
        path(
          'M74 2C96 2 102 12 96 22C92 30 84 30 80 30L74 38L73 29C60 27 54 18 58 10C60 4 66 2 74 2Z',
          PAPER,
        ) +
        ink('M74 2C96 2 102 12 96 22C92 30 84 30 80 30L74 38L73 29') +
        path('M85 12L80 20H84L82 26L90 17H86L89 12Z', red),
      zap:
        path('M-4 -4H104V104H-4Z', a) +
        path('M104 -4L70 30L82 36L50 60L60 66L20 108H-4V60L30 40L20 32L50 -4Z', b) +
        screen(a, 60, 104, 0.4, 3, 7),
    }[p.backdrop]
    const body = 'M50 78C72 79 86 86 90 108H10C14 86 30 79 50 78Z'
    const fit = {
      collar:
        path('M50 96L34 78L28 88L42 104ZM50 96L67 78L74 88L58 104Z', PAPER) +
        ink('M50 96L34 78L28 88L42 104ZM50 96L67 78L74 88L58 104Z', 2.2),
      dots: screen(PAPER, 82, 108, 4, 4, 8),
      stripes: ln('M8 88H92M8 97H92M8 106H92', PAPER, 4),
      pearls: ln('M34 82Q50 98 67 82', PAPER, 6, 'stroke-dasharray="0 6.6"'),
      jacket:
        path('M42 78L50 108L60 78Z', PAPER) +
        ink('M42 78L50 108M60 78L50 108M42 82L32 94L40 98M60 82L70 94L62 98', 2.2),
      turtle:
        path('M38 74H64V86Q51 92 38 86Z', K) +
        ink('M38 76V86Q51 92 64 86V76M45 78V87M51 79V89M57 78V87', 1.9),
      bow:
        path('M51 90L36 82V98ZM51 90L66 82V98Z', red) +
        ink('M51 90L36 82V98ZM51 90L66 82V98Z', 2.2) +
        ci(51, 90, 3, INK),
      muffler:
        path('M34 77Q50 90 68 77L71 87Q50 100 31 87Z', b) +
        ink('M34 77Q50 90 68 77L71 87Q50 100 31 87ZM62 93L66 108', 2.2),
      vest: path('M10 108C14 90 24 84 34 81L44 108ZM90 108C86 90 78 84 67 81L57 108Z', INK),
      plain: screen(lch(0.48, 0.17, m), 84, 108, 0.6, 5, 6.4),
    }[p.outfit]
    const CAP =
      'M25 46C18 22 32 7 51 7C71 7 84 22 77 47C76 38 72 32 66 29C54 34 42 33 34 30C29 34 26 40 25 46Z'
    const PART = 'M24 52C17 22 32 7 51 7C70 7 85 22 78 52C76 41 66 34 52 18C42 34 28 40 24 52Z'
    const gloss =
      ln('M32 22C36 15 42 12 49 11.6', shine, 3.4) + ln('M37 25C40 20 44 17 49 16.4', shine, 2)
    const top = (d: string) => shape(d, H, screen(shine, 6, 30, 3, 0.3, 5)) + gloss
    const blob = (q: number[][]) =>
      q
        .map(
          ([x, y, r]) =>
            `<circle cx="${x}" cy="${y}" r="${r}" fill="${H}" stroke="${INK}" stroke-width="2.4"/>`,
        )
        .join('')
    const mane = (d: string) => shape(d, H, screen(shine, 20, 104, 0.3, 3.4, 5.4))
    const [behind, front]: [string, string] = (
      {
        wave: () => [
          mane(
            'M51 5C84 5 88 34 84 50C94 62 82 72 90 86C80 94 70 88 68 80H34C30 88 20 94 12 86C20 72 8 62 18 50C14 34 18 5 51 5Z',
          ),
          top(
            'M24 50C17 20 36 5 56 7C76 9 86 26 78 51C76 40 72 34 64 31C50 36 40 30 37 21C35 34 27 42 24 50Z',
          ),
        ],
        bob: () => [
          mane('M51 6C86 6 86 36 84 70C76 78 70 74 68 70H34C32 74 26 78 18 70C16 36 16 6 51 6Z'),
          top(CAP),
        ],
        flip: () => [
          mane(
            'M51 6C84 6 84 34 82 54C84 66 90 68 98 66C94 82 76 82 70 74H32C26 82 8 82 4 66C12 68 18 66 20 54C18 34 18 6 51 6Z',
          ),
          top(CAP),
        ],
        quiff: () => [
          '',
          top(
            'M26 46C20 32 23 24 29 21C25 0 64 -6 80 9C75 12 75 17 78 24C82 32 80 40 76 47L71 31C56 35 42 31 33 26C29 32 27 39 26 46Z',
          ),
        ],
        curls: () => [
          blob([
            [22, 46, 8],
            [20, 32, 9],
            [28, 19, 9],
            [41, 11, 9],
            [56, 9, 9],
            [70, 15, 9],
            [79, 27, 9],
            [80, 42, 8],
          ]),
          blob([
            [34, 27, 6],
            [45, 22, 6.4],
            [57, 22, 6.4],
            [68, 27, 6],
          ]),
        ],
        long: () => [mane('M51 5C88 5 86 50 90 104H12C16 50 14 5 51 5Z'), top(PART)],
        short: () => ['', top('M26 44C20 20 34 8 51 8C69 8 82 20 76 44L71 30C58 25 44 25 32 30Z')],
        afro: () => [
          shape(
            'M51 -2C80 -4 94 14 90 36C90 50 82 58 76 60H27C18 58 12 50 12 36C8 14 24 -4 51 -2Z',
            H,
            screen(shine, -2, 50, 4, 0.3, 6),
          ),
          path(
            'M27 42C25 26 36 17 51 17C66 17 77 26 75 42C68 31 60 28 51 28C42 28 34 31 27 42Z',
            H,
          ),
        ],
        bun: () => [shape('M51 -8C66 -8 66 11 51 11C36 11 36 -8 51 -8Z', H), top(CAP)],
        pixie: () => [
          '',
          top(
            'M25 50C17 24 30 7 52 7C74 7 84 24 77 48L72 34L64 40L60 30C48 38 36 36 33 30C32 40 28 44 25 50Z',
          ),
        ],
        pony: () => [
          mane('M70 12C98 2 102 34 90 50C86 62 94 70 84 80C74 72 78 56 78 42Z'),
          top(CAP),
        ],
        fringe: () => [
          mane('M51 6C82 6 84 32 82 58H20C18 32 20 6 51 6Z'),
          top('M25 48C18 22 32 7 51 7C70 7 84 22 77 48L74 38Q51 32 28 38Z'),
        ],
        slick: () => [
          '',
          top('M27 40C22 18 36 6 53 7C72 7 82 22 76 42C73 30 66 23 54 22C42 21 32 26 27 40Z'),
        ],
        bald: () => ['', ln('M36 26Q41 20 48 19.6', tone.hi, 3.4)],
        swirl: () => [
          '',
          top(
            'M26 44C20 26 32 14 40 14C36 4 52 -4 62 2C72 6 68 16 60 14C74 14 82 28 76 46L71 32C58 28 44 30 32 32Z',
          ) + ink('M60 14C54 13 54 6 60 7', 2.2),
        ],
        locs: () => [
          [16, 24, 78, 86]
            .map(
              (x, i) =>
                ln(`M${51 + (x - 51) * 0.7} 20Q${x} 40 ${x} ${[76, 84, 84, 76][i]}`, INK, 10.6) +
                ln(`M${51 + (x - 51) * 0.7} 20Q${x} 40 ${x} ${[76, 84, 84, 76][i]}`, H, 6.4),
            )
            .join(''),
          top('M25 48C18 22 32 7 51 7C70 7 84 22 77 48C72 36 64 30 51 30C38 30 30 36 25 48Z') +
            ink('M38 10C34 17 33 24 34 31M51 8V29M64 10C68 17 69 24 68 31', 1.9),
        ],
        crop: () => ['', shape('M28 36C26 18 37 11 51 11C66 11 76 18 74 36C64 29 38 29 28 36Z', H)],
        volume: () => [
          mane('M51 2C92 -2 96 34 88 56C84 70 76 72 70 68H32C26 72 18 70 14 56C6 34 10 -2 51 2Z'),
          top('M24 50C17 20 32 4 54 6C76 8 86 26 78 50C74 38 64 34 46 16C44 32 28 38 24 50Z'),
        ],
      } satisfies Record<(typeof PARTS.hair)[number], () => [string, string]>
    )[p.hair]()
    // Shade on the face is printed, not painted: dots grow towards the jaw and the far side.
    const shade = `<g transform="rotate(-62 51 48)">${screen(tone.d, 52, 104, 0.3, 4, 4.4)}</g>`
    const line = lineFor(skin, INK)
    const ball = (x: number, dx = 0, s = 1) =>
      path(
        `M${x - 9 * s} 47Q${x} ${47 - 11 * s} ${x + 9 * s} 47Q${x} ${47 + 7 * s} ${x - 9 * s} 47Z`,
        PAPER,
      ) +
      ci(x + dx, 46, 4.9 * s, lch(0.6, 0.15, h)) +
      ci(x + dx, 46, 2.9 * s, INK) +
      ci(x + dx - 1.6, 44.2, 1.6, PAPER) +
      ink(`M${x - 9.6 * s} 47.6Q${x} ${46 - 11.6 * s} ${x + 9.6 * s} 47.6`, 3.4)
    const lash = (x: number, s: number) =>
      ink(`M${x + s * 8} 44L${x + s * 13} 41M${x + s * 9} 47L${x + s * 14} 46`, 2.4)
    const bend = (x: number, up: boolean) =>
      ln(
        up
          ? `M${x - 8} 49Q${x} 39 ${x + 8} 49`
          : `M${x - 8} 45Q${x} 53 ${x + 8} 45M${x - 6} 48L${x - 9} 51M${x} 49.4V53M${x + 6} 48L${x + 9} 51`,
        line,
        3,
      )
    const eyes = {
      star: () =>
        ball(39) +
        ball(63) +
        path('M43 39L44.2 42.4L47.6 43.6L44.2 44.8L43 48.2L41.8 44.8L38.4 43.6L41.8 42.4Z', PAPER) +
        path('M67 39L68.2 42.4L71.6 43.6L68.2 44.8L67 48.2L65.8 44.8L62.4 43.6L65.8 42.4Z', PAPER),
      lash: () => ball(39) + ball(63) + lash(39, -1) + lash(63, 1),
      wink: () => ball(39) + lash(39, -1) + bend(63, true),
      closed: () => bend(39, false) + bend(63, false),
      side: () => ball(39, 3.4) + ball(63, 3.4),
      wide: () => ball(39, 0, 1.25) + ball(63, 0, 1.25),
      happy: () => bend(39, true) + bend(63, true),
    }[p.eyes]()
    const brows = ln('M29 34Q38 27.6 47 32.6M55 32.6Q64 27.6 73 34', line, 3)
    const mouth = {
      lips:
        path('M40 67Q46 62.6 51 65.4Q56 62.6 62 67Q51 76.4 40 67Z', red) +
        ink('M40 67Q51 69.6 62 67', 1.6) +
        ell(54, 70.6, 2, 0.9, PAPER),
      grin:
        path('M38 63Q51 67 64 63Q62 75 51 75Q40 75 38 63Z', PAPER) +
        ln('M38 63Q51 67 64 63Q62 75 51 75Q40 75 38 63Z', line === INK ? INK : '#3a1016', 2.2),
      gasp: ell(51, 68.6, 5.4, 6.6, INK) + ell(51, 72, 3.4, 2, red),
      smirk: ln('M42 69Q53 71.4 62 64.6', line, 3),
      smile: ln('M41 66Q51 74 61 66', line, 3),
      pout:
        path('M44 67Q48 63.6 51 65.6Q54 63.6 58 67Q51 74 44 67Z', red) + ink('M45 67.4H57', 1.5),
      laugh:
        path('M37 62Q51 66 65 62Q64 78 51 78Q38 78 37 62Z', INK) +
        path('M39.6 64Q51 67 62.4 64L61.6 68Q51 70.6 40.4 68Z', PAPER) +
        ell(51, 75.4, 6, 2.4, red),
      calm: ln('M43 68H59', line, 3),
    }[p.mouth]
    const B = lch(Math.min(hair[0], skin[0] - 0.2), hair[1], hair[2])
    const beard = {
      none: '',
      stubble:
        inside(HEAD, `<g>${screen(B, 62, 84, 0.8, 2, 3.4)}</g>`) + ell(51, 68, 12, 6.4, tone.b),
      full:
        inside(HEAD, path('M24 50C30 62 40 59 51 60C62 59 72 62 78 50V86H24Z', B)) +
        ell(51, 68.6, 13, 7.4, tone.b),
      moustache: path(
        'M51 59C44 55 36 58 32 64C40 66 47 65 51 61.6C55 65 62 66 70 64C66 58 58 55 51 59Z',
        B,
      ),
      goatee: path('M43 76Q51 73 59 76C59 88 43 88 43 76Z', B),
    }[p.beard]
    const glasses = {
      none: '',
      shades:
        path('M26 39H76L74 48C72 58 56 58 54 47H48C46 58 30 58 28 48Z', INK) +
        ln('M33 50L40 42M37 51L42 45M60 50L67 42M64 51L69 45', a, 2.4),
      round: `<g fill="none" stroke="${INK}" stroke-width="3"><circle cx="39" cy="46" r="11.4"/><circle cx="63" cy="46" r="11.4"/></g>`,
      cat:
        path(
          'M25 36L48 41C48 56 32 58 29 46ZM77 36L54 41C54 56 70 58 73 46Z',
          'none',
          `stroke="${red}" stroke-width="3.6" stroke-linejoin="round"`,
        ) + ln('M48 42H54', red, 3.6),
    }[p.glasses]
    return {
      body:
        back +
        behind +
        shape('M42 66H60V86Q51 94 42 86Z', tone.s) +
        shape(body, K, fit) +
        shape('M28 44C20 41 20 57 29 56ZM74 44C82 41 82 57 73 56Z', tone.b) +
        shape(HEAD, tone.b, shade) +
        beard +
        ln('M52 46L55 57Q54 60 50 59', line, 2.4) +
        mouth +
        eyes +
        brows +
        front +
        glasses,
      picks,
      keep: [...keep, INK, PAPER],
    }
  },
})
