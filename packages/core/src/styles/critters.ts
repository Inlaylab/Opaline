import type { Rendered, Style } from '../create.ts'
import { ALL_EXPRESSIONS, face, JOLLY, type Expression, type Mood } from '../parts/face.ts'
import {
  bbox,
  drawBubbles,
  finishDefs,
  finishOver,
  FINISHES,
  gummyDefs,
  gummyOver,
  gummyShadow,
  outline,
  type Finish,
} from '../parts/finish.ts'
import { natural } from '../parts/eyes.ts'
import { known } from '../parts/known.ts'
import {
  PALETTES,
  pickBase,
  PRESETS,
  type NativePalette,
  type PaletteName,
} from '../parts/palette.ts'
import { backdrop, SHAPES, type Shape } from '../parts/tile.ts'
import { el, num, type Attrs } from '../svg.ts'
import { lch } from './paint.ts'

export type Critter =
  | 'cat'
  | 'sloth'
  | 'dog'
  | 'hamster'
  | 'rabbit'
  | 'ferret'
  | 'fox'
  | 'panda'
  | 'koala'
  | 'penguin'
  | 'deer'
  | 'frog'
  | 'owl'
  | 'chick'
  | 'axolotl'
  | 'lion'
  | 'pig'
  | 'mouse'
  | 'octopus'
  | 'bear'
  | 'tiger'
  | 'hedgehog'
  | 'sheep'
  | 'red panda'
  | 'bee'
  | 'bat'
  | 'whale'
  | 'crab'

export type CrittersOptions = {
  /** The animal. Unset: drawn from the seed. */
  animal?: Critter
  /** `natural` (default): hand-picked animal colours. `palette`: the seed's palette hue. */
  coat?: 'natural' | 'palette'
  /** Used with `coat: 'palette'`. */
  palette?: PaletteName
  face?: boolean
  mood?: Mood
  expression?: Expression
  /** `classic` (default) is the shared set. `natural`: each animal has the iris and pupil it really has. */
  eyes?: 'classic' | 'natural'
  /** Default `soft`: the vinyl light. */
  finish?: Finish
  backdrop?: 'none' | 'tint'
  shape?: Shape
}

type Lch = readonly [number, number, number]
/** Natural coats as OKLCH: fur, then the secondary (ears, patches). Two or three per animal. */
const COATS: Record<Critter, readonly (readonly [Lch, Lch])[]> = {
  cat: [
    [
      [0.8, 0.11, 292],
      [0.7, 0.12, 292],
    ],
    [
      [0.87, 0.09, 60],
      [0.78, 0.11, 50],
    ],
    [
      [0.84, 0.06, 240],
      [0.74, 0.07, 240],
    ],
  ],
  sloth: [
    [
      [0.8, 0.05, 70],
      [0.66, 0.06, 58],
    ],
    [
      [0.83, 0.045, 88],
      [0.7, 0.05, 78],
    ],
  ],
  dog: [
    [
      [0.86, 0.11, 70],
      [0.74, 0.11, 55],
    ],
    [
      [0.78, 0.08, 52],
      [0.64, 0.08, 46],
    ],
    [
      [0.92, 0.04, 80],
      [0.8, 0.07, 62],
    ],
  ],
  hamster: [
    [
      [0.88, 0.09, 65],
      [0.78, 0.11, 55],
    ],
    [
      [0.87, 0.035, 280],
      [0.76, 0.045, 280],
    ],
    [
      [0.9, 0.07, 40],
      [0.8, 0.09, 35],
    ],
  ],
  rabbit: [
    [
      [0.97, 0.012, 330],
      [0.9, 0.04, 330],
    ],
    [
      [0.93, 0.035, 60],
      [0.84, 0.05, 55],
    ],
    [
      [0.89, 0.03, 285],
      [0.8, 0.04, 285],
    ],
  ],
  ferret: [
    [
      [0.84, 0.025, 285],
      [0.6, 0.03, 285],
    ],
    [
      [0.88, 0.045, 62],
      [0.66, 0.05, 55],
    ],
  ],
  fox: [
    [
      [0.8, 0.15, 48],
      [0.62, 0.11, 38],
    ],
    [
      [0.88, 0.09, 75],
      [0.7, 0.09, 58],
    ],
  ],
  panda: [
    [
      [0.98, 0.008, 300],
      [0.46, 0.035, 300],
    ],
    [
      [0.98, 0.01, 60],
      [0.5, 0.035, 40],
    ],
  ],
  koala: [
    [
      [0.85, 0.03, 285],
      [0.76, 0.03, 285],
    ],
    [
      [0.84, 0.028, 245],
      [0.75, 0.028, 245],
    ],
  ],
  penguin: [
    [
      [0.58, 0.08, 262],
      [0.48, 0.07, 262],
    ],
    [
      [0.64, 0.08, 228],
      [0.54, 0.08, 228],
    ],
  ],
  deer: [
    [
      [0.82, 0.09, 64],
      [0.6, 0.07, 48],
    ],
    [
      [0.86, 0.07, 54],
      [0.64, 0.06, 42],
    ],
  ],
  frog: [
    [
      [0.86, 0.13, 140],
      [0.76, 0.13, 145],
    ],
    [
      [0.87, 0.1, 175],
      [0.77, 0.1, 180],
    ],
  ],
  owl: [
    [
      [0.82, 0.07, 62],
      [0.7, 0.08, 52],
    ],
    [
      [0.84, 0.05, 282],
      [0.72, 0.06, 282],
    ],
  ],
  chick: [
    [
      [0.93, 0.12, 96],
      [0.84, 0.14, 75],
    ],
  ],
  axolotl: [
    [
      [0.89, 0.07, 352],
      [0.78, 0.12, 2],
    ],
    [
      [0.89, 0.06, 300],
      [0.78, 0.1, 310],
    ],
  ],
  lion: [
    [
      [0.87, 0.1, 82],
      [0.75, 0.13, 58],
    ],
  ],
  pig: [
    [
      [0.9, 0.055, 10],
      [0.81, 0.085, 10],
    ],
  ],
  mouse: [
    [
      [0.86, 0.015, 270],
      [0.76, 0.02, 270],
    ],
    [
      [0.88, 0.03, 60],
      [0.78, 0.04, 55],
    ],
  ],
  octopus: [
    [
      [0.81, 0.11, 320],
      [0.71, 0.12, 325],
    ],
    [
      [0.82, 0.1, 250],
      [0.72, 0.11, 255],
    ],
    [
      [0.85, 0.1, 30],
      [0.75, 0.12, 30],
    ],
  ],
  bear: [
    [
      [0.74, 0.07, 58],
      [0.6, 0.07, 48],
    ],
    [
      [0.84, 0.08, 72],
      [0.72, 0.09, 60],
    ],
    [
      [0.8, 0.03, 40],
      [0.66, 0.035, 38],
    ],
  ],
  tiger: [
    [
      [0.8, 0.14, 55],
      [0.42, 0.04, 40],
    ],
    [
      [0.95, 0.012, 270],
      [0.46, 0.03, 270],
    ],
  ],
  hedgehog: [
    [
      [0.89, 0.05, 72],
      [0.62, 0.06, 55],
    ],
    [
      [0.87, 0.035, 40],
      [0.56, 0.04, 35],
    ],
  ],
  // The face is the fur; the secondary is the wool, paler than the face.
  sheep: [
    [
      [0.86, 0.045, 60],
      [0.97, 0.015, 90],
    ],
    [
      [0.82, 0.035, 300],
      [0.95, 0.02, 300],
    ],
    [
      [0.7, 0.045, 50],
      [0.95, 0.02, 80],
    ],
  ],
  'red panda': [
    [
      [0.72, 0.13, 45],
      [0.45, 0.06, 35],
    ],
    [
      [0.78, 0.12, 58],
      [0.5, 0.06, 40],
    ],
  ],
  bee: [
    [
      [0.9, 0.14, 92],
      [0.4, 0.03, 280],
    ],
    [
      [0.88, 0.12, 78],
      [0.42, 0.03, 60],
    ],
  ],
  bat: [
    [
      [0.66, 0.07, 300],
      [0.54, 0.07, 300],
    ],
    [
      [0.64, 0.04, 265],
      [0.52, 0.045, 265],
    ],
  ],
  whale: [
    [
      [0.74, 0.1, 245],
      [0.62, 0.1, 245],
    ],
    [
      [0.78, 0.08, 210],
      [0.66, 0.09, 210],
    ],
  ],
  crab: [
    [
      [0.76, 0.14, 30],
      [0.66, 0.15, 28],
    ],
    [
      [0.81, 0.12, 52],
      [0.7, 0.13, 46],
    ],
  ],
}
const NAMES = Object.keys(COATS) as Critter[]
const GIVEN = NAMES.filter((n) => n !== 'pig')
export const CRITTERS = Object.fromEntries(NAMES.map((k) => [k, true])) as Record<Critter, true>
const COAT_KINDS = { natural: true, palette: true }
const NATIVE = Object.keys(PALETTES) as NativePalette[]
const BUN = 'M50 26C76 26 90 42 90 62C90 80 74 88 50 88C26 88 10 80 10 62C10 42 24 26 50 26Z'
const MIRROR = 'translate(100 0) scale(-1 1)'
const rot = (a: number, x: number, y: number) => `rotate(${num(a)} ${num(x)} ${num(y)})`
const P = (d: string, fill: string, x: Attrs = {}) => el('path', { d, fill, ...x })
const S = (d: string, stroke: string, w: number, x: Attrs = {}) =>
  el('path', {
    d,
    fill: 'none',
    stroke,
    'stroke-width': w,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    ...x,
  })
const C = (cx: number, cy: number, r: number, fill: string, x: Attrs = {}) =>
  el('circle', { cx, cy, r, fill, ...x })
const E = (cx: number, cy: number, rx: number, ry: number, fill: string, x: Attrs = {}) =>
  el('ellipse', { cx, cy, rx, ry, fill, ...x })
const mirror = (s: string) => s + el('g', { transform: MIRROR }, s)

/** Soft vinyl-toy animals on a wide bun head, with jolly faces. */
export const critters: Style<CrittersOptions> = {
  name: 'critters',
  defaults: { coat: 'natural', palette: 'vivid', face: true, finish: 'soft', backdrop: 'none' },
  options: {
    animal: NAMES,
    coat: ['natural', 'palette'],
    palette: [...new Set<PaletteName>([...NATIVE, ...PRESETS.scene])].filter((p) => p !== 'gray'),
    face: [true, false],
    // `mood` is left out: it filters `expression`, so it moves that pick by design.
    expression: ALL_EXPRESSIONS,
    eyes: ['classic', 'natural'],
    finish: Object.keys(FINISHES),
    backdrop: ['none', 'tint'],
    shape: Object.keys(SHAPES),
  },
  // A palette coat draws all seven native palettes itself. A natural coat ignores `palette`, so
  // every preset reaches it through the recolor pass.
  native: (o) => (known(COAT_KINDS, o.coat) === 'palette' ? NATIVE : []),
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    const finish = known(FINISHES, opts.finish) ?? 'soft'
    const palette = known(PALETTES, opts.palette) ?? 'vivid'
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('critter')
    // A pig offends in some communities, so no one is given one; `animal: 'pig'` still draws it.
    const first = g.pick(NAMES)
    const drawn = first === 'pig' ? rng.fork('critter-swap').pick(GIVEN) : first
    const coatPick = g.int(0, 2)
    const pc = pickBase(rng, palette)
    const animal = known(CRITTERS, opts.animal) ?? drawn
    const usePalette = known(COAT_KINDS, opts.coat) === 'palette'
    // 2.0 extras on their own fork, so the picks above stay put: a hue nudge, ear size, a marking.
    const v = rng.fork('critter-look')
    const nudge = v.float(-14, 14)
    const earW = v.float(0.9, 1.08)
    const earH = v.float(0.88, 1.08)
    const spot = v.int(0, 4)
    const side = v.next() < 0.5 ? -1 : 1
    const vi = coatPick % COATS[animal].length
    const pl = Math.min(Math.max(pc.l + 0.08, 0.8), 0.9)
    // Pale coats fade on white: pull the light end down and add a little colour. White fur and
    // wool stay white; the rim holds them.
    const deep = ([L, Ch, H]: Lch): Lch => [
      L >= 0.95 ? 0.93 : L > 0.68 ? 0.68 + (L - 0.68) * 0.6 : L,
      Ch * 1.15 + 0.01,
      usePalette ? H : H + nudge,
    ]
    const [fur0, fur1]: readonly [Lch, Lch] = usePalette
      ? [
          [pl, pc.c * 0.8, pc.h],
          [pl - 0.1, pc.c * 0.9, pc.h],
        ]
      : COATS[animal][vi]!
    const [l, c, h] = deep(fur0)
    const [l2, c2, h2] = deep(fur1)
    const cream = lch(0.975, 0.018, h + 20)
    const pink = lch(0.85, 0.08, 8)
    const nose = lch(0.42, 0.04, 30)
    // The nose is part of the face, so `face: false` leaves it out.
    const nub = (y: number, rx: number, ry: number, col: string) =>
      opts.face === false ? '' : E(50, y, rx, ry, col)
    let gn = 0
    let defs = ''
    // A part's own light: bright centre top-left, the colour itself, a softer edge. Flat paints the colour.
    const vinyl = ([L, Ch, H]: Lch) => {
      if (finish === 'flat') return lch(L, Ch, H)
      const k = id('v' + ++gn)
      defs += el(
        'radialGradient',
        { id: k, cx: 0.4, cy: 0.34, r: 0.72 },
        el('stop', { offset: 0, 'stop-color': lch(Math.min(L + 0.07, 0.995), Ch * 0.75, H) }) +
          el('stop', { offset: 0.6, 'stop-color': lch(L, Ch, H) }) +
          el('stop', { offset: 1, 'stop-color': lch(L - 0.06, Ch * 1.05, H) }),
      )
      return `url(#${k})`
    }
    // Markings fade out at their edge instead of sitting on top like stickers.
    const mark = (col: string) => {
      const k = id('m' + ++gn)
      defs += el(
        'radialGradient',
        { id: k },
        el('stop', { offset: 0, 'stop-color': col }) +
          el('stop', { offset: 0.7, 'stop-color': col }) +
          el('stop', { offset: 1, 'stop-color': col, 'stop-opacity': 0 }),
      )
      return `url(#${k})`
    }
    const fur = vinyl([l, c, h])
    const fur2 = vinyl([l2, c2, h2])
    const creamFill = vinyl([0.975, 0.018, h + 20])
    const second = lch(l2, c2, h2)
    const rim = lch(l - 0.3, c * 1.2 + 0.02, h)

    let back = ''
    let front = ''
    let fy = 57
    let head = BUN
    switch (animal) {
      case 'cat':
        back += mirror(
          P('M15 50L20 14Q22 9 27 12L46 30Z', fur) +
            P('M22 40L24 22L36 31Z', pink, { opacity: 0.85 }),
        )
        front += nub(63, 2.4, 1.7, lch(0.74, 0.11, 8))
        break
      case 'sloth':
        front += E(50, 62, 26, 20, mark(lch(0.95, 0.025, 75)))
        front += mirror(E(38.5, 56, 8.5, 6, mark(second), { transform: rot(20, 38.5, 56) }))
        front += nub(64.5, 3, 2.1, nose)
        fy = 58
        break
      case 'dog':
        back += mirror(E(17, 52, 10.5, 19, fur2, { transform: rot(24, 17, 52) }))
        front +=
          P('M50 31Q44 44 45.5 58L54.5 58Q56 44 50 31Z', mark(cream)) +
          P('M16 67Q30 56 50 60Q70 56 84 67Q85 87 50 88Q15 87 16 67Z', creamFill) +
          nub(60, 3.2, 2.3, nose)
        fy = 55
        break
      case 'hamster':
        back += mirror(C(27, 31, 8.5, fur2) + C(27, 31, 4.6, pink))
        head = 'M50 28C72 28 84 40 86 54C93 62 92 84 50 88C8 84 7 62 14 54C16 40 28 28 50 28Z'
        front +=
          P('M11 63Q30 55 50 60Q70 55 89 63Q90 86 50 88Q10 86 11 63Z', creamFill) +
          E(50, 36, 9, 8, mark(second)) +
          nub(61, 2.4, 1.8, lch(0.74, 0.11, 8))
        fy = 56
        break
      case 'rabbit':
        back += mirror(
          E(37, 21, 7.5, 21, fur, { transform: rot(-8, 37, 21) }) +
            E(37, 23, 3.8, 15, pink, { transform: rot(-8, 37, 23) }),
        )
        front += nub(61, 2.4, 1.7, lch(0.74, 0.11, 8))
        break
      case 'ferret':
        back += mirror(
          P('M18 46L22 16Q24 12 28 14L44 30Z', fur) + P('M24 38L26 22L35 29Z', creamFill),
        )
        front +=
          P(
            'M13 57Q26 44 40 50Q50 54 60 50Q74 44 87 57Q78 66 64 61Q50 57 36 61Q22 66 13 57Z',
            mark(second),
            { opacity: 0.7 },
          ) +
          E(50, 70, 13, 9, creamFill) +
          nub(62, 3, 2.2, nose)
        fy = 56
        break
      case 'fox':
        back += mirror(
          P('M13 50L17 8L46 30Z', fur) +
            P('M17 8L15.6 20L25 15Z', fur2) +
            P('M20 40L22 20L36 30Z', creamFill),
        )
        head = 'M50 28C74 28 86 40 88 54L95 65Q80 84 50 87Q20 84 5 65L12 54C14 40 26 28 50 28Z'
        front +=
          P(
            'M7 65Q24 60 36 64Q44 70 50 70Q56 70 64 64Q76 60 93 65Q80 85 50 87Q20 85 7 65Z',
            creamFill,
          ) + nub(62, 2.8, 2, nose)
        fy = 56
        break
      case 'panda':
        back += mirror(C(23, 32, 11, fur2))
        front += mirror(
          E(38, 56, 8.5, 10.5, mark(lch(Math.min(l2 + 0.14, 0.7), c2, h2)), {
            transform: rot(24, 38, 56),
          }),
        )
        front += nub(63, 3, 2.2, nose)
        break
      case 'koala': {
        let tufts = ''
        for (let a = 115; a <= 295; a += 30)
          tufts += C(
            22 + 14.5 * Math.cos((a * Math.PI) / 180),
            40 + 14.5 * Math.sin((a * Math.PI) / 180),
            4.6,
            fur,
          )
        back += mirror(tufts + C(22, 40, 15.5, fur) + C(23, 41, 9, pink))
        front += P(
          'M50 45.5C54.6 45.5 56 49 55.6 53.5C55.2 58 53 59.6 50 59.6C47 59.6 44.8 58 44.4 53.5C44 49 45.4 45.5 50 45.5Z',
          vinyl([0.46, 0.02, h]),
        )
        fy = 50
        break
      }
      case 'penguin':
        front += P(
          'M50 40C42 31 21 34 19 52C17 70 31 85 50 85C69 85 83 70 81 52C79 34 58 31 50 40Z',
          creamFill,
        )
        front += P('M46.6 56.4L53.4 56.4L50 60.8Z', vinyl([0.84, 0.14, 72]), {
          stroke: lch(0.82, 0.14, 72),
          'stroke-width': 1.6,
          'stroke-linejoin': 'round',
        })
        fy = 54
        break
      case 'deer':
        back += mirror(S('M38 30L31 10M32.6 15L23 10M34 20L26.5 18', second, 3.4))
        back += mirror(
          E(16, 43, 12, 6.5, fur, { transform: rot(-24, 16, 43) }) +
            E(17, 43, 7, 3.4, creamFill, { transform: rot(-24, 17, 43) }),
        )
        front +=
          C(40, 36, 2, cream) +
          C(46, 31.5, 1.5, cream) +
          C(58, 34, 2, cream) +
          C(63, 40, 1.5, cream)
        front += E(50, 70, 13, 9, creamFill) + nub(63, 3, 2.2, nose)
        fy = 55
        break
      case 'frog':
        // A wide, flat head with two eye domes on top and a pale chin.
        head = 'M50 36C80 36 94 50 94 66C94 82 76 88 50 88C24 88 6 82 6 66C6 50 20 36 50 36Z'
        back += mirror(C(29, 36, 13, fur) + C(29, 35, 7.5, creamFill))
        front += P('M16 72Q32 66 50 69Q68 66 84 72Q78 86 50 87Q22 86 16 72Z', creamFill)
        front += mirror(
          C(26, 62, 1.4, lch(l2 - 0.12, c2, h2)) + C(22, 58, 1, lch(l2 - 0.12, c2, h2)),
        )
        fy = 60
        break
      case 'owl':
        // A tall egg with ear tufts, a feather V and pale eye discs; the beak sits between eyes and mouth.
        head = 'M50 20C74 20 88 38 88 60C88 80 72 90 50 90C28 90 12 80 12 60C12 38 26 20 50 20Z'
        back += mirror(P('M16 34L20 10L38 24Z', fur2))
        front += P('M30 30Q40 36 50 44Q60 36 70 30Q60 40 50 50Q40 40 30 30Z', mark(second), {
          opacity: 0.6,
        })
        front += mirror(C(38.5, 58, 11, mark(cream)))
        front += P('M47.6 61L52.4 61L50 65.6Z', vinyl([0.84, 0.13, 72]), {
          stroke: lch(0.82, 0.13, 72),
          'stroke-width': 1.4,
          'stroke-linejoin': 'round',
        })
        front += S('M30 78Q35 82 40 78M45 82Q50 86 55 82M60 78Q65 82 70 78', second, 1.6, {
          opacity: 0.6,
        })
        fy = 57
        break
      case 'chick':
        // A round puff with a three-curl tuft and little wings.
        head = 'M50 24C74 24 88 40 88 60C88 80 72 90 50 90C28 90 12 80 12 60C12 40 26 24 50 24Z'
        back += S('M50 26Q44 14 50 10M50 26Q54 14 62 14M50 26Q46 18 40 16', second, 4)
        front += mirror(P('M14 64Q8 72 16 80Q22 76 22 68Z', fur2))
        front += P('M46.4 62L53.6 62L50 67Z', vinyl([0.8, 0.15, 55]), {
          stroke: lch(0.78, 0.15, 55),
          'stroke-width': 1.4,
          'stroke-linejoin': 'round',
        })
        fy = 58
        break
      case 'axolotl':
        // A wide head with three feathery gills on each side.
        head = 'M50 30C78 30 90 44 90 62C90 80 74 88 50 88C26 88 10 80 10 62C10 44 22 30 50 30Z'
        back += mirror(
          E(14, 40, 4, 11, fur2, { transform: rot(-50, 14, 40) }) +
            E(9, 54, 4, 11, fur2, { transform: rot(-80, 9, 54) }) +
            E(12, 68, 4, 10, fur2, { transform: rot(-110, 12, 68) }),
        )
        front += mirror(C(30, 70, 1.4, second))
        fy = 60
        break
      case 'lion': {
        // A ring of mane puffs behind the bun head, round ears and a cream muzzle.
        let mane = ''
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2
          mane += C(50 + 38 * Math.cos(a), 58 + 34 * Math.sin(a), 11, fur2)
        }
        back += mane + mirror(C(27, 32, 7, fur) + C(27, 32, 3.6, pink))
        head = 'M50 28C72 28 84 42 84 60C84 78 70 86 50 86C30 86 16 78 16 60C16 42 28 28 50 28Z'
        front += E(50, 70, 13, 9, creamFill) + nub(63, 3, 2.2, lch(0.5, 0.06, 30))
        fy = 56
        break
      }
      case 'pig':
        // Folded ears and a soft snout between the eyes and the mouth.
        back += mirror(P('M18 46L22 18Q24 14 28 16L44 32Z', fur2))
        front += mirror(P('M22 36L26 24L34 32Z', pink, { opacity: 0.8 }))
        front +=
          E(50, 62, 7, 4.6, vinyl([l2, c2, h2])) +
          C(47.6, 62, 1.2, lch(0.55, 0.08, 10)) +
          C(52.4, 62, 1.2, lch(0.55, 0.08, 10))
        fy = 55
        break
      case 'mouse':
        // Huge round ears on the sides, a tiny pink nose and whiskers.
        back += mirror(C(18, 40, 15, fur2) + C(18, 40, 9.5, pink))
        front += nub(62, 2.2, 1.6, lch(0.74, 0.11, 8))
        front += mirror(S('M30 62L18 60M30 65L19 67', lch(l2 - 0.1, c2, h2), 1, { opacity: 0.6 }))
        fy = 57
        break
      case 'octopus':
        // A tall dome with a scalloped hem of curled tentacles.
        head =
          'M50 16C74 16 86 34 86 56L86 72Q84 82 77 78Q72 88 64 82Q58 92 50 84Q42 92 36 82Q28 88 23 78Q16 82 14 72L14 56C14 34 26 16 50 16Z'
        front += mirror(
          C(30, 40, 3, second, { opacity: 0.55 }) + C(24, 50, 2, second, { opacity: 0.55 }),
        )
        fy = 55
        break
      case 'bear':
        // Round ears with a darker inside and a cream muzzle.
        back += mirror(C(24, 33, 10.5, fur) + C(24, 33, 5.6, fur2))
        front += E(50, 70, 13, 9, creamFill) + nub(63, 3.2, 2.3, nose)
        fy = 55
        break
      case 'tiger': {
        // Round ears, three forehead stripes, cheek stripes and a pale muzzle.
        const ink = lch(l2, c2, h2)
        back += mirror(C(26, 32, 8.5, fur) + C(26, 32, 4.4, creamFill))
        front += S('M50 28.5L50 36M42 30L43.6 36M58 30L56.4 36', ink, 2.6)
        front += mirror(S('M12.5 56L22 58.5M12.5 64L21 64.5M14 71L21 69.5', ink, 2.2))
        front += E(50, 70, 13, 9, creamFill) + nub(63, 3, 2.2, lch(0.62, 0.1, 20))
        fy = 55
        break
      }
      case 'hedgehog': {
        // A spiky crown behind the head and a spiky fringe over the forehead; the face is the fur.
        let d = 'M'
        for (let i = 0; i <= 18; i++) {
          const a = Math.PI * (1.05 + (i / 18) * 0.9)
          const r = i % 2 ? 44 : 33
          d += `${num(50 + r * Math.cos(a))} ${num(62 + r * Math.sin(a) * 0.95)}${i < 18 ? 'L' : 'Z'}`
        }
        back += P(d, fur2, { 'stroke-linejoin': 'round', stroke: second, 'stroke-width': 3 })
        front += P(
          'M15 46Q24 28 50 27Q76 28 85 46L78 42L72 49L64 41L57 49L50 41L43 49L36 41L28 49L22 42Z',
          fur2,
          { stroke: second, 'stroke-width': 2, 'stroke-linejoin': 'round' },
        )
        front += nub(64, 2.6, 2, nose)
        fy = 58
        break
      }
      case 'sheep': {
        // A woolly cap of puffs over the forehead and little ears out to the sides.
        back += mirror(
          E(13, 52, 10, 5, fur, { transform: rot(22, 13, 52) }) +
            E(14, 52.5, 5.6, 2.4, pink, { transform: rot(22, 14, 52.5) }),
        )
        let wool = ''
        for (const [x, y, r] of [
          [22, 40, 8],
          [30, 32, 9],
          [41, 27, 9.5],
          [50, 33, 9],
          [59, 27, 9.5],
          [70, 32, 9],
          [78, 40, 8],
        ] as const)
          wool += C(x, y, r, fur2)
        // The wool is drawn over the head, so it takes the rim too.
        front += el('g', { stroke: rim, 'stroke-width': 3, 'stroke-opacity': 0.4 }, wool) + wool
        front += nub(64, 2.4, 1.7, lch(0.74, 0.11, 8))
        fy = 59
        break
      }
      case 'red panda':
        // White-rimmed ears, pale brows, cheeks and muzzle, and soft tear marks.
        back += mirror(
          P('M12 48L17 17Q19 12 24 14L45 30Z', creamFill) +
            P('M16 44L20 21L39 31Z', fur) +
            P('M20 39L22 26L32 32Z', fur2),
        )
        front +=
          mirror(
            E(20, 64, 9, 7, mark(cream)) +
              E(37, 45, 5, 3, mark(cream)) +
              S('M35.5 65Q33 72 28 77', second, 3, { opacity: 0.55 }),
          ) +
          E(50, 70, 13, 9, creamFill) +
          nub(63, 3, 2.2, nose)
        fy = 55
        break
      case 'bee':
        // Two dark bands across the top, antennae and glassy wings behind.
        back += mirror(
          E(16, 36, 8, 12, lch(0.96, 0.03, 230), { opacity: 0.85, transform: rot(-35, 16, 36) }) +
            S('M43 28Q40 17 33 12', second, 2.4) +
            C(33, 12, 3.6, second),
        )
        front += S('M27 35Q50 25 73 35', second, 5) + S('M17.5 46Q50 33 82.5 46', second, 5)
        fy = 59
        break
      case 'bat':
        // Big ears swept out to the sides and a pale face patch.
        back += mirror(P('M20 44L3 13Q3 7 9 9L42 30Z', fur) + P('M20 38L9 17L33 31Z', fur2))
        front += E(50, 63, 25, 18, mark(lch(Math.min(l + 0.1, 0.88), c * 0.7, h)))
        front += nub(62, 2.4, 1.7, lch(0.74, 0.11, 8))
        fy = 57
        break
      case 'whale': {
        // A wide head with a spout of water on top and a pale grooved belly.
        const water = lch(0.93, 0.05, 230)
        head = 'M50 32C80 32 94 46 94 64C94 82 76 88 50 88C24 88 6 82 6 64C6 46 20 32 50 32Z'
        back +=
          S('M50 32L50 18', water, 3.4) +
          C(42.5, 15, 4.4, water) +
          C(57.5, 15, 4.4, water) +
          C(50, 10.5, 5, water)
        front +=
          P('M10 71Q50 62 90 71Q82 87 50 87.5Q18 87 10 71Z', creamFill) +
          S('M28 77Q50 72 72 77M34 82Q50 78 66 82', second, 1.4, { opacity: 0.5 })
        fy = 59
        break
      }
      case 'crab':
        // A wide shell with two raised claws and a few spots.
        head = 'M50 36C80 36 92 50 92 66C92 82 76 88 50 88C24 88 8 82 8 66C8 50 20 36 50 36Z'
        back += mirror(
          S('M17 58Q8 50 10 36', fur2, 5) +
            P('M5 33Q1 18 11 14Q18 13 19 21L12.5 24.5L20 28Q19 37 11 37Q6 37 5 33Z', fur),
        )
        front += mirror(
          C(30, 45, 2, second, { opacity: 0.6 }) + C(38, 41, 1.4, second, { opacity: 0.6 }),
        )
        fy = 62
        break
    }

    if (back)
      back = el(
        'g',
        { transform: `translate(50 50) scale(${num(earW)} ${num(earH)}) translate(-50 -50)` },
        back,
      )
    // A seeded marking over the animal's own: an eye patch, a pale blaze, spots or cheeks.
    if (!['panda', 'tiger', 'bee', 'penguin'].includes(animal))
      front += [
        () => '',
        // An eye patch with no eye on it reads as a stray glow.
        () =>
          opts.face === false
            ? ''
            : E(50 + side * 10, fy + 1, 8, 7.5, mark(second), { opacity: 0.75 }),
        () => P('M50 29Q44.6 40 46.4 50L53.6 50Q55.4 40 50 29Z', mark(cream)),
        () =>
          C(50 + side * 21, fy - 13, 3.2, second, { opacity: 0.6 }) +
          C(50 + side * 27, fy - 6, 2.2, second, { opacity: 0.6 }) +
          C(50 - side * 22, fy - 15, 2.4, second, { opacity: 0.6 }),
        () => mirror(E(29, fy + 9, 9, 6.5, mark(cream))),
      ][spot]!()
    // Points on the head's outline (not its control points), for the box, shadow, highlight and bubbles.
    const pts = outline(head)
    const box = bbox(pts)
    const shadowId = id('sh')
    defs += el(
      'radialGradient',
      { id: shadowId },
      el('stop', { offset: 0, 'stop-color': lch(0.4, 0.05, h), 'stop-opacity': 0.22 }) +
        el('stop', { offset: 1, 'stop-color': lch(0.4, 0.05, h), 'stop-opacity': 0 }),
    )
    const hlId = id('hl')
    defs += el(
      'radialGradient',
      { id: hlId },
      el('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': 0.8 }) +
        el('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0 }),
    )
    const sx = box.x + box.w * 0.3
    const sy = box.y + box.h * 0.2
    const faceAt = { x: 50, y: fy + 22 * 0.08, r: 22 }
    // The silhouette twice: under a soft darker rim, then clean, so pale coats hold on white.
    const sil = id('sil')
    defs += el('g', { id: sil }, back + P(head, fur))
    let out =
      E(50, 92, 32, 4, `url(#${shadowId})`) +
      el('use', {
        href: '#' + sil,
        stroke: rim,
        'stroke-width': 3.2,
        'stroke-opacity': 0.55,
        'stroke-linejoin': 'round',
      }) +
      el('use', { href: '#' + sil })
    if (finish === 'gummy') {
      const base = { l, c, h }
      defs += gummyDefs(id, lch(Math.min(l + 0.14, 0.97), c * 0.7, h), base)
      out =
        gummyShadow(id, box) +
        out +
        gummyOver(
          id,
          head,
          box,
          pts,
          [50, box.y + box.h / 2],
          drawBubbles(rng.fork('gummy'), pts.length),
          opts.face !== false ? [50, fy, 22] : undefined,
        )
    } else out += finishOver(finish === 'gloss' ? 'gloss' : 'flat', id, head, box)
    if (finish === 'gloss') defs += finishDefs('gloss', id, h)
    out += front
    if (finish !== 'flat')
      out += E(sx, sy, box.w * 0.16, box.h * 0.07, `url(#${hlId})`, { transform: rot(-24, sx, sy) })

    const tile = known(SHAPES, opts.shape)
    if (opts.backdrop === 'tint' || tile)
      out = backdrop(tile, `var(--avatar-bg, ${lch(0.95, 0.03, h)})`) + out
    const picks: Record<string, unknown> = {
      animal,
      coat: usePalette ? 'palette' : 'natural',
      hue: Math.round(h),
    }
    // Which of the animal's natural coats; `coat` stays a value the option takes back.
    if (!usePalette) picks.variant = vi
    if (finish !== 'soft') picks.finish = finish
    if (tile) picks.shape = tile
    if (opts.face !== false) {
      // Jolly unless asked: happy and playful only, blush always on.
      const f = face(
        rng,
        { ...faceAt, hue: h },
        { mood: opts.mood, expression: opts.expression, eyes: opts.eyes, pool: JOLLY, blush: true },
        undefined,
        { own: natural(animal) },
      )
      out += f.svg
      picks.expression = f.expression
      if (f.eyes) picks.eyes = f.eyes
    }
    return { defs, body: out, picks }
  },
}
