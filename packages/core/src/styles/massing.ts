import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import {
  add,
  around,
  ball,
  face,
  hoop,
  look,
  rim,
  skin,
  tube,
  turned,
  trail,
  wrap,
  type Part,
  type Pen,
  type V3,
} from '../parts/solid.ts'

const TAU = Math.PI * 2
const { sin, cos, PI } = Math
const seq = (n: number) => Array.from({ length: n }, (_, i) => i)
/** A floor plan at height `z`: `n` points, `r(angle)` from the centre. */
const plan = (
  z: number,
  n: number,
  r: (a: number) => number,
  turn = 0,
  x = 0,
  y = 0,
  q = 1,
): V3[] =>
  seq(n).map((i) => {
    const a = (i / n) * TAU
    return [x + cos(a + turn) * r(a), y + sin(a + turn) * r(a) * q, z]
  })
/** Floors between outlines, glass and slab by turns, closed by a roof. */
const floors = (rims: readonly V3[][], top = 2): Part[] => [
  ...rims.slice(1).map((hi, i): Part => ({
    t: 'prism',
    lo: rims[i]!,
    hi,
    k: i % 2 ? 0 : 1,
    facet: hi.length < 11,
  })),
  face(rims[rims.length - 1]!, top, undefined, 0.5),
]
const pole = (x: number, y: number, z: number, h: number, w = 1.6, k = 0) =>
  tube(
    [
      [x, y, z],
      [x, y, z + h],
    ],
    w,
    k,
  )

/** Colour slots: 0 structure, 1 glass, 2 accent, 3 planting. */
const FORMS = {
  // A square plan that turns a quarter on its way up.
  twist: () => floors(seq(15).map((i) => plan(i * 6, 4, () => 19 - i * 0.35, 0.3 + i * 0.13))),
  // Nested sails, each a fan of panels round one foot.
  shells: () => [
    ...[
      [-34, 30, 24],
      [-13, 44, 31],
      [12, 58, 38],
      [32, 27, 23],
    ].flatMap(([x, h, l], n) => {
      const d = n === 3 ? -1 : 1
      // The back of each sail climbs from the ground and ends in a point over its open mouth.
      const ridge = seq(6).map((i): V3 => [
        x! + d * l! * (1.25 * (1 - cos(i * 0.3)) - 0.62),
        0,
        4 + h! * sin(i * 0.314),
      ])
      const foot = (s: number): V3 => [x! + d * l! * 0.12, s * l! * 0.58, 4]
      return [-1, 1]
        .flatMap((s) => seq(5).map((i) => face([foot(s), ridge[i]!, ridge[i + 1]!], i % 2 ? 1 : 0)))
        .concat(face([foot(-1), foot(1), ridge[5]!], 2, undefined, -3))
    }),
    turned(0, 4, 54, 52, 2, { q: 0.55 }),
  ],
  // A rounded tower wrapped in diamonds.
  diagrid: () => {
    const R = (t: number) =>
      21 *
      Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, t - 0.32) / 0.69, 2.3))) *
      (0.84 + 0.16 * Math.min(1, t * 3))
    const at = (i: number, j: number): V3 => [
      cos(((j + (i % 2) / 2) / 10) * TAU) * R(i / 10),
      sin(((j + (i % 2) / 2) / 10) * TAU) * R(i / 10),
      i * 8.6,
    ]
    return [
      ...seq(9).flatMap((i) =>
        seq(10).map((j): Part => ({
          t: 'face',
          at: [
            at(i, j),
            at(i + 1, j + (i % 2 ? 0 : -1) + (i % 2)),
            at(i + 2, j),
            at(i + 1, j + (i % 2 ? 1 : 0) - (i % 2 ? 1 : 1) + (i % 2 ? 0 : 0)),
          ],
          k: (i + j) % 3 ? 1 : 0,
          one: false,
        })),
      ),
    ]
  },
  // Triangles all the way over.
  geodesic: () => {
    const rings = [
      [10, 0],
      [10, 0.5],
      [10, 0],
      [5, 0.5],
    ] as const
    const q = rings.map(([n, o], i) =>
      seq(n).map((j): V3 => [
        cos(((j + o) / n) * TAU) * 40 * cos(i * 0.36),
        sin(((j + o) / n) * TAU) * 40 * cos(i * 0.36),
        4 + 40 * sin(i * 0.36),
      ]),
    )
    const top: V3 = [0, 0, 44]
    const out: Part[] = []
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 10; j++) {
        const [a, b] = [q[i]!, q[i + 1]!]
        const s = i ? 1 : 0
        out.push(
          {
            t: 'face',
            at: [a[j]!, a[(j + 1) % 10]!, b[(j + s) % 10]!],
            k: j % 3 ? 1 : 0,
            one: true,
          },
          {
            t: 'face',
            at: [a[(j + 1) % 10]!, b[(j + 1) % 10]!, b[j]!].map((v, m) =>
              s ? [a[j]!, b[j + 1 > 9 ? 0 : j + 1]!, b[j]!][m]! : v,
            ),
            k: 0,
            one: true,
          },
        )
      }
    for (let j = 0; j < 5; j++) {
      const a = q[2]!
      const c = q[3]!
      out.push(
        { t: 'face', at: [a[j * 2]!, a[j * 2 + 1]!, c[j]!], k: 1, one: true },
        { t: 'face', at: [a[j * 2 + 1]!, a[(j * 2 + 2) % 10]!, c[(j + 1) % 5]!], k: 0, one: true },
        { t: 'face', at: [a[j * 2 + 1]!, c[(j + 1) % 5]!, c[j]!], k: 2, one: true },
        { t: 'face', at: [c[j]!, c[(j + 1) % 5]!, top], k: 1, one: true },
      )
    }
    return [...out, turned(0, 4, 42, 42, 2)]
  },
  // Petals that open round a hall.
  lotus: () => [
    ...[
      [8, 1, 42, 0, 0],
      [8, 0.72, 50, 0.39, 2],
    ].flatMap(([n, k, h, o, c0]) =>
      around(
        n!,
        (c, s) => {
          const at = (d: number, w: number, z: number): V3 => [
            (c * d - s * w) * k!,
            (s * d + c * w) * k!,
            z * h!,
          ]
          const side = (v: number) => [
            at(13, 0, 0.06),
            at(28, v * 12, 0.34),
            at(35, v * 12.4, 0.66),
            at(35, 0, 1),
            at(37, 0, 0.5),
          ]
          return [face(side(1), c0!), face(side(-1).reverse(), c0! ? 2 : 1)]
        },
        o,
      ),
    ),
    turned(0, 4, 26, 24, 1),
  ],
  // An open bowl of seats round a pitch.
  arena: () => {
    const at = (z: number, r: number) => plan(z, 20, (a) => r + 2 * cos(a * 4), 0, 0, 0, 0.72)
    const wave = (r: number) =>
      at(0, r).map((v, i): V3 => [v[0], v[1], 24 + 5 * cos((i / 20) * TAU * 2)])
    return [
      { ...face(at(1, 24), 3), b: -60 } as Part,
      ...skin([at(0, 38), wave(50)], (_, j) => (j % 2 ? 1 : 0)),
      ...skin([wave(50), wave(41)], () => 0, { both: true }),
      ...skin([wave(41), at(9, 31), at(1, 24)], (i, j) => (i ? 0 : j % 5 ? 2 : 0)),
    ]
  },
  // A ramp that widens as it climbs.
  ramp: () => [
    ...seq(5).flatMap((i) => [
      turned(i * 11, 7.6, 20 + i * 4.6, 23.4 + i * 4.6, i === 4 ? 2 : 0, { x: i * 0.9, n: 20 }),
      turned(i * 11 + 7.6, 3.4, 19 + i * 4.6, 19 + i * 4.6, 1, { x: i * 0.9, n: 18 }),
    ]),
    turned(55, 5, 14, 12, 1, { n: 12 }),
  ],
  // Concrete trees that grow together into a roof.
  canopy: () =>
    [
      [0, 0, 42],
      [30, 6, 34],
      [-28, 10, 37],
      [10, -29, 30],
      [-17, -24, 25],
      [12, 31, 47],
    ].flatMap(([x, y, h]) => [
      turned(0, h! - 12, 3.4, 2.6, 0, { x, y, n: 8 }),
      turned(h! - 12, 12, 2.6, 19, 1, { x, y, n: 6, turn: 0.3 }),
      turned(h!, 2.6, 19, 19, h! > 40 ? 2 : 0, { x, y, n: 6, turn: 0.3 }),
    ]),
  // Cloth pulled up on masts.
  tents: () =>
    [
      [-25, 4, 42],
      [6, 14, 56],
      [28, -8, 38],
      [0, -20, 32],
    ].flatMap(([x, y, h]) => {
      const r = (t: number, lobes: number) =>
        plan(
          h! * t + (t ? 0 : 3),
          8,
          (a) => (t ? 25 * Math.pow(1 - t, 1.9) + 1 : 25 + lobes * cos(a * 4)),
          0,
          x,
          y,
        )
      return [
        ...skin([r(0, 3), r(0.28, 0), r(0.62, 0), r(0.94, 0)], (_, j) => (j % 2 ? 2 : 0)),
        pole(x!, y!, h! * 0.94, 9, 1.8, 1),
      ]
    }),
  // A waisted tower that is nothing but straight rods.
  lattice: () => {
    const at = (z: number, a: number, r: number): V3 => [cos(a) * r, sin(a) * r, z]
    return [
      ...seq(12).flatMap((i) =>
        [1, -1]
          .map((s) => {
            const a = (i / 12) * TAU
            const [lo, hi] = [at(0, a, 26), at(76, a + s * 2, 21)]
            const m = add(lo, add(hi, lo, -1), 0.5)
            return [tube([lo, m], 2, s > 0 ? 0 : 2), tube([m, hi], 2, s > 0 ? 0 : 2)]
          })
          .flat(),
      ),
      turned(0, 70, 6, 6, 1),
      ...hoop([0, 0, 76], 21, 3.4, 0),
      turned(70, 9, 15, 19, 1),
      turned(79, 3, 20, 20, 2),
      pole(0, 0, 82, 14),
    ]
  },
  // Three splinters of glass that never quite meet.
  shard: () => [
    ...[
      [[20, -14], [4, 15], [-6, -12], 92, 2, -2],
      [[-20, -10], [-3, 18], [-2, -18], 72, -5, 0],
      [[22, 8], [-10, 20], [6, -8], 54, 6, 10],
    ].map(([a, b, c, h, x, y], i): Part => {
      const t = [a, b, c] as [number, number][]
      const lo = t
        .map(([X, Y]): V3 => [X, Y, 0])
        .sort(
          (u, v) =>
            Math.atan2(u[1] - (y as number), u[0] - (x as number)) -
            Math.atan2(v[1] - (y as number), v[0] - (x as number)),
        )
      return {
        t: 'prism',
        lo,
        hi: lo.map((v, m): V3 => [
          (x as number) + (v[0] - (x as number)) * 0.1,
          (y as number) + (v[1] - (y as number)) * 0.1,
          (h as number) - m * 5,
        ]),
        k: [1, 0, 2][i]!,
        facet: true,
      }
    }),
  ],
  // A building that is a hole in the sky.
  ring: () => {
    const at = (i: number) => {
      const a = (i / 24) * TAU
      const [c, s] = [sin(a), -cos(a)]
      return (
        [
          [30, -9],
          [44, -11],
          [44, 11],
          [30, 9],
        ] as const
      ).map(([r, y]): V3 => [c * r, y, 45 + s * r])
    }
    return skin(
      seq(25).map((i) => at(i % 24)),
      (i, j) => (j === 1 ? 0 : j === 3 ? 2 : i % 2 ? 1 : 0),
    )
  },
  // One long roof that rolls like water.
  swell: () => {
    const z = (x: number, y: number) => 20 + 9 * sin(x / 11 + 0.6) + 5 * sin(y / 12 + x / 30)
    const row = (y: number, x0 = -48) => seq(13).map((i): V3 => [x0 + i * 8, y, z(x0 + i * 8, y)])
    return [
      ...skin(
        [-27, -9, 9, 27].map((y) => row(y)),
        (i) => (i === 1 ? 2 : 0),
        { open: true, both: true },
      ),
      ...[-20, 20].flatMap((y) =>
        seq(11).map((i) => {
          const [a, b] = [-40 + i * 7.6, -32.4 + i * 7.6]
          return face(
            [
              [a, y, 0],
              [b, y, 0],
              [b, y, z(b, y) - 1],
              [a, y, z(a, y) - 1],
            ],
            1,
            undefined,
            -4,
          )
        }),
      ),
    ]
  },
  // A hall folded from one sheet of paper.
  pleats: () =>
    seq(6).flatMap((i) => {
      const [a, m, b] = [-45 + i * 15, -37.5 + i * 15, -30 + i * 15]
      const h = [34, 46, 58, 52, 40, 30][i]!
      const top = (x: number, z: number): V3[] => [
        [x, -24, 0],
        [x, -15, z],
        [x, 15, z * 0.8],
        [x, 24, 0],
      ]
      return [
        ...skin([top(a!, h * 0.62), top(m!, h)], () => 0, { open: true, both: true }),
        ...skin([top(m!, h), top(b!, h * 0.62)], () => 2, { open: true, both: true }),
      ]
    }),
  // Glasshouses, side by side.
  vaults: () =>
    [
      [-29, 17, 30, 2],
      [3, 20, 40, 2],
      [33, 14, 24, 2],
    ].flatMap(([x, r, l]) => {
      const at = (y: number) =>
        seq(7).map((i): V3 => [x! - cos((i / 6) * PI) * r!, y, 3 + sin((i / 6) * PI) * r! * 1.25])
      const end = (y: number) => [
        ...seq(6).map((i) => face([[x!, y, 3], at(y)[i]!, at(y)[i + 1]!], i % 2 ? 1 : 2)),
      ]
      return [
        ...skin([at(-l!), at(-l! / 3), at(l! / 3), at(l!)], (i, j) => ((i + j) % 2 ? 1 : 0), {
          open: true,
          both: true,
        }),
        ...end(-l!),
        ...end(l!),
      ]
    }),
  // A hillside of gardens.
  terraces: () =>
    seq(7).flatMap((i) => [
      turned(i * 8, 5.4, 46 - i * 6, 46 - i * 6, i % 2 ? 0 : 1, {
        x: i * 2.4 - 7,
        y: i * 1.6,
        q: 0.8,
      }),
      turned(i * 8 + 5.4, 2.6, 47 - i * 6, 46.4 - i * 6, 3, { x: i * 2.4 - 7, y: i * 1.6, q: 0.8 }),
    ]),
  // Cells that stack like a honeycomb.
  hive: () =>
    [
      [0, 0, 62],
      [1, 0, 44],
      [0, 1, 78],
      [-1, 1, 52],
      [-1, 0, 30],
      [0, -1, 36],
      [1, -1, 20],
      [1, 1, 58],
      [2, -1, 32],
    ].flatMap(([a, b, h]) => {
      const o = { x: a! * 19.4 + b! * 9.7 - 8, y: b! * 16.8, n: 6, turn: PI / 6 }
      return [
        turned(0, h! * 0.55, 10.6, 10.6, 1, o),
        turned(h! * 0.55, h! * 0.45, 10.6, 10.6, 0, o),
        turned(h!, 1.6, 9, 9, h! % 3 ? 3 : 2, o),
      ]
    }),
  // One surface with one side.
  ribbon: () => {
    const at = (i: number): V3[] => {
      const a = (i / 30) * TAU
      return [-1, 1].map((s) => {
        const r = 36 + s * 11 * cos(a / 2)
        return [cos(a) * r, sin(a) * r, 17 + 9 * sin(a * 2) + s * 11 * sin(a / 2)]
      })
    }
    return [
      ...skin(seq(31).map(at), (i) => (i % 5 === 3 ? 2 : i % 2), { open: true, both: true }),
      { ...turned(0, 2, 24, 24, 1), b: -40 } as Part,
    ]
  },
  // A hull under full sail.
  sail: () => {
    const at = (i: number) => {
      const t = i / 12
      const w = 25 * Math.pow(1 - t * 0.985, 0.6)
      return (
        [
          [-18, 0],
          [-18 + w * 0.7, -w * 0.5],
          [-18 + w * 1.5, 0],
          [-18 + w * 0.7, w * 0.5],
        ] as const
      ).map(([x, y]): V3 => [x, y, t * 84])
    }
    return [
      ...floors(seq(13).map(at), 0),
      pole(-19, 0, 0, 97, 2.2, 2),
      turned(-1, 3, 34, 34, 3, { q: 0.62 }),
    ]
  },
  // Round rooms on slim stems.
  pods: () =>
    [
      [0, 0, 62, 15],
      [-25, 8, 38, 13],
      [22, 12, 44, 12],
      [14, -22, 26, 12],
      [-13, -18, 20, 10],
    ].flatMap(([x, y, z, r], i) => [
      pole(x!, y!, 0, z!, 4),
      ball([x!, y!, z!], r!, i % 2 ? 1 : 2),
      ...hoop([x!, y!, z!], r! + 0.6, 2.2, 0),
      i
        ? tube(
            [
              [0, 0, z!],
              [x!, y!, z!],
            ],
            3,
            0,
          )
        : pole(0, 0, 76, 14),
    ]),
  // Two blades that lean apart and hold a garden between them.
  blades: () =>
    [-1, 1]
      .flatMap((s) => [
        ...floors(
          seq(11).map((i) => {
            const t = i / 10
            const x = s * (9 + 13 * t * t)
            const w = 9 - 4 * t
            return [
              [x - w, -17, t * 82],
              [x + w, -17 + s * 5, t * 82],
              [x + w, 17 + s * 5, t * 82],
              [x - w, 17, t * 82],
            ] as V3[]
          }),
          3,
        ),
      ])
      .concat(
        [24, 48].map((z, i): Part => ({
          t: 'prism',
          lo: plan(z, 4, () => 13 + i * 2, PI / 4),
          hi: plan(z + 4, 4, () => 13 + i * 2, PI / 4),
          k: i ? 2 : 3,
          facet: true,
        })),
      ),
} satisfies Record<string, () => Part[]>
type Form = keyof typeof FORMS

const PARTS = {
  form: /* @__PURE__ */ Object.keys(FORMS) as readonly Form[],
  view: ['street', 'drone', 'corner', 'bird', 'lean', 'looming'],
  material: ['plaster', 'glass', 'clay', 'candy', 'brass', 'mint', 'ink', 'coral'],
  setting: ['day', 'dawn', 'dusk', 'night'],
  variant: ['shadow', 'mirror', 'plan', 'mist', 'echo'],
  backdrop: ['sun', 'bands', 'rays', 'clouds', 'plain'],
} as const

export type MassingOptions = FamilyOptions<typeof PARTS>

/** Massing: bold buildings as an architect's study model, by any light and from any angle. */
export const massing: Style<MassingOptions> = /* @__PURE__ */ family({
  name: 'massing',
  parts: PARTS,
  palettes: PRESETS.scene,
  draw({ g, p, h, o, id }) {
    const night = p.setting === 'night'
    const late = night || p.setting === 'dusk'
    const M = {
      plaster: [
        [0.93, 0.02, 80],
        [0.6, 0.09, 235],
        [0.76, 0.14, 45],
      ],
      glass: [
        [0.9, 0.04, 215],
        [0.64, 0.12, 225],
        [0.8, 0.12, 190],
      ],
      clay: [
        [0.72, 0.13, 45],
        [0.5, 0.11, 35],
        [0.88, 0.08, 75],
      ],
      candy: [
        [0.85, 0.09, h],
        [0.64, 0.16, h],
        [0.8, 0.14, o],
      ],
      brass: [
        [0.82, 0.12, 82],
        [0.48, 0.07, 60],
        [0.94, 0.05, 92],
      ],
      mint: [
        [0.91, 0.06, 165],
        [0.58, 0.11, 175],
        [0.82, 0.14, 85],
      ],
      ink: [
        [0.48, 0.06, 265],
        [0.36, 0.08, 265],
        [0.78, 0.15, 65],
      ],
      coral: [
        [0.95, 0.03, 50],
        [0.7, 0.16, 28],
        [0.56, 0.13, 350],
      ],
    }[p.material] as unknown as Lch[]
    const slots: Lch[] = [...M, [0.68, 0.14, 145]]
    const dim = night ? -0.16 : p.setting === 'dusk' ? -0.05 : 0
    // Evening light is warm on the lit side and blue in the shade.
    const step = { top: 0.05, lit: 0, mid: -0.11, dark: -0.23 }
    const salt = g.int(0, 99)
    const pen: Pen = {
      line: '',
      w: 0,
      fill: (k, s, n) => {
        if (late && k === 1 && (n * 7 + salt) % 5 < 2)
          return lch(s === 'dark' ? 0.78 : 0.88, 0.13, 85)
        const [l, c, H] = slots[k]!
        return col([l + step[s] + dim, c + (s === 'dark' ? 0.02 : 0), H])
      },
    }
    const H2 = { day: 232, dawn: 30, dusk: 320, night: 272 }[p.setting]
    const sky = {
      day: lch(0.84, 0.08, H2),
      dawn: lch(0.88, 0.07, H2),
      dusk: lch(0.62, 0.14, H2),
      night: lch(0.27, 0.08, H2),
    }[p.setting]
    const near = {
      day: lch(0.9, 0.055, H2),
      dawn: lch(0.93, 0.06, 60),
      dusk: lch(0.73, 0.14, 20),
      night: lch(0.34, 0.09, H2),
    }[p.setting]
    const land: Lch = {
      day: [0.83, 0.07, 95],
      dawn: [0.8, 0.07, 50],
      dusk: [0.47, 0.1, 315],
      night: [0.22, 0.06, 272],
    }[p.setting] as unknown as Lch
    const orb = {
      day: '#fffdf0',
      dawn: lch(0.82, 0.14, 50),
      dusk: lch(0.86, 0.14, 75),
      night: lch(0.93, 0.05, 95),
    }[p.setting]

    const [pitch, roll, lens, r, y0] = {
      street: [7, 0, 190, 40, 47],
      drone: [26, 0, 220, 41, 50],
      corner: [14, 0, 110, 42, 49],
      bird: [52, 0, 170, 41, 50],
      lean: [22, -14, 170, 42, 50],
      looming: [4, 9, 95, 49, 55],
    }[p.view] as [number, number, number, number, number]
    const rad = PI / 180
    const model = look(FORMS[p.form as Form](), {
      yaw: g.pick([24, 38, 52, -24, -40]) * rad,
      pitch: pitch * rad,
      roll: roll * rad,
      lens,
    })
    const at = model.fit(r, y0)
    const ground = (x: number, y: number) => model.on(at)(model.see([x, y, 0]))
    const spot = (v: readonly number[]) => v.map((n) => Math.round(n * 10) / 10).join(' ')
    // The ground runs to a level line behind the building; from high up it fills the tile.
    const [cx, cy] = ground(0, 0)
    const far = pitch > 40 ? -4 : cy - 6 - pitch * 0.55
    const tilt = `transform="rotate(${-roll} ${spot([cx, far])})"`
    const floor = (c: string) => `<path d="M-60 ${spot([far])}H160V190H-60Z" fill="${c}" ${tilt}/>`
    const wet = p.variant === 'mirror' && pitch < 30 && !roll
    const earth = wet ? ([land[0] - 0.05, 0.08, H2] as Lch) : land
    const disc = (R: number) => trail(rim([0, 0, 0], R, 24).map((v) => ground(v[0], v[1])))
    const dark = col([earth[0] - 0.13, earth[1] + 0.01, earth[2]])
    const pale = col([earth[0] + 0.07, earth[1], earth[2]])
    const hi = late ? '#fff' : lch(0.42, 0.1, H2)

    const sx = g.pick([26, 72])
    const back = {
      sun:
        ci(sx, 27, 15, orb) +
        ci(sx, 27, 21, 'none', `stroke="${orb}" stroke-width="1.6" opacity=".5"`),
      bands: [0, 1, 2]
        .map((i) => `<path d="M-4 ${18 + i * 15}H104V104H-4Z" fill="${near}" opacity=".45"/>`)
        .join(''),
      rays: seq(9)
        .map((i) => {
          const a = (i / 9) * PI + 3.3
          return path(
            `M50 62L${spot([50 + cos(a) * 110, 62 + sin(a) * 110])}L${spot([50 + cos(a + 0.17) * 110, 62 + sin(a + 0.17) * 110])}Z`,
            near,
          )
        })
        .join(''),
      clouds: [
        [18, 24, 1],
        [78, 15, 0.8],
        [88, 42, 1.1],
      ]
        .map(
          ([x, y, s]) =>
            `<path transform="translate(${x} ${y}) scale(${s})" d="M-15 5A5 5 0 0 1 -11 -3A8 8 0 0 1 4 -5A6 6 0 0 1 13 5Z" fill="${night ? near : '#fff'}" opacity=".85"/>`,
        )
        .join(''),
      plain: '',
    }[p.backdrop]
    const stars = night
      ? [
          [14, 20],
          [30, 9],
          [52, 14],
          [70, 8],
          [86, 24],
          [91, 50],
          [8, 46],
        ]
          .map(([x, y], i) => ci(x!, y!, i % 2 ? 0.9 : 1.4, '#fff8dc'))
          .join('')
      : ''
    /** The shadow: every part laid on the ground, away from the light. */
    const shade = () => {
      const pts = FORMS[p.form as Form]().flatMap((part) => {
        const q = part.t === 'prism' ? [...part.lo, ...part.hi] : part.at
        return [q.map((v) => ground(v[0] + v[2] * 0.62, v[1] + v[2] * 0.34))]
      })
      return path(pts.map((q) => trail(wrap(q), true, 1)).join(''), dark)
    }
    const key = id('b')
    const body = `<g id="${key}">${model.draw(pen, at)}</g>`
    const under = {
      shadow: shade,
      mirror: () =>
        wet
          ? `<use href="#${key}" transform="matrix(1 0 0 -1 0 ${spot([cy * 2 + 1])})" opacity=".32"/>` +
            ln(
              [0, 1, 2]
                .map((i) => `M${20 + i * 14} ${spot([cy + 7 + i * 5])}h${26 - i * 5}`)
                .join(''),
              pale,
              1.2,
              'opacity=".8"',
            )
          : path(disc(58), pale) + shade(),
      plan: () =>
        [40, 54, 68]
          .map((R) => `<path d="${disc(R)}" fill="none" stroke="${pale}" stroke-width="1"/>`)
          .join('') +
        ln(
          [
            [-80, 0, 80, 0],
            [0, -80, 0, 80],
          ]
            .map(([a, b, c, d]) => `M${spot(ground(a!, b!))}L${spot(ground(c!, d!))}`)
            .join(''),
          pale,
          1,
          'stroke-dasharray="6 2 1 2"',
        ) +
        shade(),
      mist: () => path(disc(56), pale),
      echo: () =>
        `<path d="${model.echo(at)}" fill="${hi}" opacity=".2" transform="translate(${sx > 50 ? -7 : 7} -3)"/>` +
        shade(),
    }[p.variant]()
    const over =
      p.variant === 'mist'
        ? [0, 1]
            .map((i) => ell(38 + i * 30, cy - 3 + i * 7, 46, 5.5, near, 'opacity=".62"'))
            .join('')
        : ''
    return {
      body:
        path('M-4 -4H104V104H-4Z', sky) +
        (pitch > 40 ? '' : back + stars) +
        floor(col(earth)) +
        under +
        body +
        over,
    }
  },
})
