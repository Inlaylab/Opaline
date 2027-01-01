import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  subject: [
    'whale',
    'cat',
    'bird',
    'moon',
    'mountain',
    'pear',
    'snail',
    'boat',
    'flower',
    'mushroom',
    'teacup',
    'fish',
    'cactus',
    'bear',
    'sun',
    'balloon',
    'butterfly',
    'fox',
    'cloud',
    'acorn',
  ],
  mark: ['ring', 'waves', 'none', 'heart', 'date', 'air'],
  scheme: ['own', 'mate', 'sky', 'sand', 'rose', 'forest', 'night', 'plum', 'lemon', 'teal'],
  card: ['frame', 'band', 'corner', 'arch', 'oval'],
} as const
const PAPER = '#fffaf0'
/** Value on the stamp: a stroke for each numeral, drawn on a 6 by 9 grid. */
const DIGITS: Record<string, string> = {
  '1': 'M1 2L3.4 0V9',
  '2': 'M0 2C0 -1 6 -1 6 2.4C6 5 0 6 0 9H6',
  '3': 'M0 0H6L3 3.6C7 3.6 7 9 3 9C1.4 9 .4 8.4 0 7.4',
  '5': 'M5.6 0H1L.6 4C7 2.6 7 9 3 9C1.4 9 .4 8.4 0 7.4',
  '7': 'M0 0H6L2.4 9',
  '9': 'M5.8 3A2.9 2.9 0 1 0 2.9 6C5.4 6 5.8 3 5.8 3C5.8 6 5 8 3 9',
}

export type PostageOptions = FamilyOptions<typeof PARTS>

/** Postage: one big stamp, torn off the sheet and already on its way to you. */
export const postage: Style<PostageOptions> = /* @__PURE__ */ family({
  name: 'postage',
  parts: PARTS,
  palettes: PRESETS.characters,
  draw({ g, p, h, o, deep, inside }) {
    const lean = g.pick([-9, -6, -3, 4, 7, 10])
    const value = g.pick(Object.keys(DIGITS))
    const B: Lch = (
      {
        own: [0.74, 0.13, h],
        mate: [0.8, 0.12, o],
        sky: [0.8, 0.09, 230],
        sand: [0.88, 0.07, 80],
        rose: [0.8, 0.11, 10],
        forest: [0.56, 0.11, 155],
        night: [0.36, 0.1, 272],
        plum: [0.46, 0.13, 335],
        lemon: [0.9, 0.13, 98],
        teal: [0.66, 0.1, 195],
      } satisfies Record<string, Lch>
    )[p.scheme]
    const dark = B[0] < 0.6
    const ground = col(B)
    const low = col([B[0] - 0.09, B[1] + 0.01, B[2] - 10])
    const a: Lch =
      Math.abs(((((h - B[2]) % 360) + 540) % 360) - 180) < 40 && p.scheme !== 'own'
        ? [0.8, 0.14, o + 150]
        : p.scheme === 'own'
          ? [0.86, 0.12, o]
          : [0.76, 0.15, h]
    const A = col(a)
    const A2 = col([a[0] - 0.14, a[1], a[2] - 8])
    const INK = lch(0.25, 0.05, B[2])
    const W = '#fff8e8'
    const red = lch(0.62, 0.2, 26)
    const green = lch(0.64, 0.14, 145)
    // The drawing, then where an animal's eyes go. Nothing else on a stamp has a face.
    type Obj = [string, ...(readonly [number, number])[]]
    const [art, ...eyes] = (
      {
        whale: () => [
          path('M14 74Q24 68 34 74T54 74T74 74T94 74V94H14Z', low) +
            ln('M44 30C42 20 34 20 32 26M44 30C46 20 54 20 56 26', W, 3) +
            path(
              'M20 54C20 36 36 32 50 34C64 36 70 46 74 48C80 46 80 38 86 34C90 52 82 76 52 76C32 76 20 68 20 54Z',
              A,
            ) +
            path('M22 62C34 70 60 70 78 62C72 72 62 76 52 76C36 76 26 70 22 62Z', W),
          [36, 52],
        ],
        cat: () => [
          path('M28 92C26 74 34 64 50 64C66 64 74 74 72 92Z', A2) +
            path('M28 50L27 24L42 34H58L73 24L72 50C74 62 64 70 50 70C36 70 26 62 28 50Z', A) +
            path('M44 34H56L50 44Z', A2) +
            ln('M34 57L24 55M34 60L25 63M66 57L76 55M66 60L75 63', INK, 1.4),
          [40, 51],
          [60, 51],
        ],
        bird: () => [
          ln('M16 82L84 70', lch(0.45, 0.07, 55), 3.6) +
            path('M70 74C66 66 70 60 76 58C80 64 78 70 70 74Z', green) +
            path(
              'M36 34C50 28 64 40 64 54C70 58 78 58 84 56C76 74 58 80 46 76C30 70 24 46 36 34Z',
              A,
            ) +
            path('M44 56C54 52 66 56 70 62C62 72 48 70 44 56Z', A2) +
            path('M31 42L18 46L30 50Z', lch(0.78, 0.16, 65)),
          [41, 43],
        ],
        moon: () => [
          [
            [24, 32],
            [78, 30],
            [74, 78],
            [22, 74],
          ]
            .map(([x, y]) => ci(x!, y!, 1.8, W))
            .join('') +
            ci(50, 54, 25, lch(0.93, 0.08, 95)) +
            path('M50 29A25 25 0 0 1 50 79C66 68 66 40 50 29Z', lch(0.84, 0.1, 88)) +
            ci(36, 42, 4, lch(0.84, 0.1, 88)) +
            ci(62, 74, 3, lch(0.76, 0.1, 80)),
        ],
        mountain: () => [
          ci(70, 36, 10, lch(0.88, 0.14, 88)) +
            path('M10 94L62 40L96 94Z', A2) +
            path('M10 94L42 28L76 94Z', A) +
            path('M42 28L31 51L37 47L42 53L48 47L53.6 50.6Z', W),
        ],
        pear: () => [
          path(
            'M50 32C59 32 60 42 62 50C66 56 72 62 72 72C72 84 62 90 50 90C38 90 28 84 28 72C28 62 34 56 38 50C40 42 41 32 50 32Z',
            A,
          ) +
            path(
              'M56 33C60 42 60 48 62 52C70 62 62 84 50 90C62 90 72 84 72 72C72 62 66 56 62 50C60 42 59 34 56 33Z',
              A2,
            ) +
            ln('M50 32Q50 26 54 22', lch(0.42, 0.07, 55), 3) +
            path('M53 27C60 16 72 20 74 24C68 32 60 32 53 27Z', green),
        ],
        snail: () => [
          ln('M28 52L22 40M34 51L35 38', W, 3) +
            ci(22, 39, 2.6, W) +
            ci(35, 37, 2.6, W) +
            path(
              'M20 62C20 50 38 50 40 62C42 72 48 78 58 78H84C84 86 76 88 66 88H36C24 88 20 74 20 62Z',
              W,
            ) +
            ci(60, 58, 23, A) +
            ln('M60 73A15 15 0 1 1 75 58A10 10 0 1 1 62 48', A2, 3.4),
        ],
        boat: () => [
          path('M14 76Q24 70 34 76T54 76T74 76T94 76V96H14Z', low) +
            ln('M52 66V24', lch(0.42, 0.07, 55), 3) +
            path('M54 26L78 60H54Z', W) +
            path('M49 32V60H30Z', A) +
            path('M22 64H82C80 78 70 84 52 84C34 84 24 78 22 64Z', red),
        ],
        flower: () => [
          ln('M50 64V96', green, 4) +
            path(
              'M50 88C40 88 34 80 34 74C44 74 50 80 50 88ZM50 82C60 82 66 74 66 68C56 68 50 74 50 82Z',
              green,
            ) +
            Array.from(
              { length: 9 },
              (_, i) =>
                `<g transform="rotate(${i * 40} 50 48)">${ell(50, 29, 7, 11, i % 2 ? A : A2)}</g>`,
            ).join('') +
            ci(50, 48, 15, lch(0.87, 0.14, 90)),
        ],
        mushroom: () => [
          path('M40 58H60C60 74 62 82 66 90H34C38 82 40 74 40 58Z', W) +
            path('M50 26C74 26 84 44 82 56C80 64 20 64 18 56C16 44 26 26 50 26Z', red) +
            ci(36, 44, 5, W) +
            ci(56, 37, 6, W) +
            ci(71, 50, 4, W),
        ],
        teacup: () => [
          ln('M40 36Q36 30 40 25T40 16M56 36Q52 30 56 25T56 16', W, 3) +
            path('M70 50C88 46 88 74 66 72L67 66C78 68 78 52 70 57Z', W) +
            path('M24 42H74C74 66 64 78 49 78C34 78 24 66 24 42Z', A) +
            path('M24 42H74V48H24Z', A2) +
            ell(49, 82, 32, 5, W),
        ],
        fish: () => [
          ci(24, 34, 3, W, 'fill-opacity=".7"') +
            ci(30, 26, 2, W, 'fill-opacity=".7"') +
            path('M70 54L88 38V72Z', A2) +
            path('M46 36L60 26L66 42Z', A2) +
            path('M18 56C26 36 54 30 76 54C54 80 26 76 18 56Z', A) +
            ln('M56 44Q62 55 56 66', A2, 3.4),
          [32, 53],
        ],
        cactus: () => [
          path('M10 82H94V96H10Z', lch(0.84, 0.09, 75)) +
            path(
              'M40 84V66C28 66 24 60 24 48H32C32 54 34 56 40 56V42C40 26 62 26 62 42V60C68 60 70 56 70 50H78C78 62 74 70 62 70V84Z',
              lch(0.62, 0.13, 150),
            ) +
            [0, 72, 144, 216, 288]
              .map(
                (t) =>
                  `<g transform="rotate(${t} 51 29)">${ell(51, 24, 2.8, 4.4, lch(0.72, 0.18, 0))}</g>`,
              )
              .join(''),
        ],
        bear: () => [
          path('M20 96C20 78 34 70 50 70C66 70 80 78 80 96Z', A2) +
            two(ci(30, 34, 9, A) + ci(30, 34, 4.6, A2)) +
            path(
              'M50 28C68 28 76 40 76 52C76 66 64 74 50 74C36 74 24 66 24 52C24 40 32 28 50 28Z',
              A,
            ) +
            ell(50, 61, 11, 8, W) +
            ell(50, 57.6, 4, 2.8, INK),
          [40, 48],
          [60, 48],
        ],
        sun: () => [
          Array.from(
            { length: 14 },
            (_, i) =>
              `<path d="M46 30L50 18L54 30Z" fill="${W}" transform="rotate(${i * 25.7} 50 54)"/>`,
          ).join('') +
            ci(50, 54, 22, lch(0.86, 0.15, 86)) +
            path('M50 32A22 22 0 0 1 50 76C64 66 64 42 50 32Z', lch(0.78, 0.16, 74)),
        ],
        balloon: () => [
          path('M8 84Q28 74 50 84T98 82V98H8Z', low) +
            ln('M40 64L44 76M60 64L56 76', W, 1.8) +
            path('M43 76H57V86H43Z', lch(0.55, 0.09, 55)) +
            path(
              'M50 20C68 20 76 32 74 46C72 56 64 62 60 66H40C36 62 28 56 26 46C24 32 32 20 50 20Z',
              A,
            ) +
            path('M50 20C42 30 42 54 46 66H54C58 54 58 30 50 20Z', W),
        ],
        butterfly: () => [
          two(
            path('M48 50C38 22 14 24 16 42C18 56 36 58 48 54Z', A) +
              path('M48 54C34 54 22 64 28 76C36 86 46 70 49 60Z', A2) +
              ci(28, 40, 4.6, W),
          ) +
            ln('M49 36Q46 26 40 24M51 36Q54 26 60 24', INK, 2) +
            ell(50, 54, 5.4, 19, INK) +
            ci(50, 39, 8, lch(0.86, 0.12, 80)),
        ],
        fox: () => [
          path('M24 96C24 82 36 74 50 74C64 74 76 82 76 96Z', lch(0.66, 0.17, 45)) +
            path(
              'M26 24L42 36H58L74 24L76 50C74 62 58 72 50 78C42 72 26 62 24 50Z',
              lch(0.7, 0.18, 48),
            ) +
            path(
              'M25 52C36 50 44 58 50 78C42 72 27 62 25 52ZM75 52C64 50 56 58 50 78C58 72 73 62 75 52Z',
              W,
            ) +
            ell(50, 75, 3.6, 2.8, INK),
          [39, 51],
          [61, 51],
        ],
        cloud: () => [
          ln('M30 76L26 86M44 78L40 88M58 78L54 88M72 76L68 86', A, 3.6) +
            path(
              'M30 72C14 72 14 52 28 50C28 34 48 30 56 42C66 36 78 44 76 54C88 58 84 72 74 72Z',
              W,
            ) +
            path(
              'M30 72C22 72 18 67 18 62C34 68 66 68 82 62C82 68 80 72 74 72Z',
              lch(0.88, 0.04, 240),
            ),
        ],
        acorn: () => [
          path('M30 50H70C72 72 60 86 50 92C40 86 28 72 30 50Z', lch(0.72, 0.12, 68)) +
            path('M56 50H70C72 72 60 86 50 92C58 80 60 64 56 50Z', lch(0.62, 0.12, 60)) +
            path('M26 50C24 32 38 30 50 30C62 30 76 32 74 50Q50 58 26 50Z', lch(0.45, 0.08, 52)) +
            ln('M50 30V22', lch(0.45, 0.08, 52), 4) +
            path('M52 25C58 14 70 16 74 20C68 30 60 30 52 25Z', green),
        ],
      } satisfies Record<(typeof PARTS.subject)[number], () => Obj>
    )[p.subject]()
    const gaze = eyes.map(([x, y]) => ci(x, y, 2.9, INK) + ci(x - 0.9, y - 1, 0.9, W)).join('')
    const plate = {
      frame: 'M14 14H86V88H14Z',
      band: 'M14 14H86V88H14Z',
      corner: 'M14 14H86V88H14Z',
      arch: 'M14 88V44C14 24 30 14 50 14C70 14 86 24 86 44V88Z',
      oval: 'M50 13C74 13 86 30 86 51C86 72 74 89 50 89C26 89 14 72 14 51C14 30 26 13 50 13Z',
    }[p.card]
    const on = dark ? W : INK
    const num = (x: number, y: number, s: number, c: string) =>
      `<g transform="translate(${x} ${y}) scale(${s})">${ln(DIGITS[value]!, c, 1.9)}</g>`
    const trim = {
      frame: ln('M18 18H82V84H18Z', on, 1.4, 'stroke-opacity=".55"') + num(21.6, 21.6, 1, on),
      band:
        path('M14 14H30V88H14Z', INK) +
        num(19, 19, 1, W) +
        ln('M19 82H25M19 77H25M19 72H25', W, 1.5),
      corner: path('M62 14H86V38Z', INK) + num(75.6, 17, 0.84, W),
      arch: path('M14 14H30Q14 22 14 38ZM86 14H70Q86 22 86 38Z', low) + num(77, 78, 0.84, on),
      oval: num(15, 15, 0.9, INK) + num(79, 79, 0.9, INK),
    }[p.card]
    // The perforation: ten bites a side, cut into the paper itself so the background shows through.
    const teeth = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    const bumpy =
      `M8 8` +
      teeth.map(() => 'a2.4 2.4 0 0 0 4.8 0h3.6').join('') +
      'V8' +
      teeth.map(() => 'a2.4 2.4 0 0 0 0 4.8v3.8').join('') +
      'H92' +
      teeth.map(() => 'a2.4 2.4 0 0 0 -4.8 0h-3.6').join('') +
      teeth.map(() => 'a2.4 2.4 0 0 0 0 -4.8v-3.8').join('') +
      'Z'
    const post = lch(0.25, 0.04, 265)
    const mark = {
      none: '',
      ring: `<g fill="none" stroke="${post}" stroke-opacity=".62"><circle cx="84" cy="20" r="17" stroke-width="2"/><circle cx="84" cy="20" r="11" stroke-width="1.3"/><path d="M76 17H92M76 20H92M76 23H92" stroke-width="1.5"/></g>`,
      waves: ln(
        'M56 12Q62 8 68 12T80 12T92 12T104 12M56 18Q62 14 68 18T80 18T92 18T104 18M56 24Q62 20 68 24T80 24T92 24T104 24',
        post,
        1.8,
        'stroke-opacity=".6"',
      ),
      heart:
        `<g fill="none" stroke="${red}" stroke-opacity=".8"><circle cx="85" cy="82" r="13" stroke-width="2"/></g>` +
        path('M85 90C77 84 79 76 85 80C91 76 93 84 85 90Z', red, 'fill-opacity=".8"'),
      date: `<g transform="rotate(12 82 84)">${path('M66 76H100V92H66Z', 'none', `stroke="${post}" stroke-width="1.8" stroke-opacity=".65"`)}${ln('M70 81H76M80 81H85M89 81H95M70 87H95', post, 2, 'stroke-opacity=".65"')}</g>`,
      air:
        ln('M-2 104L10 92M8 108L20 96M90 4L102 -8M80 2L92 -10', red, 4) +
        path(
          'M68 78L96 68L86 92L81 83Z',
          W,
          `stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"`,
        ) +
        ln('M81 83L96 68', INK, 1.4),
    }[p.mark]
    return {
      body: `<g transform="translate(6.5 6.5) scale(.87) rotate(${lean} 50 50)">${path(bumpy, lch(deep ? 0.26 : 0.6, 0.08, h), 'fill-opacity=".4" transform="translate(2.6 3)"')}${path(bumpy, PAPER)}${inside(plate, path('M8 8H92V94H8Z', ground) + path('M8 66Q30 58 52 66T96 64V96H8Z', low, 'fill-opacity=".55"') + art + gaze)}${trim}${mark}</g>`,
    }
  },
})
