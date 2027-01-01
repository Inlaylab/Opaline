import type { Rendered, Style } from '../create.ts'
import { ci, ell, f1, framed, lch, ln, p, pk, shapeOf, SHAPE_NAMES } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'
import { SHAPES } from '../parts/tile.ts'
import type { Rng } from '../prng.ts'

export type ReelEyes =
  'pie' | 'tall' | 'lashes' | 'happy' | 'side' | 'sleepy' | 'shades' | 'spiral' | 'wink'
export type ReelMouth =
  'grin' | 'smile' | 'open' | 'toothy' | 'o' | 'smirk' | 'tongue' | 'buck' | 'kiss' | 'raspberry'
/** `iris` is a film-iris ring around one of seven colours, chosen by the seed. */
export type ReelBackdrop = 'iris' | 'cream' | 'mustard' | 'tomato' | 'pink' | 'sky'
export type ReelBrows = 'none' | 'arch' | 'high'
export type ReelNose = 'none' | 'button' | 'bean'
export type ReelExtra = 'none' | 'cheeks' | 'freckles' | 'moustache'
export type ReelOptions = {
  eyes?: ReelEyes
  mouth?: ReelMouth
  backdrop?: ReelBackdrop
  brows?: ReelBrows
  nose?: ReelNose
  extra?: ReelExtra
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

export const REEL_EYES: readonly ReelEyes[] = [
  'pie',
  'tall',
  'lashes',
  'happy',
  'side',
  'sleepy',
  'shades',
  'spiral',
  'wink',
]
export const REEL_MOUTH: readonly ReelMouth[] = [
  'grin',
  'smile',
  'open',
  'toothy',
  'o',
  'smirk',
  'tongue',
  'buck',
  'kiss',
  'raspberry',
]
export const REEL_BACKDROP: readonly ReelBackdrop[] = [
  'iris',
  'cream',
  'mustard',
  'tomato',
  'pink',
  'sky',
]
export const REEL_BROWS: readonly ReelBrows[] = ['none', 'arch', 'high']
export const REEL_NOSE: readonly ReelNose[] = ['none', 'button', 'bean']
export const REEL_EXTRA: readonly ReelExtra[] = ['none', 'cheeks', 'freckles', 'moustache']

const I = '#1b1816'
const WHITE = '#fffaf0'
const PINK = '#ec7a8c'
/** A seeded pick from `seeded`, but any value in `all` is accepted when asked for. */
const pk2 = <T>(g: Rng, asked: unknown, seeded: readonly T[], all: readonly T[]): T => {
  const drawn = g.pick(seeded)
  return all.includes(asked as T) ? (asked as T) : drawn
}

/** Each colour and two shades of it, so a crowd does not share one face. */
const TILE: Record<string, [number, number, number][]> = {
  cream: [
    [0.95, 0.03, 88],
    [0.93, 0.08, 100],
    [0.87, 0.07, 118],
  ],
  mustard: [
    [0.82, 0.14, 85],
    [0.9, 0.13, 98],
    [0.76, 0.15, 68],
  ],
  tomato: [
    [0.7, 0.15, 35],
    [0.82, 0.1, 48],
    [0.66, 0.18, 20],
  ],
  pink: [
    [0.84, 0.08, 355],
    [0.91, 0.05, 355],
    [0.75, 0.14, 355],
  ],
  sky: [
    [0.84, 0.07, 230],
    [0.91, 0.05, 210],
    [0.73, 0.11, 250],
  ],
  mint: [
    [0.86, 0.09, 160],
    [0.92, 0.07, 145],
    [0.77, 0.11, 175],
  ],
  lilac: [
    [0.82, 0.08, 300],
    [0.9, 0.05, 300],
    [0.73, 0.11, 300],
  ],
}

/** An old cartoon face in black ink with no head drawn, inside a film-iris ring or on a bold tile. */
export const reel: Style<ReelOptions> = {
  name: 'reel',
  defaults: { shape: 'circle' },
  options: {
    eyes: REEL_EYES,
    mouth: REEL_MOUTH,
    backdrop: REEL_BACKDROP,
    brows: REEL_BROWS,
    nose: REEL_NOSE,
    extra: REEL_EXTRA,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('reel')
    const eyes = pk(g, opts.eyes, REEL_EYES)
    const mouth = pk(g, opts.mouth, REEL_MOUTH)
    const backdrop = pk2(
      g,
      opts.backdrop,
      ['iris', 'iris', 'cream', 'mustard', 'tomato', 'pink', 'sky'] as const,
      REEL_BACKDROP,
    )
    const brows = pk2(g, opts.brows, ['none', 'none', 'arch', 'high'] as const, REEL_BROWS)
    const nose = pk2(g, opts.nose, ['none', 'button', 'button', 'bean'] as const, REEL_NOSE)
    const extra = pk2(
      g,
      opts.extra,
      ['none', 'none', 'cheeks', 'freckles', 'moustache'] as const,
      REEL_EXTRA,
    )
    const side = g.pick([1, -1])
    const ey = g.float(38, 41)
    const gap = g.float(9, 11)
    // The ring's own colour, then a shade of it: drawn last, so nothing else in the avatar moves.
    const film = g.pick(Object.keys(TILE))
    const shade = g.pick([0, 0, 1, 2])
    const bg = lch(...TILE[backdrop === 'iris' ? film : backdrop]![shade]!)
    const L = (d: string, w = 2.6) => ln(d, I, w)
    const pieCut = (x: number, y: number, k = 1) =>
      p(
        `M${f1(x + 0.6 * k)} ${f1(y - 2.6 * k)}L${f1(x + 3.4 * k)} ${f1(y - 7.6 * k)}Q${f1(x + 5 * k)} ${f1(y - 5 * k)} ${f1(x + 4.6 * k)} ${f1(y - 2 * k)}Z`,
        WHITE,
      )
    // The iris ring follows the tile's outline; with no tile it is a disc that fits the view.
    const shape = shapeOf(opts.shape, 'circle')
    let s =
      backdrop !== 'iris'
        ? ''
        : shape === 'circle'
          ? ci(50, 50, 50, 'none', `stroke="${I}" stroke-width="10"`) +
            ci(50, 50, 43.5, 'none', `stroke="${I}" stroke-width="1"`)
          : shape === 'none'
            ? ci(50, 50, 47.5, bg, `stroke="${I}" stroke-width="5"`) +
              ci(50, 50, 43.5, 'none', `stroke="${I}" stroke-width="1"`)
            : p(SHAPES[shape], 'none', `stroke="${I}" stroke-width="10"`) +
              p(
                SHAPES[shape],
                'none',
                `stroke="${I}" stroke-width="1.15" transform="translate(50 50) scale(.87) translate(-50 -50)"`,
              )
    for (const sx of [-1, 1]) {
      const x = 50 + sx * gap
      if (eyes === 'pie' || eyes === 'lashes') {
        s += ell(x, ey, 5.2, 9, I) + pieCut(x, ey)
        if (eyes === 'lashes')
          s += L(
            `M${x + sx * 2} ${ey - 8.4}L${x + sx * 4.6} ${ey - 12}M${x + sx * 4.4} ${ey - 6.6}L${x + sx * 7.6} ${ey - 9.4}M${x + sx * 5.4} ${ey - 3.8}L${x + sx * 8.8} ${ey - 5.2}`,
            1.6,
          )
      } else if (eyes === 'happy')
        s += L(`M${x - 5} ${ey + 2}Q${x} ${ey - 8} ${x + 5} ${ey + 2}`, 3)
      else if (eyes === 'shades') {
        // drawn once, below
      } else if (eyes === 'wink' && sx < 0)
        s += L(`M${x - 5} ${ey - 5}L${x + 4} ${ey}L${x - 5} ${ey + 5}`, 3)
      else if (eyes === 'wink') s += ell(x, ey, 5.2, 9, I) + pieCut(x, ey)
      else if (eyes === 'spiral') {
        let d = ''
        for (let i = 0; i <= 26; i++) {
          const t = i / 26
          const a = t * Math.PI * 4 * sx
          const r = 0.6 + 5 * t
          d += (i ? 'L' : 'M') + f1(x + r * Math.cos(a)) + ' ' + f1(ey + r * Math.sin(a) * 1.5)
        }
        s += ell(x, ey, 6, 9.6, WHITE, `stroke="${I}" stroke-width="1.8"`) + L(d, 1.6)
      } else {
        const dx = eyes === 'side' ? 2.2 * side : 0
        const dy = eyes === 'sleepy' ? 3.6 : 3
        s +=
          ell(x, ey, 6, 9.6, WHITE, `stroke="${I}" stroke-width="1.8"`) +
          ell(x + dx, ey + dy, 3.3, 5, I) +
          pieCut(x + dx, ey + dy + 2, 0.6)
        if (eyes === 'sleepy')
          s += p(
            `M${x - 6.9} ${ey - 0.4}C${x - 6.9} ${ey - 13.4} ${x + 6.9} ${ey - 13.4} ${x + 6.9} ${ey - 0.4}Z`,
            I,
          )
      }
    }
    if (eyes === 'shades')
      s +=
        p(
          `M${50 - gap - 8} ${ey - 5}H${50 - 2}V${ey + 1}Q${50 - 3} ${ey + 7} ${50 - gap} ${ey + 7}Q${50 - gap - 8} ${ey + 7} ${50 - gap - 8} ${ey - 1}Z`,
          I,
        ) +
        p(
          `M${50 + 2} ${ey - 5}H${50 + gap + 8}V${ey - 1}Q${50 + gap + 8} ${ey + 7} ${50 + gap} ${ey + 7}Q${50 + 3} ${ey + 7} ${50 + 2} ${ey + 1}Z`,
          I,
        ) +
        L(`M48 ${ey - 3}H52`, 2) +
        ln(
          `M${50 - gap - 4} ${ey - 2.6}L${50 - gap - 1} ${ey - 2.6}M${50 + gap} ${ey - 2.6}L${50 + gap + 3} ${ey - 2.6}`,
          WHITE,
          1.4,
        )
    if (brows === 'arch')
      s += L(
        `M${50 - gap - 5} ${ey - 13}Q${50 - gap} ${ey - 17} ${50 - gap + 5} ${ey - 13.4}M${50 + gap - 5} ${ey - 13.4}Q${50 + gap} ${ey - 17} ${50 + gap + 5} ${ey - 13}`,
        2.4,
      )
    if (brows === 'high')
      s += L(
        `M${50 - gap - 4} ${ey - 17}Q${50 - gap} ${ey - 20} ${50 - gap + 4} ${ey - 17.6}M${50 + gap - 4} ${ey - 17.6}Q${50 + gap} ${ey - 20} ${50 + gap + 4} ${ey - 17}`,
        2.2,
      )
    if (nose === 'button') s += ell(50, 53, 3.8, 2.8, I) + ell(48.8, 52, 1.1, 0.7, WHITE)
    if (nose === 'bean') s += L('M47.6 54Q50 56.4 52.4 54', 2)
    const my = 61
    if (extra === 'cheeks')
      s += ci(31, 56, 4.2, PINK, 'opacity=".6"') + ci(69, 56, 4.2, PINK, 'opacity=".6"')
    if (extra === 'freckles')
      for (const sx of [-1, 1])
        s += [
          [0, 0],
          [2.6, 1.8],
          [-0.4, 3.4],
        ]
          .map(([a, b]) => ci(50 + sx * (19 + a!), 54 + b!, 0.8, I))
          .join('')
    if (extra === 'moustache')
      s += p(
        `M50 ${my - 3.6}Q44 ${my - 6} 39 ${my - 2.6}Q43 ${my - 1.4} 50 ${my - 2}Q57 ${my - 1.4} 61 ${my - 2.6}Q56 ${my - 6} 50 ${my - 3.6}Z`,
        I,
      )
    const dim = (x: number, y: number, sx: number) =>
      L(`M${x} ${y - 2.4}Q${x + sx * 2} ${y} ${x} ${y + 2.4}`, 1.6)
    s += {
      grin:
        p(`M33 ${my - 2}Q50 ${my + 22} 67 ${my - 2}Q50 ${my + 4} 33 ${my - 2}Z`, I) +
        p(
          `M35.6 ${my - 0.8}Q50 ${my + 4.6} 64.4 ${my - 0.8}L63 ${my + 2}Q50 ${my + 7} 37 ${my + 2}Z`,
          WHITE,
        ) +
        p(`M43 ${my + 10}Q50 ${my + 5} 57 ${my + 10}Q50 ${my + 14.4} 43 ${my + 10}Z`, PINK),
      smile: L(`M35 ${my}Q50 ${my + 14} 65 ${my}`, 2.8) + dim(34, my, -1) + dim(66, my, 1),
      open:
        p(`M39 ${my}H61Q61 ${my + 15} 50 ${my + 15}Q39 ${my + 15} 39 ${my}Z`, I) +
        p(`M43.4 ${my + 11}Q50 ${my + 6.6} 56.6 ${my + 11}Q50 ${my + 15.4} 43.4 ${my + 11}Z`, PINK),
      toothy:
        L(`M36 ${my}Q50 ${my + 11} 64 ${my}`, 2.8) +
        p(
          `M45.6 ${my + 4.6}V${my + 9.4}H50V${my + 5.4}ZM50 ${my + 5.4}V${my + 9.4}H54.4V${my + 4.6}Z`,
          WHITE,
          `stroke="${I}" stroke-width="1.4" stroke-linejoin="round"`,
        ),
      o: ell(50, my + 4, 3.8, 4.6, I) + ell(50, my + 5.4, 2, 1.6, PINK),
      smirk: L(`M38 ${my + 4}Q52 ${my + 10} 64 ${my - 1}`, 2.8) + dim(65, my - 1, 1),
      tongue:
        L(`M36 ${my}Q50 ${my + 12} 64 ${my}`, 2.8) +
        p(
          `M45.4 ${my + 5.4}Q45 ${my + 14} 50 ${my + 14}Q55 ${my + 14} 54.6 ${my + 5.4}Z`,
          PINK,
          `stroke="${I}" stroke-width="1.4"`,
        ) +
        ln(`M50 ${my + 7}V${my + 11}`, I, 1.1),
      buck:
        p(
          `M37 ${my}Q50 ${my + 4} 63 ${my}Q61 ${my + 14} 50 ${my + 14}Q39 ${my + 14} 37 ${my}Z`,
          I,
        ) +
        p(
          `M45 ${my + 2.4}H49.4V${my + 8}Q47.2 ${my + 9} 45 ${my + 8}ZM50.6 ${my + 2.4}H55V${my + 8}Q52.8 ${my + 9} 50.6 ${my + 8}Z`,
          WHITE,
        ),
      kiss: L(`M46.4 ${my + 1}Q55 ${my + 2} 50.6 ${my + 5.4}Q55 ${my + 8.8} 46.4 ${my + 9.8}`, 2.6),
      raspberry:
        L(`M38 ${my + 3}Q50 ${my + 1} 62 ${my + 3}`, 2.8) +
        p(
          `M44.6 ${my + 3.6}V${my + 9}A5.4 5.4 0 0 0 55.4 ${my + 9}V${my + 3.6}Z`,
          PINK,
          `stroke="${I}" stroke-width="1.4"`,
        ) +
        ln(`M50 ${my + 5}V${my + 9.6}`, I, 1.1),
    }[mouth]
    return framed(
      id,
      shape,
      bg,
      [],
      s,
      { eyes, mouth, backdrop, brows, nose, extra },
      undefined,
      'circle',
    )
  },
}
