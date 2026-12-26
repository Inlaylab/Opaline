import type { Rendered, Style } from '../create.ts'
import {
  ci,
  ell,
  f1,
  framed,
  ln,
  mir,
  mixHex,
  p,
  pk,
  rr,
  shapeOf,
  SHAPE_NAMES,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { Shape } from '../parts/tile.ts'

export type MugsForm = 'classic' | 'round' | 'tall' | 'camp'
export type MugsGlaze =
  'plain' | 'stripes' | 'dots' | 'dip' | 'speckle' | 'checks' | 'daisies' | 'hills'
export type MugsDrink = 'cocoa' | 'latte' | 'tea' | 'matcha'
export type MugsFace = 'smile' | 'grin' | 'wink' | 'content' | 'wow'
export type MugsScheme = 'butter' | 'sky' | 'berry' | 'sage' | 'lilac' | 'clay' | 'mint' | 'night'
export type MugsOptions = {
  form?: MugsForm
  glaze?: MugsGlaze
  drink?: MugsDrink
  face?: MugsFace
  scheme?: MugsScheme
  palette?: PaletteName
  shape?: Shape | 'none'
}

/** Wall, table, mug, second glaze, third glaze. */
const SCHEMES: Record<MugsScheme, readonly [string, string, string, string, string]> = {
  butter: ['#fbe3a0', '#e9b765', '#f4f0e6', '#e8654a', '#3f7f8c'],
  sky: ['#bfe2f3', '#7fb4d6', '#fdf6e8', '#f3a63b', '#3a6ea8'],
  berry: ['#f7c9d4', '#d98aa4', '#c9446b', '#fbe6e2', '#f7c65a'],
  sage: ['#d6e6c4', '#9dbb86', '#4f8a68', '#f7efd6', '#f0a04b'],
  lilac: ['#ddd2f6', '#a998de', '#f7dce6', '#7d5fc4', '#f2b84c'],
  clay: ['#f6cfb4', '#d3835c', '#b9563c', '#f8e6cf', '#2f6f73'],
  mint: ['#c5ecdf', '#79c0a8', '#fff6e3', '#ee7f6d', '#2f8a78'],
  night: ['#33406f', '#4f5f9c', '#f6cf6e', '#f28a6a', '#fdf4df'],
}
export const MUGS_FORMS: readonly MugsForm[] = ['classic', 'round', 'tall', 'camp']
export const MUGS_GLAZES: readonly MugsGlaze[] = [
  'plain',
  'stripes',
  'dots',
  'dip',
  'speckle',
  'checks',
  'daisies',
  'hills',
]
export const MUGS_DRINKS: readonly MugsDrink[] = ['cocoa', 'latte', 'tea', 'matcha']
export const MUGS_FACES: readonly MugsFace[] = ['smile', 'grin', 'wink', 'content', 'wow']
export const MUGS_SCHEMES = Object.keys(SCHEMES) as readonly MugsScheme[]

/** Rim y, rim half width, body path and handle. */
const FORMS: Record<MugsForm, readonly [number, number, string, string]> = {
  classic: [
    33,
    28,
    'M19 33H75V76C75 85 69 89 61 89H33C25 89 19 85 19 76Z',
    'M74 43C92 40 96 50 95 58C94 68 84 75 73 73',
  ],
  round: [
    36,
    24,
    'M23 36H71C81 46 82 62 76 74C71 84 62 89 47 89S23 84 18 74C12 62 13 46 23 36Z',
    'M77 50C92 45 97 54 95 62C93 71 84 75 76 72',
  ],
  tall: [
    25,
    24,
    'M23 25H71L68.4 82C68 87 65 89 61 89H33C29 89 26 87 25.6 82Z',
    'M70 36C88 32 92 44 91 54C90 66 80 72 68 70',
  ],
  camp: [
    33,
    29,
    'M18 33H76V82C76 87 73 89 69 89H25C21 89 18 87 18 82Z',
    'M76 42C90 40 93 48 93 58S88 76 76 74',
  ],
}
/** The drink and its lighter top. */
const DRINKS: Record<MugsDrink, readonly [string, string]> = {
  cocoa: ['#6b3f2c', '#8a5a40'],
  latte: ['#b98356', '#f4e2c4'],
  tea: ['#c9762c', '#e6a150'],
  matcha: ['#8fb04e', '#c6dc8e'],
}
const dk = (c: string, t: number) => mixHex(c, '#14121c', t)
const lt = (c: string, t: number) => mixHex(c, '#ffffff', t)
const G = (t: string, s: string) => `<g transform="${t}">${s}</g>`
const INK = '#2c2130'

/** Warm mugs with a smile, steaming on a table. */
export const mugs: Style<MugsOptions> = {
  name: 'mugs',
  options: {
    form: MUGS_FORMS,
    glaze: MUGS_GLAZES,
    drink: MUGS_DRINKS,
    face: MUGS_FACES,
    scheme: MUGS_SCHEMES,
    // `inverted` turns the white mug black and its dark face pale: the face is lost.
    palette: PRESETS.all.filter((p) => p !== 'inverted'),
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('mugs')
    const form = pk(g, opts.form, MUGS_FORMS)
    const gz = pk(g, opts.glaze, MUGS_GLAZES)
    const dr = pk(g, opts.drink, MUGS_DRINKS)
    const fc = pk(g, opts.face, MUGS_FACES)
    const sk = pk(g, opts.scheme, MUGS_SCHEMES)
    const [BG, TB, A, B, C] = SCHEMES[sk]
    const flip = g.next() < 0.5
    const ex = g.float(-2, 2)
    const ew = g.float(9.6, 13.4)
    const pts = Array.from(
      { length: 18 },
      () => [g.float(18, 76), g.float(34, 88), g.float(0.6, 1.5)] as const,
    )
    const st2 = g.int(0, 1)
    const K = id('mu')

    const [ry, rw, B0, H] = FORMS[form]
    const cx = 47
    const fy = form === 'tall' ? 56 : 61
    const Z: Record<MugsGlaze, () => string> = {
      plain: () => '',
      stripes: () =>
        [42, 52, 62, 72, 82]
          .map((y, i) =>
            p(`M0 ${y}Q47 ${y + 5} 100 ${y}V${y + 4.6}Q47 ${y + 9.6} 0 ${y + 4.6}Z`, i % 2 ? C : B),
          )
          .join(''),
      dots: () =>
        [
          [22, 44],
          [34, 42],
          [60, 42],
          [72, 46],
          [20, 60],
          [75, 62],
          [24, 76],
          [36, 84],
          [50, 86],
          [62, 82],
          [73, 76],
          [47, 40],
        ]
          .map(([x, y]) => ci(x!, y!, 3, B))
          .join(''),
      dip: () =>
        p('M0 66C12 62 20 72 30 68S48 62 58 68S76 72 100 64V100H0Z', B) +
        p(
          'M0 66C12 62 20 72 30 68S48 62 58 68S76 72 100 64V67C76 75 68 71 58 71S40 65 30 71S12 65 0 69Z',
          lt(B, 0.3),
        ),
      speckle: () => pts.map(([x, y, r]) => ell(x, y, r * 1.2, r, B)).join(''),
      checks: () =>
        Array.from({ length: 14 }, (_, i) => {
          const y = 70 + (i > 6 ? 9 : 0)
          return (
            p(`M${14 + (i % 7) * 10} ${y}h5v9h-5Z`, B) +
            p(`M${19 + (i % 7) * 10} ${y}h5v9h-5Z`, i > 6 ? B : C, 'opacity=".85"')
          )
        }).join(''),
      daisies: () =>
        [
          [25, 45],
          [69, 44],
          [22, 72],
          [72, 74],
          [47, 82],
          [35, 84],
        ]
          .map(
            ([x, y], i) =>
              [0, 60, 120]
                .map((a) =>
                  G(`translate(${x} ${y}) rotate(${a})`, ell(0, 0, 5, 1.9, i % 2 ? C : B)),
                )
                .join('') + ci(x!, y!, 1.9, i % 2 ? B : C),
          )
          .join(''),
      hills: () =>
        p('M0 74Q20 62 40 72T100 68V100H0Z', C) +
        p('M0 82Q26 72 52 81T100 78V100H0Z', B) +
        ci(68, 46, 5, B),
    }
    const [dr0, dr1] = DRINKS[dr]
    const topS =
      ell(cx, ry, rw, 6.4, lt(A, 0.35)) +
      ell(cx, ry + 0.6, rw - 3, 4.7, dr0) +
      (dr === 'cocoa'
        ? [
            [-9, -1.4, 5],
            [4, -2.4, 5.4],
            [13, 0, 4.4],
          ]
            .map(
              ([x, y, w]) =>
                p(rr(cx + x! - w!, ry + y! - 4.4, w! * 2, 7, 2.6), '#fff8ef') +
                p(rr(cx + x! - w!, ry + y! + 0.2, w! * 2, 2.4, 1.2), '#e8d6c6'),
            )
            .join('')
        : dr === 'latte'
          ? p(
              `M${cx} ${ry + 4}C${cx - 13} ${ry} ${cx - 8} ${ry - 3.4} ${cx} ${ry - 1}C${cx + 8} ${ry - 3.4} ${cx + 13} ${ry} ${cx} ${ry + 4}Z`,
              dr1,
            )
          : dr === 'tea'
            ? ell(cx - 4, ry, 9, 1.8, dr1)
            : ell(cx, ry + 0.6, rw - 9, 2.8, dr1) + ell(cx, ry + 0.6, rw - 16, 1.4, dr0))
    const tag =
      dr === 'tea'
        ? ln(
            `M${cx - 12} ${ry}C${cx - 20} ${ry + 3} ${cx - 19} ${ry + 8} ${cx - 19} ${ry + 12}`,
            '#fff8ec',
            1.3,
          ) +
          p(`M${cx - 24} ${ry + 12}h10v9l-5 3.4l-5 -3.4Z`, C) +
          ci(cx - 19, ry + 17, 1.8, '#fff8ec')
        : ''
    const sy = ry - 8
    // Two wisps of steam, or one heart-shaped puff.
    const steam = st2
      ? ln(
          `M${cx - 9} ${sy}C${cx - 15} ${sy - 6} ${cx - 3} ${sy - 10} ${cx - 9} ${sy - 17}M${cx + 9} ${sy}C${cx + 3} ${sy - 6} ${cx + 15} ${sy - 10} ${cx + 9} ${sy - 17}`,
          '#ffffff',
          4,
          'opacity=".72"',
        )
      : p(
          `M${cx} ${sy + 1}C${cx - 13} ${sy - 7} ${cx - 10} ${sy - 16} ${cx - 4.4} ${sy - 16}Q${cx - 1} ${sy - 16} ${cx} ${sy - 12.6}Q${cx + 1} ${sy - 16} ${cx + 4.4} ${sy - 16}C${cx + 10} ${sy - 16} ${cx + 13} ${sy - 7} ${cx} ${sy + 1}Z`,
          '#ffffff',
          'opacity=".8"',
        )
    const eL = cx - ew + ex
    const eR = cx + ew + ex
    const mX = cx + ex
    const eye = (x: number) => ell(x, fy, 3.5, 4.3, INK) + ci(x + 1.2, fy - 1.6, 1.3, '#ffffff')
    const arc = (x: number) =>
      ln(`M${f1(x - 4)} ${fy + 1.4}Q${f1(x)} ${fy - 4.4} ${f1(x + 4)} ${fy + 1.4}`, INK, 2.6)
    // A busy glaze or a dark mug gets a pale patch behind the face, so it reads.
    const busy =
      gz === 'stripes' ||
      gz === 'dots' ||
      gz === 'speckle' ||
      gz === 'daisies' ||
      A[1] === 'c' ||
      A[1] === 'b' ||
      A === '#4f8a68'
    const face =
      (busy
        ? ell(
            mX,
            fy + 3.4,
            ew + 13,
            15.4,
            sk === 'berry' || sk === 'clay' || sk === 'sage' ? '#fdf1e2' : lt(A, 0.5),
          )
        : '') +
      (fc === 'wink'
        ? eye(eL) + arc(eR)
        : fc === 'content'
          ? arc(eL) + arc(eR)
          : eye(eL) + eye(eR)) +
      (fc === 'grin'
        ? p(
            `M${f1(mX - 6.4)} ${fy + 5}H${f1(mX + 6.4)}C${f1(mX + 6)} ${fy + 14} ${f1(mX - 6)} ${fy + 14} ${f1(mX - 6.4)} ${fy + 5}Z`,
            '#7a2436',
          ) +
          p(
            `M${f1(mX - 3.6)} ${fy + 10.6}Q${f1(mX)} ${fy + 8} ${f1(mX + 3.6)} ${fy + 10.6}Q${f1(mX)} ${fy + 13} ${f1(mX - 3.6)} ${fy + 10.6}Z`,
            '#f08a94',
          )
        : fc === 'wow'
          ? ell(mX, fy + 8, 3, 3.8, '#7a2436')
          : ln(
              `M${f1(mX - 5)} ${fy + 5.4}Q${f1(mX)} ${fy + 11.4} ${f1(mX + 5)} ${fy + 5.4}`,
              INK,
              2.6,
            )) +
      ell(eL - 5, fy + 6.4, 3.6, 2.3, '#f2708a', 'opacity=".5"') +
      ell(eR + 5, fy + 6.4, 3.6, 2.3, '#f2708a', 'opacity=".5"')
    const mug =
      ln(H, dk(A, 0.16), 9.4) +
      ln(H, A, 6.4) +
      p(B0, A) +
      `<g clip-path="url(#${K})">${Z[gz]()}${p('M60 20H100V100H52C66 84 68 50 60 20Z', '#14121c', 'opacity=".1"')}${form === 'camp' ? p('M0 84H100V90H0Z', C) : ''}${ln(`M${cx - rw + 6} ${ry + 13}V${ry + 30}`, '#ffffff', 3, 'opacity=".55"')}</g>` +
      topS +
      (form === 'camp'
        ? `<ellipse cx="${cx}" cy="${ry}" rx="${rw}" ry="6.4" fill="none" stroke="${C}" stroke-width="2"/>`
        : '') +
      face +
      tag
    const shape = shapeOf(opts.shape, 'circle')
    // With no tile the table goes too: only its shadow stays under the mug.
    const body =
      (shape === 'none' ? '' : p('M0 80H100V100H0Z', TB)) +
      ell(50, 89, 36, 4.4, dk(TB, 0.45), 'opacity=".32"') +
      G('translate(50 53) scale(.92) translate(-53 -51)', steam + mug)
    return framed(
      id,
      shape,
      BG,
      [`<clipPath id="${K}"><path d="${B0}"/></clipPath>`],
      flip ? mir(body) : body,
      { form, glaze: gz, drink: dr, face: fc, scheme: sk },
      undefined,
      'circle',
    )
  },
}
