import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  body: [
    'peg',
    'bear',
    'bird',
    'cat',
    'fox',
    'owl',
    'whale',
    'tree',
    'robot',
    'bunny',
    'block',
    'top',
    'mushroom',
    'house',
  ],
  scheme: ['oak', 'maple', 'walnut', 'cherry', 'ash', 'teal', 'ebony'],
  texture: ['long', 'rings', 'knots', 'flame', 'ply'],
  eyes: ['knot', 'peg', 'carved', 'asleep', 'happy', 'wink', 'side', 'inlay', 'screw'],
  mouth: ['groove', 'notch', 'smile', 'chip', 'dot', 'smirk', 'grin', 'wave', 'slot', 'none'],
  pattern: ['bare', 'dip', 'band', 'dots', 'muffler', 'half'],
} as const
const WOODS: Record<(typeof PARTS.scheme)[number], Lch> = {
  oak: [0.77, 0.085, 74],
  maple: [0.88, 0.06, 82],
  walnut: [0.5, 0.065, 52],
  cherry: [0.64, 0.11, 44],
  ash: [0.92, 0.025, 88],
  teal: [0.68, 0.06, 195],
  ebony: [0.34, 0.03, 45],
}

export type GrainOptions = FamilyOptions<typeof PARTS>

/** Grain: figures whittled from one block of wood, painted once, with the grain left showing. */
export const grain: Style<GrainOptions> = /* @__PURE__ */ family({
  name: 'grain',
  parts: PARTS,
  palettes: PRESETS.characters,
  draw({ g, p, h, m, o, deep, form, inside }) {
    const w = WOODS[p.scheme]
    const dark = w[0] < 0.56
    const vein = lch(w[0] + (dark ? 0.12 : -0.13), w[1] + 0.01, w[2] - 6)
    const cut = dark ? lch(0.93, 0.05, 82) : lch(0.3, 0.05, 45)
    const K = col(deep ? [0.78, 0.14, m] : [0.6, 0.17, h])
    const U = col([0.8, 0.14, o])
    const bend = g.int(-5, 5)
    const kx = 24 + g.int(0, 10)
    const ky = 68 + g.int(0, 14)
    // Grain runs top to bottom and has to swerve round every knot.
    const swerve = (x: number, k: number) => {
      const d = x - k
      return Math.abs(d) < 15 ? (d < 0 ? -1 : 1) * (15 - Math.abs(d)) * 0.55 : 0
    }
    const long = ln(
      Array.from({ length: 15 }, (_, i) => {
        const x = 4 + i * 6.6
        const q = swerve(x, kx)
        return `M${x.toFixed(1)} -4C${(x + bend).toFixed(1)} 20 ${(x - bend).toFixed(1)} ${ky - 26} ${(x + q).toFixed(1)} ${ky}S${(x + bend).toFixed(1)} 96 ${x.toFixed(1)} 108`
      }).join(''),
      vein,
      1.35,
    )
    const knot = (x: number, y: number, r: number) =>
      [1, 0.66, 0.34]
        .map((k, i) =>
          ell(
            x,
            y,
            r * k,
            r * 1.35 * k,
            i === 2 ? vein : 'none',
            `stroke="${vein}" stroke-width="1.35"`,
          ),
        )
        .join('')
    const texture = {
      long: long + knot(kx, ky, 4.6),
      rings: [7, 14, 21, 28, 36, 44, 53, 62, 72]
        .map((r) => ell(66 + bend, 78, r, r * 0.92, 'none', `stroke="${vein}" stroke-width="1.5"`))
        .join(''),
      knots: long + knot(kx, ky, 5.4) + knot(78, 30 + bend, 4) + knot(62, 86, 3.4),
      flame: ln(
        [0, 1, 2, 3, 4, 5, 6, 7]
          .map(
            (i) =>
              `M${18 + i * 1.5} 112C${26 + i * 2} ${56 + i * 9} 42 ${20 + i * 12} 50 ${4 + i * 12}C58 ${20 + i * 12} ${74 - i * 2} ${56 + i * 9} ${82 - i * 1.5} 112`,
          )
          .join(''),
        vein,
        1.5,
      ),
      ply:
        [0, 1, 2, 3, 4, 5, 6]
          .map((i) => path(`M-4 ${8 + i * 14}H104v7H-4Z`, vein, 'fill-opacity=".5"'))
          .join('') +
        ln('M6 11H30M44 25H78M12 40H40M60 53H92M20 68H52M66 82H90M10 96H34', vein, 1.1),
    }[p.texture]
    const line = (d: string, k = 2.8) => ln(d, cut, k)
    // [outline, painted details over it, face x, face y]
    const [d, over, fx, fy]: [string, string, number, number] = (
      {
        peg: () => [
          'M50 8C66 8 74 20 74 32C74 42 70 48 66 52C80 60 84 78 84 104H16C16 78 20 60 34 52C30 48 26 42 26 32C26 20 34 8 50 8Z',
          '',
          50,
          33,
        ],
        bear: () => [
          'M30 24C18 24 16 8 28 8C34 8 37 12 38 16C46 13 54 13 62 16C63 12 66 8 72 8C84 8 82 24 70 24C80 34 80 50 72 58C82 68 84 86 84 104H16C16 86 18 68 28 58C20 50 20 34 30 24Z',
          ell(50, 50, 10, 7, lch(w[0] + (dark ? 0.16 : -0.07), w[1], w[2])) +
            ell(50, 47, 3.6, 2.6, cut),
          50,
          37,
        ],
        bird: () => [
          'M46 18C66 16 78 30 78 46C78 52 84 56 96 58C90 78 74 90 48 90C22 90 10 74 12 56C14 32 26 20 46 18Z',
          path('M16 42L0 50L15 54Z', lch(0.76, 0.15, 62)) +
            path('M44 56C58 50 74 54 82 62C74 76 54 78 44 66Z', K) +
            ln('M40 90V102M56 89V102', cut, 3),
          33,
          44,
        ],
        cat: () => [
          'M26 36L24 8L42 20H58L76 8L74 36C78 48 72 58 66 62C80 72 84 88 84 104H16C16 88 20 72 34 62C28 58 22 48 26 36Z',
          path('M47 47H53L50 51Z', cut) +
            line('M30 48L18 46M30 52L19 54M70 48L82 46M70 52L81 54', 1.6),
          50,
          38,
        ],
        fox: () => [
          'M20 10L40 22H60L80 10L82 38C82 50 66 62 60 68C76 74 84 88 84 104H16C16 88 24 74 40 68C34 62 18 50 18 38Z',
          path(
            'M20 42C34 42 44 52 50 68C56 52 66 42 80 42C76 54 62 64 50 70C38 64 24 54 20 42Z',
            lch(0.97, 0.02, 85),
          ) + ell(50, 64, 3.4, 2.6, lch(0.25, 0.03, 45)),
          50,
          37,
        ],
        owl: () => [
          'M22 8C32 16 40 14 50 14C60 14 68 16 78 8C86 24 86 48 86 62C86 84 72 98 50 98C28 98 14 84 14 62C14 48 14 24 22 8Z',
          two(path('M14 54C26 58 30 74 24 88C16 80 13 66 14 54Z', K)) +
            path('M45 47H55L50 57Z', lch(0.78, 0.15, 68)) +
            line('M40 70Q44 75 48 70M52 70Q56 75 60 70M46 80Q50 85 54 80', 2),
          50,
          38,
        ],
        whale: () => [
          'M14 50C16 30 36 22 56 28C72 32 78 44 84 46C92 42 92 30 100 26C102 40 100 56 92 66C82 82 62 88 42 86C22 84 12 70 14 50Z',
          path(
            'M15 62C32 70 60 72 90 66C82 82 62 88 42 86C26 84 17 74 15 62Z',
            lch(0.97, 0.02, 85),
          ) + ln('M34 24C32 14 24 14 22 20M34 24C36 14 44 14 46 20', K, 3.4),
          34,
          47,
        ],
        tree: () => [
          'M50 2L72 30H64L82 56H70L92 84H58V104H42V84H8L30 56H18L36 30H28Z',
          path('M50 2L60 15Q50 20 40 15Z', '#fffaf0'),
          50,
          60,
        ],
        robot: () => [
          'M24 14H76V54H66V60H84V104H16V60H34V54H24Z',
          path('M46 14V4H54V14Z', col(w)) +
            ci(50, 3, 4.4, K) +
            two(ci(20, 34, 5, K)) +
            ci(38, 78, 4, K) +
            ci(50, 78, 4, U) +
            ci(62, 78, 4, K),
          50,
          34,
        ],
        bunny: () => [
          'M34 32C26 14 26 -2 34 -2C42 -2 45 14 46 24H54C55 14 58 -2 66 -2C74 -2 74 14 66 32C76 42 74 56 66 62C80 72 84 88 84 104H16C16 88 20 72 34 62C26 56 24 42 34 32Z',
          two(path('M36 22C33 12 32 4 35 4C38 4 41 14 41 23Z', lch(0.8, 0.1, 15))) +
            path('M47 49H53L50 53Z', cut),
          50,
          42,
        ],
        block: () => ['M14 14H86V90H14Z', path('M14 14H86V21H14ZM14 83H86V90H14Z', K), 50, 47],
        top: () => [
          'M46 2H54V18C76 20 90 32 90 44C90 58 64 76 54 92L50 104L46 92C36 76 10 58 10 44C10 32 24 20 46 18Z',
          path('M13 36H87V40H13Z', K) + path('M26 64H74L68 69H32Z', U),
          50,
          49,
        ],
        mushroom: () => [
          'M50 8C80 8 96 30 94 48C90 54 78 54 70 54C70 70 74 84 78 104H22C26 84 30 70 30 54C22 54 10 54 6 48C4 30 20 8 50 8Z',
          path('M50 8C80 8 96 30 94 48C90 54 78 54 50 54C22 54 10 54 6 48C4 30 20 8 50 8Z', K) +
            ci(30, 32, 6.4, '#fffaf0') +
            ci(56, 22, 7.4, '#fffaf0') +
            ci(77, 38, 5.4, '#fffaf0'),
          50,
          68,
        ],
        house: () => [
          'M50 6L92 42H84V96H16V42H8Z',
          path('M50 6L92 42H84L50 14L16 42H8Z', K) + path('M68 8H76V26L68 19Z', U),
          50,
          56,
        ],
      } satisfies Record<(typeof PARTS.body)[number], () => [string, string, number, number]>
    )[p.body]()
    // Mushrooms and blocks wear their paint as part of the shape.
    const low = fy + 22
    const paint = ['mushroom', 'block', 'tree', 'top', 'whale', 'bird', 'owl', 'house'].includes(
      p.body,
    )
      ? ''
      : {
          bare: '',
          dip:
            path(`M-4 ${low + 18}H104V108H-4Z`, K) +
            path(`M-4 ${low + 14}H104V${low + 18}H-4Z`, '#fffaf0'),
          band:
            path(`M-4 ${low + 10}H104V${low + 20}H-4Z`, K) +
            path(`M-4 ${low + 23}H104V${low + 26}H-4Z`, U),
          dots: [
            [30, 84],
            [44, 92],
            [58, 84],
            [72, 92],
            [37, 74],
            [63, 74],
          ]
            .map(([x, y]) => ci(x!, y!, 3.4, K))
            .join(''),
          muffler:
            path(
              `M24 ${low}Q50 ${low + 10} 76 ${low}V${low + 9}Q50 ${low + 19} 24 ${low + 9}Z`,
              K,
            ) +
            path(`M58 ${low + 8}H68V${low + 28}H58Z`, K) +
            ln(`M58 ${low + 24}H68`, '#fffaf0', 2),
          half: path(`M50 ${low + 2}H104V108H50Z`, K) + path(`M-4 ${low + 2}H50V108H-4Z`, U),
        }[p.pattern]
    const painted = (s: string) =>
      s &&
      inside(
        d,
        s +
          ln(
            Array.from({ length: 12 }, (_, i) => `M${6 + i * 8} ${low}V108`).join(''),
            '#000000',
            1,
            'stroke-opacity=".1"',
          ),
      )

    // Eyes are what a carver would use: knots, pegs, gouges, inlay, a pair of screws.
    const side = p.body === 'bird' || p.body === 'whale'
    const X = side ? 0 : 11
    const E = (x: number, kind: string) =>
      ({
        knot:
          [6.6, 4.6, 2.4]
            .map((r, i) =>
              ci(
                x,
                0,
                r,
                [lch(w[0] + (dark ? 0.2 : -0.1), w[1] + 0.02, w[2] - 8), col(w), cut][i]!,
              ),
            )
            .join('') + ci(x - 0.8, -0.8, 0.8, '#fffaf0'),
        peg: ci(x, 0, 5, cut) + ci(x - 1.5, -1.6, 1.4, dark ? lch(0.4, 0.05, 50) : '#fffaf0'),
        carved: ell(x, 0, 2.6, 5.6, cut),
        asleep: line(`M${x - 5.6} -1Q${x} 5 ${x + 5.6} -1`),
        happy: line(`M${x - 5.6} 2Q${x} -6 ${x + 5.6} 2`),
        side: ci(x, 0, 6.2, '#fffaf0') + ci(x + 2.2, 0, 3.2, '#2b1c12'),
        inlay:
          path(`M${x} -6.4L${x + 5.6} 0L${x} 6.4L${x - 5.6} 0Z`, '#fffaf0') +
          path(`M${x} -3.4L${x + 3} 0L${x} 3.4L${x - 3} 0Z`, '#2b1c12'),
        screw:
          ci(x, 0, 5.8, lch(0.84, 0.12, 85)) +
          ln(`M${x - 3.2} ${x < 0 ? 2 : -2}L${x + 3.2} ${x < 0 ? -2 : 2}`, lch(0.45, 0.08, 65), 2),
      })[kind as 'knot']
    const eyes = side
      ? E(0, p.eyes === 'wink' ? 'happy' : p.eyes)
      : p.eyes === 'wink'
        ? E(-X, 'peg') + E(X, 'happy')
        : E(-X, p.eyes) + E(X, p.eyes)
    const shift = { bear: 19, cat: 18, fox: 0, owl: 0, bunny: 17 }[p.body as string] ?? 11
    const mouth =
      side || !shift
        ? ''
        : `<g transform="translate(0 ${shift})">${
            {
              groove: line('M-5 0H5', 2.4),
              notch: path('M-4 -1H4L0 4Z', cut),
              smile: line('M-6 -1Q0 5 6 -1', 2.6),
              chip: path('M-6 -1.6Q0 1 6 -1.6Q4 5 0 5Q-4 5 -6 -1.6Z', cut),
              dot: ci(0, 1, 2.2, cut),
              smirk: line('M-5 1.4Q2 2.6 6 -2', 2.6),
              grin: path(
                'M-7 -2H7C7 6 -7 6 -7 -2Z',
                '#fffaf0',
                `stroke="${cut}" stroke-width="1.6"`,
              ),
              wave: line('M-6 1Q-3 -2.4 0 1T6 1', 2.4),
              slot: path('M-6 -1.4H6V2H-6Z', cut),
              none: '',
            }[p.mouth]
          }</g>`
    const cheeks =
      side || p.body === 'fox' || p.body === 'owl'
        ? ''
        : two(ci(50 - X - 8.6, fy + 9, 3.6, lch(0.68, 0.17, 22), 'fill-opacity=".75"'))
    return {
      body:
        ell(50, 99, 42, 5, lch(deep ? 0.3 : 0.7, 0.07, h), 'fill-opacity=".5"') +
        form(d, w, texture) +
        painted(paint) +
        over +
        cheeks +
        `<g transform="translate(${fx} ${fy})">${eyes}${mouth}</g>`,
    }
  },
})
