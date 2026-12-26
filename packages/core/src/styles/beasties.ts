import type { Rendered, Style } from '../create.ts'
import { circle, ellipse, line, path, tidy } from '../parts/draw.ts'
import { drawOr, known } from '../parts/known.ts'
import { pickBase, PRESETS, type PaletteName } from '../parts/palette.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { heartD, linear, rr, starD, stop } from '../parts/shapes.ts'
import { SHAPES } from '../parts/tile.ts'
import { lch } from './paint.ts'

export type BeastiesEyes =
  | 'duo'
  | 'cyclops'
  | 'trio'
  | 'sleepy'
  | 'grumpy'
  | 'googly'
  | 'quad'
  | 'sparkle'
  | 'wink'
  | 'big'
  | 'lashes'
  | 'shades'
  | 'side'
  | 'specs'
  | 'brows'
  | 'hearts'
export type BeastiesMouth =
  | 'fangs'
  | 'toothy'
  | 'roar'
  | 'grin'
  | 'tongue'
  | 'smile'
  | 'o'
  | 'blep'
  | 'laugh'
  | 'gaptooth'
  | 'wavy'
export type BeastiesPattern =
  | 'spots'
  | 'belly'
  | 'stripes'
  | 'freckles'
  | 'patches'
  | 'heart'
  | 'topstripes'
  | 'dots'
  | 'zigzag'
  | 'scales'
  | 'sprinkles'
  | 'none'
export type BeastiesNose = 'none' | 'soft' | 'snout'
export type BeastiesOptions = {
  eyes?: BeastiesEyes
  mouth?: BeastiesMouth
  pattern?: BeastiesPattern
  /** `soft`: a big soft nose; `snout`: a nose on a pale muzzle. */
  nose?: BeastiesNose
  palette?: PaletteName
  shape?: PersonaShape
}

export const BEASTIES_EYES: readonly BeastiesEyes[] = [
  'duo',
  'cyclops',
  'trio',
  'sleepy',
  'grumpy',
  'googly',
  'quad',
  'sparkle',
  'wink',
  'big',
  'lashes',
  'shades',
  'side',
  'specs',
  'brows',
  'hearts',
]
export const BEASTIES_MOUTHS: readonly BeastiesMouth[] = [
  'fangs',
  'toothy',
  'roar',
  'grin',
  'tongue',
  'smile',
  'o',
  'blep',
  'laugh',
  'gaptooth',
  'wavy',
]
export const BEASTIES_PATTERNS: readonly BeastiesPattern[] = [
  'spots',
  'belly',
  'stripes',
  'freckles',
  'patches',
  'heart',
  'topstripes',
  'dots',
  'zigzag',
  'scales',
  'sprinkles',
  'none',
]
export const BEASTIES_NOSES: readonly BeastiesNose[] = ['none', 'soft', 'snout']
const d1 = (n: number) => Math.round(n * 10) / 10

/** Furry, loud monster faces: tufted gradient skin that fills the tile, big eyes, a round mouth. */
export const beasties: Style<BeastiesOptions> = {
  name: 'beasties',
  defaults: { shape: 'circle' },
  options: {
    eyes: BEASTIES_EYES,
    mouth: BEASTIES_MOUTHS,
    pattern: BEASTIES_PATTERNS,
    nose: BEASTIES_NOSES,
    palette: PRESETS.characters,
    shape: [...Object.keys(SHAPES), 'none'],
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('beasties')
    const h = pickBase(rng, 'vivid').h
    const eyes = drawOr(g, opts.eyes, BEASTIES_EYES)
    const mouth = drawOr(g, opts.mouth, BEASTIES_MOUTHS)
    const pat = drawOr(g, opts.pattern, BEASTIES_PATTERNS)
    let bh = (h + g.pick([140, 180, 215, 100, 260, 40])) % 360
    // Skip the olive band, which reads as sickly on a soft body.
    if (bh > 72 && bh < 128) bh = bh < 100 ? 58 : 142
    const irh = (bh + g.pick([120, 180, 240])) % 360
    const gx = g.float(-1.6, 1.6)
    const spots = Array.from(
      { length: 7 },
      () => [g.float(12, 88), g.float(20, 100), g.float(3, 7.5)] as const,
    )
    // New in 2.0, after the 1.x draws: half the seeds get a nose, then the fur's lean.
    const nd = g.pick(['none', 'none', 'soft', 'snout'] as const)
    const nose = BEASTIES_NOSES.includes(opts.nose as BeastiesNose) ? opts.nose! : nd
    const lean = g.float(-1, 1)
    const fj = Array.from({ length: 46 }, () => g.float(0, 1))

    // The skin is the whole tile; `t` is where the crown would be, for patterns near the top.
    const t = 12
    const U = (n: string) => `url(#${id(n)})`
    const c = (d: number, cm = 1, dh = 0) => lch(0.72 + d, 0.15 * cm, bh + dh)
    const defs = [
      `<radialGradient id="${id('bb')}" gradientUnits="userSpaceOnUse" cx="36" cy="${t + 14}" r="92">${stop(0, c(0.13, 0.75, 8)) + stop(0.42, c(0)) + stop(1, c(-0.17, 1.05, -8))}</radialGradient>` +
        linear(id('br'), 1, 0, stop(0, '#fff', 0) + stop(0.84, '#fff', 0) + stop(1, '#fff', 0.32)),
    ]
    const dark = '#3b1626'
    const tongue = lch(0.66, 0.16, 15)
    const ey = 43
    // A nose takes room, so the mouth drops a little under it.
    const my = ey + 21 + (nose === 'none' ? 0 : 3)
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
    // Heavy lids, always level: a sleepy curve or a flat grumpy line, never slanted cross.
    const lid = (x: number, y: number, r: number, sleepy: boolean) =>
      path(
        sleepy
          ? `M${x - r - 1.5} ${y - r - 2}H${x + r + 1.5}V${y + 0.5}Q${x} ${y - 2.5} ${x - r - 1.5} ${y + 0.5}Z`
          : `M${x - r - 1.5} ${y - r - 3}H${x + r + 1.5}V${y - 1.6}H${x - r - 1.5}Z`,
        U('bb'),
      )
    const ew = 13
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
        line(`M28 ${ey - 1.6}H46M54 ${ey - 1.6}H72`, ink, 1.8) +
        line(`M29 ${ey - 8}H45M55 ${ey - 8}H71`, ink, 2.6),
      googly: () => eye(35.5, ey, 10.6, 2.4, 2) + eye(65, ey + 2, 7, -1.6, -1.4),
      quad: () =>
        eye(36, ey - 4, 6.4) +
        eye(64, ey - 4, 6.4) +
        eye(43, ey + 7.5, 4.6) +
        eye(57, ey + 7.5, 4.6),
      sparkle: () => eye(50 - ew, ey, 10, 0, 0, true) + eye(50 + ew, ey, 10, 0, 0, true),
      wink: () =>
        eye(50 - ew, ey, 9) +
        line(`M${50 + ew - 5} ${ey + 1}Q${50 + ew} ${ey - 5} ${50 + ew + 5} ${ey + 1}`, ink, 3),
      big: () => eye(50 - ew - 1, ey, 11) + eye(50 + ew + 1, ey, 11),
      lashes: () =>
        eye(50 - ew, ey, 9) +
        eye(50 + ew, ey, 9) +
        [-1, 1]
          .map((s) => {
            const x = 50 + s * ew
            return line(
              `M${x - 6 * s} ${ey - 8}l${-2 * s} -3.6M${x - 1 * s} ${ey - 10}l${-0.6 * s} -4M${x + 4 * s} ${ey - 9}l${1 * s} -3.6`,
              ink,
              1.6,
            )
          })
          .join(''),
      shades: () =>
        path(rr(50 - ew - 9, ey - 6, 18, 12, 5), ink) +
        path(rr(50 + ew - 9, ey - 6, 18, 12, 5), ink) +
        line(`M${50 - ew + 9} ${ey - 2}H${50 + ew - 9}`, ink, 2) +
        line(
          `M${50 - ew - 5} ${ey - 2}l3 -2M${50 + ew - 5} ${ey - 2}l3 -2`,
          '#fff',
          1.6,
          'opacity=".7"',
        ),
      side: () => eye(50 - ew, ey, 9, -3, 0.6) + eye(50 + ew, ey, 9, -3, 0.6),
      specs: () =>
        eye(50 - ew, ey, 8) +
        eye(50 + ew, ey, 8) +
        circle(50 - ew, ey, 11.6, 'none', `stroke="${ink}" stroke-width="2.6"`) +
        circle(50 + ew, ey, 11.6, 'none', `stroke="${ink}" stroke-width="2.6"`) +
        line(`M${50 - ew + 11.6} ${ey - 1}Q50 ${ey - 4} ${50 + ew - 11.6} ${ey - 1}`, ink, 2.4),
      brows: () =>
        eye(50 - ew, ey + 1, 9.6, 0, -1.6) +
        eye(50 + ew, ey + 1, 9.6, 0, -1.6) +
        line(
          `M${50 - ew - 9} ${ey - 13}Q${50 - ew} ${ey - 21} ${50 - ew + 9} ${ey - 15}M${50 + ew - 9} ${ey - 15}Q${50 + ew} ${ey - 21} ${50 + ew + 9} ${ey - 13}`,
          ink,
          2.8,
        ),
      hearts: () =>
        [50 - ew, 50 + ew]
          .map(
            (x) =>
              path(heartD(x, ey + 1, 8.4), lch(0.64, 0.2, 8)) +
              circle(x - 3.4, ey - 3.4, 1.6, '#fff', 'opacity=".85"'),
          )
          .join(''),
    }
    // A round open mouth from x0 across, `deep` below the line: a soft D, never a box.
    const open = (x0: number, deep: number) =>
      path(
        `M${x0} ${my - 3}Q50 ${my + 1} ${100 - x0} ${my - 3}Q${99 - x0} ${my + deep} 50 ${my + deep}Q${x0 + 1} ${my + deep} ${x0} ${my - 3}Z`,
        dark,
      )
    const M: Record<BeastiesMouth, () => string> = {
      // Two small round milk teeth in an open smile.
      fangs: () =>
        open(36, 13) +
        ellipse(50, my + 9.4, 6, 2.6, tongue) +
        path(`M42.6 ${my - 1.6}H46.6V${my + 1.4}A2 2 0 0 1 42.6 ${my + 1.4}Z`, '#fff') +
        path(`M53.4 ${my - 1.6}H57.4V${my + 1.4}A2 2 0 0 1 53.4 ${my + 1.4}Z`, '#fff'),
      toothy: () =>
        open(34, 14) +
        ellipse(50, my + 9.4, 8.5, 3.2, tongue) +
        [38.3, 44.3, 50.3, 56.3]
          .map((x) => path(rr(x - 0.6, my - 2.2, 5.4, 4.6, 2), '#fff'))
          .join(''),
      // A big round open mouth with a tongue, no teeth.
      roar: () => ellipse(50, my + 3, 9, 10.5, dark) + ellipse(50, my + 9, 6.4, 4, tongue),
      // A smile with one rounded tooth.
      grin: () =>
        path(`M53.6 ${my + 2.6}H59V${my + 7.6}A2.7 2.7 0 0 1 53.6 ${my + 7.6}Z`, '#fff') +
        line(`M37 ${my}Q50 ${my + 11} 63 ${my}`, dark, 2.8),
      tongue: () =>
        path(`M38 ${my - 1}Q50 ${my + 11} 62 ${my - 1}Q50 ${my + 3} 38 ${my - 1}Z`, dark) +
        path(
          `M49.5 ${my + 3.2}Q49.5 ${my + 12} 55 ${my + 12}Q60.5 ${my + 12} 60 ${my + 1.6}Z`,
          tongue,
        ),
      smile: () => open(38, 10) + ellipse(50, my + 6.6, 6.4, 2.8, tongue),
      o: () => ellipse(50, my + 2, 4.6, 5.4, dark) + ellipse(50, my + 5, 3, 1.6, tongue),
      // A closed smile with the tip of the tongue out.
      blep: () =>
        path(`M46 ${my + 3}V${my + 7.6}A4 4 0 0 0 54 ${my + 7.6}V${my + 3}Z`, tongue) +
        line(`M38 ${my + 1}Q50 ${my + 8} 62 ${my + 1}`, dark, 2.6),
      // A wide open laugh with a big tongue, no teeth.
      laugh: () =>
        path(
          `M31 ${my - 4}Q50 ${my}  69 ${my - 4}Q67 ${my + 16} 50 ${my + 16}Q33 ${my + 16} 31 ${my - 4}Z`,
          dark,
        ) +
        path(
          `M38 ${my + 13.4}Q50 ${my + 3} 62 ${my + 13.4}Q56 ${my + 16} 50 ${my + 16}Q44 ${my + 16} 38 ${my + 13.4}Z`,
          tongue,
        ),
      gaptooth: () =>
        open(33, 15) +
        path(rr(42.4, my - 2.4, 6.4, 6.4, 2.4), '#fff') +
        path(rr(51.2, my - 2.4, 6.4, 6.4, 2.4), '#fff') +
        path(rr(53.4, my + 7.6, 5.4, 5, 2.2), '#fff'),
      wavy: () => line(`M36 ${my + 2}q3.5 -3 7 0t7 0t7 0t7 0`, dark, 2.6),
    }
    const PAT: Record<BeastiesPattern, () => string> = {
      spots: () =>
        spots
          .map(([x, y, r]) => circle(d1(x), d1(y), d1(r + 1), c(-0.17, 1.1, -8), 'opacity=".75"'))
          .join(''),
      belly: () => ellipse(50, 106, 31, 27, c(0.17, 0.45, 12)),
      stripes: () =>
        // Tiger flanks in from both sides, clear of the eyes and mouth.
        [30, 46, 62, 78]
          .map((y) =>
            path(
              `M-2 ${y - 4}Q12 ${y - 3} 21 ${y + 2}Q12 ${y + 4} -2 ${y + 5}ZM102 ${y - 4}Q88 ${y - 3} 79 ${y + 2}Q88 ${y + 4} 102 ${y + 5}Z`,
              c(-0.19, 1.1, -10),
            ),
          )
          .join('') + line(`M38 ${t + 4}Q50 ${t + 9} 62 ${t + 4}`, c(-0.19, 1.1, -10), 4),
      freckles: () =>
        [
          [24, -5],
          [28.5, -2],
          [22, -1],
          [76, -5],
          [71.5, -2],
          [78, -1],
        ]
          .map(([x, d]) => circle(x!, my + d! - 4, 1.5, c(-0.3)))
          .join(''),
      patches: () =>
        path(
          `M8 ${t + 30}C18 ${t + 22} 28 ${t + 30} 24 ${t + 42}C20 ${t + 52} 8 ${t + 48} 8 ${t + 30}Z`,
          c(0.12, 0.5, 20),
          'opacity=".8"',
        ) + path('M70 84C80 78 94 84 92 96C90 106 72 106 70 84Z', c(0.12, 0.5, 20), 'opacity=".8"'),
      heart: () => path(heartD(50, 90, 9), c(0.15, 0.5, -20), 'opacity=".85"'),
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
      dots: () =>
        Array.from({ length: 7 }, (_, r) =>
          Array.from({ length: 8 }, (_, k) =>
            circle(8 + k * 12 + (r % 2) * 6, t + 16 + r * 12, 2, c(0.2, 0.5, 20), 'opacity=".85"'),
          ).join(''),
        ).join(''),
      zigzag: () =>
        // One row over the brow and two under the mouth, where nothing covers them.
        line(
          [19, 86, 94].map((y) => `M0 ${y}` + 'l6.25 -6l6.25 6'.repeat(8)).join(''),
          c(-0.19, 1.1, -10),
          3.4,
        ),
      scales: () =>
        [15, 24, 33, 42, 51, 60, 69, 78, 87, 96]
          .map((y, r) =>
            line(
              Array.from({ length: 11 }, (_, k) => `M${k * 10 - (r % 2) * 5} ${y}q5 6 10 0`).join(
                '',
              ),
              c(-0.18, 1.1, -10),
              1.8,
              'opacity=".75"',
            ),
          )
          .join(''),
      sprinkles: () =>
        [
          [20, 78, 30],
          [33, 90, -40],
          [48, 82, 70],
          [63, 92, 10],
          [78, 80, -60],
          [86, 94, 45],
          [14, 94, 80],
          [40, 100, -15],
          [16, 30, -35],
          [30, 17, 20],
          [50, 13, 75],
          [70, 17, -20],
          [85, 31, 50],
          [10, 52, 5],
          [90, 54, -70],
        ]
          .map(([x, y, a], i) =>
            line(
              `M${x! - 2.4} ${y}H${x! + 2.4}`,
              c(0.16, 0.9, [60, 180, 300][i % 3]!),
              3,
              `transform="rotate(${a} ${x} ${y})"`,
            ),
          )
          .join(''),
      none: () => '',
    }
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'circle')
    // Fur: short tufts all round the rim and a fringe on the brow, a deep stroke and a light one.
    const sq = shape === 'square' || shape === 'none'
    let deep = ''
    let lite = ''
    for (let i = 0; i < 44; i++) {
      const a = ((i + fj[i]! * 0.5) / 22) * Math.PI
      const cs = Math.cos(a)
      const sn = Math.sin(a)
      const r = (49 - fj[i + 1]! * 2) / (sq ? Math.max(Math.abs(cs), Math.abs(sn)) : 1)
      const k = 4.5 + fj[i + 2]! * 4
      // A tuft is a pair of curved flicks fanning in from the rim, bent one way by `lean`.
      const flick = (dx: number, kk: number) =>
        `M${d1(50 + r * cs + dx * sn)} ${d1(50 + r * sn - dx * cs)}q${d1(-kk * cs * 0.5 - lean * sn)} ${d1(-kk * sn * 0.5 + lean * cs)} ${d1(-kk * cs - lean * 2.6 * sn)} ${d1(-kk * sn + lean * 2.6 * cs)}`
      deep += flick(-1.2, k) + flick(1.4, k * 0.75)
      lite += flick(0.2, k * 0.6)
    }
    for (let j = 0; j < 8; j++) {
      const x = 34.6 + j * 4.4
      const k = j % 2 ? 7 : 10
      deep += `M${d1(x)} ${t - 4}q${d1(lean * 2)} ${k * 0.6} ${d1(-lean)} ${k}`
      lite += `M${d1(x + 2.2)} ${t - 3}q${d1(lean * 2)} ${k * 0.5} ${d1(-lean)} ${k * 0.8}`
    }
    const fur =
      line(deep, c(-0.24, 1.1, -10), 2.2, 'opacity=".55"') +
      line(lite, c(0.2, 0.6, 10), 1.5, 'opacity=".6"')
    const nosed =
      nose === 'none'
        ? ''
        : ellipse(
            50,
            my - 7.5,
            nose === 'soft' ? 7 : 5.6,
            nose === 'soft' ? 4.8 : 3.8,
            lch(0.38, 0.09, bh + 20),
          ) + ellipse(48, my - 9.2, 2.4, 1.3, '#fff', 'opacity=".6"')
    const cheek = lch(0.72, 0.15, 15)
    // Skin, pattern and sheen fill the tile; the face sits a little larger in the middle.
    const skin =
      `<rect width="100" height="100" fill="${U('bb')}"/>` +
      PAT[pat]() +
      fur +
      `<rect width="100" height="100" fill="${U('br')}"/>` +
      ellipse(30, 20, 14, 6, '#fff', 'opacity=".28" transform="rotate(-24 30 20)"')
    const fig =
      '<g transform="translate(50 52) scale(1.16) translate(-50 -52)">' +
      ellipse(25, my - 6, 5.4, 3.2, cheek, 'opacity=".45"') +
      ellipse(75, my - 6, 5.4, 3.2, cheek, 'opacity=".45"') +
      (nose === 'snout' ? ellipse(50, my + 2, 19, 13, c(0.17, 0.45, 12), 'opacity=".9"') : '') +
      FACE[eyes]() +
      M[mouth]() +
      nosed +
      '</g>'
    // `none` drops the clip, not the skin: edge to edge, like Faces.
    const body = shape === 'none' ? skin + fig : tiled(skin, fig, defs, id, shape, null)
    const picks: Record<string, unknown> = { eyes, mouth, pattern: pat, nose }
    if (shape !== 'circle') picks.shape = shape
    return { defs: defs.join(''), body: tidy(body), picks }
  },
}
