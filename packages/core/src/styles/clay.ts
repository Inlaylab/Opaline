import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, smooth, type Pt } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  body: ['lump', 'pear', 'tall', 'wide', 'twist', 'boulder', 'cone', 'stack'],
  ears: [
    'none',
    'horns',
    'cat',
    'bunny',
    'crest',
    'curl',
    'stalks',
    'leaf',
    'bear',
    'bun',
    'knobs',
    'hat',
  ],
  eyes: ['uneven', 'pair', 'one', 'sleepy', 'happy', 'three', 'inward', 'wink', 'shock'],
  mouth: ['grin', 'gap', 'smirk', 'ooh', 'smile', 'tongue', 'wobble', 'under'],
  pattern: ['plain', 'dots', 'belly', 'swirl', 'stripes'],
} as const
const WHITE = '#fdfaf3'
const f = (n: number) => Math.round(n * 10) / 10

export type ClayOptions = FamilyOptions<typeof PARTS>

/** Clay: stop-motion puppets, pressed by hand, with eyes that never quite match. */
export const clay: Style<ClayOptions> = /* @__PURE__ */ family({
  name: 'clay',
  parts: PARTS,
  palettes: PRESETS.characters,
  draw({ g, p, h, o, form, inside }) {
    const jig = Array.from({ length: 14 }, () => g.next() * 2 - 1)
    const at = [g.next(), g.next(), g.next()]
    const c: Lch = [0.72, 0.145, h]
    const u: Lch = [0.78, 0.13, o]
    const U = col(u)
    const SHAPE: Record<string, [number, number, number, (t: number) => number]> = {
      lump: [58, 34, 34, () => 1],
      pear: [58, 34, 38, (t) => 1 + 0.17 * Math.sin(t)],
      tall: [58, 27, 44, () => 1],
      wide: [64, 41, 29, () => 1],
      twist: [58, 31, 38, (t) => 1 + 0.08 * Math.sin(3 * t)],
      boulder: [60, 36, 34, (t) => 1 + 0.06 * Math.cos(4 * t)],
      cone: [60, 33, 42, (t) => 1 + 0.26 * Math.sin(t)],
      stack: [60, 33, 40, (t) => 1 + 0.1 * Math.cos(2 * t + Math.PI)],
    }
    const [cy, rx, ry, wob] = SHAPE[p.body]!
    // Pressed by thumbs: fourteen points, each pushed a little in or out.
    const pts: Pt[] = jig.map((j, i) => {
      const t = (i * 2 * Math.PI) / 14
      const k = wob(t) * (1 + j * 0.045)
      return [50 + rx * k * Math.cos(t), cy + ry * (1 + j * 0.03) * Math.sin(t)]
    })
    const d = smooth(pts)
    const top = cy - ry
    const roll = (x1: number, y1: number, x2: number, y2: number, w: number, k: Lch) =>
      ln(`M${x1} ${y1}L${x2} ${y2}`, col(k), w) +
      ln(
        `M${x1 - w * 0.2} ${y1 - w * 0.2}L${x2 - w * 0.2} ${y2 - w * 0.2}`,
        lch(k[0] + 0.09, k[1], k[2]),
        w * 0.22,
      )
    const pinch = (x: number, y: number, r: number, k: Lch) =>
      ci(x, y, r, col(k)) +
      ell(x - r * 0.3, y - r * 0.35, r * 0.4, r * 0.26, lch(k[0] + 0.1, k[1], k[2]))
    const back = {
      none: () => '',
      horns: () =>
        [-1, 1]
          .map((s) =>
            path(
              `M${50 + s * 22} ${top + 14}C${50 + s * 30} ${top + 2} ${50 + s * 30} ${top - 8} ${50 + s * 22} ${top - 12}C${50 + s * 20} ${top - 4} ${50 + s * 14} ${top + 2} ${50 + s * 9} ${top + 7}Z`,
              U,
            ),
          )
          .join(''),
      cat: () =>
        [-1, 1]
          .map(
            (s) =>
              path(
                `M${50 + s * 30} ${top + 22}C${50 + s * 33} ${top + 4} ${50 + s * 31} ${top - 8} ${50 + s * 26} ${top - 8}C${50 + s * 20} ${top - 6} ${50 + s * 12} ${top + 2} ${50 + s * 8} ${top + 7}Z`,
                col(c),
              ) +
              path(
                `M${50 + s * 26} ${top + 12}L${50 + s * 25} ${top}L${50 + s * 16} ${top + 7}Z`,
                U,
              ),
          )
          .join(''),
      bunny: () =>
        [-1, 1]
          .map(
            (s) =>
              `<g transform="rotate(${s * (10 + at[0]! * 16)} ${50 + s * 12} ${top + 6})">${ell(50 + s * 13, top - 6, 7.4, 18, col(c))}${ell(50 + s * 13, top - 5, 3.4, 12, U)}</g>`,
          )
          .join(''),
      crest: () =>
        [-16, -8, 0, 8, 16]
          .map((x, i) => pinch(50 + x, top + 2 + (x * x) / 40 - (i % 2) * 2, 6.6, u))
          .join(''),
      curl: () =>
        ln(
          `M50 ${top + 6}C46 ${top - 10} 60 ${top - 16} 62 ${top - 7}C63 ${top} 54 ${top} 55 ${top - 6}`,
          col(c),
          6,
        ),
      stalks: () => '',
      leaf: () =>
        roll(50, top + 6, 50, top - 6, 4, [0.56, 0.12, 140]) +
        path(
          `M50 ${top - 4}C40 ${top - 4} 34 ${top - 12} 36 ${top - 17}C46 ${top - 18} 52 ${top - 12} 50 ${top - 4}ZM50 ${top - 4}C60 ${top - 2} 66 ${top - 8} 66 ${top - 14}C56 ${top - 15} 50 ${top - 10} 50 ${top - 4}Z`,
          lch(0.7, 0.15, 138),
        ),
      bear: () =>
        [-1, 1]
          .map((s) => ci(50 + s * 25, top + 7, 10, col(c)) + ci(50 + s * 25, top + 8, 5, U))
          .join(''),
      bun: () => pinch(50, top - 2, 11, u),
      knobs: () =>
        pinch(33, top + 3, 5.5, u) + pinch(50, top - 3, 7, u) + pinch(67, top + 3, 5.5, u),
      hat: () => '',
    }[p.ears]()
    const hat =
      p.ears === 'hat'
        ? path(`M34 ${top + 8}C36 ${top - 14} 64 ${top - 14} 66 ${top + 8}Z`, U) +
          ln(`M28 ${top + 8}Q50 ${top + 15} 72 ${top + 8}`, lch(0.66, 0.13, o), 6)
        : ''
    const art = {
      plain: '',
      dots: [
        [30, -8],
        [68, -14],
        [25, 14],
        [75, 12],
        [40, 24],
        [62, 27],
      ]
        .map(([x, y], i) => ci(x!, cy + y!, [4.6, 3.6, 3.8, 4.8, 3.4, 4.4][i]!, U))
        .join(''),
      belly: ell(50, cy + ry - 4, rx * 0.66, 17, col([0.93, 0.05, h])),
      swirl: ln(`M50 ${cy + 27}m-9 0a9 9 0 1 1 18 0a7 7 0 1 1 -14 0a4.6 4.6 0 1 1 9 0`, U, 3.4),
      stripes: [14, 24, 34]
        .map((y) => ln(`M4 ${cy + y}Q50 ${cy + y + 9} 96 ${cy + y}`, U, 4))
        .join(''),
    }[p.pattern]
    // Thumbprints: three fine curved ridges, the sign of a hand.
    const print = (x: number, y: number, r: number) =>
      `<g transform="translate(${f(x)} ${f(y)}) rotate(${r})">${ln('M-5 2Q0 -5 5 2M-3.4 3.4Q0 -1.4 3.4 3.4M-7 .6Q0 -9 7 .6', lch(0.6, 0.13, h), 1, 'stroke-opacity=".7"')}</g>`
    const marks =
      print(30 + at[0]! * 8, cy + 15, -30) +
      print(69, cy - ry * 0.5 + at[1]! * 6, 40) +
      print(56 + at[2]! * 12, cy + ry - 11, 12)
    const lump = ell(
      50 - rx * 0.5,
      cy - ry * 0.62,
      8,
      3.6,
      lch(0.84, 0.1, h),
      `transform="rotate(-32 ${f(50 - rx * 0.5)} ${f(cy - ry * 0.62)})"`,
    )

    const ey = cy - 9
    const iris = lch(0.5, 0.14, o)
    // A ball of white clay, a flat disc pressed on it, and a rolled lid.
    const ball = (x: number, y: number, r: number, look = 0, lid = 0) => {
      const ring = `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`
      return (
        ci(x, y + 1.4, r + 0.8, lch(0.52, 0.13, h)) +
        inside(
          ring,
          path(ring, WHITE) +
            ci(x + look, y + 0.6, r * 0.56, iris) +
            ci(x + look, y + 0.6, r * 0.34, '#1a1214') +
            ci(x + look - r * 0.2, y - r * 0.2, r * 0.16, WHITE) +
            (lid
              ? path(
                  `M${x - r - 2} ${y - r - 2}H${x + r + 2}V${y - r + lid * r}Q${x} ${y - r + lid * r + 3} ${x - r - 2} ${y - r + lid * r}Z`,
                  lch(0.66, 0.14, h),
                )
              : ''),
        )
      )
    }
    const sausage = (x: number, up: boolean, r = 8) =>
      ln(
        up
          ? `M${x - r} ${ey + 3}Q${x} ${ey - 8} ${x + r} ${ey + 3}`
          : `M${x - r} ${ey}Q${x} ${ey + 7} ${x + r} ${ey}`,
        '#2a1a1c',
        4.2,
      )
    const stalked =
      p.ears === 'stalks'
        ? [-12, 13].map((x) => ln(`M${50 + x} ${ey}V${top - 4}`, col(c), 7)).join('')
        : ''
    const s = p.ears === 'stalks' ? top - 6 - ey : 0
    const eyes = {
      uneven: () => ball(37, ey, 12, 1.6) + ball(63, ey + 2, 7.6, 1),
      pair: () => ball(38, ey, 9.6, -1) + ball(62, ey, 9.6, -1),
      one: () => ball(50, ey, 14.6, 0, 0.3),
      sleepy: () => ball(38, ey, 9.8, 0, 1.06) + ball(62, ey + 1, 9, 0, 1.1),
      happy: () => sausage(37, true) + sausage(63, true),
      three: () => ball(34, ey + 1, 7.4, 1) + ball(50, ey - 6, 8.6) + ball(66, ey + 1, 7.4, -1),
      inward: () => ball(39, ey, 10, 3.4) + ball(61, ey, 10, -3.4),
      wink: () => ball(37, ey, 11, 1.4, 0.3) + sausage(63, true),
      shock: () => ball(36, ey, 12.6) + ball(64, ey, 12.6),
    }[p.eyes]()
    const my = cy + 11
    const hole = '#4b1620'
    const mouth = {
      grin: () =>
        path(
          `M33 ${my - 3}Q50 ${my + 3} 67 ${my - 3}Q66 ${my + 15} 50 ${my + 15}Q34 ${my + 15} 33 ${my - 3}Z`,
          hole,
        ) +
        [38, 46, 54]
          .map((x, i) =>
            path(`M${x} ${my - 1 + (i === 1 ? 1 : 0)}h7v${[5, 6.4, 5][i]}q-3.5 2 -7 0Z`, WHITE),
          )
          .join('') +
        ell(50, my + 13, 8, 3.4, lch(0.68, 0.16, 15)),
      gap: () =>
        path(
          `M36 ${my - 1}Q50 ${my + 4} 64 ${my - 1}Q62 ${my + 12} 50 ${my + 12}Q38 ${my + 12} 36 ${my - 1}Z`,
          hole,
        ) + path(`M41 ${my + 0.6}h6.4v6q-3 1.6 -6.4 0ZM55 ${my + 0.6}h5v4.6q-2.4 1.4 -5 0Z`, WHITE),
      smirk: () => ln(`M40 ${my + 5}Q54 ${my + 8} 64 ${my - 3}`, hole, 4),
      ooh: () => ell(50, my + 5, 6, 7.6, hole) + ell(50, my + 9, 3.8, 2.8, lch(0.68, 0.16, 15)),
      smile: () => ln(`M37 ${my}Q50 ${my + 13} 63 ${my}`, hole, 4),
      tongue: () =>
        path(
          `M37 ${my}Q50 ${my + 4} 63 ${my}Q61 ${my + 9} 50 ${my + 9}Q39 ${my + 9} 37 ${my}Z`,
          hole,
        ) +
        path(`M47 ${my + 4}h11v9q-5.5 7 -11 0Z`, lch(0.68, 0.17, 12)) +
        ln(`M52.5 ${my + 7}v6`, lch(0.54, 0.16, 12), 1.5),
      wobble: () =>
        ln(`M36 ${my + 4}Q41 ${my - 3} 46 ${my + 4}T56 ${my + 4}T66 ${my + 3}`, hole, 4),
      under: () =>
        ln(`M37 ${my + 6}Q50 ${my + 1} 63 ${my + 6}`, hole, 4) +
        path(`M43 ${my + 3}v-6q3 -2 5.6 0v5ZM57 ${my + 4}v-5q-2.6 -2 -5 0v4Z`, WHITE),
    }[p.mouth]()
    const lift = {
      none: 12,
      horns: 18,
      cat: 17,
      bunny: 31,
      crest: 20,
      curl: 25,
      stalks: 30,
      leaf: 27,
      bear: 16,
      bun: 25,
      knobs: 22,
      hat: 21,
    }[p.ears]
    return {
      main: c,
      // Tall puppets and tall hats step down, so nothing is cut off at the top.
      body:
        `<g transform="translate(0 ${f(Math.max(0, lift - top))})">` +
        back +
        stalked +
        form(d, c, art + lump + marks) +
        hat +
        mouth +
        (s ? `<g transform="translate(0 ${f(s)})">${eyes}</g>` : eyes) +
        '</g>',
    }
  },
})
