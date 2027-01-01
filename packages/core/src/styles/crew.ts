import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { clean, lineFor, look, LOOKS } from '../parts/skin.ts'

/** Each job and the real colour of its uniform. */
const JOBS = {
  chef: [0.97, 0.01, 90],
  pilot: [0.4, 0.09, 262],
  diver: [0.82, 0.15, 88],
  astronaut: [0.96, 0.01, 260],
  gardener: [0.62, 0.13, 145],
  builder: [0.84, 0.16, 84],
  medic: [0.72, 0.09, 190],
  barista: [0.5, 0.08, 50],
  painter: [0.94, 0.02, 90],
  sailor: [0.96, 0.01, 250],
  firefighter: [0.58, 0.2, 28],
  cyclist: [0.7, 0.17, 150],
  dj: [0.42, 0.13, 295],
  beekeeper: [0.9, 0.08, 90],
  detective: [0.62, 0.07, 70],
  scientist: [0.97, 0.01, 240],
  postie: [0.56, 0.17, 255],
  explorer: [0.76, 0.08, 85],
} as const satisfies Record<string, Lch>
type Job = keyof typeof JOBS
const PARTS = {
  outfit: /* @__PURE__ */ Object.keys(JOBS) as readonly Job[],
  /** One colour for the whole crew, or the colours the job really wears. */
  scheme: ['crew', 'classic', 'mate'],
  prop: ['tool', 'wave', 'none'],
  eyes: ['peer', 'ahead', 'side', 'tool', 'happy', 'wink', 'shy', 'keen'],
  mouth: ['smile', 'grin', 'whistle', 'calm', 'smirk', 'cheer', 'hum', 'tongue'],
  nose: ['bulb', 'long', 'dot', 'bean'],
  hair: [
    'short',
    'bob',
    'long',
    'curls',
    'bun',
    'shaved',
    'plaits',
    'wavy',
    'puffs',
    'mullet',
    'flicks',
    'pony',
    'locs',
    'tufts',
    'spikes',
    'bell',
  ],
  beard: ['none', 'moustache', 'full', 'chin', 'mutton'],
  glasses: ['none', 'round', 'half'],
} as const
const SHORT: readonly string[] = ['short', 'shaved', 'curls', 'tufts', 'spikes']
const WHITE = '#fffdf6'
const INK = '#221a1e'

export type CrewOptions = FamilyOptions<typeof PARTS & typeof LOOKS>

/** Crew: small people in very big kit. The hat does the talking and the tool gets a wave. */
export const crew: Style<CrewOptions> = /* @__PURE__ */ family({
  name: 'crew',
  parts: PARTS,
  more: LOOKS,
  rare: { beard: 0.35, glasses: 0.25 },
  palettes: PRESETS.people,
  draw({ rng, g, p, opts, h, m, o, deep, inside }) {
    const { skin, tone, hair, dark, grey, keep, picks } = look(rng, g, opts, h, o, 0.12)
    if (!PARTS.beard.includes(opts.beard!) && (grey || !SHORT.includes(p.hair))) p.beard = 'none'
    const H = col(hair)
    const D = col(dark)
    const line = lineFor(skin, INK)
    const tip = g.pick([-7, -4, 4, 7])
    // Kit colours: the uniform, its shade, its trim and a small accent.
    const real: Lch = JOBS[p.outfit] as unknown as Lch
    const U: Lch =
      p.scheme === 'classic'
        ? real[0] > 0.9 && !deep
          ? [0.99, 0.008, real[2]]
          : real
        : clean([deep ? 0.76 : 0.57, 0.16, p.scheme === 'mate' ? o : m])
    const u = col(U)
    const us = col([U[0] - 0.1, U[1], U[2]])
    const ud = col([Math.max(0.24, U[0] - 0.24), Math.min(0.1, U[1] + 0.02), U[2]])
    const pale = U[0] > 0.86
    const A: Lch = pale ? clean([0.62, 0.17, m]) : [0.97, 0.03, 88]
    const w = col(A)
    const gold = lch(0.84, 0.15, 86)
    const steel = lch(0.82, 0.02, 250)
    const wood = lch(0.66, 0.1, 62)
    const glass = lch(0.92, 0.05, 220)
    /** A shape in the uniform with its right-hand third in shade. */
    const cloth = (d: string, art = '', c = u, s = us, x = 64) =>
      path(d, c) +
      inside(
        d,
        art +
          path(`M${x} -20C${x + 8} 10 ${x + 8} 30 ${x - 2} 120H140V-20Z`, s, 'fill-opacity=".8"'),
      )
    const brim = 46

    // Hats are drawn far too big on purpose and run off the top of the tile.
    const HAT: Record<Job, () => string> = {
      chef: () =>
        cloth(
          'M22 40V30C0 30 0 2 22 4C26 -14 44 -14 50 -5C56 -14 74 -14 78 4C100 2 100 30 78 30V40Z',
        ) +
        ln('M36 30V14M50 30V10M64 30V14', us, 3) +
        cloth('M20 32H80V47H20Z', '', w, col([A[0] - 0.1, A[1], A[2]])),
      pilot: () =>
        cloth('M6 22C10 -12 90 -12 94 22C96 30 84 36 76 38H24C16 36 4 30 6 22Z') +
        path('M20 30H80V42H20Z', ud) +
        ln('M22 34.6H78', gold, 2.4) +
        path('M16 42Q50 32 84 42L88 50Q50 38 12 50Z', INK) +
        ci(50, 13, 10.5, gold) +
        path(
          'M50 5L52 11L59 15V17.4L52 15.6L51.4 19L54 21H46L48.6 19L48 15.6L41 17.4V15L48 11Z',
          ud,
        ),
      diver: () =>
        cloth('M12 60C2 -14 98 -14 88 60C84 44 76 34 50 34C24 34 16 44 12 60Z') +
        path(
          'M14 12H86C90 12 92 15 92 19V36C92 42 88 45 82 45H62L50 37L38 45H18C12 45 8 42 8 36V19C8 15 10 12 14 12Z',
          INK,
        ) +
        path(
          'M18 17H82C85 17 87 18 87 21V34C87 38 85 40 81 40H64L50 31L36 40H19C15 40 13 38 13 34V21C13 18 15 17 18 17Z',
          glass,
        ) +
        ln('M22 33L34 20M31 35L43 22M68 33L80 20', WHITE, 3.4) +
        ln('M94 62V6Q94 -4 102 -4', w, 7),
      astronaut: () =>
        `<circle cx="50" cy="48" r="43" fill="none" stroke="${u}" stroke-width="13"/>` +
        `<path d="M76 13A43 43 0 0 1 76 83" fill="none" stroke="${us}" stroke-width="13"/>` +
        `<circle cx="50" cy="48" r="36.5" fill="none" stroke="${ud}" stroke-width="2"/>` +
        ln('M24 36Q30 22 43 18', WHITE, 5) +
        two(path('M-2 38H8V60H-2Z', w)),
      gardener: () =>
        cloth('M24 38C20 -10 80 -10 76 38Z', ln('M24 12H78M22 22H80', us, 2)) +
        path('M22 26H78V38H22Z', w) +
        cloth(
          'M-8 42C12 26 88 26 108 42C88 58 12 58 -8 42Z',
          ln('M2 43Q50 30 98 43M10 48Q50 38 90 48', us, 1.8),
          u,
          us,
          72,
        ) +
        ln('M74 30Q82 16 78 4', lch(0.58, 0.13, 145), 3.4) +
        [0, 60, 120, 180, 240, 300]
          .map(
            (a) =>
              `<g transform="rotate(${a} 78 6)">${ell(78, -2, 4, 6.4, pale ? lch(0.74, 0.16, o) : WHITE)}</g>`,
          )
          .join('') +
        ci(78, 6, 4.6, gold),
      builder: () =>
        cloth('M10 40C6 -18 94 -18 90 40Z', path('M28 -10H36V40H28ZM66 -10H74V40H66Z', us)) +
        cloth('M40 -12H60V40H40Z', '', col([Math.min(0.97, U[0] + 0.06), U[1], U[2]]), u, 70) +
        cloth('M2 36H98C102 46 96 51 90 49Q50 39 10 49C4 51 -2 46 2 36Z', '', u, us, 72) +
        path('M42 20H58V32H42Z', w),
      medic: () =>
        cloth(
          'M10 46C-4 -14 104 -14 90 46Q50 26 10 46Z',
          [
            [26, 14],
            [44, 4],
            [64, 8],
            [34, 28],
            [56, 22],
            [76, 24],
          ]
            .map(([x, y]) =>
              path(`M${x! - 1.6} ${y! - 5}h3.2v3.4h3.4v3.2h-3.4v3.4h-3.2v-3.4h-3.4v-3.2h3.4Z`, w),
            )
            .join(''),
        ) + ln('M10 46Q50 26 90 46', ud, 5),
      barista: () =>
        cloth('M4 34C-4 4 46 -18 84 2C106 14 98 36 78 36C56 36 38 36 24 44C14 48 6 44 4 34Z') +
        ln('M48 -4Q46 -12 54 -14', ud, 5) +
        path('M20 41C40 32 60 33 80 37V46Q50 38 20 48Z', ud),
      painter: () =>
        cloth(
          'M10 40L30 -14L50 4L70 -14L90 40Z',
          ci(30, 18, 6, w) +
            ci(64, 10, 4.6, gold) +
            ci(74, 26, 5.4, lch(0.66, 0.17, o)) +
            ci(46, 26, 4, lch(0.62, 0.14, 240)) +
            path('M26 18h8v14a4 4 0 0 1-8 0Z', w),
        ) + cloth('M8 32H92L88 48Q50 40 12 48Z', '', us, ud, 72),
      sailor: () =>
        cloth('M16 26C10 -10 90 -10 84 26Z') +
        cloth('M6 18Q50 2 94 18L90 44Q50 32 10 44Z', '', pale ? WHITE : w, steel, 72) +
        ln('M12 37Q50 25 88 37', pale ? w : u, 4),
      firefighter: () =>
        cloth('M14 34C8 -20 92 -20 86 34Z', path('M44 -20H56V40H44Z', us)) +
        cloth('M-6 46C12 22 88 22 106 46C96 56 78 44 50 44C22 44 4 56 -6 46Z', '', u, us, 74) +
        path('M32 -2H68V18C68 30 50 37 50 37C50 37 32 30 32 18Z', gold) +
        path(
          'M50 5C58 13 60 17 58 22C56 28 44 28 42 22C41 18 45 17 45 12C48 14 50 11 50 5Z',
          lch(0.58, 0.19, 30),
        ),
      cyclist: () =>
        cloth('M4 42C-8 -24 108 -24 96 42C84 34 68 30 50 30C32 30 16 34 4 42Z') +
        path(
          'M22 -4C18 6 16 16 16 27L27 24C27 14 29 4 33 -6ZM44 -12H56V22H44ZM78 -4C82 6 84 16 84 27L73 24C73 14 71 4 67 -6Z',
          INK,
        ) +
        path('M4 42C16 34 32 30 50 30C68 30 84 34 96 42L92 48Q50 32 8 48Z', w) +
        two(ln('M14 46L32 80', ud, 3)),
      dj: () =>
        ln('M14 52C4 -12 96 -12 86 52', u, 13) +
        ln('M20 20C30 2 70 2 80 20', w, 3.4) +
        two(
          cloth('M4 42C4 36 10 34 18 34H24V74H18C10 74 4 72 4 66Z', '', u, us, 90) +
            path('M22 36H31V72H22Z', INK) +
            ci(12, 54, 5, w),
        ),
      beekeeper: () =>
        cloth('M22 34C22 -12 78 -12 78 34Z') +
        path('M21 22H79V34H21Z', ud) +
        cloth('M-10 40C12 22 88 22 110 40C90 52 10 52 -10 40Z', '', u, us, 72) +
        `<g stroke="${WHITE}" stroke-width="1.5" stroke-opacity=".75" fill="none"><path d="M6 46V88M17 48V92M28 49V94M72 49V94M83 48V92M94 46V88M2 58H30M70 58H98M4 70H30M70 70H96M6 82H30M70 82H94"/></g>` +
        `<g transform="rotate(-16 74 8)">${ell(70, 0, 5, 8, WHITE, 'transform="rotate(-20 70 0)"')}${ell(79, 0, 5, 8, WHITE, 'transform="rotate(20 79 0)"')}${ell(74, 10, 11, 7.4, lch(0.87, 0.16, 90))}${ln('M70 4.6V15.4M77 4V16', INK, 3)}${ci(83, 9, 1.4, INK)}</g>`,
      detective: () =>
        cloth('M20 36C14 -12 36 -14 50 0C64 -14 86 -12 80 36Z', ln('M50 2V18', us, 4)) +
        path('M19 22H81V35H19Z', ud) +
        cloth('M-8 42C16 30 84 30 108 42C98 58 76 46 50 46C24 46 2 58 -8 42Z', '', u, us, 72),
      scientist: () =>
        ln('M8 36Q50 14 92 36', INK, 7) +
        two(
          ci(29, 22, 20, INK) + ci(29, 22, 15, glass) + ln('M20 26L32 12M28 31L40 17', WHITE, 4),
        ) +
        ln('M47 20H53', INK, 6),
      postie: () =>
        cloth('M12 24C8 -14 92 -14 88 24L82 38H18Z') +
        path('M16 24H84V38H16Z', ud) +
        path('M14 38Q50 28 86 38L92 51Q50 36 8 51Z', INK) +
        path('M36 4H64V23H36Z', w, `stroke="${w}" stroke-width="3" stroke-linejoin="round"`) +
        ln('M37 5L50 15L63 5', ud, 3),
      // A bucket hat with a headlamp.
      explorer: () =>
        cloth('M22 30L27 -2Q50 -12 73 -2L78 30Z', ln('M27 8Q50 0 75 8', us, 2.4)) +
        cloth(
          'M20 24Q50 14 80 24L98 46Q50 34 2 46Z',
          ln('M14 34Q50 23 86 34M8 41Q50 29 92 41', us, 2),
          u,
          us,
          72,
        ) +
        ln('M25 15Q50 7 76 15', INK, 5) +
        ci(50, 12, 9, INK) +
        ci(50, 12, 6, lch(0.95, 0.11, 98)),
    }
    const body = 'M50 76C76 76 92 88 96 110H4C8 88 24 76 50 76Z'
    const buttons = two(ci(44, 92, 2.2, pale ? ud : w) + ci(44, 101, 2.2, pale ? ud : w))
    const apron = (c: string) =>
      path('M32 88H68V112H32Z', c) + ln('M34 88L38 76M66 88L62 76', c, 4.6)
    const WEAR: Record<Job, string> = {
      chef: buttons + path('M32 76L50 90L68 76L64 73H36Z', w),
      pilot:
        path('M50 96L30 78L24 90L42 104ZM50 96L70 78L76 90L58 104Z', WHITE) +
        path('M46 94H54L57 110H43Z', gold),
      diver: path('M44 78H56V110H44Z', INK) + two(path('M22 82L32 78L36 110H22Z', ud)),
      astronaut:
        path('M32 92H68V108H32Z', us) +
        ci(40, 99, 3, w) +
        ci(50, 99, 3, gold) +
        ln('M57 99H64', ud, 3),
      gardener: apron(ud) + path('M42 96H58V104Q50 108 42 104Z', u),
      builder: two(path('M22 82L34 77V110H22Z', w)) + path('M34 98H66V105H34Z', w),
      medic:
        path('M36 76L50 96L64 76Z', tone.s) +
        ln('M27 82C24 98 38 106 46 102M73 82C76 94 72 100 69 102', INK, 3.2) +
        ci(68, 103, 4.6, steel),
      barista:
        apron(pale ? w : WHITE) +
        path('M43 95H54V101C54 105 43 105 43 101ZM54 96C59 96 59 101 54 101Z', ud),
      painter:
        apron(us) + ci(41, 97, 4, w) + ci(54, 102, 5, lch(0.66, 0.17, o)) + ci(62, 94, 3, gold),
      sailor:
        path('M22 80L50 100L78 80L86 94L58 110H42L14 94Z', pale ? w : WHITE) +
        path('M50 98L40 110H60Z', gold),
      firefighter: path('M2 97H98V104H2Z', lch(0.92, 0.16, 108)) + path('M45 78H55V110H45Z', steel),
      cyclist: path('M2 92H98V101H2Z', w) + ln('M50 78V92', ud, 2.4),
      dj: ln('M34 96V106M41 90V106M48 98V106M55 88V106M62 94V106', w, 4),
      beekeeper: ln('M50 84V110', ud, 2.4) + path('M34 78Q50 90 66 78L68 85Q50 97 32 85Z', us),
      detective:
        path('M50 98L24 74L16 96L38 110ZM50 98L76 74L84 96L62 110Z', us) +
        path('M46 92H54V110H46Z', w),
      scientist:
        path('M50 104L32 77H68Z', w) + ln('M50 104V112', ud, 2.4) + path('M62 97H76V108H62Z', us),
      postie: path('M12 84L22 80L74 110H56Z', wood) + path('M50 92L38 77H62Z', w),
      explorer:
        path('M34 78Q50 92 66 78L70 86Q50 101 30 86Z', lch(0.62, 0.18, o)) +
        path('M24 96H40V108H24ZM60 96H76V108H60Z', us),
    }
    // Tools stand upright in the right hand, drawn from the grip at 84,86 upwards.
    const shaft = (y: number, c = wood, k = 5) => ln(`M84 100V${y}`, c, k)
    const TOOL: Record<Job, () => string> = {
      chef: () =>
        shaft(74, wood) + ln('M84 74C74 66 75 54 84 52C93 54 94 66 84 74M84 74V52', steel, 2.8),
      pilot: () =>
        shaft(76, steel, 3) +
        path('M66 64L84 58L102 64V69L87 67L86 75L90 78H78L82 75L81 67L66 69Z', WHITE) +
        ci(84, 62, 2.6, w),
      diver: () =>
        ell(84, 72, 6, 5, lch(0.7, 0.16, 20)) +
        path('M84 78L72 60Q78 54 84 56Q90 54 96 60Z', lch(0.76, 0.14, 20)) +
        ln('M84 76V60M84 76L77 60M84 76L91 60', lch(0.62, 0.15, 18), 1.8),
      astronaut: () => shaft(54, steel, 3.4) + path('M84 54H104V68H84Z', w) + ci(92, 61, 3.4, gold),
      gardener: () =>
        shaft(70) +
        path('M76 72V58Q84 46 92 58V72Q84 76 76 72Z', steel) +
        ln('M84 70V58', lch(0.68, 0.02, 250), 2),
      builder: () =>
        shaft(62) +
        path('M70 54H94Q98 54 98 60V66H70Z', lch(0.5, 0.02, 250)) +
        path('M70 54L64 58V62L70 66Z', lch(0.42, 0.02, 250)),
      medic: () =>
        // A first-aid box: a red cross on white is a protected emblem.
        path('M74 66H94V88H74Z', lch(0.55, 0.13, 155)) +
        path('M82 69H86V74H91V78H86V83H82V78H77V74H82Z', WHITE),
      barista: () =>
        path('M72 68H92V80Q92 88 82 88Q72 88 72 80Z', WHITE) +
        ln('M92 71Q100 71 99 77Q98 81 92 81', WHITE, 3.4) +
        ell(82, 68, 10, 2.8, lch(0.42, 0.07, 50)) +
        ln('M78 62Q75 58 79 54M86 62Q83 58 87 54', WHITE, 2.4),
      painter: () =>
        shaft(72) +
        path('M77 64H91V73H77Z', steel) +
        path('M76 65V52Q80 56 84 48Q88 56 92 52V65Z', lch(0.66, 0.18, o)),
      sailor: () =>
        // The whole anchor stands above the hand: without its flukes it is another symbol.
        ln('M84 100V54A4 4 0 1 0 83 54M77 61H91M69 70C70 86 98 86 99 70', steel, 4) +
        path('M64 75L69 64L75 74ZM104 75L99 64L93 74Z', steel),
      firefighter: () =>
        ln('M100 104C76 104 84 92 84 80', lch(0.84, 0.14, 86), 6) +
        path('M79 82L80 68H88L89 82Z', steel) +
        path('M80 67C74 58 78 52 84 48C90 52 94 58 88 67Z', lch(0.82, 0.08, 230)),
      cyclist: () =>
        path('M78 68H90V90H78Z', w) +
        path('M79 62H89V69H79Z', ud) +
        path('M82 57H86V63H82Z', INK) +
        ln('M78 77H90', ud, 2.4),
      dj: () =>
        ci(84, 68, 16, INK) +
        `<circle cx="84" cy="68" r="11" fill="none" stroke="#5b5560" stroke-width="1.6"/>` +
        ci(84, 68, 5.6, gold) +
        ci(84, 68, 1.4, INK),
      beekeeper: () =>
        path('M74 66H94V90H74Z', lch(0.8, 0.15, 75)) +
        path('M73 61H95V67H73Z', WHITE) +
        path('M76 73H92V83H76Z', WHITE) +
        path('M84 75L87 77V80L84 82L81 80V77Z', lch(0.8, 0.15, 75)),
      detective: () =>
        shaft(76, INK, 5.6) +
        `<circle cx="84" cy="62" r="13" fill="${glass}" fill-opacity=".85" stroke="${INK}" stroke-width="4.4"/>` +
        ln('M77 62Q78 55 84 54', WHITE, 2.8),
      scientist: () =>
        path('M80 54H88V68L97 84Q98 90 92 90H76Q70 90 71 84L80 68Z', glass) +
        path('M77 74H91L97 84Q98 90 92 90H76Q70 90 71 84Z', lch(0.72, 0.17, o)) +
        ln('M78 54H90', steel, 3.4) +
        ci(81, 82, 2, WHITE) +
        ci(88, 79, 1.5, WHITE),
      postie: () =>
        path('M68 62H100V84H68Z', WHITE) +
        ln('M69 63L84 75L99 63', us, 2.6) +
        path('M87 77H96V81H87Z', w),
      explorer: () =>
        ci(84, 68, 14, gold) +
        ci(84, 68, 10.4, WHITE) +
        path('M84 59L87.4 68H80.6Z', lch(0.6, 0.2, 25)) +
        path('M84 77L87.4 68H80.6Z', lch(0.45, 0.05, 250)),
    }
    const FIST =
      ci(84, 89, 7.6, tone.b) + ln('M79 87Q84 85 89 87M79.6 91.4Q84 89.6 88.6 91.4', tone.d, 1.8)
    const sleeve = ln('M84 97V112', us, 13)
    const hand =
      p.prop === 'none'
        ? ''
        : p.prop === 'wave'
          ? ln('M85 108V88', us, 12) +
            [-26, -8, 10]
              .map((a) => `<g transform="rotate(${a} 85 80)">${ln('M85 78V67', tone.b, 5.2)}</g>`)
              .join('') +
            ln('M80 82L74 76', tone.b, 5.2) +
            ci(85, 79, 7.8, tone.b)
          : sleeve + TOOL[p.outfit]() + FIST

    // A small head, so the kit looks enormous.
    const HEAD = 'M30 34H70V60C70 74 62 82 50 82C38 82 30 74 30 60Z'
    const puff = (q: readonly (readonly [number, number, number])[]) =>
      q.map(([x, y, r]) => ci(x, y, r, H)).join('')
    const back = {
      short: two(path('M27 40H33V56H29Z', H)),
      shaved: '',
      bob: path(
        'M26 36H74C78 52 78 66 74 74C68 78 62 74 60 70H40C38 74 32 78 26 74C22 66 22 52 26 36Z',
        H,
      ),
      long: path('M26 36H74C82 60 80 84 84 100H16C20 84 18 60 26 36Z', H),
      curls: two(
        puff([
          [26, 46, 7],
          [24, 57, 7],
          [28, 67, 6],
        ]),
      ),
      bun: two(path('M27 40H33V58H29Z', H)) + ci(22, 70, 10, H) + ln('M17 66Q24 64 27 71', D, 2),
      plaits: two(
        [0, 1, 2, 3]
          .map((i) => ell(23 - i, 54 + i * 10.5, 7 - i * 0.5, 6.6, i % 2 ? D : H))
          .join('') + ci(20, 91, 3.4, w),
      ),
      wavy: path(
        'M26 36H74C84 48 74 56 82 66C90 76 80 82 86 94H14C20 82 10 76 18 66C26 56 16 48 26 36Z',
        H,
      ),
      puffs: two(ci(17, 58, 12, H) + ci(26, 53, 3, w)),
      mullet: path('M28 38H72V62C78 74 76 86 82 94H18C24 86 22 74 28 62Z', H),
      flicks: path(
        'M27 38H73C74 56 78 66 88 66C86 76 72 76 66 68H34C28 76 14 76 12 66C22 66 26 56 27 38Z',
        H,
      ),
      pony:
        two(path('M27 40H33V56H29Z', H)) +
        path('M28 52C12 50 8 66 14 92C22 88 28 76 27 62Z', H) +
        ci(25, 54, 3.4, w),
      locs: two(
        [17, 23, 29]
          .map((x, i) => ln(`M${x + 4} 42L${x - 2} ${86 - i * 5}`, i % 2 ? D : H, 5.6))
          .join(''),
      ),
      tufts: two(path('M32 42L18 44L26 50L16 56L27 58L22 66L33 62Z', H)),
      spikes: two(path('M32 40L14 38L24 47L12 52L25 55L18 64L32 60Z', H)),
      bell: path(
        'M28 38H72C74 60 92 62 88 82C76 88 68 82 64 72H36C32 82 24 88 12 82C8 62 26 60 28 38Z',
        H,
      ),
    }[p.hair]
    // Scientists, DJs and astronauts show the top of their hair.
    const bare = p.outfit === 'dj' || p.outfit === 'scientist' || p.outfit === 'astronaut'
    const wild = p.outfit === 'scientist'
    const crown =
      p.hair === 'shaved'
        ? path(
            'M29 48C25 14 75 14 71 48C67 36 60 32 50 32C40 32 33 36 29 48Z',
            lch((hair[0] + skin[0]) / 2, (hair[1] + skin[1]) / 2, hair[2]),
          )
        : wild
          ? path(
              'M26 50L12 44L20 36L6 26L19 22L12 6L29 10L34 -6L46 4L58 -8L66 6L82 -2L80 14L95 16L84 27L94 40L80 40L74 50C70 38 64 34 50 34C36 34 30 38 26 50Z',
              H,
            )
          : ['curls', 'puffs', 'tufts'].includes(p.hair)
            ? puff([
                [29, 38, 8],
                [33, 26, 9],
                [43, 19, 9],
                [56, 19, 9],
                [67, 26, 9],
                [71, 38, 8],
              ]) + path('M30 44V26H70V44C64 34 58 32 50 32C42 32 36 34 30 44Z', H)
            : path(
                'M26 50C18 8 82 8 74 50C73 42 70 37 66 34C54 38 42 36 36 28C34 36 29 40 26 50Z',
                H,
              )

    // Round eyes set high and close, so the brim tucks them in and they peer out from under it.
    const Y = bare ? 53 : 54
    const moon = (x: number, dx = 0, dy = 0, k = 1) => {
      const r = 7.6 * k
      return (
        ci(x, Y, r, WHITE) +
        ci(x + dx, Y + dy, 4.2 * k, INK) +
        ci(x + dx - 1.4, Y + dy - 1.6, 1.4, WHITE)
      )
    }
    const arc = (x: number, up: number) =>
      ln(`M${x - 6} ${Y + up / 3}Q${x} ${Y - up} ${x + 6} ${Y + up / 3}`, line, 3)
    const both = (dx: number, dy: number, k = 1) => moon(41, dx, dy, k) + moon(59, dx, dy, k)
    const eyes = {
      peer: () => both(0, -2.4),
      ahead: () => both(0, 0.6),
      side: () => both(-3.4, 0),
      tool: () => both(3.4, 1.6),
      happy: () => arc(41, 6) + arc(59, 6),
      wink: () => moon(41, 0.8, 0) + arc(59, 6),
      shy: () => both(-2.4, 3),
      keen: () => both(0, 0, 1.18),
    }[p.eyes]()
    const snout =
      skin[0] < 0.64 ? tone.s : lch(Math.max(0.36, skin[0] - 0.08), skin[1] + 0.05, skin[2] - 16)
    const nose = {
      bulb: ci(50, 63.6, 5.2, snout) + ci(48.4, 62, 1.4, tone.hi),
      long: path('M47 54H53L56 65C56 69 44 69 44 65Z', snout),
      dot: ell(50, 62.4, 3.6, 3, snout),
      bean: ell(50, 63, 8, 4.6, snout) + ell(47, 61.6, 2.2, 1.2, tone.hi),
    }[p.nose]
    const mouth = {
      smile: ln('M43 71.6Q50 77.6 57 71.6', line, 2.8),
      grin:
        inside('M41 70.6H59Q58 79 50 79Q42 79 41 70.6Z', path('M30 60H70V90H30Z', WHITE)) +
        ln('M40 70.6H60', line, 2.2),
      whistle: ci(55, 73, 2.8, '#561a24'),
      calm: ln('M45 73H55', line, 2.8),
      smirk: ln('M44 74Q53 75.6 58 70.4', line, 2.8),
      cheer: inside(
        'M41 70Q50 72 59 70Q58 80 50 80Q42 80 41 70Z',
        path('M30 60H70V90H30Z', '#561a24') + ell(50, 80, 5.4, 3.4, lch(0.68, 0.15, 15)),
      ),
      hum: ln('M43 73.6Q46.5 70 50 73.6T57 73.6', line, 2.8),
      tongue:
        path('M49 74H56.4V76.6A3.7 3.7 0 0 1 49 76.6Z', lch(0.68, 0.16, 14)) +
        ln('M43 72Q50 76.4 57 72', line, 2.8),
    }[p.mouth]
    const B = lch(Math.min(hair[0], skin[0] - 0.18), hair[1], hair[2])
    const beard = {
      none: '',
      moustache: path(
        'M50 67C60 63 69 67 71 76C64 78 56 76 50 71C44 76 36 78 29 76C31 67 40 63 50 67Z',
        B,
      ),
      full:
        path('M28 54C32 66 40 67 50 67C60 67 68 66 72 54C78 82 64 94 50 94C36 94 22 82 28 54Z', B) +
        ell(50, 74, 10.4, 5.4, tone.b),
      chin: path('M41 80Q50 76 59 80C60 92 40 92 41 80Z', B),
      mutton: two(path('M29 48C34 56 34 66 41 72C40 82 30 78 28 70C26 62 26 54 29 48Z', B)),
    }[p.beard]
    const rim = deep ? lch(0.86, 0.13, o) : lch(0.5, 0.15, o)
    const glasses = {
      none: '',
      round: two(
        `<circle cx="41" cy="55" r="9.4" fill="none" stroke="${rim}" stroke-width="2.8"/>`,
      ),
      half: two(ln('M31.6 56A9.4 9.4 0 0 0 50 57.6M31.6 56H49', rim, 2.8)),
    }[p.glasses]
    const dome = p.outfit === 'astronaut'
    return {
      body:
        '<g transform="translate(5 11) scale(.9)">' +
        (dome ? ci(50, 48, 42, lch(deep ? 0.52 : 0.42, 0.1, h)) : '') +
        back +
        cloth(body, '', u, us, 68) +
        inside(body, WEAR[p.outfit]) +
        path('M41 72H59V82C58 90 42 90 41 82Z', tone.s) +
        two(ell(29, 58, 5, 6, tone.b)) +
        path(HEAD, tone.b) +
        inside(
          HEAD,
          path('M62 30C66 50 64 70 54 90H90V30Z', tone.s) +
            (bare ? '' : path(`M20 30H80V${brim + 4}H20Z`, tone.s)),
        ) +
        two(ell(35, 67, 4.4, 3, lch(skin[0] < 0.5 ? 0.52 : 0.72, 0.14, 18), 'fill-opacity=".5"')) +
        beard +
        mouth +
        eyes +
        nose +
        glasses +
        (bare ? crown : '') +
        (dome ? HAT[p.outfit]() : `<g transform="rotate(${tip} 50 46)">${HAT[p.outfit]()}</g>`) +
        (hand && `<g transform="translate(-3 0)">${hand}</g>`) +
        '</g>',
      picks,
      keep,
    }
  },
})
