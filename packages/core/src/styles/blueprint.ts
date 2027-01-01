import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import {
  add,
  around,
  ball,
  block,
  face,
  hoop,
  look,
  rim,
  tube,
  turned,
  type Part,
  type Pen,
  type Turned,
  type V3,
} from '../parts/solid.ts'

const X: V3 = [1, 0, 0]
/** A part turned on the long axis of something that lies down. */
const lay = (x: number, h: number, r0: number, r1: number, k: number, o: Turned = {}) =>
  turned(x, h, r0, r1, k, { axis: X, ...o })
/** Blades of a fan or rotor lying flat at height `z`. */
const blades = (
  n: number,
  x: number,
  y: number,
  z: number,
  r0: number,
  r1: number,
  w: number,
  k: number,
  e?: V3,
) =>
  around(n, (c, s) =>
    face(
      [
        [x + c * r0 - s * w * 0.4, y + s * r0 + c * w * 0.4, z],
        [x + c * r1 - s * w, y + s * r1 + c * w, z],
        [x + c * r1 + s * w, y + s * r1 - c * w, z],
        [x + c * r0 + s * w * 0.4, y + s * r0 - c * w * 0.4, z],
      ],
      k,
      e,
    ),
  )
/** The same, standing up and facing along the long axis. */
const fan = (
  n: number,
  x: number,
  r0: number,
  r1: number,
  w: number,
  k: number,
  e: V3,
  b: number,
) =>
  around(n, (c, s) =>
    face(
      [
        [x, c * r0 - s * w * 0.3, s * r0 + c * w * 0.3],
        [x, c * r1 - s * w, s * r1 + c * w],
        [x, c * r1 + s * w * 0.2, s * r1 - c * w * 0.2],
        [x, c * r0 + s * w * 0.3, s * r0 - c * w * 0.3],
      ],
      k,
      e,
      b,
    ),
  )
const limb = (a: V3, b: V3, r0: number, r1: number, k: number, n = 12): Part => {
  const d = add(b, a, -1)
  return { t: 'prism', lo: rim(a, r0, n, d), hi: rim(b, r1, n, d), k }
}

/** Machines no other style draws. Colour slots: 0 body, 1 second, 2 accent, 3 pale, 4 dark. */
const OBJECTS = {
  turbine: () => [
    lay(-44, 16, 2, 9, 3, { e: -22 }),
    lay(-28, 20, 14, 17, 1, { e: -12 }),
    lay(-8, 32, 26, 29, 0),
    lay(24, 5, 29, 27, 2, { e: 9, hollow: 4 }),
    ...fan(11, 30, 7, 25, 5, 3, [18, 0, 0], 4),
    lay(29, 12, 8, 1, 2, { e: 28, b: 6 }),
  ],
  thruster: () => [
    turned(34, 5, 6, 6, 3, { e: 20 }),
    turned(28, 5, 16, 16, 1, { e: 13 }),
    turned(8, 20, 10, 10, 0, { e: 5 }),
    turned(1, 7, 6, 10, 2),
    turned(-9, 10, 13, 6, 0, { e: -4 }),
    turned(-21, 12, 20, 13, 0, { e: -8 }),
    turned(-35, 14, 25, 20, 1, { e: -13, hollow: 4 }),
    turned(6, 18, 5, 5, 2, { x: 18, e: 5 }),
    turned(6, 18, 5, 5, 2, { x: -18, e: 5 }),
    tube(
      [
        [18, 0, 6],
        [20, 0, -6],
        [14, 0, -12],
      ],
      2.6,
      3,
    ),
    tube(
      [
        [-18, 0, 6],
        [-20, 0, -6],
        [-14, 0, -12],
      ],
      2.6,
      3,
    ),
  ],
  capsule: () => [
    turned(-24, 6, 23, 30, 2, { e: -14 }),
    turned(-18, 12, 30, 24, 0),
    turned(-6, 16, 24, 15, 0),
    turned(10, 6, 14, 14, 1, { e: 9 }),
    turned(16, 8, 11, 6, 2, { e: 18 }),
    ...hoop([0, 0, 28], 5, 1.6, 3, [0, 0, 1], [0, 0, 26]),
    ...around(6, (c, s) =>
      face(
        [
          [c * 23 - s * 3, s * 23 + c * 3, -3],
          [c * 23 + s * 3, s * 23 - c * 3, -3],
          [c * 19 + s * 2.4, s * 19 - c * 2.4, 5],
          [c * 19 - s * 2.4, s * 19 + c * 2.4, 5],
        ],
        4,
        undefined,
        1,
      ),
    ),
  ],
  lander: () => [
    turned(-14, 12, 21, 21, 2, { n: 8 }),
    turned(-23, 9, 9, 5, 4, { e: -9 }),
    turned(-2, 17, 15, 15, 0, { n: 8, e: 10 }),
    turned(15, 7, 15, 7, 1, { n: 8, e: 15 }),
    ball([19, 0, 5], 7, 3, [8, 0, 8]),
    ball([-19, 0, 5], 7, 3, [-8, 0, 8]),
    turned(22, 3, 4, 4, 3, { e: 20 }),
    ...around(
      4,
      (c, s) => [
        tube(
          [
            [c * 19, s * 19, -4],
            [c * 35, s * 35, -36],
          ],
          3,
          3,
          [c * 6, s * 6, 0],
        ),
        tube(
          [
            [c * 17, s * 17, -14],
            [c * 30, s * 30, -26],
          ],
          2,
          3,
          [c * 6, s * 6, 0],
        ),
        turned(-38, 2.6, 6, 6, 1, { x: c * 35, y: s * 35, n: 12 }),
      ],
      0.78,
    ),
  ],
  probe: () => [
    turned(-9, 10, 14, 14, 2, { n: 10 }),
    turned(2, 11, 5, 30, 0, { e: 10, hollow: 3 }),
    ...around(3, (c, s) =>
      tube(
        [
          [c * 24, s * 24, 13],
          [0, 0, 30],
        ],
        1.6,
        3,
        [0, 0, 12],
      ),
    ),
    turned(28, 4, 4, 3, 2, { e: 14 }),
    tube(
      [
        [12, 0, -5],
        [50, 8, -12],
      ],
      2.4,
      3,
    ),
    block(51, 8, -16, 8, 8, 8, 1),
    tube(
      [
        [-12, 0, -5],
        [-26, -4, -9],
      ],
      2.4,
      3,
    ),
    { ...limb([-26, -4, -9], [-46, -8, -14], 5, 5, 1), e: [-8, 0, 0] },
  ],
  walker: () => [
    block(-4, 0, 10, 40, 24, 9, 0),
    block(-4, 0, 19, 30, 18, 4, 1, [0, 0, 8]),
    block(-10, 0, 23, 12, 12, 7, 2, [0, 0, 14]),
    turned(4, 6, 8, 11, 4, { x: -4, n: 8, e: -6 }),
    limb([16, 0, 14], [28, 0, 14], 6, 4, 2),
    ...[-1, 1].flatMap((i) =>
      [-1, 1].flatMap((s) => {
        const [x, y] = [i * 17 - 4, s * 14]
        return [
          ball([x, y, 11], 5, 2, [i * 4, s * 6, 0]),
          limb([x, y, 11], [x + i * 14, y + s * 9, 22], 3.4, 3, 1, 8),
          ball([x + i * 14, y + s * 9, 22], 3.8, 3, [i * 4, s * 6, 0]),
          limb([x + i * 14, y + s * 9, 22], [x + i * 20, y + s * 13, -24], 3.2, 1.8, 0, 8),
          turned(-27, 4, 6, 4, 2, { x: x + i * 20, y: y + s * 13, n: 8 }),
        ]
      }),
    ),
  ],
  drone: () => [
    turned(-6, 11, 14, 14, 0, { n: 6 }),
    turned(5, 4, 14, 8, 1, { n: 6, e: 10 }),
    ball([0, 0, -11], 6, 2, [0, 0, -10]),
    ...around(
      4,
      (c, s) => [
        tube(
          [
            [c * 12, s * 12, 0],
            [c * 34, s * 34, 3],
          ],
          5,
          1,
        ),
        turned(1, 8, 4.4, 4.4, 2, { x: c * 34, y: s * 34, e: 4 }),
        ...hoop([c * 34, s * 34, 7], 15, 2.2, 3, [0, 0, 1], [0, 0, 8]),
        ...blades(2, c * 34, s * 34, 11, 1, 13, 2.2, 2, [0, 0, 12]),
      ],
      0.78,
    ),
  ],
  hoverbike: () => [
    lay(-22, 42, 7, 9, 0, { q: 0.8 }),
    lay(20, 12, 9, 3, 1, { q: 0.8, e: 8 }),
    block(-10, 0, 7, 24, 9, 5, 2, [0, 0, 9]),
    block(8, 0, 7, 11, 13, 8, 1, [0, 0, 6]),
    tube(
      [
        [10, -14, 18],
        [12, 0, 15],
        [10, 14, 18],
      ],
      2.6,
      3,
      [0, 0, 8],
    ),
    ...[-36, 38].flatMap((x) => [
      ...hoop([x, 0, 0], 15, 7, 2, [0, 0, 1], [Math.sign(x) * 10, 0, 0]),
      ...blades(5, x, 0, 1, 2, 12, 2.6, 3, [Math.sign(x) * 10, 0, 6]),
      turned(-3, 6, 3.4, 3.4, 4, { x, n: 12 }),
    ]),
  ],
  maglev: () => [
    block(0, 0, -25, 100, 13, 6, 4, [0, 0, -12]),
    block(0, 0, -19, 96, 24, 4, 3, [0, 0, -6]),
    lay(-46, 44, 15, 15, 0, { q: 1, n: 20 }),
    lay(-2, 20, 15, 14, 1, { n: 20, e: 6 }),
    lay(18, 16, 14, 9, 0, { n: 20, e: 12 }),
    lay(34, 12, 9, 2, 2, { n: 20, e: 18 }),
    ...[-1, 1].map((s): Part => ({
      ...tube(
        [
          [-42, s * 14.6, 4],
          [12, s * 14.6, 4],
        ],
        4.4,
        4,
      ),
      b: 3,
    })),
  ],
  ringship: () => [
    turned(-40, 74, 4, 4, 3),
    ...hoop([0, 0, 6], 36, 9, 0),
    ...around(4, (c, s) =>
      tube(
        [
          [c * 8, s * 8, 6],
          [c * 32, s * 32, 6],
        ],
        3.4,
        1,
      ),
    ),
    turned(-1, 14, 10, 10, 2),
    turned(33, 6, 9, 5, 1, { e: 10 }),
    ball([0, 0, 43], 6, 2, [0, 0, 16]),
    ...around(3, (c, s) => [
      turned(-44, 14, 7, 5, 2, { x: c * 11, y: s * 11, e: -6 }),
      turned(-52, 8, 7, 4, 4, { x: c * 11, y: s * 11, e: -14, hollow: 4 }),
    ]),
  ],
  tokamak: () => [
    turned(-30, 6, 38, 38, 1, { e: -12 }),
    turned(-22, 44, 7, 7, 3),
    ...hoop([0, 0, 0], 25, 15, 2),
    ...around(7, (c, s) => hoop([c * 25, s * 25, 0], 13, 3.4, 0, [-s, c, 0], [c * 10, s * 10, 0])),
    turned(22, 5, 13, 11, 1, { e: 14 }),
  ],
  gyroscope: () => [
    turned(-50, 6, 20, 16, 1, { e: -8 }),
    turned(-44, 8, 4, 4, 3, { e: -4 }),
    ...hoop([0, 0, 0], 37, 4.4, 0, [0.1, 1, 0]),
    ...hoop([0, 0, 0], 30, 4.4, 1, [1, 0.5, 0.3]),
    turned(-5, 10, 21, 21, 2, { axis: [0.25, 0.1, 1] }),
    turned(-29, 58, 1.8, 1.8, 3, { axis: [0.25, 0.1, 1], n: 12 }),
    turned(5, 5, 7, 4, 3, { axis: [0.25, 0.1, 1], e: 12 }),
  ],
  collider: () => [
    lay(-26, 26, 36, 36, 0, { n: 12, hollow: 4 }),
    lay(-18, 24, 28, 28, 1, { n: 12, e: 16, hollow: 4, b: 6 }),
    lay(-10, 24, 19, 19, 2, { n: 12, e: 32, hollow: 4, b: 12 }),
    lay(0, 20, 10, 10, 3, { n: 12, e: 48, b: 18 }),
    lay(20, 26, 2.4, 2.4, 2, { e: 52, n: 12, b: 24 }),
    lay(-50, 22, 2.4, 2.4, 2, { n: 12 }),
  ],
  dish: () => {
    const a: V3 = [0.62, -0.3, 0.76]
    const at = (d: number): V3 => [a[0] * d, a[1] * d, a[2] * d - 4]
    const o = (r: number) => rim(at(18), r, 3, a)
    return [
      turned(-44, 6, 20, 18, 1, { n: 8, e: -8 }),
      turned(-38, 20, 9, 7, 0),
      block(0, 0, -20, 16, 18, 10, 2),
      {
        t: 'prism',
        lo: rim(at(2), 7, 26, a),
        hi: rim(at(16), 36, 26, a),
        k: 0,
        hollow: 3,
        e: [a[0] * 9, a[1] * 9, a[2] * 9],
      } as Part,
      ...o(28).map((v) => ({ ...tube([v, at(42)], 1.8, 3, [a[0] * 9, a[1] * 9, a[2] * 9]), b: 8 })),
      { ...ball(at(42), 4.4, 2, [a[0] * 14, a[1] * 14, a[2] * 14]), b: 12 },
    ]
  },
  mirror: () => [
    ...[0, 1, 2, 3].map((i) =>
      face(
        [
          [-42 + i * 3, 0, -20 + i * 3.4],
          [0, -30 + i * 2, -20 + i * 3.4],
          [46 - i * 3, 0, -20 + i * 3.4],
          [0, 30 - i * 2, -20 + i * 3.4],
        ],
        i % 2 ? 1 : 3,
        [0, 0, i * 4 - 14],
      ),
    ),
    block(0, 0, -30, 16, 14, 9, 4, [0, 0, -18]),
    ...[
      [0, 0],
      ...Array.from({ length: 6 }, (_, i) => [
        Math.cos((i * TAU) / 6 + 0.5236) * 15.6,
        Math.sin((i * TAU) / 6 + 0.5236) * 15.6,
      ]),
    ].map(([y, z], i) =>
      face(rim([2, y!, 22 + z!], 8.7, 6, X, Math.PI / 2), i ? 2 : 0, [i * 1.4, 0, 6], 6),
    ),
    tube(
      [
        [2, -18, 14],
        [30, 0, 22],
      ],
      1.8,
      3,
    ),
    tube(
      [
        [2, 18, 14],
        [30, 0, 22],
      ],
      1.8,
      3,
    ),
    tube(
      [
        [2, 0, 44],
        [30, 0, 22],
      ],
      1.8,
      3,
    ),
    { ...ball([30, 0, 22], 3.6, 2), b: 8 },
    block(-6, 0, -8, 10, 18, 12, 1),
  ],
  submersible: () => [
    ball([8, 0, 0], 20, 3),
    ...hoop([8, 0, 0], 20.4, 3, 2, [1, 0, 0.1]),
    block(-16, 0, -12, 26, 30, 22, 0, [-12, 0, 0]),
    block(-6, 0, 18, 42, 26, 8, 2, [0, 0, 12]),
    ...[-1, 1].flatMap((s) => [
      tube(
        [
          [-28, s * 16, -28],
          [24, s * 16, -28],
          [32, s * 16, -22],
        ],
        4,
        1,
        [0, 0, -8],
      ),
      tube(
        [
          [-16, s * 14, -12],
          [-16, s * 16, -28],
        ],
        2.6,
        1,
      ),
      lay(-34, 12, 7, 7, 2, { y: s * 14, e: -12, hollow: 4 }),
      tube(
        [
          [20, s * 14, -12],
          [36, s * 12, -18],
          [44, s * 6, -10],
        ],
        3,
        1,
        [8, 0, 0],
      ),
    ]),
    block(-4, 0, 26, 12, 12, 6, 1, [0, 0, 18]),
  ],
  arm: () => [
    turned(-42, 8, 22, 20, 1, { e: -6 }),
    turned(-34, 9, 13, 12, 0),
    ball([0, 0, -20], 9, 2),
    limb([0, 0, -20], [-20, 0, 16], 7, 5.4, 0),
    ball([-20, 0, 17], 8, 2),
    limb([-20, 0, 17], [18, 0, 32], 5.6, 4.4, 0),
    ball([18, 0, 32], 6.4, 2),
    limb([18, 0, 32], [30, 0, 16], 4.4, 4.4, 1),
    tube(
      [
        [30, 0, 16],
        [24, -5, 8],
        [29, -4, -2],
      ],
      3.4,
      3,
    ),
    tube(
      [
        [30, 0, 16],
        [41, 5, 10],
        [38, 3, -1],
      ],
      3.4,
      3,
    ),
  ],
  tesla: () => [
    turned(-42, 9, 28, 28, 1, { n: 8, e: -8 }),
    turned(-33, 48, 8, 8, 0),
    ...[-30, -24].flatMap((z, i) => hoop([0, 0, z], 22 - i * 4, 2.4, 2)),
    ...[-8, 0, 8].flatMap((z) => hoop([0, 0, z], 8.6, 1.6, 3)),
    ...hoop([0, 0, 21], 18, 12, 2, [0, 0, 1], [0, 0, 10]),
    turned(17, 8, 12, 12, 1, { e: 10 }),
    ball([0, 0, 35], 7, 3, [0, 0, 18]),
    tube(
      [
        [27, 0, 20],
        [36, 2, 10],
        [32, 0, 6],
        [44, 2, -12],
      ],
      2,
      2,
    ),
    tube(
      [
        [-27, 0, 20],
        [-35, -2, 8],
        [-31, 0, 4],
        [-42, -2, -14],
      ],
      2,
      2,
    ),
  ],
  quantum: () => [
    ...[
      [34, 30],
      [20, 26],
      [6, 21],
      [-8, 16],
      [-20, 11],
    ].flatMap(([z, r], i) => [
      turned(z!, 3, r!, r!, i % 2 ? 1 : 0, { e: (2 - i) * 9 }),
      ...(i < 3
        ? around(4, (c, s) =>
            tube(
              [
                [c * r! * 0.66, s * r! * 0.66, z!],
                [c * r! * 0.66, s * r! * 0.66, z! - 11],
              ],
              2.2,
              3,
              [0, 0, (2 - i) * 9],
            ),
          )
        : []),
    ]),
    turned(-34, 14, 7, 7, 2, { e: -22 }),
    turned(-42, 8, 4, 7, 3, { e: -26 }),
    turned(37, 6, 8, 8, 2, { e: 26 }),
    ...hoop([0, 0, 13], 8, 2.4, 2, [0, 0, 1], [0, 0, 6]),
    ...hoop([0, 0, -2], 7, 2.4, 2),
  ],
  fuelcell: () => [
    ...[4, 1, 2, 3, 2, 1, 0].map((k, i) =>
      block(0, 0, -28 + i * 9, 56 - (i % 2) * 6, 40 - (i % 2) * 6, i === 6 || !i ? 6 : 3.4, k, [
        0,
        0,
        (i - 3) * 6,
      ]),
    ),
    ...[
      [-20, -12],
      [20, 12],
    ].map(([x, y]) => turned(32, 7, 4.4, 4.4, 2, { x, y, e: 24, n: 12 })),
    ...[
      [-20, 12],
      [20, -12],
    ].map(([x, y]) => turned(32, 4, 6, 6, 3, { x, y, e: 24, n: 6 })),
  ],
  lens: () => [
    lay(-44, 8, 17, 17, 4, { e: -24 }),
    lay(-36, 12, 21, 21, 0, { e: -16 }),
    lay(-24, 5, 19, 19, 3, { e: -9 }),
    lay(-19, 15, 25, 25, 1, { e: -2 }),
    lay(-4, 4, 21, 21, 3, { e: 6 }),
    lay(0, 17, 27, 30, 0, { e: 14 }),
    lay(17, 5, 31, 31, 2, { e: 24, hollow: 3 }),
    { ...lay(20, 3, 24, 18, 3, { e: 34 }), b: 8 } as Part,
  ],
  planetary: () => [
    turned(-20, 6, 40, 40, 1, { e: -14 }),
    ...hoop([0, 0, -8], 37, 8, 0, [0, 0, 1], [0, 0, -4]),
    turned(-13, 10, 13, 13, 2, { n: 28, teeth: 3, e: 4 }),
    ...around(3, (c, s) => [
      turned(-13, 10, 12, 12, 3, { x: c * 22, y: s * 22, n: 24, teeth: 3, e: 10 }),
      turned(-3, 9, 3.4, 3.4, 1, { x: c * 22, y: s * 22, e: 20, n: 12 }),
    ]),
    {
      t: 'prism',
      lo: rim([0, 0, 4], 32, 3),
      hi: rim([0, 0, 8], 32, 3),
      k: 0,
      facet: true,
      e: [0, 0, 24],
    } as Part,
    turned(8, 18, 6, 6, 2, { e: 34 }),
  ],
  solarsail: () => [
    ...[
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ].map(([a, b], i) =>
      face(
        [
          [0, 0, 0],
          [a! * 40, b! * 40, 3],
          [(a! - b!) * 21, (a! + b!) * 21, -3],
          [-b! * 40, a! * 40, 3],
        ],
        i % 2 ? 3 : 0,
        [(a! - b!) * 5, (a! + b!) * 5, 0],
      ),
    ),
    ...[
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ].map(([a, b]) => ({
      ...tube(
        [
          [0, 0, 1],
          [a! * 42, b! * 42, 4],
        ],
        1.8,
        2,
      ),
      b: 3,
    })),
    turned(-5, 12, 8, 8, 1, { n: 6, b: 6, e: 10 }),
    turned(7, 5, 5, 3, 2, { n: 6, b: 8, e: 18 }),
    {
      ...tube(
        [
          [0, 0, 12],
          [0, 0, 24],
        ],
        1.8,
        2,
        [0, 0, 18],
      ),
      b: 9,
    },
    { ...ball([0, 0, 25], 3, 3, [0, 0, 20]), b: 10 },
  ],
  borer: () => [
    lay(-46, 16, 21, 21, 1, { e: -20 }),
    lay(-30, 14, 26, 26, 3, { e: -10 }),
    lay(-16, 34, 31, 31, 0),
    lay(18, 8, 32, 32, 2, { e: 14 }),
    ...fan(6, 27, 3, 30, 6, 4, [20, 0, 0], 5),
    { ...lay(26, 7, 9, 5, 3, { e: 30 }), b: 10 } as Part,
    ...Array.from({ length: 6 }, (_, i) => ({
      ...ball(
        [28, Math.cos(i * 1.047 + 0.5) * 22, Math.sin(i * 1.047 + 0.5) * 22],
        3.2,
        3,
        [20, 0, 0],
      ),
      b: 8,
    })),
  ],
  airship: () => [
    ...[2, 12, 18, 20, 19, 14, 6].map((r, i, a) =>
      lay(-46 + i * 14, 14, r, a[i + 1] ?? 1, i % 2 ? 1 : 0, { e: (i - 3) * 4, n: 22 }),
    ),
    ...[0, 1, 2, 3].map((i) => {
      const c = Math.cos(i * 1.571 + 0.785)
      const s = Math.sin(i * 1.571 + 0.785)
      return face(
        [
          [-44, c * 5, s * 5],
          [-52, c * 24, s * 24],
          [-36, c * 24, s * 24],
          [-22, c * 15, s * 15],
        ],
        2,
        [-16, 0, 0],
      )
    }),
    block(4, 0, -29, 32, 11, 8, 2, [0, 0, -10]),
    tube(
      [
        [-6, 0, -18],
        [-6, 0, -24],
      ],
      2,
      3,
    ),
    tube(
      [
        [14, 0, -18],
        [14, 0, -24],
      ],
      2,
      3,
    ),
  ],
  shuttlepod: () => [
    lay(-30, 44, 15, 17, 0, { n: 6, q: 0.72, turn: 0 }),
    lay(14, 22, 17, 5, 3, { n: 6, q: 0.72, e: 10 }),
    ...[-1, 1].flatMap((s) => [
      face(
        [
          [-28, s * 14, 2],
          [6, s * 15, 2],
          [-22, s * 44, -6],
          [-38, s * 44, -6],
        ],
        1,
        [0, s * 10, 0],
      ),
      lay(-44, 22, 6, 7, 2, { y: s * 30, e: -8, hollow: 4 }),
      face(
        [
          [-36, s * 42, -6],
          [-24, s * 42, -6],
          [-38, s * 46, 14],
          [-44, s * 46, 14],
        ],
        2,
        [0, s * 14, 0],
      ),
    ]),
    lay(-40, 10, 9, 13, 4, { e: -14, n: 6, q: 0.72 }),
  ],
} satisfies Record<string, () => Part[]>
const TAU = Math.PI * 2
type Obj = keyof typeof OBJECTS
const rad = (d: number) => (d * Math.PI) / 180

const PARTS = {
  object: /* @__PURE__ */ Object.keys(OBJECTS) as readonly Obj[],
  view: ['quarter', 'high', 'low', 'level', 'tilt', 'dive'],
  finish: ['solid', 'split', 'exploded', 'xray', 'turning'],
  scheme: ['duo', 'trio', 'copper', 'signal', 'mono'],
  backdrop: ['grid', 'dots', 'iso', 'rings', 'plain', 'fold'],
  extra: ['none', 'axis', 'size', 'callout'],
} as const

export type BlueprintOptions = FamilyOptions<typeof PARTS>

/** Blueprint: machines from the near future, worked out in 3D and drawn from any angle. */
export const blueprint: Style<BlueprintOptions> = /* @__PURE__ */ family({
  name: 'blueprint',
  parts: PARTS,
  rare: { extra: 0.7 },
  palettes: PRESETS.scene,
  draw({ g, p, h, o, tone, inside }) {
    const pale = tone === 'pale'
    const sheet = { pale: lch(0.96, 0.02, h), mid: lch(0.47, 0.15, h), deep: lch(0.3, 0.09, h) }[
      tone
    ]
    const line = pale ? lch(0.36, 0.13, h) : '#fdfcf4'
    const faint = pale ? lch(0.85, 0.05, h) : lch(tone === 'mid' ? 0.56 : 0.39, 0.12, h)
    const base: Lch[] = {
      duo: [
        [0.74, 0.12, h],
        [0.6, 0.14, h],
        [0.8, 0.15, o],
        [0.95, 0.03, h],
        [0.36, 0.09, h],
      ],
      trio: [
        [0.78, 0.13, h],
        [0.72, 0.15, h + 75],
        [0.82, 0.15, o],
        [0.96, 0.03, 90],
        [0.38, 0.1, h],
      ],
      copper: [
        [0.72, 0.12, 52],
        [0.56, 0.1, 42],
        [0.86, 0.13, 86],
        [0.95, 0.03, 80],
        [0.36, 0.06, 40],
      ],
      signal: [
        [0.95, 0.015, 90],
        [0.8, 0.02, h],
        [0.7, 0.19, 40],
        [0.86, 0.15, 90],
        [0.34, 0.05, h],
      ],
      mono: [
        [0.66, 0.13, h],
        [0.56, 0.13, h],
        [0.8, 0.09, h],
        [0.9, 0.05, h],
        [0.4, 0.1, h],
      ],
    }[p.scheme] as unknown as Lch[]
    const step = { top: 0.1, lit: 0.05, mid: -0.03, dark: -0.15 }
    const paint: Pen = {
      fill: (k, s) => col([base[k]![0] + step[s], base[k]![1], base[k]![2]]),
      line: pale ? line : lch(0.2, 0.06, h),
      w: 1.15,
    }
    const wire: Pen = { fill: () => sheet, line, w: 1.25, flat: true }
    const xray: Pen = {
      fill: (k, s) => (s === 'dark' ? '' : col(base[k]!) + '55'),
      line,
      w: 1.1,
      ghost: true,
    }
    const [pitch, roll] = {
      quarter: [27, 0],
      high: [50, 0],
      low: [-24, 0],
      level: [9, 0],
      tilt: [26, 20],
      dive: [36, -27],
    }[p.view] as [number, number]
    const yaw = rad(g.pick([-62, -50, -38, -28]))
    const parts: Part[] = OBJECTS[p.object as Obj]()
    const view = { yaw, pitch: rad(pitch), roll: rad(roll) }
    const model = look(parts, view, p.finish === 'exploded' ? 1.9 : 0)
    const at = model.fit(42)
    const back = {
      grid: ln(
        [10, 20, 30, 40, 50, 60, 70, 80, 90].map((v) => `M0 ${v}H100M${v} 0V100`).join(''),
        faint,
        0.8,
      ),
      dots: ln(
        [8, 20, 32, 44, 56, 68, 80, 92].map((v) => `M8 ${v}H100`).join(''),
        faint,
        2,
        'stroke-dasharray="0 12"',
      ),
      iso: ln(
        [-50, -30, -10, 10, 30, 50, 70, 90, 110, 130]
          .map((v) => `M0 ${v}L100 ${v - 50}M0 ${v - 50}L100 ${v}`)
          .join(''),
        faint,
        0.8,
      ),
      rings:
        [14, 28, 42]
          .map((r) => ci(50, 50, r, 'none', `stroke="${faint}" stroke-width="1"`))
          .join('') + ln('M0 50H100M50 0V100', faint, 1),
      plain: '',
      fold: path('M0 0H50V50H0ZM50 50H104V104H50Z', faint, 'fill-opacity=".35"'),
    }[p.backdrop]
    const hot = col(pale ? [0.64, 0.19, o] : [0.84, 0.15, o])
    const art = {
      solid: () => model.draw(paint, at),
      exploded: () => model.draw(paint, at),
      xray: () => model.draw(xray, at),
      // Half drawing, half machine: the line between them is where it leaves the page.
      split: () => {
        const cut = 'M50 -4L58 104H104V-4Z'
        const drawn = model.draw({ ...wire, only: (x0) => x0 < 58 }, at)
        const built = model.draw({ ...paint, only: (_, x1) => x1 > 50 }, at)
        return (
          drawn +
          inside(cut, path('M-4 -4H104V104H-4Z', sheet) + back + built) +
          ln('M50 -4L58 104', hot, 1.3, 'stroke-dasharray="5 3"')
        )
      },
      // The same machine a moment earlier, turned and tipped, as a study of how it moves.
      turning: () =>
        ln(
          look(parts, { ...view, yaw: yaw - 0.4, roll: view.roll - 0.3 }).echo(at),
          line,
          0.9,
          'opacity=".55"',
        ) + model.draw(paint, at),
    }
    const marks = {
      none: '',
      axis: ln('M50 3V97M3 50H97', hot, 0.9, 'stroke-dasharray="7 2 1 2"'),
      size:
        ln('M24 91H76M24 88V94M76 88V94', line, 1.2) +
        path('M24 91L29 89V93ZM76 91L71 89V93Z', line),
      callout:
        ci(80, 20, 5.6, sheet, `stroke="${hot}" stroke-width="1.8"`) +
        ln('M76 24L64 36', hot, 1.4) +
        ci(64, 36, 1.5, hot) +
        ln('M78.4 18.4L80.6 17V23.2', hot, 1.5),
    }[p.extra]
    return { body: path('M-4 -4H104V104H-4Z', sheet) + back + art[p.finish as 'solid']() + marks }
  },
})
