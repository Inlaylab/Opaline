import type { Style } from '../create.ts'
import { box, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ln, p as path } from '../parts/kit.ts'
import { motion, MOTIONS, type Anim, type Motion } from '../parts/motion.ts'
import { known } from '../parts/known.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  head: [
    'dome',
    'box',
    'tv',
    'capsule',
    'hex',
    'bean',
    'round',
    'bell',
    'catear',
    'wedge',
    'cloud',
    'drum',
  ],
  eyes: [
    'blocks',
    'bars',
    'rings',
    'arcs',
    'visor',
    'plus',
    'dots',
    'hearts',
    'wink',
    'lines',
    'carets',
    'pixels',
    'scan',
  ],
  mouth: ['bars', 'wave', 'smile', 'none', 'grid', 'open', 'line', 'zigzag', 'cat'],
  antenna: ['rod', 'twin', 'cap', 'dish', 'sprout', 'fin', 'coil', 'none'],
  ears: ['block', 'round', 'bolt', 'headset', 'none'],
  scheme: ['light', 'dark', 'own', 'mate'],
} as const
export type AutomataState = 'idle' | 'thinking' | 'working' | 'done' | 'alert' | 'offline'
export type AutomataOptions = FamilyOptions<typeof PARTS> & {
  /** What an AI agent is doing: the colour of the face and the lamp. The robot stays the same. */
  state?: AutomataState
  /** `idle`: a slow blink and a small movement that fits the `state`. Off under reduced motion. */
  motion?: Motion
}

/** The light of each state (`idle` keeps the seed's own) and how it moves. */
const blink: Anim = ['mb', 'blink', 5]
const STATES: Record<AutomataState, readonly [light: Lch | null, ...Anim[]]> = {
  idle: [null, blink, ['mh', 'bob', 4]],
  thinking: [[0.9, 0.16, 88], blink, ['mm', 'pulse', 3]],
  working: [[0.82, 0.13, 235], blink, ['me', 'scan', 3]],
  done: [[0.86, 0.18, 150], blink, ['mh', 'nod', 4, '50% 100%']],
  alert: [
    [0.74, 0.18, 25],
    ['me', 'pulse', 3],
  ],
  offline: [
    [0.62, 0.01, 260],
    ['me', 'pulse', 5],
  ],
}
const MORE = { state: Object.keys(STATES) as AutomataState[], motion: MOTIONS } as const

/** Each head: its outline, the width of its screen, where its ears sit and the screen's corners. */
const HEADS: Record<(typeof PARTS.head)[number], readonly [string, number, number, number]> = {
  dome: [
    'M16 70V46C16 26 30 16 50 16C70 16 84 26 84 46V70C84 78 80 82 72 82H28C20 82 16 78 16 70Z',
    54,
    13,
    12,
  ],
  box: [
    'M26 18H74C80 18 84 22 84 28V72C84 78 80 82 74 82H26C20 82 16 78 16 72V28C16 22 20 18 26 18Z',
    54,
    13,
    12,
  ],
  tv: [
    'M18 24H82C88 24 91 27 91 33V69C91 75 88 78 82 78H18C12 78 9 75 9 69V33C9 27 12 24 18 24Z',
    66,
    8,
    12,
  ],
  capsule: [
    'M50 14C66 14 74 24 74 40V60C74 76 66 86 50 86C34 86 26 76 26 60V40C26 24 34 14 50 14Z',
    40,
    22,
    16,
  ],
  hex: ['M34 16H66L88 50L66 84H34L12 50Z', 50, 8, 9],
  bean: [
    'M34 18C54 12 82 20 86 42C90 64 76 82 52 82C28 82 14 70 14 50C14 34 20 22 34 18Z',
    54,
    12,
    14,
  ],
  round: [
    'M50 14C71 14 86 29 86 50C86 71 71 85 50 85C29 85 14 71 14 50C14 29 29 14 50 14Z',
    52,
    11,
    18,
  ],
  bell: [
    'M50 14C68 14 76 26 78 44C79 58 84 66 88 76C89 80 87 82 83 82H17C13 82 11 80 12 76C16 66 21 58 22 44C24 26 32 14 50 14Z',
    48,
    17,
    12,
  ],
  catear: [
    'M18 46L18 14C18 10 22 9 25 12L38 20H62L75 12C78 9 82 10 82 14V46C86 70 74 83 50 83C26 83 14 70 18 46Z',
    54,
    13,
    16,
  ],
  wedge: [
    'M30 18H70C75 18 77 20 78 25L88 74C89 79 86 82 81 82H19C14 82 11 79 12 74L22 25C23 20 25 18 30 18Z',
    50,
    15,
    9,
  ],
  cloud: [
    'M28 82C14 82 8 72 11 61C6 48 14 37 25 36C29 21 46 14 58 20C72 16 82 27 80 38C92 44 94 58 88 65C90 75 82 82 72 82Z',
    54,
    9,
    16,
  ],
  drum: ['M18 24C32 16 68 16 82 24V74C68 83 32 83 18 74Z', 54, 15, 8],
}

/** Robots: the face is light on a dark screen, never an eyeball. */
export const automata: Style<AutomataOptions> = /* @__PURE__ */ family({
  name: 'automata',
  parts: PARTS,
  more: MORE,
  defaults: { motion: 'none' },
  palettes: PRESETS.characters,
  draw({ g, p, h, o, deep, form, id, opts }) {
    const state = known(STATES, opts.state) ?? 'idle'
    const [light, ...anims] = STATES[state]
    const mo = motion(opts.motion, id)
    const spot = g.int(0, 2)
    const shell: Lch = (
      {
        light: [0.93, 0.02, h],
        dark: [0.36, 0.03, h],
        own: [0.68, 0.14, h],
        mate: [0.72, 0.12, o],
      } satisfies Record<string, Lch>
    )[p.scheme]
    const glow = light ? lch(...light) : lch(0.86, 0.15, o + 10)
    const soft = light ? glow : lch(0.9, 0.1, h)
    const pop = lch(0.76, 0.15, o)
    const metal = deep ? lch(0.9, 0.05, h) : lch(0.42, 0.09, h)
    const [d, w, ear, r] = HEADS[p.head]
    const left = 50 - w / 2
    const y = 47
    const both = (f: (x: number) => string) => f(50 - w * 0.2) + f(50 + w * 0.2)
    const line = (s: string, t = 3.8) => ln(s, glow, t)
    const arc = (x: number) => line(`M${x - 5.4} ${y + 2.6}Q${x} ${y - 7} ${x + 5.4} ${y + 2.6}`)
    const block = (x: number) => box(x - 4.4, y - 5, 8.8, 10, 1.8, glow)
    const eyes = {
      blocks: () => both(block),
      bars: () => both((x) => box(x - 2.6, y - 7, 5.2, 14, 2.6, glow)),
      rings: () => both((x) => ci(x, y, 5.4, 'none', `stroke="${glow}" stroke-width="3.2"`)),
      arcs: () => both(arc),
      visor: () =>
        box(left + 6, y - 4, w - 12, 8, 4, glow) +
        box(
          left + 10 + (spot * (w - 29)) / 2,
          y - 4,
          9,
          8,
          0,
          light ? lch(0.97, 0.02, light[2]) : '#ffffff',
        ),
      plus: () => both((x) => line(`M${x - 5} ${y}H${x + 5}M${x} ${y - 5}V${y + 5}`)),
      dots: () =>
        both((x) =>
          [-3, 3].map((q) => ci(x + q, y - 3, 2.2, glow) + ci(x + q, y + 3, 2.2, glow)).join(''),
        ),
      hearts: () =>
        both((x) =>
          path(
            `M${x} ${y + 6}C${x - 10} ${y - 1} ${x - 5} ${y - 8} ${x} ${y - 3}C${x + 5} ${y - 8} ${x + 10} ${y - 1} ${x} ${y + 6}Z`,
            glow,
          ),
        ),
      wink: () => block(50 - w * 0.2) + arc(50 + w * 0.2),
      lines: () => both((x) => line(`M${x - 5} ${y}H${x + 5}`, 4.4)),
      carets: () => both((x) => line(`M${x - 5} ${y + 3}L${x} ${y - 3.6}L${x + 5} ${y + 3}`)),
      // A heart-shaped blink of five pixels: two up, a row of three.
      pixels: () =>
        both(
          (x) =>
            [-5.4, 1.8].map((q) => box(x + q, y - 5.4, 3.6, 3.6, 0, glow)).join('') +
            box(x - 5.4, y - 1.8, 10.8, 3.6, 0, glow) +
            box(x - 1.8, y + 1.8, 3.6, 3.6, 0, glow),
        ),
      scan: () =>
        ln(`M${left + 9} ${y}H${left + w - 9}`, soft, 2.6) +
        ci(left + 13 + (spot * (w - 26)) / 2, y, 5.6, glow),
    }[p.eyes]()
    const mine = (s: string, t = 2.8) => ln(s, soft, t)
    const mouth = {
      none: () => '',
      bars: () =>
        [1, 3, 2, 1].map((t, i) => box(39.5 + i * 6, 60 - t, 3, 4 + 2 * t, 1.5, soft)).join(''),
      wave: () => mine('M39 62H44L47 58L52 66L55 62H61'),
      smile: () => mine('M42 61Q50 68 58 61', 3),
      grid: () => [0, 1, 2, 3].map((i) => box(40 + i * 5.2, 60, 4, 4, 1, soft)).join(''),
      open: () => path('M42 59H58C58 69 42 69 42 59Z', soft),
      line: () => mine('M43 62H57', 3),
      zigzag: () => mine('M40 63L44 60L48 63L52 60L56 63L60 60'),
      cat: () => mine('M43 60Q46.5 65 50 61Q53.5 65 57 60'),
    }[p.mouth]()
    const stem = lch(0.55, 0.13, 145)
    const antenna = {
      none: () => '',
      rod: () => ln('M50 26V7', metal, 3.2) + ci(50, 6, 5, pop),
      twin: () =>
        ln('M36 26L29 9M64 26L71 9', metal, 3.2) + ci(28.6, 8, 4.4, pop) + ci(71.4, 8, 4.4, pop),
      cap: () => path('M36 27V20C36 8 64 8 64 20V27Z', pop),
      dish: () => ln('M50 26V12', metal, 3.2) + path('M36 4C38 14 62 14 64 4Z', pop),
      sprout: () =>
        ln('M50 26V10', stem, 3) +
        path('M50 11C40 12 37 6 37 3C45 2 50 5 50 11Z', lch(0.72, 0.17, 145)) +
        path('M50 11C60 12 63 6 63 3C55 2 50 5 50 11Z', stem),
      fin: () => path('M41 27L50 2L62 27Z', pop),
      coil: () =>
        ln('M50 26V20Q42 17 50 15Q58 13 50 11Q42 9 50 7', metal, 2.8) + ci(50, 5, 3.8, pop),
    }[p.antenna]()
    const sides = (f: (x: number) => string) =>
      f(ear) + `<g transform="translate(100 0) scale(-1 1)">${f(ear)}</g>`
    const ears = {
      none: () => '',
      block: () => sides((x) => box(x - 4, 42, 10, 18, 4, metal)),
      round: () => sides((x) => ci(x + 1, 51, 8, metal) + ci(x + 1, 51, 3.4, pop)),
      bolt: () => sides((x) => ln(`M${x - 2} 51H${x + 8}`, metal, 6)),
      headset: () =>
        sides(
          (x) => box(x - 5, 40, 12, 22, 5, pop) + ln(`M${x} 44C${x - 2} 22 30 9 50 9`, metal, 3.4),
        ),
    }[p.ears]()
    return {
      main: shell,
      body:
        form(
          'M18 108C20 93 32 86 42 84H58C68 86 80 93 82 108Z',
          shell[0] < 0.5 ? [0.5, 0.03, h] : [0.46, 0.08, h],
        ) +
        ci(50, 95, 4, glow) +
        mo.g(
          'mh',
          ears +
            antenna +
            form(d, shell) +
            box(left, 31, w, 42, r, lch(0.2, 0.04, h)) +
            mo.g('me', mo.g('mb', eyes)) +
            mo.g('mm', mouth),
        ),
      css: mo.css(anims),
      picks: { state, ...(mo.on && { motion: 'idle' }) },
    }
  },
})
