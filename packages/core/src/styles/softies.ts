import type { Style } from '../create.ts'
import { col, family, lineOn, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { clean } from '../parts/skin.ts'

const PARTS = {
  animal: [
    'bear',
    'bunny',
    'cat',
    'dog',
    'elephant',
    'lamb',
    'dragon',
    'duck',
    'mouse',
    'monster',
    'fox',
    'koala',
    'pig',
  ],
  pattern: ['halves', 'whole', 'quarters', 'brow', 'mask'],
  eyes: ['bead', 'felt', 'sleepy', 'happy', 'wink', 'heart', 'daisy', 'odd'],
  mouth: ['smile', 'whisker', 'tongue', 'dot', 'wobble', 'grin'],
  material: ['felt', 'fleece', 'corduroy', 'gingham', 'dots'],
  accessory: [
    'none',
    'beret',
    'beanie',
    'bow',
    'flower',
    'cherry',
    'crown',
    'headphones',
    'party',
    'sprout',
    'glasses',
    'muffler',
    'heart',
  ],
  scheme: ['own', 'oat', 'mate', 'cocoa', 'berry'],
} as const
const HEAD = 'M50 19C71 19 84 32 84 50C84 69 69 79 50 79C31 79 16 69 16 50C16 32 29 19 50 19Z'
const SEAM = 'M50 24C68 24 79 35 79 50C79 65 66 74 50 74C34 74 21 65 21 50C21 35 32 24 50 24Z'
const WHITE = '#ffffff'

export type SoftiesOptions = FamilyOptions<typeof PARTS>

/** Softies: toys sewn by hand from leftover cloth, no two pieces quite the same. */
export const softies: Style<SoftiesOptions> = /* @__PURE__ */ family({
  name: 'softies',
  parts: PARTS,
  rare: { accessory: 0.42 },
  palettes: PRESETS.characters,
  draw({ g, p, h, m, o, form, inside }) {
    const patch = g.next()
    const c = clean(
      (
        {
          own: [0.72, 0.13, h],
          oat: [0.88, 0.045, 80],
          mate: [0.74, 0.12, o],
          cocoa: [0.5, 0.07, 48],
          berry: [0.58, 0.14, 350],
        } satisfies Record<string, Lch>
      )[p.scheme] as Lch,
    )
    const C = col(c)
    const dim: Lch = [c[0] - 0.09, c[1], c[2]]
    const second: Lch = c[0] > 0.8 ? [0.72, 0.12, h] : [0.95, 0.03, 85]
    const U = col(second)
    const thread = c[0] > 0.6 ? lch(c[0] - 0.24, c[1] + 0.01, c[2]) : lch(c[0] + 0.24, c[1], c[2])
    const dash = (d: string, k = thread, w = 1.5) => ln(d, k, w, 'stroke-dasharray="3.4 3"')
    const ink = lineOn(C)
    const weave = (kind: string, thread: string): string =>
      ({
        felt: '',
        fleece: '',
        corduroy: ln(
          Array.from({ length: 15 }, (_, i) => `M${i * 7.2} 0V104`).join(''),
          thread,
          1.3,
          'stroke-opacity=".45"',
        ),
        gingham:
          ln('M8 0V104M28 0V104M48 0V104M68 0V104M88 0V104', thread, 9, 'stroke-opacity=".2"') +
          ln('M0 12H100M0 32H100M0 52H100M0 72H100M0 92H100', thread, 9, 'stroke-opacity=".2"'),
        dots: [22, 42, 62, 82, 32, 52, 72, 22, 42, 62, 82, 32, 52, 72]
          .map((x, i) =>
            ci(
              x,
              [28, 28, 28, 28, 38, 38, 38, 66, 66, 66, 66, 76, 76, 76][i]!,
              2.6,
              U,
              'fill-opacity=".8"',
            ),
          )
          .join(''),
      })[kind as 'felt']
    const cloth = weave(p.material, thread)
    // The second cloth: a near colour in another weave, cut to follow the seams.
    const second2 = clean([
      c[0] + (c[0] > 0.6 ? -0.07 : 0.08),
      Math.max(0.09, c[1]),
      c[2] + g.pick([-70, 55, 110]),
    ])
    const other = weave(
      { felt: 'gingham', fleece: 'dots', corduroy: 'felt', gingham: 'corduroy', dots: 'felt' }[
        p.material
      ],
      lch(second2[0] - 0.2, second2[1], second2[2]),
    )
    const cut2 = {
      whole: '',
      halves: 'M50 0H104V104H50Z',
      quarters: 'M50 0H104V48H50V104H-4V48H50Z',
      brow: 'M-4 -4H104V34Q50 48 -4 34Z',
      mask: 'M50 62C38 72 20 64 19 48C18 34 40 32 50 42C60 32 82 34 81 48C80 64 62 72 50 62Z',
    }[p.pattern]
    const pieced = cut2
      ? inside(cut2, path('M0 0H104V104H0Z', col(second2)) + other) +
        (p.pattern === 'halves' ? '' : ln(cut2, thread, 1.4, 'stroke-dasharray="3.4 3"'))
      : ''
    // Fleece is a cloud of small loops round the outline.
    const loops = (x: number, y: number, rx: number, ry: number, n: number, r: number, k: string) =>
      Array.from({ length: n }, (_, i) =>
        ci(
          x + rx * Math.cos((i * 2 * Math.PI) / n),
          y + ry * Math.sin((i * 2 * Math.PI) / n),
          r,
          k,
        ),
      ).join('')
    const fuzzy = p.material === 'fleece' || p.animal === 'lamb'
    const ear = (d: string, inner: string, seam = '') =>
      two(path(d, col(dim)) + path(inner, U) + (seam && dash(seam, thread, 1.2)))
    const back = {
      bear: () => two(ci(24, 26, 13, col(dim)) + ci(24, 26, 7.4, U)),
      bunny: () =>
        ear(
          'M26 34C14 12 20 -2 30 0C42 2 44 20 42 32Z',
          'M30 28C22 12 26 5 31 6C37 8 38 20 37 28Z',
        ),
      cat: () => ear('M17 46L16 12C17 7 23 8 27 11L46 24Z', 'M23 32L22 18L35 26Z'),
      dog: () => '',
      elephant: () =>
        two(
          path('M28 30C8 18 -6 32 0 54C6 74 24 70 28 58Z', col(dim)) +
            path('M24 36C12 30 4 38 7 53C11 64 20 62 23 55Z', U),
        ),
      lamb: () =>
        two(path('M22 42C8 36 0 44 2 54C10 58 20 54 26 48Z', col(dim))) +
        loops(50, 47, 32, 27, 15, 9.5, lch(0.97, 0.015, 85)),
      dragon: () =>
        two(path('M30 26C26 14 30 6 38 4C40 12 42 18 44 24Z', U)) +
        [-26, 0, 26]
          .map(
            (a) =>
              `<g transform="rotate(${a} 50 50)">${path('M43 22L50 8L57 22Z', lch(0.72, 0.15, o))}</g>`,
          )
          .join(''),
      duck: () => path('M44 22C40 10 46 4 52 2C50 8 56 8 60 6C58 14 58 18 56 23Z', col(dim)),
      mouse: () => two(ci(21, 26, 16, col(dim)) + ci(21, 26, 10, U)),
      fox: () => ear('M15 44L13 8C14 3 20 4 25 8L46 24Z', 'M21 32L19 15L34 26Z'),
      koala: () => two(ci(17, 34, 17, col(dim)) + ci(17, 34, 10.5, U)),
      pig: () =>
        two(
          path('M20 40C12 24 14 12 20 8C32 10 40 18 44 26Z', col(dim)) +
            path('M24 32C19 22 20 16 22.6 14C30 16 34 21 36 26Z', U),
        ),
      monster: () =>
        [-46, -23, 0, 23, 46]
          .map(
            (a) =>
              `<g transform="rotate(${a} 50 52)">${path('M44 24C42 12 46 6 50 6C54 6 58 12 56 24Z', col(dim))}</g>`,
          )
          .join(''),
    }[p.animal]()
    const over =
      p.animal === 'dog'
        ? two(
            path(
              'M30 24C14 22 8 42 12 60C15 68 26 66 28 56C29 44 32 34 36 27Z',
              col([c[0] - 0.15, c[1], c[2]]),
            ) + dash('M27 30C18 32 15 46 17 58', thread, 1.2),
          )
        : ''

    // Glass beads on felt, or eyes sewn in satin stitch.
    const satin = (x: number, up: boolean) =>
      [-6, -3.6, -1.2, 1.2, 3.6, 6]
        .map((d) => {
          const y = up ? 47 + (d * d) / 7 : 51 - (d * d) / 9
          return `M${x + d} ${(y - 1.5).toFixed(1)}v3`
        })
        .join('')
    const sewn = (x: number, up: boolean) => ln(satin(x, up), ink, 2.5)
    const bead = (x: number, r: number) =>
      ci(x, 48, r, '#15100f') +
      ci(x, 48, r * 0.66, '#3a2c28') +
      ci(x, 48, r * 0.42, '#15100f') +
      ci(x - r * 0.34, 48 - r * 0.38, r * 0.3, WHITE)
    const felt = (x: number, k: string) =>
      ci(x, 48, 9, k) + dash(`M${x - 7} 48a7 7 0 1 1 14 0a7 7 0 1 1 -14 0`, lch(0.6, 0.06, h), 1)
    const heart = (x: number) =>
      path(
        `M${x} 58C${x - 13} 50 ${x - 7} 38 ${x} 44C${x + 7} 38 ${x + 13} 50 ${x} 58Z`,
        lch(0.6, 0.19, 15),
      ) +
      dash(
        `M${x} 54.6C${x - 9} 49 ${x - 5} 41.6 ${x} 47C${x + 5} 41.6 ${x + 9} 49 ${x} 54.6`,
        lch(0.84, 0.08, 15),
        1,
      )
    const daisy = (x: number) =>
      [0, 60, 120, 180, 240, 300, 30]
        .slice(0, 6)
        .map((a) => `<g transform="rotate(${a} ${x} 48)">${ell(x, 41.6, 3.2, 4.4, WHITE)}</g>`)
        .join('') + bead(x, 4)
    const eyes = {
      bead: () => bead(33, 6) + bead(67, 6),
      felt: () => felt(33, WHITE) + felt(67, WHITE) + bead(33, 5) + bead(67, 5),
      sleepy: () => sewn(33, false) + sewn(67, false),
      happy: () => sewn(33, true) + sewn(67, true),
      wink: () => bead(33, 6.4) + sewn(67, true),
      heart: () => heart(33) + heart(67),
      daisy: () => daisy(33) + daisy(67),
      odd: () => felt(33, lch(0.82, 0.13, 90)) + bead(33, 5.6) + bead(67, 4.6),
    }[p.eyes]()
    const snout =
      p.animal === 'duck'
        ? path(
            'M34 60C38 53 62 53 66 60C66 68 60 71 50 71C40 71 34 68 34 60Z',
            lch(0.77, 0.15, 65),
          ) + dash('M38 62Q50 66 62 62', lch(0.56, 0.13, 45), 1.4)
        : p.animal === 'elephant'
          ? path(
              'M43 52C43 48 57 48 57 52C58 66 60 78 66 80C72 82 70 90 62 89C48 88 44 70 43 52Z',
              col(dim),
            ) + dash('M46 60H56M47 67H57M50 74H59', thread, 1.3)
          : p.animal === 'koala'
            ? path(
                'M50 46C57 46 59 54 58 61C57 67 43 67 42 61C41 54 43 46 50 46Z',
                lch(0.3, 0.03, 290),
              ) + dash('M45 52V60', lch(0.6, 0.03, 290), 1.2)
            : p.animal === 'pig'
              ? ell(50, 61, 12.4, 8.6, lch(0.78, 0.1, 10)) +
                dash('M41 61a9 5.6 0 1 1 18 0a9 5.6 0 1 1 -18 0', lch(0.55, 0.12, 10), 1.1) +
                ell(46, 61, 1.8, 2.7, lch(0.42, 0.1, 10)) +
                ell(54, 61, 1.8, 2.7, lch(0.42, 0.1, 10))
              : p.animal === 'monster'
                ? ''
                : ell(50, 62, 14, 10.4, U) +
                  path(
                    'M44.6 57C44.6 53.4 55.4 53.4 55.4 57C55.4 60.4 52 62 50 62C48 62 44.6 60.4 44.6 57Z',
                    lch(0.34, 0.06, 20),
                  ) +
                  ln('M46.8 56.2H53.2', lch(0.55, 0.06, 20), 1.1)
    const on = p.animal === 'monster' ? ink : lineOn(U)
    const mouth =
      p.animal === 'duck' || p.animal === 'elephant'
        ? ''
        : p.animal === 'koala' || p.animal === 'pig'
          ? ln('M45 71.6Q50 75.4 55 71.6', ink, 2)
          : {
              smile: ln('M50 62V65M43.6 65Q47 69.6 50 65Q53 69.6 56.4 65', on, 2),
              whisker: ln('M50 62V67M30 62L20 60M30 66L21 68M70 62L80 60M70 66L79 68', on, 1.8),
              tongue:
                ln('M43.6 65Q50 69.6 56.4 65', on, 2) +
                path('M47 67H54V72C54 76 47 76 47 72Z', lch(0.68, 0.16, 12)),
              dot: ln('M48.6 66.4L51.4 68.6M51.4 66.4L48.6 68.6', on, 2),
              wobble: ln('M43 67L46.4 64.6L50 67L53.6 64.6L57 67', on, 2),
              grin:
                path('M42 63.6H58C58 71 54 73 50 73C46 73 42 71 42 63.6Z', lch(0.34, 0.1, 15)) +
                ell(50, 70.4, 4.4, 2.2, lch(0.68, 0.15, 12)),
            }[p.mouth]
    const sewnPatch =
      patch < 0.3 && p.pattern === 'whole'
        ? `<g transform="rotate(-12 73 34)">${path('M66 27H80V41H66Z', col([0.74, 0.13, o]))}${dash('M68 29H78V39H68Z', WHITE, 1.1)}</g>`
        : patch < 0.5
          ? two(
              ci(25, 61, 5.4, lch(0.72, 0.14, 15)) +
                dash('M21.6 61a3.4 3.4 0 1 1 6.8 0a3.4 3.4 0 1 1 -6.8 0', WHITE, 0.9),
            )
          : ''

    const K = clean([0.56, 0.16, m])
    const k = col(K)
    const kd = lch(0.46, 0.14, m)
    const acc = {
      none: '',
      beret:
        path('M18 27C20 8 76 2 84 20C86 28 60 27 44 29C32 31 18 34 18 27Z', k) +
        ln('M50 9Q50 4 54 2', k, 3.4),
      beanie:
        path('M22 31C22 6 78 6 78 31Z', k) +
        path('M19 26H81V35H19Z', kd) +
        loops(50, 7, 4, 4, 7, 4, WHITE),
      bow:
        path('M66 24L48 13V35ZM66 24L84 13V35Z', k) +
        ci(66, 24, 4.6, kd) +
        dash('M52 18V30M80 18V30', WHITE, 1.1),
      flower:
        [0, 72, 144, 216, 288]
          .map((a) => `<g transform="rotate(${a} 74 26)">${ell(74, 18, 5, 6.6, k)}</g>`)
          .join('') + ci(74, 26, 4.6, lch(0.85, 0.15, 90)),
      cherry:
        ln('M50 20Q52 10 62 5M50 20Q46 12 40 9', lch(0.5, 0.12, 140), 2.2) +
        ci(39, 13, 6.6, lch(0.58, 0.2, 20)) +
        ci(56, 15, 6.6, lch(0.58, 0.2, 20)) +
        ci(54, 13, 1.6, WHITE),
      crown:
        path('M32 24L29 5L41 14L50 1L59 14L71 5L68 24Z', lch(0.84, 0.15, 88)) +
        dash('M34 20.6H66', lch(0.6, 0.12, 70), 1.3) +
        ci(50, 14, 2.6, k),
      headphones:
        ln('M15 50C12 4 88 4 85 50', k, 5) + two(path('M8 42H19V60H8C4 56 4 46 8 42Z', kd)),
      party:
        path('M36 24L52 -4L64 22Q50 28 36 24Z', k) +
        ln('M42 14L57 9M39 20L61 16', WHITE, 2.4) +
        loops(52, -1, 3, 3, 6, 3, lch(0.86, 0.14, 92)),
      sprout:
        ln('M50 21V9', lch(0.56, 0.13, 140), 3) +
        path(
          'M50 11C40 12 34 6 34 0C44 -1 50 4 50 11ZM50 11C60 12 66 6 66 0C56 -1 50 4 50 11Z',
          lch(0.7, 0.16, 138),
        ),
      glasses: ln(
        'M21.6 48a11.4 11.4 0 1 1 22.8 0a11.4 11.4 0 1 1 -22.8 0M55.6 48a11.4 11.4 0 1 1 22.8 0a11.4 11.4 0 1 1 -22.8 0M44.4 46Q50 43 55.6 46',
        k,
        2.8,
      ),
      muffler:
        path('M24 72C38 84 62 84 76 72L79 82C62 94 38 94 21 82Z', k) +
        path('M60 84L72 81L75 104H62Z', kd) +
        dash('M30 80Q50 89 70 80', WHITE, 1.2),
      heart:
        path('M50 101C34 92 40 78 50 85C60 78 66 92 50 101Z', k) +
        dash('M50 97C40 91 43 83 50 88C57 83 60 91 50 97', WHITE, 1.1),
    }[p.accessory]
    const body =
      form(
        'M50 70C74 70 84 88 86 108H14C16 88 26 70 50 70Z',
        [c[0] - 0.04, c[1], c[2]],
        ell(50, 98, 19, 16, U),
      ) + dash('M50 80V104', lch(0.66, 0.05, h), 1.3)
    const tag =
      path('M84 60L95 57V67L85 68Z', WHITE) +
      ln('M87 61.6L93 60.4M87 64.4L93 63.4', lch(0.6, 0.12, h), 1)
    return {
      main: c,
      body:
        body +
        back +
        (fuzzy && p.animal !== 'lamb' ? loops(50, 49, 32, 28, 24, 4.6, C) : '') +
        tag +
        form(
          HEAD,
          c,
          cloth + pieced + ln('M50 18V56', thread, 1.2, 'stroke-opacity=".7"') + sewnPatch,
        ) +
        dash(SEAM) +
        (p.animal === 'lamb'
          ? [34, 44, 55, 66]
              .map((x, i) => ci(x, [26, 21, 21, 26][i]!, 8, lch(0.97, 0.015, 85)))
              .join('')
          : '') +
        over +
        snout +
        mouth +
        eyes +
        acc,
    }
  },
})
