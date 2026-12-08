import type { Rendered, Style } from '../create.ts'
import { circle, ellipse, line, mirror, path, tidy } from '../parts/draw.ts'
import { drawOr, known } from '../parts/known.ts'
import { pickBase } from '../parts/palette.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { curlRow, heartD, linear, radial, rr, starD, stop } from '../parts/shapes.ts'
import { SHAPES } from '../parts/tile.ts'
import { lch } from './paint.ts'

export type BeastiesBody =
  | 'round'
  | 'tall'
  | 'blob'
  | 'box'
  | 'pear'
  | 'fuzzy'
  | 'squat'
  | 'bean'
  | 'ghost'
  | 'noodle'
  | 'cloud'
  | 'spiky'
  | 'drip'
export type BeastiesTop =
  | 'horns'
  | 'antennae'
  | 'cat'
  | 'bear'
  | 'unicorn'
  | 'tuft'
  | 'sprout'
  | 'horn'
  | 'leaf'
  | 'fin'
  | 'floppy'
  | 'none'
export type BeastiesEyes =
  | 'duo'
  | 'cyclops'
  | 'trio'
  | 'sleepy'
  | 'grumpy'
  | 'googly'
  | 'quad'
  | 'sparkle'
  | 'tiny'
  | 'happy'
export type BeastiesMouth =
  'fangs' | 'toothy' | 'roar' | 'grin' | 'tiny' | 'tongue' | 'zigzag' | 'smile' | 'o' | 'buck'
export type BeastiesPattern =
  'spots' | 'belly' | 'stripes' | 'freckles' | 'patches' | 'heart' | 'topstripes' | 'none'
export type BeastiesLimbs = 'none' | 'arms' | 'feet' | 'both'
export type BeastiesOptions = {
  body?: BeastiesBody
  top?: BeastiesTop
  eyes?: BeastiesEyes
  mouth?: BeastiesMouth
  pattern?: BeastiesPattern
  limbs?: BeastiesLimbs
  shape?: PersonaShape
}

/** `t` is the top of the head; `e` overrides the eye line; `narrow` brings eyes and arms in. */
type Body = { d: string; t: number; e?: number; fuzz?: 1; soft?: 1; narrow?: 1 }
const BODIES: Record<BeastiesBody, Body> = {
  round: { d: 'M50 15C77 15 91 36 91 62V106H9V62C9 36 23 15 50 15Z', t: 15 },
  tall: { d: 'M19 106V46C19 23 33 11 50 11C67 11 81 23 81 46V106Z', t: 11 },
  blob: {
    d: 'M9 106V60C9 41 17 31 28 28C34 18 45 19 50 22C56 15 67 17 72 26C85 29 92 43 90 60V106Z',
    t: 19,
  },
  box: { d: 'M13 106V31Q13 16 28 16H72Q87 16 87 31V106Z', t: 16 },
  pear: {
    d: 'M50 17C67 17 75 31 77 47C86 59 92 78 94 106H6C8 78 14 59 23 47C25 31 33 17 50 17Z',
    t: 17,
  },
  fuzzy: { d: 'M50 18C76 18 90 37 90 62V106H10V62C10 37 24 18 50 18Z', t: 18, fuzz: 1 },
  squat: { d: 'M4 106V70C4 50 24 38 50 38C76 38 96 50 96 70V106Z', t: 38, e: 58 },
  bean: {
    d: 'M30 106C22 90 20 70 24 50C28 28 40 16 54 16C70 16 80 30 78 48C76 62 82 78 78 106Z',
    t: 16,
  },
  ghost: {
    d: 'M14 98V48C14 27 30 14 50 14C70 14 86 27 86 48V98Q80 92 74 98Q68 104 62 98Q56 92 50 98Q44 104 38 98Q32 92 26 98Q20 104 14 98Z',
    t: 14,
  },
  noodle: { d: 'M28 106V36C28 18 38 8 50 8C62 8 72 18 72 36V106Z', t: 8, narrow: 1 },
  cloud: {
    d: 'M8 106V58C8 48 14 42 22 42C22 30 32 24 40 28C44 18 58 16 64 26C72 22 82 28 82 38C90 40 94 48 92 58V106Z',
    t: 22,
    e: 54,
  },
  spiky: {
    d: 'M12 106V56L8 46L18 44L16 32L28 34L30 22L40 28L46 16L52 26L60 18L64 30L74 24L74 36L86 36L82 46L90 52L88 62V106Z',
    t: 20,
    soft: 1,
    e: 52,
  },
  drip: {
    d: 'M10 84V56C10 33 28 18 50 18C72 18 90 33 90 56V84Q90 90 85 90Q80 90 80 85V96Q80 102 74 102Q68 102 68 96V88H58V100Q58 106 52 106Q46 106 46 100V88H34V94Q34 99 29 99Q24 99 24 94V88Q20 92 15 90Q10 88 10 84Z',
    t: 18,
  },
}
export const BEASTIES_BODIES = Object.keys(BODIES) as BeastiesBody[]
export const BEASTIES_TOPS: readonly BeastiesTop[] = [
  'horns',
  'antennae',
  'cat',
  'bear',
  'unicorn',
  'tuft',
  'sprout',
  'horn',
  'leaf',
  'fin',
  'floppy',
  'none',
]
export const BEASTIES_EYES: readonly BeastiesEyes[] = [
  'duo',
  'cyclops',
  'trio',
  'sleepy',
  'grumpy',
  'googly',
  'quad',
  'sparkle',
  'tiny',
  'happy',
]
export const BEASTIES_MOUTHS: readonly BeastiesMouth[] = [
  'fangs',
  'toothy',
  'roar',
  'grin',
  'tiny',
  'tongue',
  'zigzag',
  'smile',
  'o',
  'buck',
]
export const BEASTIES_PATTERNS: readonly BeastiesPattern[] = [
  'spots',
  'belly',
  'stripes',
  'freckles',
  'patches',
  'heart',
  'topstripes',
  'none',
]
export const BEASTIES_LIMBS: readonly BeastiesLimbs[] = ['none', 'arms', 'feet', 'both']
const BEHIND = new Set<BeastiesTop>([
  'horns',
  'antennae',
  'cat',
  'bear',
  'sprout',
  'unicorn',
  'horn',
  'leaf',
  'fin',
])
const d1 = (n: number) => Math.round(n * 10) / 10

/** Friendly monsters: soft gradient bodies, big eyes, horns and ears. */
export const beasties: Style<BeastiesOptions> = {
  name: 'beasties',
  defaults: { shape: 'circle' },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('beasties')
    const h = pickBase(rng, 'vivid').h
    const bodyK = drawOr(g, opts.body, BEASTIES_BODIES)
    const top = drawOr(g, opts.top, BEASTIES_TOPS)
    const eyes = drawOr(g, opts.eyes, BEASTIES_EYES)
    const mouth = drawOr(g, opts.mouth, BEASTIES_MOUTHS)
    const pat = drawOr(g, opts.pattern, BEASTIES_PATTERNS)
    let bh = (h + g.pick([140, 180, 215, 100, 260, 40])) % 360
    // Skip the olive band, which reads as sickly on a soft body.
    if (bh > 72 && bh < 128) bh = bh < 100 ? 58 : 142
    const irh = (bh + g.pick([120, 180, 240])) % 360
    const gx = g.float(-1.6, 1.6)
    const limbs = drawOr(g, opts.limbs, BEASTIES_LIMBS)
    const spots = Array.from(
      { length: 7 },
      () => [g.float(12, 88), g.float(20, 100), g.float(3, 7.5)] as const,
    )

    const B = BODIES[bodyK]
    const t = B.t
    const U = (n: string) => `url(#${id(n)})`
    const c = (d: number, cm = 1, dh = 0) => lch(0.72 + d, 0.15 * cm, bh + dh)
    const defs = [
      `<radialGradient id="${id('bb')}" gradientUnits="userSpaceOnUse" cx="36" cy="${t + 14}" r="92">${stop(0, c(0.13, 0.75, 8)) + stop(0.42, c(0)) + stop(1, c(-0.17, 1.05, -8))}</radialGradient>` +
        radial(
          id('bt'),
          0.32,
          0.22,
          0.95,
          stop(0, lch(0.95, 0.05, h)) + stop(1, lch(0.84, 0.09, h + 20)),
        ) +
        linear(id('br'), 1, 0, stop(0, '#fff', 0) + stop(0.84, '#fff', 0) + stop(1, '#fff', 0.32)) +
        `<clipPath id="${id('bc')}"><path d="${B.d}"/></clipPath>`,
    ]
    const ivory = lch(0.95, 0.035, 85)
    const ivs = lch(0.82, 0.05, 75)
    const pinkin = lch(0.8, 0.1, 10)
    const dark = '#3b1626'
    const tongue = lch(0.66, 0.16, 15)
    const side = (s: string) => s + mirror(s)
    const tops: Record<BeastiesTop, () => string> = {
      horns: () =>
        side(
          path(
            `M33 ${t + 11}C27 ${t} 29 ${t - 11} 36 ${t - 16}C35.5 ${t - 8} 38.5 ${t - 1} 44 ${t + 5}Z`,
            ivory,
          ) +
            path(
              `M36 ${t - 16}C35.5 ${t - 8} 38.5 ${t - 1} 44 ${t + 5}L40 ${t + 8}C36 ${t + 1} 34.5 ${t - 8} 36 ${t - 16}Z`,
              ivs,
            ),
        ),
      antennae: () =>
        side(
          line(`M42 ${t + 5}Q38 ${t - 5} 31 ${t - 11}`, c(-0.12), 2.8) +
            circle(30.5, t - 12.5, 4.8, lch(0.82, 0.15, irh)) +
            circle(29, t - 14, 1.6, '#fff', 'opacity=".8"'),
        ),
      cat: () =>
        side(
          path(`M21 ${t + 22}L24 ${t - 7}L45 ${t + 6}Z`, c(-0.03)) +
            path(`M26 ${t + 15}L27.5 ${t}L38.5 ${t + 7}Z`, pinkin),
        ),
      bear: () => side(circle(27, t + 9, 11, c(-0.04)) + circle(27, t + 9, 5.5, pinkin)),
      unicorn: () =>
        path(`M44.5 ${t + 6}L50 ${t - 18}L55.5 ${t + 6}Z`, lch(0.88, 0.11, 85)) +
        line(`M46.5 ${t - 1}L53.5 ${t - 4}M47.5 ${t - 8}L52.5 ${t - 10}`, lch(0.72, 0.12, 70), 1.6),
      tuft: () =>
        path(
          `M39 ${t + 7}C39 ${t - 6} 43 ${t - 12} 47 ${t - 15}C46 ${t - 8} 47.5 ${t - 4} 50 ${t}C51 ${t - 9} 55 ${t - 14} 61 ${t - 14}C57.5 ${t - 8} 58.5 ${t - 2} 61 ${t + 7}Z`,
          c(-0.13, 1, -12),
        ),
      sprout: () =>
        line(`M50 ${t + 3}V${t - 8}`, lch(0.5, 0.12, 140), 2.6) +
        path(
          `M50 ${t - 7}C44 ${t - 7} 39 ${t - 11} 38 ${t - 18}C45 ${t - 18} 50 ${t - 14} 50 ${t - 7}Z`,
          lch(0.72, 0.17, 140),
        ) +
        path(
          `M50 ${t - 5}C55 ${t - 5} 60 ${t - 9} 61 ${t - 15}C55 ${t - 15} 50 ${t - 11} 50 ${t - 5}Z`,
          lch(0.64, 0.17, 145),
        ),
      horn: () =>
        path(`M44 ${t + 7}Q45 ${t - 9} 53 ${t - 17}Q55.6 ${t - 5} 56 ${t + 7}Z`, ivory) +
        path(`M53 ${t - 17}Q55.6 ${t - 5} 56 ${t + 7}H52Q53 ${t - 5} 53 ${t - 17}Z`, ivs),
      leaf: () =>
        line(`M50 ${t + 3}Q50 ${t - 4} 53 ${t - 7}`, lch(0.48, 0.12, 140), 2.2) +
        path(
          `M53 ${t - 7}C52 ${t - 17} 60 ${t - 22} 68 ${t - 21}C68 ${t - 12} 62 ${t - 7} 53 ${t - 7}Z`,
          lch(0.7, 0.16, 135),
        ) +
        line(`M54.6 ${t - 8.6}L64 ${t - 17.6}`, lch(0.58, 0.14, 140), 1),
      fin: () =>
        path(
          `M37 ${t + 6}L39 ${t - 7}L44.6 ${t - 1}L50 ${t - 12}L55.4 ${t - 1}L61 ${t - 7}L63 ${t + 6}Z`,
          c(-0.16, 1.1, 40),
          `stroke="${c(-0.16, 1.1, 40)}" stroke-width="2.4" stroke-linejoin="round"`,
        ),
      floppy: () =>
        side(
          path(
            `M26 ${t + 12}C14 ${t + 9} 6 ${t + 24} 9 ${t + 40}C13 ${t + 45} 20 ${t + 36} 25 ${t + 24}Z`,
            c(-0.09, 1, -6),
          ) +
            path(
              `M22 ${t + 18}C15 ${t + 19} 12 ${t + 28} 13 ${t + 36}C16 ${t + 36} 19 ${t + 30} 21 ${t + 24}Z`,
              pinkin,
              'opacity=".7"',
            ),
        ),
      none: () => '',
    }
    const ey = B.e ?? Math.max(43, t + 29)
    const my = ey + 22
    const iris = lch(0.6, 0.16, irh)
    const ink = '#1d1418'
    const eye = (x: number, y: number, r: number, dx = 0, dy = 0, star = false) =>
      circle(x, y + 0.8, r + 1.4, c(-0.2), 'opacity=".55"') +
      circle(x, y, r, '#fff') +
      circle(x + dx + gx * r * 0.08, y + dy, r * 0.6, iris) +
      circle(x + dx + gx * r * 0.08, y + dy, r * 0.34, ink) +
      (star
        ? path(starD(x + dx + r * 0.2, y + dy - r * 0.22, r * 0.3, 0.4), '#fff')
        : circle(x + dx + r * 0.24, y + dy - r * 0.26, r * 0.17, '#fff')) +
      circle(x + dx - r * 0.2, y + dy + r * 0.24, r * 0.08, '#fff', 'opacity=".8"')
    const lid = (x: number, y: number, r: number, sleepy: boolean) =>
      path(
        sleepy
          ? `M${x - r - 1.5} ${y - r - 2}H${x + r + 1.5}V${y + 0.5}Q${x} ${y - 2.5} ${x - r - 1.5} ${y + 0.5}Z`
          : `M${x - r - 1.5} ${y - r - 3}H${x + r + 1.5}V${y - (x < 50 ? 1 : r * 0.55)}L${x - r - 1.5} ${y - (x < 50 ? r * 0.55 : 1)}Z`,
        U('bb'),
      )
    const ew = B.narrow ? 9 : 13
    const FACE: Record<BeastiesEyes, () => string> = {
      duo: () => eye(50 - ew, ey, 9) + eye(50 + ew, ey, 9),
      cyclops: () => eye(50, ey - 2, 14),
      trio: () =>
        eye(50 - ew - 3, ey + 2, 7.6) + eye(50 + ew + 3, ey + 2, 7.6) + eye(50, ey - 10, 7),
      sleepy: () =>
        eye(37, ey, 8.6, 0, 1.6) +
        eye(63, ey, 8.6, 0, 1.6) +
        lid(37, ey, 8.6, true) +
        lid(63, ey, 8.6, true) +
        line(
          `M27.6 ${ey + 0.4}Q37 ${ey - 2.4} 46.4 ${ey + 0.4}M53.6 ${ey + 0.4}Q63 ${ey - 2.4} 72.4 ${ey + 0.4}`,
          ink,
          1.6,
        ),
      grumpy: () =>
        eye(37, ey, 8.6, 1.4, 1) +
        eye(63, ey, 8.6, -1.4, 1) +
        lid(37, ey, 8.6, false) +
        lid(63, ey, 8.6, false) +
        line(`M27 ${ey - 5.6}L46.5 ${ey - 1.4}M53.5 ${ey - 1.4}L73 ${ey - 5.6}`, ink, 1.8),
      googly: () => eye(35.5, ey, 10.6, 2.4, 2) + eye(65, ey + 2, 7, -1.6, -1.4),
      quad: () =>
        eye(36, ey - 4, 6.4) +
        eye(64, ey - 4, 6.4) +
        eye(43, ey + 7.5, 4.6) +
        eye(57, ey + 7.5, 4.6),
      sparkle: () => eye(50 - ew, ey, 10, 0, 0, true) + eye(50 + ew, ey, 10, 0, 0, true),
      tiny: () =>
        [50 - ew + 2, 50 + ew - 2]
          .map((x) => circle(x, ey, 3.4, ink) + circle(x + 1, ey - 1.1, 1, '#fff'))
          .join(''),
      happy: () =>
        line(
          `M${50 - ew - 5} ${ey + 2}Q${50 - ew} ${ey - 5} ${50 - ew + 5} ${ey + 2}M${50 + ew - 5} ${ey + 2}Q${50 + ew} ${ey - 5} ${50 + ew + 5} ${ey + 2}`,
          ink,
          3,
        ),
    }
    const M: Record<BeastiesMouth, () => string> = {
      fangs: () =>
        path(`M35 ${my - 3}Q50 ${my + 14} 65 ${my - 3}Q50 ${my + 3} 35 ${my - 3}Z`, dark) +
        path(`M40.5 ${my - 0.7}L43 ${my + 5}L45.5 ${my + 0.3}Z`, '#fff') +
        path(`M54.5 ${my + 0.3}L57 ${my + 5}L59.5 ${my - 0.7}Z`, '#fff'),
      toothy: () =>
        path(`M34 ${my - 4}H66Q66 ${my + 12} 50 ${my + 12}Q34 ${my + 12} 34 ${my - 4}Z`, dark) +
        ellipse(50, my + 8.5, 8.5, 3.2, tongue) +
        [36.6, 43.2, 49.8, 56.4].map((x) => path(rr(x, my - 4, 6, 4.6, 1.2), '#fff')).join(''),
      roar: () =>
        ellipse(50, my + 3, 9, 10.5, dark) +
        ellipse(50, my + 9.5, 6.4, 3.6, tongue) +
        path(`M43 ${my - 6.6}L45.2 ${my - 1}L47.4 ${my - 6.8}Z`, '#fff') +
        path(`M52.6 ${my - 6.8}L54.8 ${my - 1}L57 ${my - 6.6}Z`, '#fff'),
      grin: () =>
        line(`M37 ${my}Q50 ${my + 11} 63 ${my}`, dark, 2.8) +
        path(`M54.6 ${my + 3.8}L57 ${my + 8.6}L59.2 ${my + 2.6}Z`, '#fff'),
      tiny: () => line(`M45 ${my + 1}Q50 ${my + 5.5} 55 ${my + 1}`, dark, 2.6),
      tongue: () =>
        path(`M38 ${my - 1}Q50 ${my + 11} 62 ${my - 1}Q50 ${my + 3} 38 ${my - 1}Z`, dark) +
        path(
          `M49.5 ${my + 3.2}Q49.5 ${my + 12} 55 ${my + 12}Q60.5 ${my + 12} 60 ${my + 1.6}Z`,
          tongue,
        ),
      zigzag: () => line(`M35.8 ${my}l4.7 4l4.7 -4l4.7 4l4.7 -4l4.7 4l4.7 -4`, dark, 2.5),
      smile: () =>
        path(`M38 ${my - 2}H62Q62 ${my + 10} 50 ${my + 10}Q38 ${my + 10} 38 ${my - 2}Z`, dark) +
        ellipse(50, my + 6.6, 6.4, 2.8, tongue),
      o: () => ellipse(50, my + 2, 4.6, 5.4, dark) + ellipse(50, my + 5, 3, 1.6, tongue),
      buck: () =>
        line(`M39 ${my}Q50 ${my + 7} 61 ${my}`, dark, 2.6) +
        path(rr(45.6, my + 2.6, 4.2, 5, 1), '#fff') +
        path(rr(50.2, my + 2.6, 4.2, 5, 1), '#fff'),
    }
    const PAT: Record<BeastiesPattern, () => string> = {
      spots: () =>
        spots
          .map(([x, y, r]) => circle(d1(x), d1(y), d1(r), c(-0.1, 1.05, -6), 'opacity=".6"'))
          .join(''),
      belly: () => ellipse(50, 106, 31, 27, c(0.17, 0.45, 12)),
      stripes: () =>
        [84, 95].map((y) => line(`M0 ${y}Q50 ${y + 6} 100 ${y}`, c(-0.11, 1.05, -8), 5)).join('') +
        line(`M38 ${t + 4}Q50 ${t + 9} 62 ${t + 4}`, c(-0.11, 1.05, -8), 4),
      freckles: () =>
        [
          [24, -5],
          [28.5, -2],
          [22, -1],
          [76, -5],
          [71.5, -2],
          [78, -1],
        ]
          .map(([x, d]) => circle(x!, my + d! - 4, 1, c(-0.24)))
          .join(''),
      patches: () =>
        path(
          `M8 ${t + 30}C18 ${t + 22} 28 ${t + 30} 24 ${t + 42}C20 ${t + 52} 8 ${t + 48} 8 ${t + 30}Z`,
          c(0.12, 0.5, 20),
          'opacity=".8"',
        ) + path('M70 84C80 78 94 84 92 96C90 106 72 106 70 84Z', c(0.12, 0.5, 20), 'opacity=".8"'),
      heart: () => path(heartD(50, 96, 9), c(0.15, 0.5, -20), 'opacity=".85"'),
      topstripes: () =>
        [0, 7, 14]
          .map((d) =>
            line(
              `M30 ${t + 4 + d}Q50 ${t - 2 + d} 70 ${t + 4 + d}`,
              c(-0.12, 1.05, -8),
              3.4,
              'opacity=".8"',
            ),
          )
          .join(''),
      none: () => '',
    }
    const fuzz = B.fuzz
      ? curlRow(50, 62, 40.5, 45, -180, 0, 15, 5.6, c(-0.02)) +
        [66, 76, 86, 96]
          .map((y) => circle(10.5, y, 5.4, c(-0.02)) + circle(89.5, y, 5.4, c(-0.02)))
          .join('')
      : ''
    const ax = B.narrow ? 27 : 13
    const arms =
      limbs === 'arms' || limbs === 'both'
        ? side(
            ellipse(ax, my + 4, 5, 7.6, c(-0.08), `transform="rotate(28 ${ax} ${my + 4})"`) +
              circle(B.narrow ? 24.6 : 10.6, my + 9.4, 2.6, c(-0.12)),
          )
        : ''
    const feet =
      limbs === 'feet' || limbs === 'both'
        ? side(
            ellipse(36, 96.6, 9, 5, c(-0.12)) +
              [32, 36, 40].map((x) => circle(x, 93.6, 0.9, c(-0.24))).join(''),
          )
        : ''
    const cheek = lch(0.72, 0.15, 15)
    const fig =
      fuzz +
      (BEHIND.has(top) ? tops[top]() : '') +
      path(
        B.d,
        U('bb'),
        B.soft ? `stroke="${c(-0.02)}" stroke-width="5" stroke-linejoin="round"` : '',
      ) +
      `<g clip-path="url(#${id('bc')})">${PAT[pat]()}${path(B.d, U('br'))}</g>` +
      (top === 'tuft' || top === 'floppy' ? tops[top]() : '') +
      ellipse(25, my - 6, 5.4, 3.2, cheek, 'opacity=".45"') +
      ellipse(75, my - 6, 5.4, 3.2, cheek, 'opacity=".45"') +
      FACE[eyes]() +
      M[mouth]() +
      ellipse(33, t + 13, 10, 5, '#fff', `opacity=".3" transform="rotate(-24 33 ${t + 13})"`) +
      arms +
      feet
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'circle')
    const body = tiled(
      `<rect width="100" height="100" fill="${U('bt')}"/>`,
      fig,
      defs,
      id,
      shape,
      null,
    )
    const picks: Record<string, unknown> = { body: bodyK, top, eyes, mouth, pattern: pat, limbs }
    if (shape !== 'circle') picks.shape = shape
    return { defs: defs.join(''), body: tidy(body), picks }
  },
}
