import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  subject: [
    'sunflower',
    'poppy',
    'lemon',
    'sea',
    'hills',
    'moon',
    'tulips',
    'bird',
    'cat',
    'boat',
    'tomato',
    'cake',
    'sunrise',
    'forest',
    'bear',
    'fish',
    'daisy',
    'pear',
  ],
  scheme: ['own', 'mate', 'dusk', 'meadow', 'blush', 'ocean', 'linen'],
  texture: ['level', 'sweep', 'swirl', 'weave', 'rain'],
} as const
type Dab = [number, number, number, number]

export type ImpastoOptions = FamilyOptions<typeof PARTS>

/** Impasto: paint laid on so thick that every stroke casts a shadow. */
export const impasto: Style<ImpastoOptions> = /* @__PURE__ */ family({
  name: 'impasto',
  parts: PARTS,
  palettes: PRESETS.characters,
  draw({ g, p, h, o }) {
    const G: Lch = (
      {
        own: [0.76, 0.12, h],
        mate: [0.8, 0.12, o],
        dusk: [0.5, 0.13, 290],
        meadow: [0.8, 0.12, 135],
        blush: [0.84, 0.09, 15],
        ocean: [0.56, 0.11, 232],
        linen: [0.92, 0.035, 82],
      } satisfies Record<string, Lch>
    )[p.scheme]
    const wob = Array.from({ length: 24 }, () => g.next() * 2 - 1)
    const n = (v: number) => Math.round(v * 10) / 10
    /**
     * Strokes of one colour and one brush: the shadow under the paint, the paint, and the ridge the
     * bristles leave along its lit edge. Three paths however many strokes there are.
     */
    const dabs = (q: Dab[], c: Lch, w: number) => {
      const d = q.map(([a, b, x, y]) => `M${n(a)} ${n(b)}L${n(x)} ${n(y)}`).join('')
      return (
        ln(
          d,
          lch(Math.max(0.12, c[0] - 0.17), c[1], c[2] - 10),
          w,
          `transform="translate(${n(w * 0.1)} ${n(w * 0.16)})"`,
        ) +
        ln(d, col(c), w) +
        ln(
          d,
          lch(Math.min(0.99, c[0] + 0.1), c[1] * 0.75, c[2] + 6),
          n(w * 0.17),
          `transform="translate(${n(-w * 0.1)} ${n(-w * 0.24)})"`,
        ) +
        ln(
          d,
          lch(c[0] - 0.07, c[1], c[2] - 6),
          n(w * 0.1),
          `transform="translate(${n(w * 0.05)} ${n(w * 0.14)})"`,
        )
      )
    }
    const petal = (
      cx: number,
      cy: number,
      r0: number,
      r1: number,
      count: number,
      turn = 0,
    ): Dab[] =>
      Array.from({ length: count }, (_, i) => {
        const a = ((turn + (i * 360) / count) * Math.PI) / 180
        return [
          cx + r0 * Math.cos(a),
          cy + r0 * Math.sin(a),
          cx + r1 * Math.cos(a),
          cy + r1 * Math.sin(a),
        ]
      })
    /** Rows of short strokes filling an ellipse: how a knife lays in a solid. */
    const mass = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      step: number,
      tilt = 0,
    ): Dab[] => {
      const out: Dab[] = []
      for (let y = -ry + step / 2; y < ry; y += step) {
        const half = rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2)) - step * 0.35
        if (half > 1) out.push([cx - half, cy + y + tilt, cx + half, cy + y - tilt])
      }
      return out
    }
    const shade = (c: Lch, l: number, t = 0): Lch => [c[0] + l, c[1], c[2] + t]
    const rows = [6, 20, 34, 48, 62, 76, 90]
    const ground = {
      level: rows.map((y, i): Dab => [-4, y + wob[i]! * 2, 104, y + wob[i + 7]! * 4]),
      sweep: rows
        .map((y, i): Dab => [-10, y + 26 + wob[i]! * 2, 110, y - 24])
        .concat([
          [-10, 130, 110, 80],
          [-10, 144, 110, 94],
          [-10, 8, 60, -24],
        ]),
      swirl: [],
      weave: rows.flatMap((y, i): Dab[] =>
        [0, 1, 2, 3].map((x): Dab =>
          (x + i) % 2
            ? [x * 28 - 2, y - 4, x * 28 + 16, y + 4]
            : [x * 28 - 2, y + 4, x * 28 + 16, y - 4],
        ),
      ),
      rain: [2, 16, 30, 44, 58, 72, 86, 100].map((x, i): Dab => [
        x + wob[i]! * 2,
        -4,
        x - wob[i + 8]! * 3,
        104,
      ]),
    }[p.texture]
    const swirl =
      p.texture === 'swirl'
        ? [66, 53, 40, 27]
            .map(
              (r, i) =>
                `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${col(shade(G, i % 2 ? 0.05 : -0.02, i * 4))}" stroke-width="13.4"/><circle cx="50" cy="50" r="${r + 3.4}" fill="none" stroke="${lch(Math.min(0.99, G[0] + 0.12), G[1] * 0.7, G[2])}" stroke-width="1.8" stroke-dasharray="40 14"/><circle cx="50" cy="50" r="${r - 5.6}" fill="none" stroke="${lch(G[0] - 0.13, G[1], G[2])}" stroke-width="1.4"/>`,
            )
            .join('')
        : ''
    const even = ground.filter((_, i) => i % 2 === 0)
    const odd = ground.filter((_, i) => i % 2)
    const bg =
      path('M-4 -4H104V104H-4Z', col(G)) +
      swirl +
      (ground.length
        ? dabs(even, G, 14.6) + dabs(odd, shade(G, G[0] > 0.85 ? -0.04 : 0.05, 8), 14.6)
        : '')
    const green: Lch = [0.58, 0.14, 142]
    const gold: Lch = [0.84, 0.16, 86]
    const red: Lch = [0.61, 0.21, 27]
    const white: Lch = [0.97, 0.02, 90]
    const brown: Lch = [0.42, 0.08, 50]
    const own: Lch = G[2] === h && p.scheme === 'own' ? [0.66, 0.17, o] : [0.68, 0.17, h]
    const stem = (x: number, y: number) =>
      dabs([[x, y, x + 2, 106]], green, 6) +
      dabs(
        [
          [x - 2, y + 24, x - 15, y + 13],
          [x + 4, y + 30, x + 17, y + 20],
        ],
        shade(green, 0.08),
        7.6,
      )
    // The painting, then where an animal's eyes go. Nothing else here has a face.
    type Obj = [string, ...(readonly [number, number])[]]
    const [art, ...eyes] = (
      {
        sunflower: () => [
          stem(50, 62) +
            dabs(petal(50, 46, 20, 35, 13, 8), shade(gold, -0.08, -14), 10) +
            dabs(petal(50, 46, 18, 31, 13, 22), gold, 9.4) +
            dabs(mass(50, 46, 20, 19, 6.4), brown, 7.4),
        ],
        poppy: () => [
          stem(50, 64) +
            dabs(
              [
                [24, 40, 42, 26],
                [58, 26, 76, 40],
                [26, 54, 40, 64],
                [74, 54, 60, 64],
              ],
              shade(red, -0.07, -6),
              24,
            ) +
            dabs(
              [
                [34, 36, 66, 36],
                [34, 56, 66, 56],
              ],
              red,
              24,
            ),
        ],
        lemon: () => [
          dabs([[74, 42, 82, 34]], green, 9) +
            dabs(
              [
                [16, 62, 26, 58],
                [78, 48, 86, 44],
              ],
              shade(gold, -0.06),
              11,
            ) +
            dabs(mass(51, 53, 33, 25, 7.8, 3), [0.89, 0.16, 98], 9.4),
        ],
        sea: () => [
          dabs(
            [
              [62, 24, 76, 24],
              [60, 31, 78, 31],
            ],
            gold,
            9,
          ) +
            dabs([[-4, 52, 104, 50]], [0.72, 0.1, 215], 13) +
            dabs(
              [
                [-4, 64, 40, 62],
                [52, 65, 104, 62],
              ],
              [0.56, 0.13, 235],
              14,
            ) +
            dabs(
              [
                [-4, 78, 104, 76],
                [-4, 94, 104, 94],
              ],
              [0.46, 0.13, 250],
              15,
            ) +
            dabs(
              [
                [8, 56, 22, 55],
                [70, 70, 88, 69],
                [20, 72, 38, 71],
                [10, 88, 26, 87],
                [72, 87, 88, 86],
              ],
              white,
              4.6,
            ),
        ],
        hills: () => [
          dabs(
            [
              [66, 20, 78, 20],
              [66, 27, 78, 27],
            ],
            gold,
            9,
          ) +
            dabs(
              [
                [-4, 62, 30, 44],
                [30, 44, 64, 60],
              ],
              [0.6, 0.1, 185],
              17,
            ) +
            dabs(
              [
                [34, 74, 74, 50],
                [74, 50, 108, 68],
              ],
              [0.7, 0.14, 130],
              19,
            ) +
            dabs(
              [
                [-6, 78, 46, 72],
                [46, 72, 106, 84],
                [-4, 96, 104, 98],
              ],
              green,
              20,
            ),
        ],
        moon: () => [
          dabs(
            [
              [14, 24, 17, 24],
              [82, 20, 85, 20],
              [86, 70, 88, 70],
              [12, 72, 15, 72],
            ],
            white,
            5,
          ) +
            dabs(mass(50, 50, 31, 31, 7.8, 2), [0.94, 0.08, 95], 9.4) +
            dabs(
              [
                [32, 36, 38, 34],
                [62, 70, 70, 68],
              ],
              [0.84, 0.1, 85],
              8,
            ),
        ],
        tulips: () => [
          dabs(
            [
              [24, 56, 30, 106],
              [50, 60, 50, 106],
              [76, 54, 70, 106],
            ],
            green,
            5.4,
          ) +
            dabs(
              [
                [38, 74, 32, 104],
                [62, 76, 66, 104],
              ],
              shade(green, 0.08),
              8,
            ) +
            dabs(
              [
                [16, 34, 20, 50],
                [32, 34, 28, 50],
                [24, 32, 24, 52],
              ],
              shade(own, 0.09, 10),
              10,
            ) +
            dabs(
              [
                [68, 32, 72, 48],
                [84, 32, 80, 48],
                [76, 30, 76, 50],
              ],
              gold,
              10,
            ) +
            dabs(
              [
                [36, 32, 40, 58],
                [64, 32, 60, 58],
                [50, 28, 50, 62],
              ],
              own,
              15,
            ),
        ],
        bird: () => [
          dabs([[4, 84, 96, 78]], brown, 7) +
            dabs([[24, 42, 14, 45]], gold, 7) +
            dabs([[66, 62, 88, 58]], shade(own, -0.1), 11) +
            dabs(mass(48, 58, 24, 19, 7, -2), own, 8.6) +
            dabs(mass(40, 38, 15, 14, 6.4), shade(own, 0.05), 7.6) +
            dabs(
              [
                [48, 56, 64, 60],
                [50, 64, 62, 66],
              ],
              shade(own, -0.1, 10),
              7,
            ),
          [36, 37],
        ],
        cat: () => [
          dabs(
            [
              [30, 40, 27, 20],
              [36, 34, 30, 22],
              [70, 40, 73, 20],
              [64, 34, 70, 22],
            ],
            shade(own, -0.06),
            9,
          ) +
            dabs(
              [
                [34, 84, 66, 84],
                [28, 96, 72, 96],
              ],
              shade(own, -0.08),
              14,
            ) +
            dabs(mass(50, 52, 29, 24, 7.6), own, 9.4) +
            dabs(
              [
                [50, 30, 50, 37],
                [41, 32, 42, 38],
                [59, 32, 58, 38],
              ],
              shade(own, -0.17),
              4,
            ) +
            dabs([[48, 59, 52, 59]], [0.74, 0.14, 10], 5),
          [39, 49],
          [61, 49],
        ],
        boat: () => [
          dabs(
            [
              [-4, 80, 104, 79],
              [-4, 94, 104, 94],
            ],
            [0.55, 0.13, 238],
            15,
          ) +
            dabs([[50, 20, 50, 62]], brown, 3.4) +
            dabs(
              [
                [56, 30, 56, 54],
                [63, 38, 63, 54],
                [70, 46, 70, 54],
              ],
              white,
              8,
            ) +
            dabs(
              [
                [43, 32, 43, 54],
                [36, 42, 36, 54],
              ],
              own,
              8,
            ) +
            dabs(
              [
                [24, 66, 78, 66],
                [30, 73, 72, 73],
              ],
              red,
              9,
            ),
        ],
        tomato: () => [
          dabs(mass(50, 55, 33, 29, 7.8), red, 9.6) +
            dabs(
              [
                [50, 30, 34, 24],
                [50, 30, 66, 24],
                [50, 30, 38, 38],
                [50, 30, 62, 38],
                [50, 30, 50, 17],
              ],
              green,
              6.4,
            ),
        ],
        cake: () => [
          dabs([[14, 88, 86, 88]], white, 7) +
            dabs(
              [
                [26, 60, 74, 60],
                [26, 78, 74, 78],
              ],
              [0.82, 0.1, 70],
              10,
            ) +
            dabs([[24, 69, 76, 69]], own, 8) +
            dabs(
              [
                [24, 48, 76, 48],
                [30, 54, 30, 60],
                [46, 54, 46, 63],
                [62, 54, 62, 59],
                [74, 52, 74, 62],
              ],
              white,
              9.4,
            ) +
            dabs(
              [
                [47, 32, 53, 32],
                [46, 37, 54, 37],
              ],
              red,
              9,
            ),
        ],
        sunrise: () => [
          dabs(petal(50, 64, 36, 56, 15, 4), shade(gold, 0.04, 10), 6) +
            dabs(mass(50, 62, 29, 29, 7.6), [0.77, 0.18, 55], 9.2) +
            dabs(
              [
                [-4, 82, 104, 80],
                [-4, 96, 104, 96],
              ],
              [0.52, 0.12, 250],
              15,
            ),
        ],
        forest: () => [
          dabs(
            [
              [18, 90, 18, 74],
              [82, 90, 82, 74],
              [50, 98, 50, 82],
            ],
            brown,
            6,
          ) +
            dabs(
              [
                [10, 72, 26, 72],
                [12, 61, 24, 61],
                [15, 50, 21, 50],
                [74, 72, 90, 72],
                [76, 61, 88, 61],
                [79, 50, 85, 50],
              ],
              [0.5, 0.11, 165],
              11.4,
            ) +
            dabs(
              [
                [28, 78, 72, 78],
                [32, 66, 68, 66],
                [36, 54, 64, 54],
                [41, 42, 59, 42],
                [46, 30, 54, 30],
                [50, 20, 50, 21],
              ],
              green,
              12.6,
            ),
        ],
        bear: () => [
          dabs(mass(27, 30, 11, 10, 6), shade(own, -0.06), 7.4) +
            dabs(mass(73, 30, 11, 10, 6), shade(own, -0.06), 7.4) +
            dabs(
              [
                [30, 88, 70, 88],
                [24, 99, 76, 99],
              ],
              shade(own, -0.08),
              14,
            ) +
            dabs(mass(50, 52, 31, 27, 7.8), own, 9.6) +
            dabs(mass(50, 63, 13, 9, 5.6), white, 6.6) +
            dabs([[47, 59, 53, 59]], brown, 6),
          [38, 46],
          [62, 46],
        ],
        fish: () => [
          dabs(
            [
              [76, 50, 92, 36],
              [76, 54, 92, 68],
            ],
            shade(own, -0.1),
            12,
          ) +
            dabs(mass(46, 52, 34, 23, 7.4), own, 9.2) +
            dabs(
              [
                [56, 40, 60, 50],
                [60, 50, 56, 64],
                [68, 44, 70, 52],
                [70, 52, 67, 60],
              ],
              white,
              4.6,
            ),
          [26, 48],
        ],
        daisy: () => [
          stem(50, 62) +
            dabs(petal(50, 46, 16, 32, 11, 4), white, 13) +
            dabs(mass(50, 46, 17, 17, 6.4), gold, 7.6),
        ],
        pear: () => [
          dabs([[50, 26, 54, 12]], brown, 5) +
            dabs([[58, 22, 72, 16]], green, 8.6) +
            dabs(mass(50, 40, 16, 17, 7), [0.86, 0.15, 112], 9) +
            dabs(mass(50, 65, 28, 24, 7.6), [0.82, 0.16, 115], 9.4),
        ],
      } satisfies Record<(typeof PARTS.subject)[number], () => Obj>
    )[p.subject]()
    // One loaded dab an eye, with a fleck of white lifted off the knife.
    const gaze = eyes
      .map(
        ([x, y]) =>
          dabs([[x, y - 1.4, x + 0.4, y + 1.4]], [0.22, 0.04, 40], 6.6) +
          ci(x - 1.3, y - 2, 1.3, '#fffaf0'),
      )
      .join('')
    return { body: bg + art + gaze }
  },
})
