import type { Style } from '../create.ts'
import { col, family, type FamilyOptions } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { look, LOOKS, lineFor } from '../parts/skin.ts'

const PARTS = {
  scheme: ['dusk', 'midnight', 'peach', 'lagoon', 'own'],
  hair: [
    'flick',
    'mullet',
    'bigwave',
    'crop',
    'afro',
    'long',
    'sidepony',
    'flat',
    'bob',
    'curls',
    'slick',
    'bald',
    'spiked',
  ],
  glasses: ['shutter', 'wrap', 'round', 'aviator', 'bar', 'heart', 'square'],
  pattern: ['sunset', 'palms', 'grid', 'waves', 'city', 'dunes', 'shine'],
  mouth: ['smirk', 'grin', 'lips', 'calm', 'gum'],
  beard: ['none', 'moustache', 'chin'],
  outfit: ['blazer', 'track', 'shirt', 'tee', 'jacket'],
  backdrop: ['sun', 'grid', 'palms', 'bands', 'triangle'],
} as const
const HEAD = 'M29 42C29 26 38 18 51 18C64 18 73 26 73 42C73 62 65 78 51 78C37 78 29 62 29 42Z'
const INK = '#160f2c'

export type VaporOptions = FamilyOptions<typeof PARTS & typeof LOOKS>

/** Vapor: an endless summer evening in 1986. The eyes are always behind shades, and the shades show the view. */
export const vapor: Style<VaporOptions> = /* @__PURE__ */ family({
  name: 'vapor',
  parts: PARTS,
  more: LOOKS,
  rare: { beard: 0.35 },
  palettes: PRESETS.people,
  draw({ rng, g, p, opts, h, m, o, form, inside }) {
    const { skin, tone, hair, light, grey, keep, picks } = look(rng, g, opts, h, o, 0.35)
    if (
      !PARTS.beard.includes(opts.beard!) &&
      (grey || !['mullet', 'crop', 'flat', 'slick', 'bald', 'curls'].includes(p.hair))
    )
      p.beard = 'none'
    // Sky top, sky low, sun top, sun low, sea.
    const S = {
      dusk: [
        lch(0.45, 0.17, 300),
        lch(0.68, 0.18, 350),
        lch(0.89, 0.14, 92),
        lch(0.72, 0.2, 20),
        lch(0.34, 0.13, 292),
      ],
      midnight: [
        lch(0.24, 0.09, 282),
        lch(0.4, 0.16, 300),
        lch(0.82, 0.13, 340),
        lch(0.66, 0.2, 320),
        lch(0.19, 0.07, 280),
      ],
      peach: [
        lch(0.86, 0.09, 40),
        lch(0.91, 0.08, 72),
        lch(0.78, 0.16, 25),
        lch(0.7, 0.18, 0),
        lch(0.66, 0.12, 200),
      ],
      lagoon: [
        lch(0.5, 0.11, 225),
        lch(0.78, 0.1, 190),
        lch(0.95, 0.07, 95),
        lch(0.78, 0.16, 50),
        lch(0.35, 0.09, 235),
      ],
      own: [
        lch(0.42, 0.14, h),
        lch(0.68, 0.16, h + 25),
        lch(0.9, 0.1, o),
        lch(0.74, 0.16, o + 15),
        lch(0.3, 0.1, h - 10),
      ],
    }[p.scheme] as [string, string, string, string, string]
    const [sky, sky2, sun, sun2, sea] = S
    // Hard bands stand in for the airbrushed fade.
    const orb = (x: number, y: number, r: number) => {
      const d = `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`
      return inside(
        d,
        path(`M${x - r} ${y - r}h${2 * r}v${2 * r}h${-2 * r}Z`, sun) +
          path(`M${x - r} ${y}h${2 * r}v${r}h${-2 * r}Z`, sun2) +
          [0.12, 0.34, 0.56, 0.78]
            .map((q, i) =>
              path(
                `M${x - r} ${(y + r * q).toFixed(1)}h${2 * r}v${(r * (0.05 + i * 0.03)).toFixed(1)}h${-2 * r}Z`,
                sky2,
              ),
            )
            .join(''),
      )
    }
    const palm = (x: number, y: number, s: number, k: string) =>
      `<g transform="translate(${x} ${y}) scale(${s})">${ln('M0 40Q-3 20 2 0', k, 3.4)}${[-150, -115, -70, -30, 5, 40].map((a) => `<path d="M0 0C6 -6 16 -6 22 2C14 0 8 2 0 0Z" fill="${k}" transform="translate(2 0) rotate(${a})"/>`).join('')}</g>`
    const base =
      path('M-4 -4H104V104H-4Z', sky) +
      path('M-4 30H104V104H-4Z', sky2, 'fill-opacity=".45"') +
      path('M-4 52H104V104H-4Z', sky2)
    const floor =
      path('M-4 70H104V104H-4Z', sea) +
      ln(
        'M0 70H100M0 76H100M0 84H100M0 95H100M50 70V104M38 70L20 104M62 70L80 104M26 70L-10 104M74 70L110 104M14 70L-40 104M86 70L140 104',
        sun2,
        1.2,
      )
    const back = {
      sun: base + orb(50, 42, 38),
      grid: base + orb(50, 46, 30) + floor,
      palms: base + orb(50, 44, 32) + palm(12, 34, 1.5, sea) + palm(90, 24, 1.5, sea),
      bands:
        base +
        [0, 1, 2, 3]
          .map((i) =>
            path(
              `M${-20 + i * 9} 104L${50 + i * 9} -4h7L${-13 + i * 9} 104Z`,
              [sun, sun2, sky, sea][i]!,
            ),
          )
          .join(''),
      triangle:
        base +
        path('M50 2L98 84H2Z', sun) +
        inside(
          'M50 2L98 84H2Z',
          [44, 54, 64, 74].map((y, i) => path(`M0 ${y}H100V${y + 2 + i}H0Z`, sky2)).join(''),
        ),
    }[p.backdrop]
    const H = col(hair)
    const S2 = col(light)
    // Backlight: one rim along the left of the hair, in the colour of the sun.
    const top = (d: string, rim = '') => form(d, hair) + (rim && ln(rim, sun, 2.4))
    const CAP =
      'M26 46C20 22 33 8 52 8C71 8 83 24 76 47C75 38 72 33 67 30C56 34 43 33 35 29C30 33 27 39 26 46Z'
    const RIM = 'M27 36C27 20 37 11 50 10.6'
    const puff = (q: number[][]) => q.map(([x, y, r]) => ci(x!, y!, r!, H)).join('')
    const [behind, front]: [string, string] = (
      {
        flick: () => [
          path(
            'M51 6C88 4 88 40 84 62C90 70 94 74 98 74C88 86 74 82 70 74H32C28 82 14 86 4 74C8 74 12 70 18 62C14 40 14 4 51 6Z',
            H,
          ),
          top(
            'M24 54C18 24 32 7 51 9C70 7 84 24 78 54C76 42 64 36 51 18C38 36 26 42 24 54Z',
            'M25 42C23 22 36 11 50 11',
          ) + ln('M34 31C38 27 43 20 46 15M68 31C64 27 59 20 56 15', S2, 2),
        ],
        mullet: () => [
          path('M28 34H74V60C80 76 84 88 86 98H16C18 88 22 76 28 60Z', H),
          top(CAP, RIM),
        ],
        bigwave: () => [
          path('M51 2C94 0 100 42 90 64C96 82 84 94 74 88H28C18 94 6 82 12 64C2 42 8 0 51 2Z', H) +
            ln('M12 42C10 22 24 7 42 5', sun, 2.4),
          top('M24 50C16 20 34 6 56 8C78 10 86 28 78 52C74 38 64 34 48 18C44 34 28 38 24 50Z'),
        ],
        crop: () => [
          '',
          top(
            'M27 42C23 20 36 11 51 11C66 11 79 20 75 42L69 31C58 27 44 27 33 31Z',
            'M28.6 32C30 19 38 13.4 49 13',
          ),
        ],
        afro: () => [
          path(
            'M51 -2C80 -4 94 16 90 38C88 54 78 62 72 62H30C24 62 14 54 12 38C8 16 22 -4 51 -2Z',
            H,
          ) + ln('M13.6 36C10 16 24 1 46 0', sun, 2.4),
          path(
            'M27 43C26 26 37 17 51 17C65 17 76 26 75 43C66 32 60 30 51 30C42 30 36 32 27 43Z',
            H,
          ),
        ],
        long: () => [
          path('M51 6C86 6 84 50 88 104H14C18 50 16 6 51 6Z', H) +
            ln('M19 76C20 40 20 14 46 8.4', sun, 2.4),
          top('M24 54C18 24 32 8 51 8C70 8 84 24 78 54C76 42 66 35 51 19C36 35 26 42 24 54Z'),
        ],
        sidepony: () => [
          path('M70 10C100 -4 108 32 94 50C88 62 96 72 86 84C76 74 80 56 78 40Z', H) +
            ci(75, 15, 5, sun2),
          top(CAP, RIM),
        ],
        flat: () => [
          '',
          top(
            'M26 46C22 32 23 14 27 4C42 1 60 1 75 4C79 14 80 32 76 46L72 31C58 28 44 28 30 31Z',
            'M26.6 32C25.6 20 27 11 29 5.6',
          ),
        ],
        bob: () => [
          path(
            'M51 6C86 6 86 38 84 70C74 74 70 70 69 66H33C32 70 28 74 18 70C16 38 16 6 51 6Z',
            H,
          ) + ln('M19 60C17 30 22 10 46 8', sun, 2.4),
          top('M26 48C20 22 33 8 52 8C71 8 83 24 76 48L73 38H29Z'),
        ],
        curls: () => [
          puff([
            [22, 44, 9],
            [21, 30, 10],
            [31, 17, 10],
            [45, 10, 10],
            [60, 11, 10],
            [73, 20, 10],
            [80, 34, 9],
            [79, 47, 8],
          ]) + ln('M12 32Q11 22 21 20M22 13Q25 6 33 8M36 5Q42 -1 49 1', sun, 2.2),
          puff([
            [36, 27, 7],
            [48, 23, 7],
            [60, 24, 7],
            [69, 30, 6],
          ]),
        ],
        slick: () => [
          '',
          top(
            'M27 42C21 18 36 6 53 7C74 8 82 24 76 44C74 31 66 23 54 22C42 21 32 27 27 42Z',
            'M29 31C31 18 39 10 50 9',
          ) + ln('M38 21C44 15 54 13 64 16', S2, 2),
        ],
        bald: () => ['', ln('M31 34C33 25 39 20.4 47 20', sun, 2.4)],
        spiked: () => [
          '',
          top(
            'M26 46L18 28L29 29L24 10L39 18L44 0L54 15L68 3L69 20L84 14L77 30L76 46C72 36 62 31 51 31C40 31 30 36 26 46Z',
            'M26.6 12.6L39.6 19.6L44.4 3',
          ),
        ],
      } satisfies Record<(typeof PARTS.hair)[number], () => [string, string]>
    )[p.hair]()
    const body = 'M51 76C72 76 88 84 92 108H10C14 84 30 76 51 76Z'
    const fit = {
      blazer:
        path('M51 104L34 77L26 82L44 108H58L76 82L68 77Z', lch(0.6, 0.13, m)) +
        path('M38 76L51 102L64 76Z', '#fff4ea'),
      track:
        path('M47 78H55V108H47Z', '#fff4ea') +
        two(ln('M18 84L10 108M24 82L17 108', '#fff4ea', 2.4)),
      shirt:
        path('M51 92L34 76L27 86L42 98ZM51 92L68 76L75 86L60 98Z', sun) +
        [
          [22, 96],
          [34, 104],
          [70, 104],
          [82, 96],
          [51, 102],
        ]
          .map(([x, y]) =>
            [0, 90, 180, 270]
              .map(
                (t) =>
                  `<g transform="rotate(${t} ${x} ${y})">${ell(x!, y! - 3, 1.6, 2.6, sun)}</g>`,
              )
              .join(''),
          )
          .join(''),
      tee:
        path('M38 77Q51 88 64 77', 'none', `stroke="${sun}" stroke-width="3.4"`) +
        path('M51 92L60 106H42Z', sun2),
      jacket:
        path('M43 77L51 108L59 77Z', '#fff4ea') +
        path('M14 90H38V95H12ZM64 90H88L90 95H64Z', sun2) +
        path('M12 97H40V101H11ZM62 97H91V101H62Z', sun),
    }[p.outfit]
    // The lens is the eye: a tiny landscape, the same in both halves.
    const lensShape = {
      shutter: 'M27 37H49V53H27ZM53 37H75V53H53Z',
      wrap: 'M25 37C40 33 62 33 77 37C78 50 70 55 60 53C54 52 48 52 42 53C32 55 24 50 25 37Z',
      round:
        'M28 45a10.4 10.4 0 1 1 20.8 0a10.4 10.4 0 1 1 -20.8 0ZM53.2 45a10.4 10.4 0 1 1 20.8 0a10.4 10.4 0 1 1 -20.8 0Z',
      aviator:
        'M27 37H48C50 50 44 57 37 57C29 57 25 48 27 37ZM54 37H75C77 48 73 57 65 57C58 57 52 50 54 37Z',
      bar: 'M24 39H78V51H24Z',
      heart:
        'M38 57C25 48 27 36 38 41C49 36 51 48 38 57ZM64 57C51 48 53 36 64 41C75 36 77 48 64 57Z',
      square: 'M27 37H48V54H27ZM54 37H75V54H54Z',
    }[p.glasses]
    const twice = (f: (x: number) => string) => f(38) + f(64)
    const view = {
      sunset:
        path('M20 34H82V60H20Z', sun2) +
        path('M20 34H82V42H20Z', sky) +
        twice((x) => ci(x, 47, 6.4, sun)) +
        path('M20 48H82V60H20Z', sea) +
        ln('M34 51H42M60 51H68', sun, 1.4),
      palms:
        path('M20 34H82V60H20Z', sun2) +
        path('M20 52H82V60H20Z', sea) +
        twice((x) => palm(x + 2, 43, 0.42, INK)),
      grid:
        path('M20 34H82V60H20Z', INK) +
        path('M20 34H82V43H20Z', sky2) +
        ln(
          'M20 43H82M20 47H82M20 52H82M30 43L25 60M38 43V60M46 43L51 60M56 43L51 60M64 43V60M72 43L77 60',
          sun,
          1,
        ),
      waves:
        path('M20 34H82V60H20Z', lch(0.55, 0.12, 225)) +
        ln(
          'M20 42Q25 38 30 42T40 42T50 42T60 42T70 42T80 42M20 49Q25 45 30 49T40 49T50 49T60 49T70 49T80 49',
          '#fff4ea',
          2,
        ),
      city:
        path('M20 34H82V60H20Z', sky2) +
        twice((x) => path(`M${x - 12} 60V48h4v-5h5v7h3v-9h5v6h4v-3h4V60Z`, INK)) +
        twice((x) => ci(x + 5, 39.4, 1.8, sun)),
      dunes:
        path('M20 34H82V60H20Z', sun) +
        path('M20 50Q32 40 44 48T70 46T84 50V60H20Z', sun2) +
        path('M20 54Q34 47 50 54T84 53V60H20Z', sea),
      shine:
        path('M20 34H82V60H20Z', INK) +
        path('M28 60L42 34H47L33 60ZM54 60L68 34H73L59 60Z', sun) +
        path('M36 60L50 34H51.6L37.6 60ZM62 60L76 34H77.6L63.6 60Z', sun2),
    }[p.pattern]
    const frame = p.scheme === 'peach' || skin[0] > 0.5 ? INK : '#fff4ea'
    const shades =
      inside(lensShape, view) +
      path(lensShape, 'none', `stroke="${frame}" stroke-width="2.8" stroke-linejoin="round"`) +
      (p.glasses === 'shutter'
        ? ln('M27 41.4H49M27 45.4H49M27 49.4H49M53 41.4H75M53 45.4H75M53 49.4H75', frame, 1.7)
        : '') +
      ln(
        p.glasses === 'wrap' || p.glasses === 'bar'
          ? 'M24 41L21 43M78 41L81 43'
          : 'M48 42Q51 40 54 42',
        frame,
        2.6,
      )
    const line = lineFor(skin, INK)
    const W = lch(Math.min(hair[0], skin[0] - 0.2), hair[1], hair[2])
    const mouth = {
      smirk: ln('M43 67Q53 69.4 61 63.6', line, 2.8),
      grin: path(
        'M41 62.6Q51 66 61 62.6Q60 72 51 72Q42 72 41 62.6Z',
        '#ffffff',
        `stroke="${line}" stroke-width="1.8" stroke-linejoin="round"`,
      ),
      lips:
        path('M41 66Q46 61.6 51 64.2Q56 61.6 61 66Q51 74.6 41 66Z', sun2) +
        ln('M43 66.4H59', INK, 1.3),
      calm: ln('M44 66.6H58', line, 2.8),
      gum: ci(53, 68, 7, lch(0.79, 0.14, 350)) + ci(50.6, 65.4, 1.7, '#ffffff'),
    }[p.mouth]
    const beard = {
      none: '',
      moustache: path(
        'M51 58.6C45 55 37 58 34 63.6C41 65.4 47 64.6 51 61.4C55 64.6 61 65.4 68 63.6C65 58 57 55 51 58.6Z',
        W,
      ),
      chin: path('M44 75Q51 72 58 75C58 86 44 86 44 75Z', W),
    }[p.beard]
    const rim = ln('M30.4 47C30.6 58 34.4 67 41 72.6', sun, 2)
    return {
      body:
        back +
        behind +
        path('M43 66H59V84C55 90 47 90 43 84Z', tone.s) +
        form(body, [0.5, 0.14, m], fit) +
        path('M30 44C23 42 23 56 31 56ZM72 44C79 42 79 56 71 56Z', tone.b) +
        form(HEAD, skin) +
        rim +
        beard +
        ln('M50 56Q51.4 58.6 54 57.4', tone.d, 2.2) +
        mouth +
        front +
        shades,
      picks,
      keep,
    }
  },
})
