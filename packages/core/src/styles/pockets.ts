import type { Style } from '../create.ts'
import { col, family, lineOn, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, mir, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { clean } from '../parts/skin.ts'

/** Coat, belly, ears, muzzle and marking of each animal. */
type Row = readonly [Lch, Lch, string, string, string?]
const CREAM: Lch = [0.97, 0.02, 82]
const ANIMALS = {
  cat: [[0.73, 0.12, 58], CREAM, 'tri', 'cat', 'stripes'],
  sloth: [[0.64, 0.05, 65], [0.9, 0.035, 80], 'none', 'dog', 'sloth'],
  dog: [[0.8, 0.09, 72], CREAM, 'flop', 'dog', 'patch'],
  hamster: [[0.8, 0.1, 64], CREAM, 'small', 'buck', 'cheeks'],
  rabbit: [[0.9, 0.025, 60], [0.99, 0.005, 80], 'long', 'buck'],
  ferret: [[0.84, 0.05, 78], CREAM, 'small', 'cat', 'bandit'],
  fox: [[0.68, 0.15, 48], CREAM, 'tri', 'cat', 'fox'],
  panda: [[0.97, 0.006, 90], [0.99, 0.004, 90], 'small', 'dog', 'panda'],
  koala: [[0.72, 0.02, 265], [0.93, 0.01, 265], 'big', 'koala'],
  penguin: [[0.38, 0.06, 262], [0.98, 0.006, 90], 'none', 'beak', 'penguin'],
  deer: [[0.69, 0.1, 56], CREAM, 'antler', 'dog', 'spots'],
  frog: [[0.76, 0.16, 138], [0.93, 0.08, 118], 'frog', 'wide'],
  owl: [[0.58, 0.07, 58], [0.88, 0.05, 80], 'tuft', 'beak', 'owl'],
  chick: [[0.89, 0.14, 95], [0.96, 0.07, 98], 'curl', 'beak'],
  axolotl: [[0.84, 0.09, 8], [0.95, 0.03, 20], 'gills', 'wide'],
  lion: [[0.83, 0.11, 80], CREAM, 'mane', 'cat'],
  pig: [[0.83, 0.09, 8], [0.93, 0.045, 15], 'leaf', 'snout'],
  mouse: [[0.76, 0.015, 285], [0.95, 0.01, 285], 'big', 'buck'],
  octopus: [[0.68, 0.15, 325], [0.86, 0.08, 335], 'arms', 'wide', 'spots'],
  bear: [[0.53, 0.08, 50], [0.82, 0.055, 70], 'small', 'dog'],
  tiger: [[0.75, 0.15, 60], CREAM, 'small', 'cat', 'stripes'],
  hedgehog: [[0.88, 0.05, 78], CREAM, 'spikes', 'dog'],
  sheep: [[0.96, 0.012, 85], [0.99, 0.006, 85], 'wool', 'dog'],
  'red panda': [[0.58, 0.14, 38], [0.32, 0.03, 40], 'tri', 'cat', 'brows'],
  bee: [[0.87, 0.16, 92], [0.95, 0.08, 95], 'feelers', 'wide', 'bands'],
  bat: [[0.46, 0.08, 300], [0.72, 0.07, 305], 'wings', 'cat'],
  whale: [[0.62, 0.12, 245], [0.94, 0.02, 230], 'spout', 'wide', 'whale'],
  crab: [[0.67, 0.18, 32], [0.87, 0.08, 50], 'claws', 'wide'],
} as const satisfies Record<string, Row>
type Animal = keyof typeof ANIMALS
const PARTS = {
  animal: /* @__PURE__ */ Object.keys(ANIMALS) as readonly Animal[],
  eyes: ['bright', 'happy', 'sleepy', 'wink', 'side', 'up', 'hearts', 'amazed'],
  coat: ['natural', 'palette'],
  material: ['denim', 'knit', 'corduroy', 'canvas', 'gingham', 'leather', 'stripe', 'quilt'],
  limbs: ['wave', 'snug', 'hold'],
  prop: ['none', 'button', 'heart', 'pencil', 'label', 'badge'],
  extra: ['none', 'leaf', 'flower', 'bow', 'berry', 'cap'],
} as const
const BALL = 'M50 20C74 20 88 37 88 58C88 80 73 91 50 91C27 91 12 80 12 58C12 37 26 20 50 20Z'
const WHITE = '#ffffff'

export type PocketsOptions = FamilyOptions<typeof PARTS>

/** Pockets: little round animals, each at home in somebody's pocket. */
export const pockets: Style<PocketsOptions> = /* @__PURE__ */ family({
  name: 'pockets',
  parts: PARTS,
  rare: { coat: 0.3, prop: 0.45, extra: 0.42 },
  palettes: PRESETS.characters,
  draw({ p, h, m, o, deep, form, inside }) {
    const [natural, belly, ears, muzzle, mark] = ANIMALS[p.animal] as Row
    const tinted = p.coat === 'palette'
    const c: Lch = tinted ? [natural[0], Math.max(0.1, natural[1]), h] : natural
    const C = col(c)
    const B = col(tinted ? [belly[0], 0.03, h] : belly)
    const dk: Lch = [Math.max(0.2, c[0] - 0.24), c[1], c[2] - 8]
    const D = col(dk)
    const S = col([c[0] - 0.08, c[1], c[2] - 4])
    const pink = lch(0.78, 0.1, 15)
    const night = lch(0.24, 0.02, 280)
    const bird = muzzle === 'beak'
    const beak = lch(0.75, 0.16, 62)

    const back =
      {
        tri: two(
          path('M19 46L17 13C17 8 23 7 27 10L47 26Z', p.animal === 'red panda' ? WHITE : C) +
            path('M24 31L23 17L36 26Z', pink),
        ),
        small: two(
          ci(25, 26, 10, mark === 'panda' ? night : C) +
            ci(25, 27, 5, mark === 'panda' ? night : pink),
        ),
        big: two(ci(20, 28, 16, C) + ci(20, 29, 10, pink)),
        long: two(
          path('M28 32C22 6 26 -4 33 -3C41 -2 44 12 42 30Z', C) +
            path('M32 27C28 10 30 4 33.5 4C37 4 39 14 38 27Z', pink),
        ),
        antler: two(
          ln('M34 24C30 14 30 8 25 2M31 13L21 11', lch(0.6, 0.06, 60), 4) +
            path('M28 32C12 30 9 20 11 17C22 16 30 22 34 28Z', C),
        ),
        gills: two(
          [-62, -38, -14]
            .map(
              (a) =>
                `<g transform="rotate(${a} 24 42)">${path('M24 46C16 42 14 26 24 16C34 26 32 42 24 46Z', lch(0.68, 0.16, 5))}</g>`,
            )
            .join(''),
        ),
        mane: Array.from({ length: 12 }, (_, i) =>
          ci(
            50 + 37 * Math.cos((i * Math.PI) / 6),
            54 + 34 * Math.sin((i * Math.PI) / 6),
            13,
            col([0.56, 0.13, 48]),
          ),
        ).join(''),
        spikes: path(
          Array.from({ length: 15 }, (_, i) => {
            const a = Math.PI * (0.92 + (i * 1.16) / 14)
            const b = a + 0.041 * Math.PI
            return `${i ? 'L' : 'M'}${(50 + 46 * Math.cos(a)).toFixed(1)} ${(56 + 48 * Math.sin(a)).toFixed(1)}L${(50 + 36 * Math.cos(b)).toFixed(1)} ${(56 + 36 * Math.sin(b)).toFixed(1)}`
          }).join('') + 'Z',
          lch(0.42, 0.05, 50),
        ),
        wool: Array.from({ length: 14 }, (_, i) =>
          ci(50 + 35 * Math.cos((i * Math.PI) / 7), 55 + 33 * Math.sin((i * Math.PI) / 7), 10, C),
        ).join(''),
        feelers: two(
          ln('M41 24C38 12 33 8 28 8', night, 3) +
            ci(27, 8, 4, night) +
            ell(8, 44, 13, 18, lch(0.95, 0.03, 220), 'transform="rotate(-28 8 44)"'),
        ),
        wings: two(
          path('M22 44C10 30 2 30 -6 36C-2 42 -2 46 0 52C6 50 8 54 9 60C14 58 18 60 22 66Z', S) +
            path('M22 40L20 10C21 6 26 7 29 10L45 26Z', C),
        ),
        claws: two(
          ln('M18 56L8 42', C, 6) +
            path('M8 44C-4 40 -4 22 6 18L9 28L16 20C22 30 18 42 8 44Z', C) +
            ln('M40 26V14', C, 4),
        ),
        leaf: two(path('M30 30C14 26 12 14 16 11C28 10 38 18 42 26Z', S)),
        tuft: two(path('M24 36L16 10C28 12 38 18 46 24Z', C)),
        arms: [18, 34, 50, 66, 82].map((x) => ell(x, 86, 9, 11, C)).join(''),
        spout: ln('M50 24V12M50 12C48 4 40 4 38 9M50 12C52 4 60 4 62 9', lch(0.84, 0.08, 225), 4),
        curl: ln('M50 22C47 12 53 6 57 10C60 14 54 16 53 12', col([0.72, 0.15, 70]), 3.4),
      }[ears] ?? ''

    const art =
      {
        stripes: ln(
          'M50 20V33M39 21L42 31M61 21L58 31M11 52H23M12 61H22M89 52H77M88 61H78',
          D,
          4.4,
        ),
        sloth: ell(50, 51, 31, 18, B) + two(path('M20 54C26 44 40 44 44 52C38 58 28 60 18 62Z', D)),
        patch: ell(66, 46, 16, 17, D),
        cheeks: ell(24, 62, 16, 14, B) + ell(76, 62, 16, 14, B),
        bandit: path(
          'M10 44C26 34 40 42 50 47C60 42 74 34 90 44V58C76 62 60 60 50 53C40 60 24 62 10 58Z',
          D,
        ),
        fox: two(path('M6 50C26 46 42 52 50 66V96H6Z', B)),
        panda:
          two(ell(35, 50, 10.5, 12.5, night, 'transform="rotate(20 35 50)"')) +
          path('M8 76C30 68 70 68 92 76V96H8Z', night),
        penguin: two(ell(34, 54, 21, 20, B)) + ell(50, 78, 31, 22, B),
        spots: [
          [28, 32],
          [40, 26],
          [72, 32],
          [62, 27],
          [18, 48],
          [83, 48],
        ]
          .map(([x, y]) => ci(x!, y!, 3.4, p.animal === 'deer' ? B : D))
          .join(''),
        owl: two(ci(35, 48, 16, B)),
        brows: two(
          path('M22 40C28 34 38 36 42 42C36 44 28 44 22 40Z', WHITE) + ell(24, 62, 12, 9, WHITE),
        ),
        bands:
          path('M6 70C30 76 70 76 94 70V80C70 86 30 86 6 80Z', night) +
          path('M10 88C30 94 70 94 90 88V100H10Z', night) +
          ln('M30 28Q50 34 70 28', night, 6),
        whale:
          path('M6 66C30 74 70 74 94 66V100H6Z', B) +
          ln('M34 78V92M50 80V94M66 78V92', lch(0.8, 0.05, 235), 2),
      }[mark ?? ''] ?? ''
    const woolly =
      ears === 'wool'
        ? ell(50, 54, 27, 22, lch(0.5, 0.04, 50)) +
          [32, 44, 56, 68].map((x, i) => ci(x, i % 3 ? 31 : 35, 8.4, C)).join('')
        : ''

    const ground =
      ears === 'wool'
        ? lch(0.5, 0.04, 50)
        : mark === 'panda'
          ? night
          : mark === 'bandit' || mark === 'sloth'
            ? D
            : mark === 'owl' || mark === 'penguin'
              ? B
              : C
    const line = lineOn(ground)
    const dx = mark === 'owl' || mark === 'penguin' || mark === 'panda' ? 15 : 16.5
    const rimmed = contrastful(c, mark, ears)
    // A wet, round eye with a pool of the avatar's own colour at the bottom.
    const open = (x: number, k: number, lx = 0, ly = 0) =>
      (rimmed ? ell(x, 50, 6.6 * k, 8 * k, WHITE) : '') +
      ell(x + lx, 50 + ly, 5.5 * k, 6.9 * k, '#17110f') +
      ell(x + lx, 50 + ly + 3.3 * k, 3.5 * k, 2.5 * k, lch(0.66, 0.14, h)) +
      ci(x + lx - 1.7 * k, 50 + ly - 2.9 * k, 2.1 * k, WHITE) +
      ci(x + lx + 2 * k, 50 + ly + 0.4, 0.95 * k, WHITE)
    const arc = (x: number, up: boolean) =>
      ln(
        up
          ? `M${x - 6} 52Q${x} 44 ${x + 6} 52`
          : `M${x - 6} 50Q${x} 56 ${x + 6} 50M${x - 6} 50L${x - 8} 53`,
        line,
        3.2,
      )
    const heart = (x: number) =>
      path(
        `M${x} 57C${x - 11} 50 ${x - 6} 41 ${x} 46C${x + 6} 41 ${x + 11} 50 ${x} 57Z`,
        lch(0.63, 0.2, 18),
      )
    const L = 50 - dx
    const R = 50 + dx
    const eyes = {
      bright: () => open(L, 1) + open(R, 1),
      happy: () => arc(L, true) + arc(R, true),
      sleepy: () => arc(L, false) + mir(arc(L, false)),
      wink: () => open(L, 1.05) + arc(R, true),
      side: () => open(L, 1, 1.6) + open(R, 1, 1.6),
      up: () => open(L, 1, 0.8, -1.8) + open(R, 1, 0.8, -1.8),
      hearts: () => heart(L) + heart(R),
      amazed: () => open(L, 1.22) + open(R, 1.22),
    }[p.eyes]()

    const mline = lineOn(mark === 'fox' || mark === 'whale' ? B : ears === 'wool' ? ground : C)
    const nose = (r = 3.6) =>
      path(
        `M${50 - r} 57Q50 54.6 ${50 + r} 57Q${50 + r * 0.7} 61.4 50 61.6Q${50 - r * 0.7} 61.4 ${50 - r} 57Z`,
        c[0] > 0.6 ? '#2a1a17' : lch(0.8, 0.09, 15),
      )
    const tiny =
      p.eyes === 'amazed'
        ? ell(50, 66, 2.6, 3.2, '#4a141c')
        : ln('M50 61.6V63.6M45 63.4Q47.6 67 50 63.6Q52.4 67 55 63.4', mline, 2.3)
    const mouth = {
      cat: () => nose(3.2) + tiny,
      dog: () =>
        ell(50, 63, 11.5, 8.6, mark === 'panda' || ears === 'wool' ? CREAM_HEX : B) +
        nose(4.4) +
        (p.eyes === 'amazed'
          ? tiny
          : ln('M50 61.6V64M45 64Q47.6 67.4 50 64Q52.4 67.4 55 64', '#2a1a17', 2.3)),
      buck: () =>
        path('M47.2 64H52.8V70H47.2Z', WHITE, `stroke="${lch(0.7, 0.03, 60)}" stroke-width=".8"`) +
        nose(3) +
        tiny,
      koala: () =>
        path('M50 47C56 47 57.6 54 57 60C56.4 65 43.6 65 43 60C42.4 54 44 47 50 47Z', '#2b2730') +
        ell(47.4, 51.6, 1.6, 2.6, WHITE, 'fill-opacity=".5"') +
        ln('M45.6 69Q50 72.4 54.4 69', mline, 2.3),
      beak: () =>
        path('M43 57Q50 51.6 57 57Q55 65 50 67Q45 65 43 57Z', beak) +
        ln('M44.6 58.6Q50 61.6 55.4 58.6', lch(0.55, 0.13, 45), 1.6),
      snout: () =>
        ell(50, 62, 11, 7.8, lch(0.72, 0.12, 8)) +
        ell(46, 62, 1.9, 2.8, lch(0.45, 0.1, 10)) +
        ell(54, 62, 1.9, 2.8, lch(0.45, 0.1, 10)) +
        ln('M45.4 73.4Q50 76.6 54.6 73.4', mline, 2.3),
      wide: () =>
        p.eyes === 'amazed'
          ? ell(50, 65, 4, 4.8, '#4a141c')
          : path('M40 61Q50 64 60 61Q58.6 71.6 50 71.6Q41.4 71.6 40 61Z', '#4a141c') +
            path('M44 69.4Q50 64.6 56 69.4Q50 73 44 69.4Z', lch(0.7, 0.15, 15)),
    }[muzzle as 'cat']()
    const blush = bird
      ? ''
      : two(ell(21.5, 61, 4.8, 3.1, lch(0.72, 0.15, 15), 'fill-opacity=".55"'))
    const cloth = clean(deep ? [0.84, 0.12, m] : [0.56, 0.16, m])
    const K = col(cloth)
    const extra = {
      none: '',
      leaf:
        path('M50 21C46 8 56 0 66 2C66 12 60 20 50 21Z', lch(0.68, 0.15, 140)) +
        ln('M50 21Q56 12 62 6', lch(0.5, 0.12, 145), 1.6),
      flower:
        [0, 72, 144, 216, 288]
          .map((a) => `<g transform="rotate(${a} 72 26)">${ell(72, 20, 4, 5.4, WHITE)}</g>`)
          .join('') + ci(72, 26, 3.6, lch(0.84, 0.15, 88)),
      bow:
        path('M50 24L36 15V33ZM50 24L64 15V33Z', K) +
        ci(50, 24, 4, lch(cloth[0] - 0.1, cloth[1], m)),
      berry:
        ln('M50 21Q50 12 57 8M50 21Q46 14 41 13', lch(0.5, 0.11, 140), 2) +
        ci(58, 9, 5.4, lch(0.6, 0.2, 22)) +
        ci(40, 13, 5.4, lch(0.6, 0.2, 22)) +
        ci(56.4, 7.4, 1.4, WHITE),
      cap:
        path('M30 26C32 10 68 10 70 26Q50 31 30 26Z', K) +
        path('M60 24C72 20 84 24 86 29C76 31 66 30 58 28Z', lch(cloth[0] - 0.09, cloth[1], m)) +
        ci(50, 13, 2.4, WHITE),
    }[p.extra]
    const stalks = ears === 'frog' ? two(ci(50 - dx, 36, 12.5, C)) : ''
    // The pocket: its cloth, a hem with two rows of stitches, and paws hooked over the edge.
    const [l, k, t] = clean(
      (
        {
          denim: [deep ? 0.66 : 0.45, 0.09, 255],
          knit: [0.66, 0.14, o],
          corduroy: [0.58, 0.11, 62],
          canvas: [deep ? 0.9 : 0.8, 0.06, 85],
          gingham: [0.62, 0.16, m + 20],
          leather: [0.52, 0.1, 45],
          stripe: [0.56, 0.13, o],
          quilt: [0.6, 0.11, 165],
        } satisfies Record<string, Lch>
      )[p.material] as Lch,
    )
    const P = lch(l, k, t)
    const shade = lch(l - 0.1, k, t)
    const pale = lch(Math.min(0.97, l + 0.3), k * 0.4, t)
    const thread = p.material === 'denim' || p.material === 'leather' ? lch(0.82, 0.13, 70) : pale
    const rows = (from: number, step: number, n: number) =>
      Array.from({ length: n }, (_, i) => from + i * step)
    const weave = {
      denim: ln(
        rows(-20, 7, 18)
          .map((x) => `M${x} 104L${x + 20} 66`)
          .join(''),
        shade,
        1.1,
        'stroke-opacity=".6"',
      ),
      knit: ln(
        rows(78, 6.4, 5)
          .map((y) =>
            rows(8, 7, 13)
              .map((x) => `M${x} ${y}l3.5 4l3.5 -4`)
              .join(''),
          )
          .join(''),
        shade,
        2.2,
      ),
      corduroy: ln(
        rows(10, 5.4, 16)
          .map((x) => `M${x} 74V104`)
          .join(''),
        shade,
        2,
      ),
      canvas: '',
      gingham:
        ln(
          rows(14, 16, 6)
            .map((x) => `M${x} 66V104`)
            .join(''),
          pale,
          7,
          'stroke-opacity=".45"',
        ) + ln('M0 82H100M0 98H100', pale, 7, 'stroke-opacity=".45"'),
      leather: '',
      stripe: ln('M0 79H100M0 87H100M0 95H100', pale, 3),
      quilt: ln(
        rows(-30, 16, 11)
          .map((x) => `M${x} 74l34 34M${x + 30} 74l-34 34`)
          .join(''),
        shade,
        1.5,
      ),
    }[p.material]
    const trim = {
      none: '',
      button: ci(50, 70, 3.8, pale) + ci(48.8, 70, 0.8, shade) + ci(51.2, 70, 0.8, shade),
      heart:
        path('M50 97C34 87 42 75 50 82C58 75 66 87 50 97Z', lch(0.64, 0.19, 18)) +
        ln('M50 93C40 86 44 80 50 85C56 80 60 86 50 93', WHITE, 1, 'stroke-dasharray="2.4 2"'),
      pencil:
        path('M76 74V46H83V74Z', lch(0.84, 0.15, 88)) +
        path('M76 46L79.5 37L83 46Z', lch(0.9, 0.05, 75)) +
        path('M78.3 40L79.5 37L80.7 40Z', night),
      label:
        path('M60 79H76V88H60Z', '#fff8ea') + ln('M63 82H73M63 85H70', lch(0.55, 0.14, m), 1.3),
      badge:
        ci(29, 85, 7, lch(0.84, 0.15, 88)) +
        ci(29, 85, 5, WHITE) +
        ci(27.2, 84, 0.9, night) +
        ci(30.8, 84, 0.9, night) +
        ln('M26.8 86.6Q29 88.8 31.2 86.6', night, 1.1),
    }
    const pocket =
      inside(
        'M9 64H91V88C91 98 72 106 50 106C28 106 9 98 9 88Z',
        path('M0 60H100V106H0Z', P) +
          weave +
          path('M72 60H100V106H64C72 96 74 80 72 60Z', shade, 'fill-opacity=".45"'),
      ) +
      path('M7.5 64.5Q7.5 62 10 62H90Q92.5 62 92.5 64.5V73.5H7.5Z', P) +
      path('M7.5 72.6H92.5V75H7.5Z', shade) +
      ln('M10 65H90M10 70.4H90', thread, 1.2, 'stroke-dasharray="3.2 2.4"') +
      ln(
        'M12.4 77V88C12.4 92 20 97 27 99M87.6 77V88C87.6 92 80 97 73 99',
        thread,
        1.2,
        'stroke-dasharray="3.2 2.4"',
      )
    const paw = col([c[0] - 0.04, c[1], c[2] - 4])
    const pw = mark === 'panda' ? night : paw
    const hold = ell(30, 64.6, 7.4, 5.8, pw) + ln('M27.6 65.4V68.4M32.4 65.4V68.4', D, 1.4)
    // One paw up, with its soft pads showing.
    const wave =
      ln('M76 60Q86 54 86.5 43', pw, 9) +
      ci(86.6, 40, 7, pw) +
      ell(86.6, 41.8, 3, 2.4, pink) +
      ci(82.6, 37.4, 1.4, pink) +
      ci(86.6, 35.8, 1.4, pink) +
      ci(90.6, 37.4, 1.4, pink)
    const claws = ears === 'claws'
    const waves = p.limbs === 'wave' && !claws && ears !== 'wings' && ears !== 'feelers'
    const paws =
      claws || p.limbs === 'snug'
        ? ''
        : p.limbs === 'wave'
          ? hold + (waves ? '' : mir(hold))
          : two(hold)
    return {
      main: c,
      body:
        ell(50, 64, 35, 4.4, lch(deep ? 0.28 : 0.5, 0.08, h)) +
        (p.prop === 'pencil' ? trim.pencil : '') +
        (waves ? wave : '') +
        `<g transform="translate(8 2) scale(.84)">${back}${stalks}${form(BALL, c, art + woolly)}${blush}${mouth}${ears === 'frog' ? `<g transform="translate(0 -11)">${eyes}</g>` : eyes}${extra}</g>` +
        `<g transform="translate(7.5 5.8) scale(.85 .91)">${pocket}${p.prop === 'pencil' ? '' : trim[p.prop]}</g>` +
        paws,
    }
  },
})
const CREAM_HEX = '#fbf3e6'
/** Dark coats get a white rim so the eye still reads. */
function contrastful(c: Lch, mark?: string, ears?: string): boolean {
  return (
    mark === 'panda' ||
    mark === 'bandit' ||
    mark === 'sloth' ||
    ears === 'wool' ||
    (c[0] < 0.56 && mark !== 'owl' && mark !== 'penguin')
  )
}
