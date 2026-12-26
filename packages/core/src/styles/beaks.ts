import type { Rendered, Style } from '../create.ts'
import { luminance as lum } from '../color.ts'
import {
  ci,
  ell,
  framed,
  lch,
  ln,
  mir,
  mixHex as mix,
  p,
  rr,
  shapeOf,
  SHAPE_NAMES,
  two,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'
import { PET_BG, PET_COLLAR } from './paws.ts'

export type BeaksSpecies =
  'budgie' | 'cockatiel' | 'lovebird' | 'macaw' | 'cockatoo' | 'canary' | 'finch' | 'grey'
export type BeaksPlumage =
  | 'green'
  | 'sky'
  | 'violet'
  | 'yellow'
  | 'silver'
  | 'lutino'
  | 'peach'
  | 'masked'
  | 'lime'
  | 'scarlet'
  | 'bluegold'
  | 'snow'
  | 'galah'
  | 'lemon'
  | 'orange'
  | 'zebra'
  | 'fawn'
  | 'congo'
export type BeaksCrest = 'up' | 'down'
export type BeaksWear = 'bandana' | 'bow' | 'muffler' | 'none'
export type BeaksSetting = 'plain' | 'leaves' | 'ring'
export type BeaksOptions = {
  /** A plumage only one bird has picks that bird too. */
  species?: BeaksSpecies
  plumage?: BeaksPlumage
  /** Cockatiels and cockatoos raise or lower their crest. */
  crest?: BeaksCrest
  wear?: BeaksWear
  setting?: BeaksSetting
  palette?: PaletteName
  shape?: Shape | 'none'
}

/** Body, wing, head, face, beak and one extra colour. */
type Coat = readonly [string, string, string, string, string, string]
const COAT: Record<BeaksSpecies, Partial<Record<BeaksPlumage, Coat>>> = {
  budgie: {
    green: ['#8cc152', '#4f8a35', '#8cc152', '#f7de5b', '#e9b354', '#c98a77'],
    sky: ['#6fb3de', '#3a7fb0', '#6fb3de', '#f6f8fa', '#e9b354', '#5a86c9'],
    violet: ['#9b86dc', '#6650ad', '#9b86dc', '#fbf8ff', '#e9b354', '#5a62c9'],
    yellow: ['#f6dc5c', '#d3a93a', '#f6dc5c', '#fdf3b4', '#e9b354', '#c98a77'],
  },
  cockatiel: {
    silver: ['#a9adb5', '#7a7f89', '#a9adb5', '#f5e27a', '#c9b9a6', '#ea7f45'],
    lutino: ['#fbf1cf', '#e6cf93', '#fbf1cf', '#f8e27c', '#e8c3a4', '#f0905a'],
  },
  lovebird: {
    peach: ['#93c35c', '#5b9440', '#f2936b', '#f2936b', '#f3dfc6', '#f7b98f'],
    masked: ['#63aede', '#33719f', '#2f2d38', '#2f2d38', '#e8583f', '#f4f1e4'],
    lime: ['#a8cf52', '#6e9a35', '#f0b23e', '#f0b23e', '#e8583f', '#fbe39a'],
  },
  macaw: {
    scarlet: ['#d8392f', '#2c62b8', '#d8392f', '#fbf3ea', '#f0dfc4', '#f2bf3a'],
    bluegold: ['#f5b52e', '#2478c4', '#2f8fd4', '#fbf6ee', '#33303c', '#4f9a4a'],
  },
  cockatoo: {
    snow: ['#f8f5ee', '#dcd6ca', '#f8f5ee', '#f8f5ee', '#4a4752', '#f7d64a'],
    galah: ['#ec8fa6', '#a3a6b4', '#ec8fa6', '#ec8fa6', '#e6dccb', '#fbd9dd'],
  },
  canary: {
    lemon: ['#f9d63f', '#dda92a', '#f9d63f', '#fbe37a', '#f0b6a0', '#fdf0a8'],
    orange: ['#f08a3c', '#c65f2a', '#f08a3c', '#f6a55c', '#f0c9b4', '#f9bd84'],
  },
  finch: {
    zebra: ['#f6efe2', '#8d8f99', '#a4a7b1', '#e98a45', '#e4502f', '#26262e'],
    fawn: ['#f9f1e2', '#b9946f', '#d0b08c', '#eda063', '#ee7a4a', '#6b4a35'],
  },
  grey: { congo: ['#9aa0ac', '#6f7683', '#a9afba', '#eceef2', '#2b2a32', '#d63d3d'] },
}
export const BEAKS_SPECIES = Object.keys(COAT) as readonly BeaksSpecies[]
export const BEAKS_PLUMAGES = [
  ...new Set(Object.values(COAT).flatMap((c) => Object.keys(c))),
] as readonly BeaksPlumage[]
export const BEAKS_CRESTS: readonly BeaksCrest[] = ['up', 'down']
export const BEAKS_WEARS: readonly BeaksWear[] = ['bandana', 'bow', 'muffler', 'none']
export const BEAKS_SETTINGS: readonly BeaksSetting[] = ['plain', 'leaves', 'ring']

const at = <T>(l: readonly T[], r: number): T => l[Math.floor(r * l.length)]!
const R0 = 'M50 19C66 19 73 31 73 46C73 62 66 76 50 76S27 62 27 46C27 31 34 19 50 19Z'
const R1 = 'M50 22C68 22 76 34 76 48C76 64 66 75 50 75S24 64 24 48C24 34 32 22 50 22Z'

/** Portraits of pet birds, from budgies to macaws. */
export const beaks: Style<BeaksOptions> = {
  name: 'beaks',
  options: {
    species: BEAKS_SPECIES,
    plumage: BEAKS_PLUMAGES,
    crest: BEAKS_CRESTS,
    wear: BEAKS_WEARS,
    setting: BEAKS_SETTINGS,
    palette: PRESETS.all,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('beaks')
    const s0 = g.pick(BEAKS_SPECIES)
    const r = Array.from({ length: 6 }, () => g.next()) as [
      number,
      number,
      number,
      number,
      number,
      number,
    ]
    const tone = g.float(-0.09, 0.09)
    const tilt = g.float(-9, 9).toFixed(1)
    const askP = BEAKS_PLUMAGES.includes(opts.plumage as BeaksPlumage) ? opts.plumage! : undefined
    const sp = BEAKS_SPECIES.includes(opts.species as BeaksSpecies)
      ? opts.species!
      : ((askP && BEAKS_SPECIES.find((s) => COAT[s][askP])) ?? s0)
    const plumages = Object.keys(COAT[sp]) as BeaksPlumage[]
    // The seed draws from this bird's own plumages; a set plumage from any bird draws too.
    const ck = askP ?? at(plumages, r[0])
    const wear = BEAKS_WEARS.includes(opts.wear as BeaksWear)
      ? opts.wear!
      : at(['bandana', 'bow', 'muffler', 'none', 'none', 'none'] as const, r[1])
    const crest = BEAKS_CRESTS.includes(opts.crest as BeaksCrest)
      ? opts.crest!
      : at(['up', 'up', 'down'] as const, r[2])
    const up = crest === 'up'
    const place = BEAKS_SETTINGS.includes(opts.setting as BeaksSetting)
      ? opts.setting!
      : at(['plain', 'plain', 'leaves', 'ring'] as const, r[3])
    const tn = (c: string) => mix(c, tone < 0 ? '#000000' : '#ffffff', Math.abs(tone))
    const coat =
      COAT[sp][ck] ??
      Object.values(COAT)
        .map((c) => c[ck])
        .find(Boolean)!
    const [B, Wg, H, F, K, X] = coat.map((c, i) => (i < 4 ? tn(c) : c)) as unknown as Coat
    const [wh, wl, wc] = at(PET_COLLAR, r[4])
    const W = lch(wl, wc, wh)
    const WD = lch(wl - 0.12, wc, wh)
    let [bh, bl, bc] = at(PET_BG, r[5])
    const L = lum(B)
    if (L > 0.45 && bl > 0.7) bl -= 0.17
    if (L <= 0.3 && bl < 0.6) bl += 0.2
    const bg = lch(bl, bc, bh)
    const bg2 = lch(bl - 0.05, bc, bh)
    const lf = lch(bl - 0.13, Math.min(0.12, bc + 0.02), 150)
    const CL = id('bk')

    const wing =
      p('M24 104C22 88 25 76 33 70C39 84 37 96 39 104Z', Wg) +
      ln('M29 88Q32 92 36 90M28 96Q32 100 37 98', mix(Wg, '#000000', 0.22), 1.6)
    const body = p('M23 104C22 82 30 66 50 66S78 82 77 104Z', B)
    const back =
      (place === 'leaves'
        ? two(
            ln('M8 96C10 70 14 50 26 30', lf, 2) +
              [
                [11, 78, -50],
                [13, 62, 40],
                [17, 47, -46],
                [22, 36, 34],
                [27, 28, 0],
              ]
                .map(
                  ([x, y, a]) =>
                    `<g transform="translate(${x} ${y}) rotate(${a})">${p('M0 0C-6 -5 -6 -13 0 -18C6 -13 6 -5 0 0Z', lf)}</g>`,
                )
                .join(''),
          )
        : place === 'ring'
          ? `<circle cx="50" cy="46" r="37" fill="none" stroke="#c98f55" stroke-width="4.4"/><path d="M50 -4V9" stroke="#c98f55" stroke-width="3"/>`
          : '') +
      body +
      wing +
      mir(wing)
    const hd = sp === 'lovebird' || sp === 'canary' || sp === 'finch' ? R1 : R0
    const DARK = '#1f1d22'
    const ey = (x: number, y: number, w: string, c = DARK) =>
      ci(x, y, 5.2, w) +
      ci(x, y, 3.6, c) +
      (c === DARK ? '' : ci(x, y, 1.9, DARK)) +
      ci(x + 1.2, y - 1.3, 1.2, '#ffffff')
    const eyes = (x: number, y: number, w: string, c?: string) =>
      ey(50 - x, y, w, c) + ey(50 + x, y, w, c)
    const dkK = mix(K, '#000000', 0.22)
    const hook = (y: number, w: number, h: number, c = K, c2 = dkK) =>
      p(
        `M${50 - w} ${y + h * 0.24}Q50 ${y - h * 0.2} ${50 + w} ${y + h * 0.24}Q${50 + w * 1.04} ${y + h * 0.72} 50 ${y + h}Q${50 - w * 1.04} ${y + h * 0.72} ${50 - w} ${y + h * 0.24}Z`,
        c,
      ) +
      p(
        `M50 ${y + 0.02 * h}Q${50 + w * 0.94} ${y + h * 0.04} ${50 + w} ${y + h * 0.24}Q${50 + w * 1.04} ${y + h * 0.72} 50 ${y + h}Z`,
        c2,
        'opacity=".55"',
      )
    const cone = (y: number, w: number, h: number) =>
      p(
        `M${50 - w} ${y}Q50 ${y - h * 0.5} ${50 + w} ${y}Q${50 + w * 0.5} ${y + h * 0.62} 50 ${y + h}Q${50 - w * 0.5} ${y + h * 0.62} ${50 - w} ${y}Z`,
        K,
      ) + ln(`M${50 - w + 1} ${y + 0.6}Q50 ${y + h * 0.3} ${50 + w - 1} ${y + 0.6}`, dkK, 1.3)
    const plume = (l: number, c: string, n: readonly (readonly [number, number])[]) =>
      n
        .map(
          ([a, k]) =>
            `<g transform="translate(50 25) rotate(${a})">${p(`M-3 2C-7 ${-l * k * 0.5} -4 ${-l * k * 0.9} 1 ${-l * k}C5 ${-l * k * 0.7} 5 ${-l * k * 0.3} 3 2Z`, c)}</g>`,
        )
        .join('')
    let behind = ''
    let face = ''
    let front = ''
    // Birds without a crest grow a small tuft only when `crest: 'up'` is set.
    if (sp !== 'cockatiel' && sp !== 'cockatoo' && opts.crest === 'up')
      behind = plume(20, H, [
        [-20, 0.86],
        [0, 1],
        [20, 0.86],
      ])
    if (sp === 'budgie') {
      face =
        p('M50 19C60 19 62 30 62 40C70 50 68 70 50 74C32 70 30 50 38 40C38 30 40 19 50 19Z', F) +
        `<g stroke="${mix(Wg, '#1b1b20', 0.62)}" stroke-width="2.1" fill="none" stroke-linecap="round"><path d="M27 34Q33 33 36 29M26 40Q33 39.6 37 35.6M26 46Q32 46 35.6 42.4M27 52Q31 52.4 34 49.4M73 34Q67 33 64 29M74 40Q67 39.6 63 35.6M74 46Q68 46 64.4 42.4M73 52Q69 52.4 66 49.4"/></g>` +
        [
          [40, 65],
          [46.6, 68.6],
          [53.4, 68.6],
          [60, 65],
        ]
          .map(([x, y]) => ci(x!, y!, 1.9, '#26262e'))
          .join('')
      front = eyes(12.6, 42.6, '#ffffff') + ell(50, 46.4, 6, 3.4, X) + hook(47, 6.6, 15)
    }
    if (sp === 'cockatiel') {
      behind = up
        ? p('M46 24C40 14 42 5 34 1C46 0 52 8 53 14C55 9 60 5 64 5C60 11 58 18 56 24Z', F)
        : p('M44 24C46 14 56 10 68 12C62 15 60 19 58 25Z', F)
      face =
        p('M50 17C66 18 72 34 68 50C64 62 36 62 32 50C28 34 34 18 50 17Z', F) +
        ci(34.6, 55.6, 6.6, X) +
        ci(65.4, 55.6, 6.6, X)
      front = eyes(12.6, 42.6, mix(F, '#ffffff', 0.55)) + hook(46.6, 6.2, 14)
    }
    if (sp === 'lovebird') {
      face =
        p('M50 18C70 19 79 40 75 56C70 74 30 74 25 56C21 40 30 19 50 18Z', F) +
        (ck === 'masked'
          ? p('M24 64Q50 84 76 64V80H24Z', X)
          : p('M50 20C60 20 66 26 68 33Q50 27 32 33C34 26 40 20 50 20Z', mix(F, '#d6452f', 0.42)))
      front =
        ci(35.6, 43.6, 7.4, '#fbf8f2') +
        ci(64.4, 43.6, 7.4, '#fbf8f2') +
        eyes(14.4, 43.6, '#fbf8f2') +
        hook(45, 8.4, 19)
    }
    if (sp === 'macaw') {
      const scarlet = ck === 'scarlet'
      face =
        p('M28 42C30 34 40 34 44 41C46 52 44 62 38 64C30 62 26 52 28 42Z', F) +
        p('M72 42C70 34 60 34 56 41C54 52 56 62 62 64C70 62 74 52 72 42Z', F) +
        `<g stroke="${scarlet ? '#c9453c' : '#33303c'}" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".7"><path d="M31 53Q36 55 41 53M32 57.4Q37 59 41 57.4M69 53Q64 55 59 53M68 57.4Q63 59 59 57.4"/></g>` +
        (scarlet ? '' : p('M30 30Q50 14 70 30Q50 24 30 30Z', X))
      front =
        eyes(14, 44.4, '#ffffff', '#e8cf6a') +
        p('M42 62Q50 58 58 62Q57 74 50 75Q43 74 42 62Z', '#2b2a32') +
        hook(40, 10, 31, K, scarlet ? '#c9a87c' : '#15141b') +
        (scarlet ? p('M44.6 62.6Q50 73 55.4 62.6Q53 69.4 50 71Q47 69.4 44.6 62.6Z', '#2b2a32') : '')
    }
    if (sp === 'cockatoo') {
      behind = up
        ? plume(25, X, [
            [-44, 0.8],
            [-22, 0.96],
            [24, 0.94],
            [46, 0.76],
            [0, 1.02],
          ]) +
          plume(15, H, [
            [-34, 0.9],
            [-12, 1],
            [12, 1],
            [34, 0.9],
          ])
        : p('M36 25C40 12 56 8 72 13C66 16 64 21 62 27Z', X) +
          p('M36 26C42 16 54 14 64 18C60 21 58 24 57 28Z', H)
      const blush = mix(F, ck === 'snow' ? '#f7d64a' : '#d85f80', 0.3)
      face = ci(33, 57, 7, blush) + ci(67, 57, 7, blush)
      front = eyes(13, 43, mix(H, '#8fa3b8', 0.45)) + hook(44.6, 8.6, 20)
    }
    if (sp === 'canary') {
      face =
        ell(50, 64, 19, 13, F) +
        p('M50 21C58 21 63 24 66 29Q50 24 34 29C37 24 42 21 50 21Z', X, 'opacity=".7"')
      front = eyes(15.6, 45, mix(H, '#ffffff', 0.4)) + cone(51, 6.4, 10)
    }
    if (sp === 'finch') {
      face =
        ell(31, 57, 9.6, 8.6, F) +
        ell(69, 57, 9.6, 8.6, F) +
        ln('M37 49Q39.6 56 37.6 64M63 49Q60.4 56 62.4 64', X, 2.5) +
        p('M30 72Q50 82 70 72V82H30Z', X)
      front = eyes(14.4, 43.6, mix(H, '#ffffff', 0.4)) + cone(49, 7.6, 13)
    }
    if (sp === 'grey') {
      face =
        p('M50 30C60 28 72 34 72 44C72 54 62 58 56 54H44C38 58 28 54 28 44C28 34 40 28 50 30Z', F) +
        `<g stroke="${mix(H, '#000000', 0.22)}" stroke-width="1.3" fill="none" stroke-linecap="round"><path d="M34 26q3 3 6 0q3 3 6 0q4 3 8 0q3 3 6 0q3 3 6 0M31 62q3 3.4 6.4 0q3 3.4 6 0M56.6 62q3 3.4 6 0q3.4 3.4 6.4 0M36 68q4 3.4 7 0M57 68q3 3.4 7 0"/></g>`
      front = eyes(13.4, 43.4, '#ffffff', '#f0d25a') + hook(43.6, 8.8, 21)
    }
    const chest =
      sp === 'finch'
        ? `<g stroke="${X}" stroke-width="1.8" fill="none" opacity=".75"><path d="M38 80Q50 86 62 80M37 86Q50 92 63 86M37 92Q50 98 63 92"/></g>`
        : sp === 'grey'
          ? `<g stroke="${mix(B, '#000000', 0.2)}" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M40 82q3.4 4 6.8 0q3.4 4 6.8 0q3.4 4 6.8 0M42 90q3.4 4 6.8 0q3.4 4 6.8 0M40 97q3.4 4 6.8 0q3.4 4 6.8 0q3.4 4 6.8 0"/></g>`
          : sp === 'macaw' && ck === 'scarlet'
            ? p('M25 90C25 80 28 74 33 70C36 77 37 84 37 90Z', X) +
              p('M75 90C75 80 72 74 67 70C64 77 63 84 63 90Z', X)
            : ''
    const y = 74
    const worn =
      wear === 'bandana'
        ? p(`M32 ${y}Q50 ${y + 13} 68 ${y}Q62 ${y + 21} 50 ${y + 27}Q38 ${y + 21} 32 ${y}Z`, W) +
          [
            [-10, 10],
            [0, 14],
            [10, 10],
            [-4, 20],
            [5, 20],
          ]
            .map(([dx, dy]) => ci(50 + dx!, y + dy!, 1.5, '#ffffff', 'opacity=".85"'))
            .join('')
        : wear === 'bow'
          ? p(
              `M50 ${y + 9}L37 ${y + 1.5}Q34.5 ${y + 9} 37 ${y + 17}ZM50 ${y + 9}L63 ${y + 1.5}Q65.5 ${y + 9} 63 ${y + 17}Z`,
              W,
            ) + p(rr(46.4, y + 5.2, 7.2, 7.8, 3), WD)
          : wear === 'muffler'
            ? p(`M58 ${y + 5}L68 ${y + 7}L70 102H59Z`, WD) +
              p(`M29 ${y - 4}Q50 ${y + 10} 71 ${y - 4}L72 ${y + 5}Q50 ${y + 20} 28 ${y + 5}Z`, W) +
              ln(
                `M36 ${y + 3}L35 ${y + 9}M45 ${y + 6}V${y + 12}M55 ${y + 6}V${y + 12}M64 ${y + 3}L65 ${y + 9}`,
                '#ffffff',
                1.8,
                'opacity=".7"',
              )
            : ''
    const scarf = wear === 'muffler'
    const picks: Record<string, unknown> = { species: sp, plumage: ck, wear, setting: place }
    if (sp === 'cockatiel' || sp === 'cockatoo' || opts.crest === 'up') picks.crest = crest
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      bg,
      [`<clipPath id="${CL}"><path d="${hd}"/></clipPath>`],
      ci(50, 56, 43, bg2) +
        back +
        chest +
        (scarf ? worn : '') +
        `<g transform="rotate(${tilt} 50 74)">${behind}${p(hd, H)}<g clip-path="url(#${CL})">${face}<path d="M66 18C82 34 76 62 58 77H82V18Z" fill="#000000" opacity=".09"/></g>${front}</g>` +
        (scarf ? '' : worn),
      picks,
      undefined,
      'circle',
    )
  },
}
