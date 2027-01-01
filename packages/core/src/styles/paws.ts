import type { Style } from '../create.ts'
import { col, family, lineOn, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path } from '../parts/kit.ts'
import { known } from '../parts/known.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  species: ['cat', 'dog', 'rabbit', 'fox', 'bear', 'parrot', 'cockatoo', 'finch', 'owl'],
  mark: ['plain', 'patch', 'mask', 'blaze', 'stripes', 'spots', 'tips'],
  mood: ['alert', 'happy', 'sleepy', 'side', 'tongue', 'wink'],
  wear: ['none', 'collar', 'bandana', 'bow', 'muffler'],
  ears: ['up', 'fold', 'one'],
} as const
/** Every coat, for any animal. */
const COATS = {
  ginger: [0.68, 0.14, 52],
  grey: [0.62, 0.015, 260],
  black: [0.3, 0.015, 270],
  white: [0.94, 0.012, 80],
  cream: [0.83, 0.05, 76],
  brown: [0.46, 0.065, 46],
  golden: [0.75, 0.1, 69],
  chestnut: [0.58, 0.12, 42],
  slate: [0.42, 0.03, 260],
  sand: [0.76, 0.05, 70],
  green: [0.72, 0.18, 140],
  blue: [0.7, 0.12, 235],
  yellow: [0.86, 0.15, 98],
  pink: [0.75, 0.11, 5],
  red: [0.6, 0.18, 27],
  violet: [0.64, 0.13, 298],
} as const satisfies Record<string, Lch>
type Coat = keyof typeof COATS
const MORE = { coat: /* @__PURE__ */ Object.keys(COATS) as readonly Coat[] }
/** The coats each animal is seeded with. A set coat may be any of them. */
const POOLS: Record<(typeof PARTS.species)[number], readonly Coat[]> = {
  cat: ['ginger', 'grey', 'black', 'white', 'cream', 'brown', 'slate'],
  dog: ['golden', 'brown', 'black', 'white', 'chestnut', 'sand', 'grey'],
  rabbit: ['cream', 'grey', 'white', 'brown', 'slate', 'sand', 'black'],
  fox: ['ginger', 'white', 'slate', 'chestnut', 'golden', 'grey'],
  bear: ['brown', 'white', 'black', 'golden', 'grey', 'chestnut'],
  parrot: ['green', 'blue', 'yellow', 'red', 'violet', 'grey', 'ginger'],
  cockatoo: ['white', 'pink', 'grey', 'yellow', 'slate', 'cream'],
  finch: ['yellow', 'ginger', 'sand', 'blue', 'green', 'red', 'violet'],
  owl: ['brown', 'white', 'grey', 'golden', 'chestnut', 'slate'],
}
/** A bird's second colour: crest, cap, cheeks and chest. */
const PLUMES: Record<Coat, Lch> = {
  ginger: [0.9, 0.09, 92],
  grey: [0.63, 0.18, 25],
  black: [0.74, 0.15, 55],
  white: [0.84, 0.15, 92],
  cream: [0.7, 0.13, 45],
  brown: [0.86, 0.06, 80],
  golden: [0.5, 0.08, 50],
  chestnut: [0.9, 0.05, 82],
  slate: [0.8, 0.09, 200],
  sand: [0.55, 0.11, 40],
  green: [0.9, 0.13, 102],
  blue: [0.9, 0.12, 95],
  yellow: [0.66, 0.15, 48],
  pink: [0.95, 0.03, 20],
  red: [0.52, 0.13, 255],
  violet: [0.9, 0.05, 320],
}
export type PawsOptions = FamilyOptions<typeof PARTS & { coat: readonly Coat[] }>

const HEADS = {
  cat: 'M50 24C74 22 84 36 83 54C82 72 68 82 50 82C32 82 18 72 17 54C16 36 26 22 50 24Z',
  dog: 'M50 18C68 18 76 28 76 42C76 52 72 58 70 68C68 80 60 86 50 86C40 86 32 80 30 68C28 58 24 52 24 42C24 28 32 18 50 18Z',
  rabbit: 'M50 30C68 30 78 42 77 58C76 74 64 84 50 84C36 84 24 74 23 58C22 42 32 30 50 30Z',
  fox: 'M50 24C70 24 86 32 88 46C80 52 74 62 66 72C60 80 55 86 50 86C45 86 40 80 34 72C26 62 20 52 12 46C14 32 30 24 50 24Z',
  bear: 'M50 20C72 20 83 34 83 52C83 72 68 84 50 84C32 84 17 72 17 52C17 34 28 20 50 20Z',
  parrot: 'M50 12C72 12 80 28 80 48C80 72 72 104 72 104H28C28 104 20 72 20 48C20 28 28 12 50 12Z',
  cockatoo: 'M50 18C70 18 78 32 77 48C76 62 80 84 82 104H18C20 84 24 62 23 48C22 32 30 18 50 18Z',
  finch: 'M50 20C67 20 75 32 75 46C75 58 88 74 88 104H12C12 74 25 58 25 46C25 32 33 20 50 20Z',
  owl: 'M50 16C76 14 86 28 86 48C86 72 82 92 80 104H20C18 92 14 72 14 48C14 28 24 14 50 16Z',
}
/** The top of each head, where its marks start. */
const TOPS: Partial<Record<(typeof PARTS.species)[number], number>> = {
  dog: 18,
  rabbit: 30,
  bear: 20,
}
const BLACK = '#150f0c'
const WHITE = '#ffffff'
const TONGUE: Lch = [0.68, 0.15, 15]
const flip = (svg: string) => `<g transform="translate(100 0) scale(-1 1)">${svg}</g>`

/** Animals: each one sees with its own kind of eye. */
export const paws: Style<PawsOptions> = /* @__PURE__ */ family({
  name: 'paws',
  parts: PARTS,
  more: MORE,
  rare: { mark: 0.8, wear: 0.75 },
  palettes: PRESETS.characters,
  draw({ g, p, opts, h, m, deep, form }) {
    const which = g.next()
    const irisAt = g.int(0, 3)
    const darkBeak = g.next() < 0.5
    const sp = p.species
    const name = known(COATS, opts.coat) ?? POOLS[sp][Math.floor(which * POOLS[sp].length)]!
    const c: Lch = COATS[name]
    const dark = c[0] < 0.5
    const coat = col(c)
    const light = lch(Math.max(0.93, c[0]), 0.018, c[2])
    const other: Lch = [c[0] > 0.6 ? c[0] - 0.26 : c[0] + 0.28, 0.05, c[2] - 6]
    const alt = col(other)
    const inner = lch(0.76, 0.08, 18)
    const tongue = col(TONGUE)
    const mood = p.mood
    const look = mood === 'side' ? 1.8 : 0
    const isBird = sp === 'parrot' || sp === 'cockatoo' || sp === 'finch' || sp === 'owl'
    const masked = p.mark === 'mask'
    const panda = sp === 'bear' && masked && c[0] > 0.9
    const plume = col(PLUMES[name])
    // White marks vanish on a pale coat, so there they turn dark.
    const pale = c[0] > 0.8
    const soft = pale ? alt : light
    const maskOn = sp === 'cat' || sp === 'fox' ? alt : soft
    // A muzzle stays off-white on a white face.
    const snout = c[0] > 0.9 || (masked && maskOn === light) ? lch(0.86, 0.035, 75) : light
    const T = TOPS[sp] ?? 24

    const mark = isBird
      ? {
          plain: '',
          mask: path('M10 0H90V46C76 56 62 46 50 36C38 46 24 56 10 46Z', plume),
          // Bars from the brow to the cheek, and down the chest.
          stripes: ln(
            'M14 30Q26 32 33 27M12 56Q24 60 30 55M86 30Q74 32 67 27M88 56Q76 60 70 55M36 82Q40 88 44 82M56 82Q60 88 64 82M46 92Q50 98 54 92',
            plume,
            3.4,
          ),
          patch: ci(29, 60, 9, plume) + ci(71, 60, 9, plume),
          blaze: path('M30 78C36 62 64 62 70 78L74 106H26Z', plume),
          spots: [36, 64, 50, 29, 71, 38, 62]
            .map((x, i) => ci(x, [26, 26, 23, 62, 62, 82, 82][i]!, 3.6, plume))
            .join(''),
          tips: path('M8 72Q50 62 92 72V106H8Z', plume),
        }[p.mark]
      : {
          plain: '',
          patch: ell(67, 46, 17, 18, alt),
          blaze: path('M44 10H56C55 34 61 50 67 60H33C39 50 45 34 44 10Z', soft),
          mask: panda
            ? `<g transform="rotate(24 34 50)">${ell(34, 50, 9, 12, lch(0.24, 0.01, 270))}</g><g transform="rotate(-24 66 50)">${ell(66, 50, 9, 12, lch(0.24, 0.01, 270))}</g>`
            : path('M10 62C22 38 38 46 50 46C62 46 78 38 90 62V90H10Z', maskOn),
          stripes: ln(
            `M50 ${T - 6}V${T + 10}M40 ${T - 5}L42 ${T + 9}M60 ${T - 5}L58 ${T + 9}M14 54L27 56M15 63L27 62M86 54L73 56M85 63L73 62`,
            alt,
            3.6,
          ),
          spots: [36, 65, 50, 43, 27, 73]
            .map((x, i) => ci(x, [T + 10, T + 9, T + 6, T + 15, 62, 62][i]!, 3.8, alt))
            .join(''),
          // The ears are drawn in the second colour, and the chin with them.
          tips: path('M10 62C20 75 34 78 50 78C66 78 80 75 90 62V92H10Z', alt),
        }[p.mark]

    // What the eyes sit on, so closed ones keep their contrast.
    const disc = masked ? plume : light
    const ground =
      sp === 'owl' ? disc : panda ? lch(0.24, 0.01, 270) : masked ? (isBird ? plume : maskOn) : coat
    const shut = (x: number, y: number, up: boolean, w: number, on: boolean) =>
      ln(
        up
          ? `M${x - w} ${y + 2}Q${x} ${y - 5} ${x + w} ${y + 2}`
          : `M${x - w} ${y}Q${x} ${y + 5} ${x + w} ${y}`,
        lineOn(on && !isBird ? alt : ground),
        3,
      )
    /** Two eyes at 50 ± `dx`; `open` draws one, and the mood may close either. */
    const pair = (
      dx: number,
      y: number,
      w: number,
      open: (x: number, onPatch: boolean) => string,
    ) =>
      [50 - dx, 50 + dx]
        .map((x, i) => {
          const on = !!i && p.mark === 'patch'
          return mood === 'happy' || (mood === 'wink' && i)
            ? shut(x, y, true, w, on)
            : mood === 'sleepy'
              ? shut(x, y, false, w, on)
              : open(x, on)
        })
        .join('')
    /** The ear drawings for the left side, mirrored for the right; `one` folds only the right. */
    const ears = (up: string, folded: string) =>
      (p.ears === 'fold' ? folded : up) + flip(p.ears === 'up' ? up : folded)
    // The shade plane falls on the right half only, so an ear carries none of its own.
    const flat = (d: string, k: Lch) => path(d, col(k))
    const own: Lch = p.mark === 'tips' ? other : c
    const shade = (k: Lch, by: number): Lch => [Math.max(0.16, k[0] - by), k[1], k[2] - 4]

    const beakLch: Lch = darkBeak ? [0.34, 0.02, 270] : [0.72, 0.16, 60]
    const beak = col(beakLch)
    /** Birds have no ears: `ears` is the crest, raised, flat or a single quill. */
    const crest = (up: string, flatD: string) => {
      const d = { up, fold: flatD, one: 'M45 24C40 8 48 0 55 -3C52 6 57 12 56 24Z' }[p.ears]
      return d && path(d, plume)
    }
    /** Ringed bead eyes, and a hooked beak of size `k` or, at 0, a short cone. */
    const bird = (dx: number, y: number, k: number) => ({
      over: '',
      eyes: pair(
        dx,
        y,
        5,
        (x) =>
          ci(x, y, 7.8, lch(0.95, 0.02, 90)) +
          ci(x, y, 5.9, 'none', `stroke="${lch(0.72, 0.1, h + 180)}" stroke-width="1.8"`) +
          ci(x + look, y, 3.9, BLACK) +
          ci(x + look - 1.2, y - 1.4, 1.2, WHITE),
      ),
      muzzle: k
        ? `<g transform="translate(50 50) scale(${k}) translate(-50 -50)">${
            (mood === 'tongue' ? path('M44 66H56V80C56 86 44 86 44 80Z', tongue) : '') +
            form(
              'M38 50C42 44 58 44 62 50C62 62 56 72 50 76C44 72 38 62 38 50Z',
              beakLch,
              '',
              'M52 40H70V80H50C54 66 54 52 52 40Z',
            ) +
            [46, 54].map((x) => ci(x, 49.6, 1.2, lch(darkBeak ? 0.6 : 0.3, 0.03, 40))).join('')
          }</g>`
        : (mood === 'tongue' ? path('M45.4 60H54.6V69C54.6 74 45.4 74 45.4 69Z', tongue) : '') +
          form('M41 54Q50 46 59 54Q56 62 50 65Q44 62 41 54Z', beakLch, '', 'M51 40H64V70H50Z') +
          ln('M42.4 54.6Q50 58 57.6 54.6', lch(beakLch[0] - 0.16, 0.06, 50), 1.5),
    })

    const draw = {
      cat: () => {
        const e = masked ? other : own
        const iris = col(
          (
            [
              [0.82, 0.15, 95],
              [0.78, 0.14, 135],
              [0.76, 0.1, 225],
              [0.72, 0.14, 62],
            ] as const
          )[irisAt]!,
        )
        return {
          back: ears(
            flat('M18 44L16 12C16 8 20 7 23 10L45 28Z', e) + path('M23 32L22 18L34 27Z', inner),
            flat('M20 38C18 26 24 20 32 20C38 22 42 26 44 30Z', shade(e, 0.06)),
          ),
          over: '',
          // A round iris with an upright slit.
          eyes: pair(
            17,
            52,
            7,
            (x) =>
              ci(x, 51, 8.8, BLACK) +
              ci(x, 51, 7.3, iris) +
              ell(x + look, 51, mood === 'alert' ? 2.2 : 3.3, 6, BLACK) +
              ci(x - 2.4, 48, 1.7, WHITE),
          ),
          muzzle:
            ell(50, 66, 11, 7.6, snout) +
            path('M46.4 61.6H53.6L50 65.4Z', lch(0.66, 0.11, 15)) +
            (mood === 'tongue' ? path('M46 69H54V74C54 79 46 79 46 74Z', tongue) : '') +
            ln('M50 65.6Q49 70 44.6 69.4M50 65.6Q51 70 55.4 69.4', BLACK, 2.2) +
            ln(
              'M28 64L12 61M28 68L13 70M72 64L88 61M72 68L87 70',
              dark || deep ? lch(0.85, 0.01, 80) : lch(0.4, 0.02, 60),
              1.5,
            ),
        }
      },
      dog: () => {
        const e = own === c ? shade(c, c[0] > 0.5 ? 0.2 : 0.09) : own
        const fold = flat('M30 20C14 18 10 40 14 58C16 66 26 64 28 54C29 44 30 32 34 24Z', e)
        const up =
          flat('M28 40L20 12C20 7 25 6 29 9L46 22Z', own) + path('M30 27L26 15L37 22Z', inner)
        // Spots that speak like brows.
        const brow = dark ? lch(0.66, 0.1, 60) : lch(c[0] > 0.87 ? 0.78 : c[0] + 0.1, 0.045, c[2])
        return {
          back: (p.ears !== 'fold' ? up : '') + (p.ears === 'up' ? flip(up) : ''),
          over: (p.ears === 'fold' ? fold : '') + (p.ears === 'up' ? '' : flip(fold)),
          // Dark and glossy.
          eyes:
            pair(
              12,
              46,
              6,
              (x, on) =>
                (dark || on ? ci(x, 46, 6.4, lch(0.8, 0.05, 70)) : '') +
                ci(x + look / 2, 46, 4.9, BLACK) +
                ci(x + look / 2 - 1.6, 44.4, 1.5, WHITE),
            ) + [38, 62].map((x) => ell(x, 36.5, 4, 2.1, brow)).join(''),
          muzzle:
            ell(50, 67, 15, 12.5, snout) +
            (mood === 'tongue' || mood === 'happy'
              ? path('M44 72H56V82C56 90 44 90 44 82Z', tongue) +
                ln('M50 74V82', lch(0.55, 0.15, 15), 1.6)
              : '') +
            path(
              'M43 58.6C43 54.6 57 54.6 57 58.6C57 62.6 53 65.4 50 65.4C47 65.4 43 62.6 43 58.6Z',
              BLACK,
            ) +
            ell(47.4, 57.6, 1.9, 1, WHITE, 'fill-opacity=".55"') +
            ln('M50 65V70M40.6 70Q45.4 75.4 50 70Q54.6 75.4 59.4 70', BLACK, 2.6),
        }
      },
      rabbit: () => {
        const up = `<g transform="rotate(-8 38 34)">${flat('M30 36C27 14 32 2 38 2C44 2 49 14 46 36Z', own)}${path('M34.4 34C32.4 18 35 9 38 9C41 9 43.6 18 41.6 34Z', inner)}</g>`
        const fold = flat(
          'M42 32C36 20 20 22 14 36C8 50 10 64 16 66C22 66 24 54 28 46Z',
          shade(own, 0.05),
        )
        return {
          back: (p.ears !== 'fold' ? up : '') + (p.ears === 'up' ? flip(up) : ''),
          over: (p.ears === 'fold' ? fold : '') + (p.ears === 'up' ? '' : flip(fold)),
          // Tall, dark and set wide.
          eyes: pair(
            17,
            55,
            6,
            (x, on) =>
              ell(x, 55.6, 5.6, 7.6, dark || on ? lch(0.9, 0.02, 70) : WHITE) +
              ell(x + look * 0.6, 54.4, 4.6, 6.4, BLACK) +
              ci(x - 1.4 + look * 0.6, 51.8, 1.6, WHITE),
          ),
          muzzle:
            ell(44.6, 69, 7.4, 6, snout) +
            ell(55.4, 69, 7.4, 6, snout) +
            (mood === 'tongue'
              ? path('M46.6 73H53.4V78C53.4 82 46.6 82 46.6 78Z', tongue)
              : path('M45.6 72H54.4V79.4H45.6Z', lch(0.62, 0.03, 60)) +
                path('M46.4 72H53.6V78.6H46.4Z', WHITE) +
                ln('M50 73V78', lch(0.8, 0.01, 80), 1)) +
            path('M46 63.6Q50 61 54 63.6Q53 67.4 50 67.8Q47 67.4 46 63.6Z', lch(0.68, 0.12, 12)),
        }
      },
      fox: () => ({
        back: ears(
          flat('M20 42L12 8C12 4 16 3 19 6L46 26Z', own) +
            path('M16 20L12.4 7C12.6 4 16 3.6 18.6 6L27 13Z', BLACK),
          flat('M16 42C10 30 14 22 22 20C32 20 40 24 46 28Z', shade(own, 0.07)),
        ),
        over: path(
          'M8 46C26 48 38 56 50 66C62 56 74 48 92 46L66 73C60 80 55 86.4 50 86.4C45 86.4 40 80 34 73Z',
          light,
        ),
        // Narrow, with a sly outer corner.
        eyes: pair(16, 50, 6, (x) => {
          const q = look * 0.6
          return `<g transform="rotate(${x < 50 ? 14 : -14} ${x} 49)">${ell(x, 49, 6.8, 4.4, BLACK)}${ell(x + q, 49, 4.7, 3.1, lch(0.78, 0.15, 75))}${ell(x + q, 49, 1.9, 3.1, BLACK)}${ci(x - 1.8, 47.4, 1.1, WHITE)}</g>`
        }),
        muzzle:
          (mood === 'tongue' ? path('M45.6 79H54.4V88C54.4 92 45.6 92 45.6 88Z', tongue) : '') +
          ell(50, 77, 5.6, 4.2, BLACK) +
          ci(48.4, 75.6, 1.1, WHITE),
      }),
      bear: () => {
        const e: Lch = panda ? [0.24, 0.01, 270] : own
        return {
          back: ears(
            flat('M28 14A13 13 0 1 1 15 27A13 13 0 0 1 28 14Z', e) + ci(28, 28, 6.4, inner),
            flat('M28 18A11 11 0 1 1 17 29A11 11 0 0 1 28 18Z', shade(e, 0.06)),
          ),
          over: '',
          // Tiny and close, over a big muzzle.
          eyes: pair(
            12,
            49,
            5,
            (x, on) =>
              (dark || panda || on ? ci(x, 49, 4.8, lch(0.9, 0.03, 80)) : '') +
              ci(x + look * 0.4, 49, 3.6, BLACK) +
              ci(x - 1.1 + look * 0.4, 47.8, 1.1, WHITE),
          ),
          muzzle:
            ell(
              50,
              66,
              18,
              13.4,
              c[0] > 0.9 ? lch(0.88, 0.03, 75) : lch(Math.min(0.9, c[0] + 0.26), 0.05, 70),
            ) +
            path(
              'M42.6 58.6C42.6 54.6 57.4 54.6 57.4 58.6C57.4 62.4 53 64 50 64C47 64 42.6 62.4 42.6 58.6Z',
              BLACK,
            ) +
            (mood === 'tongue' ? path('M44.6 69H55.4V75C55.4 81 44.6 81 44.6 75Z', tongue) : '') +
            ln('M50 64V68.6M42 69Q46 73.6 50 68.6Q54 73.6 58 69', BLACK, 2.6),
        }
      },
      // Hooked beak, and a bead in a bare ring for an eye.
      parrot: () => ({
        ...bird(17, 42, 1),
        back: crest('M40 20C34 8 40 2 46 -2C46 6 50 4 55 0C54 8 60 8 64 8C60 14 58 18 56 22Z', ''),
      }),
      // A fan that opens or lies back, and a small beak.
      cockatoo: () => ({
        ...bird(15, 45, 0.74),
        back: crest(
          'M36 30C22 22 18 12 20 6C28 8 32 12 35 16C32 6 36 -2 42 -4C46 2 47 8 48 13C50 4 56 -2 62 -3C64 4 62 12 60 17C66 10 74 8 80 9C80 18 72 26 64 30Z',
          'M34 30C36 14 54 6 78 10C70 14 68 22 66 30Z',
        ),
      }),
      finch: () => ({
        ...bird(14, 44, 0),
        back: crest('M42 24C42 14 48 8 56 6C54 12 58 16 58 24Z', ''),
      }),
      // Wide discs and a pupil that fills most of them.
      owl: () => ({
        back: ears(
          flat('M20 36L14 8C26 10 38 16 46 24Z', own === c ? shade(c, 0.06) : own),
          flat('M16 34C14 24 20 18 30 18L44 26Z', shade(c, 0.06)),
        ),
        over: '',
        eyes:
          ci(33, 47, 15.5, disc) +
          ci(67, 47, 15.5, disc) +
          pair(
            16.5,
            47,
            7,
            (x) =>
              ci(x, 47, 10, lch(0.8, 0.15, irisAt > 1 ? 88 : 62)) +
              ci(x + look, 47, 6.6, BLACK) +
              ci(x + look - 2.4, 44.4, 2, WHITE),
          ),
        muzzle:
          (mood === 'tongue' ? path('M45.6 60H54.4V71C54.4 76 45.6 76 45.6 71Z', tongue) : '') +
          path('M44.6 54Q50 50 55.4 54Q54 62 50 66Q46 62 44.6 54Z', beak),
      }),
    }[sp]()

    const cloth: Lch = deep ? [0.82, 0.13, m] : [0.52, 0.16, m]
    const C = col(cloth)
    const wear = {
      none: () => '',
      collar: () => ln('M30 86Q50 98 70 86', C, 6) + ci(50, 95, 4.2, lch(0.85, 0.14, 90)),
      bandana: () =>
        form(
          'M26 82Q50 96 74 82L56 102Q50 106 44 102Z',
          cloth,
          [42, 52, 60].map((x, i) => ci(x, [92, 97, 90][i]!, 1.8, WHITE)).join(''),
        ),
      bow: () =>
        path('M50 91L36 83V99ZM50 91L64 83V99Z', C) +
        ci(50, 91, 3.8, lch(cloth[0] - 0.1, cloth[1], m)),
      muffler: () =>
        ln('M26 87Q50 97 74 87', C, 10) + ln('M64 92V106', lch(cloth[0] - 0.08, cloth[1], m), 9),
    }[p.wear]()
    const chest = form(
      'M16 108C18 90 30 80 50 80C70 80 82 90 84 108Z',
      shade(c, 0.05),
      p.mark === 'blaze' || masked ? path('M38 78H62L56 108H44Z', masked ? maskOn : soft) : '',
    )
    const head = form(HEADS[sp], c, mark) + draw.over + draw.muzzle + draw.eyes
    return {
      picks: { coat: name },
      body: isBird ? draw.back + head + wear : draw.back + chest + wear + head,
    }
  },
})
