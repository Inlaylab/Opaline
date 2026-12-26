import type { Rendered, Style } from '../create.ts'
import { tidy } from '../parts/draw.ts'
import {
  bumps,
  ci,
  ell,
  f1,
  lch,
  ln,
  mir,
  p,
  pk,
  rr,
  SHAPE_NAMES,
  smooth,
  two,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type GuildHero =
  | 'elf'
  | 'orc'
  | 'goblin'
  | 'mage'
  | 'knight'
  | 'dwarf'
  | 'fae'
  | 'siren'
  | 'dragon'
  | 'wolf'
  | 'golem'
  | 'slime'
  | 'owl'
  | 'treant'
  | 'lynx'
  | 'frog'
  | 'flame'
  | 'alien'
  | 'cub'
  | 'cyclops'
export type GuildScheme = 'arcade' | 'forest' | 'candy' | 'tide' | 'ember' | 'frost'
export type GuildEyes = 'keen' | 'merry' | 'calm' | 'wink' | 'wide'
export type GuildMouth = 'grin' | 'smile' | 'smirk' | 'flat'
export type GuildRank = 'none' | 'bronze' | 'silver' | 'gold' | 'mythic'
export type GuildOptions = {
  hero?: GuildHero
  /** Ground, cloth and trim. */
  scheme?: GuildScheme
  eyes?: GuildEyes
  mouth?: GuildMouth
  /** A ring and a plaque with one to four stars. */
  rank?: GuildRank
  palette?: PaletteName
  /** Default `circle`. `squircle` and `square` stand the hero on a rounded slab. */
  shape?: PersonaShape
}

export const GUILD_HEROES: readonly GuildHero[] = [
  'elf',
  'orc',
  'goblin',
  'mage',
  'knight',
  'dwarf',
  'fae',
  'siren',
  'dragon',
  'wolf',
  'golem',
  'slime',
  'owl',
  'treant',
  'lynx',
  'frog',
  'flame',
  'alien',
  'cub',
  'cyclops',
]
type L3 = readonly [number, number, number]
/** [ground, cloth, trim] */
const SCHEMES: Record<GuildScheme, readonly [L3, L3, L3]> = {
  arcade: [
    [0.68, 0.2, 32],
    [0.55, 0.2, 285],
    [0.8, 0.16, 85],
  ],
  forest: [
    [0.62, 0.16, 150],
    [0.42, 0.1, 160],
    [0.82, 0.15, 95],
  ],
  candy: [
    [0.74, 0.17, 350],
    [0.5, 0.19, 300],
    [0.86, 0.13, 100],
  ],
  tide: [
    [0.68, 0.13, 215],
    [0.42, 0.14, 262],
    [0.8, 0.15, 60],
  ],
  ember: [
    [0.7, 0.17, 55],
    [0.44, 0.15, 20],
    [0.86, 0.12, 95],
  ],
  frost: [
    [0.84, 0.07, 220],
    [0.52, 0.14, 275],
    [0.78, 0.15, 345],
  ],
}
export const GUILD_SCHEMES = Object.keys(SCHEMES) as readonly GuildScheme[]
export const GUILD_EYES: readonly GuildEyes[] = ['keen', 'merry', 'calm', 'wink', 'wide']
export const GUILD_MOUTHS: readonly GuildMouth[] = ['grin', 'smile', 'smirk', 'flat']
export const GUILD_RANKS: readonly GuildRank[] = ['none', 'bronze', 'silver', 'gold', 'mythic']
/** Fantasy skins only: blue, green, violet, coral and teal. No one is handed a human skin tone. */
const SKINS: readonly L3[] = [
  [0.72, 0.12, 245],
  [0.76, 0.13, 160],
  [0.7, 0.14, 305],
  [0.74, 0.15, 20],
  [0.78, 0.11, 195],
]
const HAIRS: readonly L3[] = [
  [0.86, 0.13, 95],
  [0.7, 0.17, 350],
  [0.62, 0.19, 35],
  [0.92, 0.03, 90],
  [0.5, 0.18, 300],
  [0.7, 0.13, 190],
]
const RANKS: Record<Exclude<GuildRank, 'none'>, L3> = {
  bronze: [0.64, 0.12, 55],
  silver: [0.82, 0.015, 250],
  gold: [0.82, 0.15, 88],
  mythic: [0.66, 0.2, 320],
}
/** Heroes whose own colours replace the seeded skin; a list picks by the seed's variant. */
const OWN: Partial<Record<GuildHero, L3 | readonly [L3, L3, L3]>> = {
  orc: [0.68, 0.17, 145],
  goblin: [0.78, 0.17, 125],
  dragon: [
    [0.68, 0.19, 38],
    [0.66, 0.15, 165],
    [0.6, 0.18, 300],
  ],
  wolf: [
    [0.56, 0.13, 270],
    [0.5, 0.04, 260],
    [0.7, 0.12, 55],
  ],
  golem: [
    [0.68, 0.03, 250],
    [0.66, 0.06, 60],
    [0.62, 0.07, 190],
  ],
  slime: [
    [0.8, 0.17, 140],
    [0.78, 0.14, 205],
    [0.74, 0.17, 345],
  ],
  owl: [
    [0.64, 0.12, 55],
    [0.62, 0.1, 265],
    [0.9, 0.03, 90],
  ],
  treant: [0.5, 0.08, 55],
  lynx: [
    [0.76, 0.14, 65],
    [0.6, 0.05, 280],
    [0.88, 0.05, 85],
  ],
  frog: [
    [0.74, 0.17, 140],
    [0.72, 0.13, 195],
    [0.74, 0.17, 50],
  ],
  flame: [
    [0.8, 0.13, 65],
    [0.74, 0.16, 40],
    [0.72, 0.13, 300],
  ],
  alien: [
    [0.78, 0.16, 130],
    [0.74, 0.13, 200],
    [0.76, 0.15, 345],
  ],
  cyclops: [
    [0.66, 0.15, 285],
    [0.72, 0.14, 175],
    [0.72, 0.17, 45],
  ],
}
/** Heroes with horns, hats or flames stand a little further back, so the top stays whole. */
const TALL: readonly GuildHero[] = [
  'flame',
  'alien',
  'cub',
  'cyclops',
  'treant',
  'dwarf',
  'mage',
  'owl',
  'knight',
  'siren',
]
const HEAD = 'M31 44C31 27 39 19 50 19C61 19 69 27 69 44C69 58 60 70 50 71C40 70 31 58 31 44Z'
/** The tile, and the clip that lets the hero break out above it. */
const TILE = {
  disc: ['M50 13A41 41 0 1 1 50 95A41 41 0 1 1 50 13Z', 'M-10 -10H110V54H91A41 41 0 0 1 9 54H-10Z'],
  slab: [
    rr(7, 30, 86, 65, 10),
    'M-10 -10H110V60H93V85A10 10 0 0 1 83 95H17A10 10 0 0 1 7 85V60H-10Z',
  ],
  // Square keeps a hint of a corner, so it reads apart from the softer squircle slab.
  sharp: [rr(7, 30, 86, 65, 3), 'M-10 -10H110V60H93V92A3 3 0 0 1 90 95H10A3 3 0 0 1 7 92V60H-10Z'],
} as const
const spark = (x: number, y: number, r: number, c: string) =>
  p(
    `M${f1(x)} ${f1(y - r)}Q${f1(x + r * 0.18)} ${f1(y - r * 0.18)} ${f1(x + r)} ${f1(y)}Q${f1(x + r * 0.18)} ${f1(y + r * 0.18)} ${f1(x)} ${f1(y + r)}Q${f1(x - r * 0.18)} ${f1(y + r * 0.18)} ${f1(x - r)} ${f1(y)}Q${f1(x - r * 0.18)} ${f1(y - r * 0.18)} ${f1(x)} ${f1(y - r)}Z`,
    c,
  )

/** Friendly fantasy heroes, bust-length, with an optional rank frame. No weapons, no human skin tones. */
export const guild: Style<GuildOptions> = {
  name: 'guild',
  defaults: { shape: 'circle' },
  options: {
    hero: GUILD_HEROES,
    scheme: GUILD_SCHEMES,
    eyes: GUILD_EYES,
    mouth: GUILD_MOUTHS,
    rank: GUILD_RANKS,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('guild')
    const who = pk(g, opts.hero, GUILD_HEROES)
    const scheme = pk(g, opts.scheme, GUILD_SCHEMES)
    const ey = pk(g, opts.eyes, GUILD_EYES)
    const mo = pk(g, opts.mouth, GUILD_MOUTHS)
    const rank = pk(g, opts.rank, ['none', 'none', 'none', 'bronze', 'silver', 'gold', 'mythic'])
    const [G0, A0, B0] = SCHEMES[scheme]
    const sk = SKINS[g.int(0, 4)]!
    const v = g.int(0, 2)
    const hr0 = g.pick(HAIRS)
    // Bearded heroes never get the near-white hair: no seeded beard with white hair.
    const hr = (who === 'mage' || who === 'dwarf') && hr0 === HAIRS[3] ? HAIRS[0]! : hr0
    const flip = g.next() < 0.5
    const ground = g.int(0, 2)
    const defs: string[] = []
    const D = (c: L3, k = 0.13) => lch(c[0] - k, c[1], c[2] - 6)
    const K = lch(0.24, 0.07, 295)
    const W = '#fffaf2'
    const A = lch(...A0)
    const AD = D(A0)
    const AL = lch(Math.min(0.92, A0[0] + 0.16), A0[1] * 0.8, A0[2])
    const B = lch(...B0)
    const BD = D(B0)
    const H = lch(...hr)
    const HD = D(hr, 0.12)
    const o = OWN[who]
    const own: L3 = o ? (typeof o[0] === 'number' ? (o as L3) : (o as readonly L3[])[v]!) : sk
    const S = lch(...own)
    const SD = D(own, 0.1)
    const SX = D(own, 0.2)
    const SL = lch(Math.min(0.96, own[0] + 0.11), own[1] * 0.7, own[2])
    const blush = lch(0.72, 0.16, 10)
    const ring = (x: number, y: number, r: number, c: string, w: number) =>
      ci(x, y, r, 'none', `stroke="${c}" stroke-width="${w}"`)

    // Shared face parts.
    const eye = (x: number, y: number, k = 1, wh = W) => {
      const L = x < 50
      const t = ey === 'wink' && !L ? 'arc' : ey
      if (t === 'merry' || t === 'arc')
        return ln(
          `M${f1(x - 4.4 * k)} ${f1(y + 1.4 * k)}Q${x} ${f1(y - 4 * k)} ${f1(x + 4.4 * k)} ${f1(y + 1.4 * k)}`,
          K,
          f1(2.1 * k),
        )
      const r = t === 'wide' ? 5.2 * k : 4.6 * k
      const c = id(L ? 'el' : 'er')
      const top = t === 'wide' ? y - 9 * k : t === 'calm' ? y - 0.6 * k : y - 1.8 * k
      defs.push(
        `<clipPath id="${c}"><rect x="${f1(x - 8 * k)}" y="${f1(top)}" width="${f1(16 * k)}" height="${f1(16 * k)}"/></clipPath>`,
      )
      return (
        `<g clip-path="url(#${c})">${ci(x, y, r, wh) + ci(x + (L ? 0.9 : -0.9) * k, y + 0.5 * k, 2.4 * k, K) + ci(x + (L ? 1.7 : -0.1) * k, y - 0.4 * k, 0.8 * k, W)}</g>` +
        (t === 'wide'
          ? ''
          : ln(
              `M${f1(x - r - 0.6)} ${f1(t === 'calm' ? y - 0.4 * k : y - 1.8 * k)}H${f1(x + r + 0.6)}`,
              K,
              f1(1.8 * k),
            ))
      )
    }
    const brow = (x1: number, x2: number, y: number, c = K, w = 2.4) =>
      ln(
        `M${x1 - 5} ${y + 0.6}Q${x1} ${y - 2.6} ${x1 + 5} ${y - 0.4}M${x2 - 5} ${y - 0.4}Q${x2} ${y - (ey === 'keen' || ey === 'wink' ? 5 : 2.6)} ${x2 + 5} ${y + (ey === 'keen' ? -0.4 : 0.6)}`,
        c,
        w,
      )
    const mouth = (y: number, k = 1, x = 50) =>
      ({
        grin:
          p(
            `M${f1(x - 8 * k)} ${y}Q${x} ${f1(y + 2 * k)} ${f1(x + 8 * k)} ${y}Q${f1(x + 6 * k)} ${f1(y + 8 * k)} ${x} ${f1(y + 8 * k)}Q${f1(x - 6 * k)} ${f1(y + 8 * k)} ${f1(x - 8 * k)} ${y}Z`,
            K,
          ) +
          p(
            `M${f1(x - 6.6 * k)} ${f1(y + 0.7 * k)}Q${x} ${f1(y + 2.4 * k)} ${f1(x + 6.6 * k)} ${f1(y + 0.7 * k)}L${f1(x + 5.8 * k)} ${f1(y + 3 * k)}Q${x} ${f1(y + 4.4 * k)} ${f1(x - 5.8 * k)} ${f1(y + 3 * k)}Z`,
            W,
          ),
        smile: ln(
          `M${f1(x - 6 * k)} ${f1(y + 0.6 * k)}Q${x} ${f1(y + 6 * k)} ${f1(x + 6 * k)} ${f1(y + 0.6 * k)}`,
          K,
          f1(1.9 * k),
        ),
        smirk: ln(
          `M${f1(x - 5 * k)} ${f1(y + 3 * k)}Q${f1(x + 3 * k)} ${f1(y + 5 * k)} ${f1(x + 7 * k)} ${f1(y - 0.6 * k)}`,
          K,
          f1(1.9 * k),
        ),
        flat: ln(`M${f1(x - 5 * k)} ${f1(y + 2.4 * k)}H${f1(x + 5 * k)}`, K, f1(1.9 * k)),
      })[mo]
    const nose = (y: number, c = SX, k = 1) =>
      ln(`M50 ${f1(y - 5 * k)}L48.4 ${y}Q50 ${f1(y + 1.4 * k)} 52 ${y}`, c, 1.6)
    const cloak = (c: string, cd: string, x = '') =>
      p('M8 104C9 86 24 77 38 75Q50 82 62 75C76 77 91 86 92 104Z', c) +
      p('M50 80Q56 79 62 75C76 77 91 86 92 104H62Z', cd) +
      x
    /** A head lit from the left: the right side falls into shade, with an optional highlight. */
    const half = (d: string, lit: string, shade: string, x = '') => {
      defs.push(`<clipPath id="${id('hf')}"><path d="${d}"/></clipPath>`)
      return (
        p(d, lit) +
        `<g clip-path="url(#${id('hf')})">${p('M56 0H100V100H52Q60 60 56 0Z', shade)}${x}</g>`
      )
    }
    const neck = (c = SD) => p('M42 60H58V79Q50 84 42 79Z', c)

    let bk = ''
    let s = ''
    if (who === 'elf') {
      bk =
        v !== 1
          ? p(
              'M27 44C22 22 36 9 52 10C68 10 80 24 76 44C74 58 80 66 77 80C70 88 62 84 60 74H40C37 86 28 88 22 80C22 66 29 60 27 44Z',
              HD,
            )
          : ''
      s =
        neck() +
        cloak(A, AD, p('M38 75L50 97L62 75Q50 83 38 75Z', S) + ln('M38 75L50 97L62 75', B, 2.4)) +
        two(p('M33 44L12 32Q15 48 33 54Z', S) + p('M30 45L18 38Q21 46 31 50Z', SX)) +
        half(HEAD, S, SD)
      s +=
        v === 1
          ? p(
              'M30 44C27 26 36 12 52 12C64 12 72 20 71 34C66 27 60 25 55 26C46 32 36 32 34 35Z',
              H,
            ) + ln('M38 27Q46 20 56 21', HD, 1.6)
          : p(
              'M29 48C25 28 36 13 50 13C64 13 75 28 71 48C69 38 62 31 52 25C44 34 35 38 29 48Z',
              H,
            ) + ln('M51 25C44 20 36 26 33 36M53 24C62 24 67 32 68 39', HD, 1.5)
      s +=
        brow(41, 59, 38, HD) +
        eye(41, 45) +
        eye(59, 45) +
        nose(55) +
        mouth(60, 0.8) +
        ln('M32 34Q50 27 68 34', B, 2) +
        p('M50 27.4L53 31.4L50 36L47 31.4Z', B) +
        ring(18, 42, 2.6, B, 1.6)
    }
    if (who === 'orc') {
      s =
        cloak(
          A,
          AD,
          p('M8 104C9 88 20 80 30 77L38 104ZM92 104C91 88 80 80 70 77L62 104Z', B) +
            [
              [17, 92],
              [25, 86],
              [83, 92],
              [75, 86],
            ]
              .map(([x, y]) => ci(x!, y!, 2.2, BD))
              .join(''),
        ) +
        p('M36 60H64V80Q50 90 36 80Z', SD) +
        two(p('M29 40L9 30Q10 48 28 54Z', S) + p('M26 42L14 36Q16 46 26 49Z', SX)) +
        half(
          'M26 42C27 24 38 18 50 18C62 18 73 24 74 42C78 60 66 72 50 72C34 72 22 60 26 42Z',
          S,
          SD,
        )
      s += [
        p('M44 20Q40 8 50 2Q60 8 56 20Z', K) + p('M45 12H55V16H45Z', B),
        p('M29 34C28 20 38 14 50 14C62 14 72 20 71 34Q60 24 50 27Q40 24 29 34Z', K),
        ln('M38 26Q50 21 62 26M41 30Q50 27 59 30', SD, 1.8),
      ][v]
      s +=
        brow(40, 60, 37, K, 3) +
        eye(40, 44) +
        eye(60, 44) +
        p('M43.6 53Q50 48 56.4 53Q54 56.6 50 55.6Q46 56.6 43.6 53Z', SX) +
        // A soft underbite: two small rounded teeth on the lip, never tusks.
        (mo === 'grin'
          ? ''
          : p('M45.4 62.6V60.6Q45.4 59.4 46.6 59.4H47.6Q48.8 59.4 48.8 60.6V62.6Z', W) +
            p('M51.2 62.6V60.6Q51.2 59.4 52.4 59.4H53.4Q54.6 59.4 54.6 60.6V62.6Z', W)) +
        mouth(60, 1) +
        ring(74.6, 52, 2.6, B, 1.7)
    }
    if (who === 'goblin') {
      s =
        neck() +
        cloak(
          A,
          AD,
          p('M30 76Q50 92 70 76L72 84Q50 100 28 84Z', B) +
            p('M50 88Q60 87 71 80L72 84Q62 93 52 92Z', BD),
        ) +
        two(p('M31 38L3 26Q7 50 31 56Z', S) + p('M28 42L11 34Q15 46 28 51Z', SX)) +
        half(
          'M26 44C26 28 37 20 50 20C63 20 74 28 74 44C74 58 60 66 50 74C40 66 26 58 26 44Z',
          S,
          SD,
        )
      s += [
        two(p('M36 24Q34 12 44 8Q42 16 48 20Z', HD)) + p('M42 22Q44 8 54 5Q50 14 60 21Z', H),
        p('M25 38Q50 24 75 38L74 32C70 20 62 13 50 13C38 13 30 20 26 32Z', B) +
          p('M24 34Q50 21 76 34V40Q50 27 24 40Z', BD),
        two(ln('M50 21L42 11M50 21L49 7', H, 3.4)),
      ][v]
      s +=
        brow(39, 61, 37.4, SX, 2.6) +
        eye(39, 45.4, 1.1, '#fff3b8') +
        eye(61, 45.4, 1.1, '#fff3b8') +
        p('M47 48Q50 45 53 48L55 57Q50 61.6 45 57Z', SX) +
        mouth(61.6, 0.85)
    }
    if (who === 'mage') {
      bk = p('M24 46C22 34 30 28 50 28C70 28 78 34 76 46L79 78H21Z', HD)
      s =
        cloak(
          A,
          AD,
          [
            [24, 92],
            [76, 90],
            [68, 97],
            [33, 98],
          ]
            .map(([x, y]) => spark(x!, y!, 2.8, B))
            .join(''),
        ) +
        half(HEAD, S, SD) +
        eye(41, 48) +
        eye(59, 48) +
        ln('M35.6 41Q41 37 46 40M54 40Q59 37 64.4 41', H, 3.4)
      s +=
        v === 2
          ? mouth(60, 0.8) +
            nose(56) +
            ln('M33 58Q28 70 33 82M67 58Q72 70 67 82', H, 6) +
            p(
              'M26 40C22 56 28 66 24 82L33 84C36 70 31 56 33 42ZM74 40C78 56 72 66 76 82L67 84C64 70 69 56 67 42Z',
              H,
            )
          : p(
              'M30 50C28 70 36 92 50 100C64 92 72 70 70 50C68 58 60 58 57 57Q50 53 43 57C40 58 32 58 30 50Z',
              H,
            ) +
            p('M57 57C60 58 68 58 70 50C72 70 64 92 50 100Q60 78 57 57Z', HD) +
            mouth(61, 0.62) +
            p('M41 60Q45 54 50 57Q55 54 59 60Q54 62 50 60Q46 62 41 60Z', HD) +
            nose(56)
      s +=
        p('M12 35Q50 20 88 35Q92 42 82 42Q50 29 18 42Q8 42 12 35Z', A) +
        p('M27 32C33 24 38 12 47 2Q58 -3 69 6L61 9Q69 18 73 32Q50 22 27 32Z', A) +
        p('M52 -.4Q62 -1 69 6L61 9Q69 18 73 32Q66 29 60 28Q58 12 52 -.4Z', AD) +
        p('M27 32Q50 22 73 32L71 25.6Q50 16.4 30.6 25.6Z', B) +
        (v === 1 ? ci(50, 23.6, 3, W) : spark(50, 23.4, 4.4, W))
    }
    if (who === 'knight') {
      const M = (
        [
          [0.82, 0.03, 250],
          [0.8, 0.12, 85],
          [0.5, 0.06, 275],
        ] as readonly L3[]
      )[v]!
      const m = lch(...M)
      const md = D(M, 0.16)
      const ml = lch(Math.min(0.97, M[0] + 0.1), M[1] * 0.6, M[2])
      bk = [
        p('M52 14C60 -4 86 0 90 22C93 38 84 48 80 56C80 40 74 26 52 22Z', B) +
          ln('M56 14C70 6 82 18 82 38M60 18C70 16 76 26 78 38', BD, 1.8),
        p('M46 16Q40 -2 50 -6Q62 -2 54 16Z', B),
        two(p('M34 24C22 22 14 12 16 1C24 12 32 10 40 18Z', B)),
      ][v]!
      s =
        cloak(
          m,
          md,
          p('M8 104C9 88 20 79 32 76Q40 88 36 104ZM92 104C91 88 80 79 68 76Q60 88 64 104Z', A) +
            p('M68 76C80 79 91 88 92 104H76Q80 88 68 76Z', AD),
        ) + p('M38 62H62V82Q50 88 38 82Z', md)
      s += half(
        'M27 46C26 24 36 12 50 12C64 12 74 24 73 46L70 66Q62 74 50 77Q38 74 30 66Z',
        m,
        md,
        p('M34 20Q30 30 31 44L35 44Q34 30 39 18Z', ml),
      )
      s +=
        p('M29 39Q50 32 71 39L70 51Q50 56 30 51Z', K) +
        [41, 59]
          .map((x) =>
            ey === 'merry'
              ? ln(`M${x - 3.4} 46Q${x} 41.6 ${x + 3.4} 46`, B, 2)
              : ey === 'wide'
                ? ci(x, 45, 3, B)
                : ey === 'wink' && x > 50
                  ? ln(`M${x - 3} 45H${x + 3}`, B, 2)
                  : ell(x, 45, 3, ey === 'calm' ? 1.2 : 2, B),
          )
          .join('') +
        ln('M50 12V36M50 56V76', md, 2.2) +
        ln('M37 60V68M42 61.6V71M58 61.6V71M63 60V68', K, 1.8) +
        ci(28.6, 46, 3, B) +
        ci(71.4, 46, 3, BD)
    }
    if (who === 'dwarf') {
      bk = two(p('M34 52C22 50 14 60 16 76C16 84 20 90 22 94C27 86 24 78 29 70Z', HD))
      s =
        cloak(A, AD) +
        p('M28 40C28 24 38 17 50 17C62 17 72 24 72 40V58H28Z', S) +
        p('M58 18C68 22 72 30 72 40V58H60Z', SD) +
        two(ell(28, 46, 4, 6, S))
      s +=
        p(
          'M28 48C24 72 32 96 50 104C68 96 76 72 72 48C68 58 60 57 57 55.6Q50 52 43 55.6C40 57 32 58 28 48Z',
          H,
        ) +
        p('M57 55.6C60 57 68 58 72 48C76 72 68 96 50 104Q64 80 57 55.6Z', HD) +
        ln('M40 72Q42 84 47 92M60 72Q58 84 53 92M50 70V96', HD, 1.6) +
        (v ? p('M46.4 84H53.6V89H46.4Z', B) : '')
      s +=
        mouth(60, 0.7) +
        p('M34 57.6Q42 50 50 55Q58 50 66 57.6Q58 62 50 58.6Q42 62 34 57.6Z', H) +
        ell(50, 51.6, 5.4, 4.2, SX) +
        eye(40.6, 43) +
        eye(59.4, 43) +
        ln('M34 37Q40 33 46.4 36M53.6 36Q60 33 66 37', HD, 3.4)
      s += [
        p('M25 34C25 16 36 8 50 8C64 8 75 16 75 34Q50 25 25 34Z', B) +
          p('M56 8.6C68 11 75 20 75 34Q68 31.4 60 30.4Q61 18 56 8.6Z', BD) +
          p('M23 32Q50 21.6 77 32V38Q50 28 23 38Z', K) +
          [32, 50, 68].map((x, i) => ci(x, i === 1 ? 29.4 : 31.6, 1.5, W)).join(''),
        p('M26 36C26 14 40 4 58 -2C64 14 74 22 74 36Q50 26 26 36Z', B) +
          p('M24 33Q50 23 76 33V39Q50 29 24 39Z', BD),
        p('M27 36C26 18 38 10 50 10C62 10 74 18 73 36Q60 26 50 27Q40 26 27 36Z', H),
      ][v]
      if (v === 2)
        s +=
          ci(41, 31, 5.4, AL, `stroke="${K}" stroke-width="2"`) +
          ci(59, 31, 5.4, AL, `stroke="${K}" stroke-width="2"`) +
          ln('M46.4 31H53.6M35.6 31L27.6 34M64.4 31L72.4 34', K, 2)
    }
    if (who === 'fae') {
      const wg = lch(0.92, 0.06, B0[2])
      bk =
        two(
          p('M44 66C24 40 4 34 2 50C0 66 24 74 42 74Z', wg, 'opacity=".9"') +
            p('M42 72C26 72 10 78 12 90C16 100 36 92 44 80Z', wg, 'opacity=".75"') +
            ln('M42 69C28 54 14 46 7 50M40 72C26 70 14 64 7 58M42 76C32 80 22 86 16 90', B, 1.2),
        ) + two(ln('M42 22Q36 6 25 5', K, 1.7) + ci(24.6, 5.4, 2.8, B))
      s =
        neck() +
        p('M20 104C20 88 28 79 40 77Q50 84 60 77C72 79 80 88 80 104Z', S) +
        p('M22 104Q22 92 34 90Q42 96 50 89Q58 96 66 90Q78 92 78 104Z', A) +
        p('M50 89Q58 96 66 90Q78 92 78 104H56Z', AD) +
        two(p('M33 46L19 37Q21 52 33 55Z', S)) +
        half(
          'M32 46C32 30 40 22 50 22C60 22 68 30 68 46C68 57 59 69 50 71C41 69 32 57 32 46Z',
          S,
          SD,
        )
      s += [
        p('M30 46C26 26 36 16 50 16C64 16 74 26 70 46C68 38 62 34 54 32C46 38 36 36 30 46Z', H) +
          ell(50, 11, 13, 10, H) +
          ell(55, 12, 8, 8, HD) +
          ln('M42 12Q48 5 56 9M46 15Q51 9 57 14', HD, 1.5),
        p('M29 50C24 26 36 15 50 15C64 15 76 26 71 50L66 41L61 43L56 34L48 41L44 34L36 43Z', H),
        two(ell(28, 24, 9, 9, H)) +
          p('M30 46C28 28 38 18 50 18C62 18 72 28 70 46C66 36 58 33 50 25C42 33 34 36 30 46Z', H),
      ][v]
      s +=
        eye(41.4, 48) +
        eye(58.6, 48) +
        ln('M35.6 45L33 42.6M64.4 45L67 42.6', K, 1.4) +
        nose(56, SX, 0.7) +
        mouth(60, 0.7) +
        two(ci(37, 56, 2.6, blush, 'opacity=".55"'))
    }
    if (who === 'siren') {
      bk = p(
        'M26 46C18 22 36 8 52 9C70 9 82 24 76 44C74 56 84 64 79 78C76 90 64 90 60 78H40C38 90 22 92 20 78C17 64 29 58 26 46Z',
        HD,
      )
      s =
        neck() +
        p('M18 104C19 88 28 79 40 77Q50 84 60 77C72 79 81 88 82 104Z', S) +
        p('M26 104Q28 90 40 88Q48 90 50 95Q52 90 60 88Q72 90 74 104Z', A) +
        ln('M30 100Q35 94 40 100T50 100T60 100T70 100', AL, 1.4) +
        two(
          p('M32 42L14 34L19 42L11 47L19 51L15 59L32 56Z', B) +
            ln('M31 46L19 41M31 50L18 50', BD, 1.3),
        ) +
        half(HEAD, S, SD)
      s += [
        p('M28 50C22 26 36 13 50 13C66 13 78 28 71 52C70 40 64 33 56 28C48 38 36 38 28 50Z', H) +
          ln('M56 28C46 20 36 28 32 38M58 27C66 30 69 36 70 43', HD, 1.5),
        p(
          'M28 48C24 28 36 14 50 14C64 14 76 28 72 48C70 42 66 42 64 36C58 40 54 34 50 30C46 36 40 34 37 40C33 40 31 44 28 48Z',
          H,
        ),
        p('M29 44C27 24 38 15 50 15C62 15 73 24 71 44Q62 30 50 31Q38 30 29 44Z', H) +
          p('M44 17Q42 5 50 1Q58 5 56 17Z', B) +
          ln('M50 4V16M46.6 8L47.4 16M53.4 8L52.6 16', BD, 1.2),
      ][v]
      s +=
        brow(41, 59, 39.6, HD, 2) +
        eye(41, 46) +
        eye(59, 46) +
        nose(55.6, SX, 0.8) +
        mouth(60, 0.8) +
        [
          [36, 55],
          [39, 57.6],
          [35.6, 59],
        ]
          .map(([x, y]) => two(ci(x!, y!, 1.1, SL)))
          .join('') +
        [40, 45, 50, 55, 60].map((x, i) => ci(x, [80, 83, 84, 83, 80][i]!, 1.7, W)).join('')
    }
    if (who === 'dragon') {
      bk =
        two(
          p('M34 26C20 24 12 14 14 2C24 12 34 8 42 20Z', B) +
            ln('M20 11L25 9M25 17L31 13', BD, 1.6),
        ) +
        p('M24 60L12 54L18 66L8 70L20 78Z', B) +
        p('M76 60L88 54L82 66L92 70L80 78Z', BD)
      s =
        p('M26 104C24 80 32 66 40 60H60C68 66 76 80 74 104Z', S) +
        p('M54 60H60C68 66 76 80 74 104H58Z', SD) +
        p('M40 74Q50 70 60 74L63 104H37Z', lch(0.9, 0.07, 90)) +
        ln('M39.6 80H60.4M38.6 87H61.4M37.8 94H62.2', lch(0.78, 0.1, 80), 1.6)
      s +=
        two(p('M32 40L14 34Q16 48 32 52Z', S) + p('M29 42L19 39Q21 45 29 48Z', B)) +
        half(
          'M28 38C28 24 38 18 50 18C62 18 72 24 72 38C72 46 70 50 70 58C70 70 60 76 50 76C40 76 30 70 30 58C30 50 28 46 28 38Z',
          S,
          SD,
        ) +
        p('M46 18L50 8L54 18L52 28H48Z', B)
      s +=
        ell(50, 61, 17, 11.6, SL) +
        [43.6, 56.4].map((x) => ell(x, 54.6, 2, 1.4, SX)).join('') +
        brow(39.6, 60.4, 33.6, SX, 2.6) +
        eye(39.6, 41) +
        eye(60.4, 41) +
        mouth(61.6, 0.95)
    }
    if (who === 'wolf') {
      s =
        p('M20 104C18 84 26 70 36 64H64C74 70 82 84 80 104Z', S) +
        p('M56 64H64C74 70 82 84 80 104H62Z', SD) +
        p('M34 72L40 80L44 76L50 86L56 76L60 80L66 72L70 84L50 104L30 84Z', SL) +
        p('M22 88Q50 104 78 88L80 96Q50 112 20 96Z', A)
      s +=
        two(p('M30 40L22 6L46 22Z', S) + p('M30.6 30L27 14L40 23Z', SX)) +
        half(
          'M24 44L30 26C36 19 44 17 50 17C56 17 64 19 70 26L76 44L71 48L74 56L64 60C62 70 56 75 50 75C44 75 38 70 36 60L26 56L29 48Z',
          S,
          SD,
        )
      s +=
        p('M50 30C46 40 46 46 38 54C38 66 44 73 50 73C56 73 62 66 62 54C54 46 54 40 50 30Z', SL) +
        p('M44.4 53Q50 50 55.6 53Q54 59 50 60Q46 59 44.4 53Z', K) +
        ln('M50 60V63', K, 1.6) +
        brow(38.6, 61.4, 34, SX, 2.6) +
        eye(38.6, 41.6) +
        eye(61.4, 41.6) +
        mouth(63, 0.75) +
        (v === 0 ? ring(24.6, 18, 2.6, B, 1.7) : '')
    }
    if (who === 'golem') {
      const moss = lch(0.7, 0.16, 140)
      const gl = lch(...B0)
      s =
        p('M8 104V88L22 78H78L92 88V104Z', S) +
        p('M56 78H78L92 88V104H62Z', SD) +
        p('M10 90L24 78H36L32 92L16 96Z', SL) +
        p('M34 90H66L62 104H38Z', SX) +
        ci(50, 96, 4.6, gl)
      s +=
        p('M38 66H62V80H38Z', SX) +
        p('M26 32L36 18H62L75 30V58L66 70H36L25 60Z', S) +
        p('M56 18H62L75 30V58L66 70H58L62 44Z', SD) +
        p('M26 32L36 18H50L42 30Z', SL) +
        p('M18 40H26V56H18ZM74 40H82V56H74Z', SX)
      s +=
        p('M30 38H70L68 50H32Z', K) +
        [40, 60]
          .map((x) =>
            ey === 'merry'
              ? ln(`M${x - 4} 46Q${x} 40 ${x + 4} 46`, gl, 2.4)
              : ey === 'wink' && x > 50
                ? ln(`M${x - 4} 44H${x + 4}`, gl, 2.4)
                : `<rect x="${x - 4}" y="${ey === 'calm' ? 43 : ey === 'wide' ? 39.6 : 41}" width="8" height="${ey === 'calm' ? 3 : ey === 'wide' ? 9 : 6}" rx="1.4" fill="${gl}"/>`,
          )
          .join('') +
        mouth(57, 0.85) +
        ln('M36 24L42 30L40 34M66 52L62 56L65 62', SX, 1.6)
      s += [
        p(
          'M28 28Q28 16 38 17Q40 8 50 12Q60 6 64 16Q74 16 73 28Q66 22 60 25Q54 20 48 24Q40 20 28 28Z',
          moss,
        ) +
          ln('M46 13Q44 6 48 2', moss, 1.8) +
          ci(48.6, 2.8, 2.4, W),
        p('M40 18L45 4L51 18Z', gl) + p('M50 18L58 8L61 19Z', D(B0)),
        ln('M50 18V8M50 12L43 7M50 10L57 5', lch(0.45, 0.08, 60), 2.6) +
          ci(42, 6, 3.4, moss) +
          ci(58, 4, 3.8, moss) +
          ci(50, 5, 4, moss),
      ][v]
    }
    if (who === 'slime') {
      s = `<g>${
        p('M14 100C10 84 18 74 22 60C26 34 36 22 50 22C64 22 74 34 78 60C82 74 90 84 86 100Z', S) +
        p('M60 24C70 30 76 44 78 60C82 74 90 84 86 100H66C72 74 72 44 60 24Z', SD) +
        p(
          'M30 52C31 40 36 32 43 29',
          S,
          `stroke="${SL}" stroke-width="4" stroke-linecap="round" fill-opacity="0"`,
        ) +
        ci(28.6, 61, 2.4, SL) +
        [
          [30, 86, 4],
          [68, 90, 5],
          [44, 94, 3],
          [60, 80, 2.4],
        ]
          .map(([x, y, r]) => ci(x!, y!, r!, SL, 'opacity=".7"'))
          .join('')
      }</g>`
      s += [
        p('M36 25L33 8L42 15L50 4L58 15L67 8L64 25Q50 19 36 25Z', B) +
          p('M54 20Q60 21 64 25L67 8L58 15Z', BD) +
          ci(50, 16, 2, W),
        p('M26 30Q50 16 74 30Q78 36 70 36Q50 26 30 36Q22 36 26 30Z', A) +
          p('M34 26C36 16 40 6 54 0Q64 6 66 26Q50 18 34 26Z', A) +
          p('M34 26Q50 18 66 26L65 20Q50 13 36 20Z', B),
        ln('M50 24Q48 14 52 8', lch(0.5, 0.12, 140), 2.4) +
          p('M52 10Q58 2 68 5Q64 14 52 10Z', lch(0.7, 0.17, 140)),
      ][v]
      s +=
        eye(39, 54, 1.25) +
        eye(61, 54, 1.25) +
        mouth(64, 1.1) +
        two(ci(31, 64, 3.4, lch(0.7, 0.17, 10), 'opacity=".45"'))
    }
    if (who === 'owl') {
      s =
        p('M16 104C14 78 28 64 50 64C72 64 86 78 84 104Z', A) +
        p('M56 64C74 66 86 80 84 104H62Z', AD) +
        p('M38 72L50 98L62 72Z', SL)
      s +=
        two(p('M28 34L18 10L42 20Z', SD)) +
        half(
          'M22 48C22 28 34 17 50 17C66 17 78 28 78 48C78 64 66 75 50 75C34 75 22 64 22 48Z',
          S,
          SD,
        ) +
        ci(37.6, 46, 13, SL) +
        ci(62.4, 46, 13, SL) +
        p('M50 24L56 34L50 40L44 34Z', SX)
      s +=
        eye(38.6, 46, 1.4) +
        eye(61.4, 46, 1.4) +
        ring(38.6, 46, 9.4, B, 2.2) +
        ring(61.4, 46, 9.4, B, 2.2) +
        ln('M48 45H52', B, 2.2) +
        p('M45 54Q50 51 55 54L50 64Z', lch(0.78, 0.16, 70)) +
        ln('M34 66L38 69L42 66.6L46 70L50 67L54 70L58 66.6L62 69L66 66', SX, 1.5)
      if (v)
        s +=
          p('M26 20L50 10L74 20L50 30Z', K) +
          p('M36 22V28Q50 36 64 28V22L50 28Z', K) +
          ln('M70 21V32', B, 1.6) +
          ci(70, 33.6, 2, B)
    }
    if (who === 'treant') {
      const lf = (
        [
          [0.68, 0.17, 140],
          [0.72, 0.17, 60],
          [0.76, 0.14, 0],
        ] as readonly L3[]
      )[v]!
      const leaf = lch(...lf)
      const ld = D(lf)
      bk = p(
        smooth([
          [12, 40],
          [14, 20],
          [28, 8],
          [44, 2],
          [60, 2],
          [76, 8],
          [88, 22],
          [88, 42],
          [76, 52],
          [24, 52],
        ]),
        ld,
      )
      s =
        p('M22 104Q30 84 33 66L30 30H70L67 66Q70 84 78 104Z', S) +
        p('M56 30H70L67 66Q70 84 78 104H60Q62 60 56 30Z', SD) +
        two(p('M33 60Q20 56 13 44L18 43Q24 51 33 50Z', S)) +
        ln('M38 72Q40 86 36 98M50 76V98M61 72Q59 86 64 96', SX, 1.8)
      s +=
        p('M37 34Q50 28 63 34L62 38Q50 33 38 38Z', SX) +
        eye(41.6, 46, 0.95, '#fff3b8') +
        eye(58.4, 46, 0.95, '#fff3b8') +
        p('M47 48H53L54.6 58Q50 61 45.4 58Z', SX) +
        mouth(63, 0.9)
      s +=
        p(
          bumps(50, 34, 27, 185, 355, 7, 10) +
            'M24 26C28 12 40 6 50 6C60 6 72 12 76 26Q62 38 50 31Q38 38 24 26Z',
          leaf,
        ) +
        [
          [30, 20],
          [46, 12],
          [62, 16],
          [72, 26],
          [38, 26],
        ]
          .map(([x, y]) => ln(`M${x} ${y}q3-4 7-2`, ld, 1.7))
          .join('') +
        [
          [34, 14],
          [66, 24],
          [54, 22],
        ]
          .map(([x, y]) => ci(x!, y!, 2.3, v === 2 ? W : B))
          .join('')
    }
    if (who === 'lynx') {
      s =
        cloak(A, AD, p('M34 76L50 92L66 76L70 84L50 104L30 84Z', B)) +
        p('M38 62H62V78Q50 86 38 78Z', SD) +
        two(
          p('M28 40L20 10L46 24Z', S) +
            p('M29.6 32L26 19L39 25.6Z', lch(0.78, 0.1, 15)) +
            ln('M20.6 12L15 3M22 14L18.4 3.4', K, 1.8),
        )
      s +=
        half(
          'M24 46C24 28 36 19 50 19C64 19 76 28 76 46L84 58L74 58C70 68 61 74 50 74C39 74 30 68 26 58L16 58Z',
          S,
          SD,
        ) +
        ell(43.4, 60, 8.6, 6.6, SL) +
        ell(56.6, 60, 8.6, 6.6, SL) +
        p('M45.6 53Q50 50.6 54.4 53Q53 57 50 57.6Q47 57 45.6 53Z', K) +
        ln('M50 20V29M42 21.6L44 29.4M58 21.6L56 29.4M29 50L36 52M71 50L64 52', SX, 2.2)
      s +=
        brow(38.6, 61.4, 36.4, SX, 2) +
        eye(38.6, 43.6, 1.1, '#fff3b8') +
        eye(61.4, 43.6, 1.1, '#fff3b8') +
        mouth(60.6, 0.7) +
        ln('M33 60L17 63M33 63L19 69M67 60L83 63M67 63L81 69', W, 1.1)
    }
    if (who === 'frog') {
      s =
        cloak(A, AD, p('M30 77Q50 92 70 77L72 84Q50 100 28 84Z', B)) +
        two(ci(33, 28, 11, S)) +
        ci(67, 28, 11, SD) +
        half(
          'M18 52C18 36 32 27 50 27C68 27 82 36 82 52C82 68 68 77 50 77C32 77 18 68 18 52Z',
          S,
          SD,
        ) +
        p('M22 62Q50 80 78 62Q72 77 50 77Q28 77 22 62Z', SL)
      s +=
        eye(33, 28, 1.45) +
        eye(67, 28, 1.45) +
        [46, 54].map((x) => ci(x, 45, 1.1, SX)).join('') +
        (mo === 'flat'
          ? ln('M30 58H70', K, 2.2)
          : mo === 'smirk'
            ? ln('M30 59Q56 66 72 53', K, 2.2)
            : ln('M27 55Q50 70 73 55', K, 2.2) +
              (mo === 'grin'
                ? p('M36 60.4Q50 66 64 60.4Q60 71 50 71Q40 71 36 60.4Z', K) +
                  ell(50, 68, 6, 3, lch(0.7, 0.17, 10))
                : '')) +
        two(ci(26, 60, 3.6, blush, 'opacity=".5"'))
      if (v) s += p('M42 24L45 12L50 18L55 12L58 24Q50 21 42 24Z', B) + ci(50, 20.6, 1.4, W)
    }
    if (who === 'flame') {
      const blue = v === 2
      const a1 = blue ? lch(0.62, 0.18, 265) : lch(0.68, 0.21, 35)
      const a2 = blue ? lch(0.76, 0.13, 225) : lch(0.8, 0.17, 65)
      const a3 = blue ? lch(0.94, 0.06, 200) : lch(0.94, 0.12, 98)
      bk = p(
        'M24 48C14 34 24 26 20 12C30 16 32 22 34 24C32 10 42 6 42 -6C54 2 52 12 56 16C60 10 58 4 62 0C70 10 68 18 70 24C74 20 78 18 82 10C84 26 86 36 76 48L66 58H34Z',
        a1,
      )
      s =
        neck() +
        cloak(
          A,
          AD,
          p('M34 77Q50 92 66 77L70 84Q50 102 30 84Z', B) +
            p('M50 90Q60 88 66 77L70 84Q62 93 50 94Z', BD),
        ) +
        two(p('M33 44L22 38Q23 50 33 54Z', S)) +
        half(HEAD, S, SD)
      s +=
        p(
          'M29 46C24 34 32 30 31 20C38 24 38 28 41 29C40 18 48 14 49 6C57 14 54 22 58 25C62 22 62 18 65 14C71 24 78 34 71 46C70 38 64 40 62 34C58 40 54 36 51 32C48 40 42 36 39 34C37 42 31 40 29 46Z',
          a2,
        ) +
        p(
          'M35 36C34 31 38 29 38 25C43 29 42 32 45 33C45 26 50 24 50 18C55 24 53 29 56 32C60 30 60 27 62 25C65 30 66 34 63 38C60 34 57 37 54 32C50 38 45 35 42 33C40 37 37 36 35 36Z',
          a3,
        )
      s +=
        ln('M35.6 41Q41 37 46 40M54 40Q59 37 64.4 41', a1, 3) +
        eye(41, 47) +
        eye(59, 47) +
        nose(56) +
        mouth(60.6, 0.85) +
        [
          [16, 58, 2.4],
          [84, 60, 2],
          [88, 40, 1.7],
          [12, 40, 1.6],
        ]
          .map(([x, y, r]) => ci(x!, y!, r!, a2))
          .join('')
    }
    if (who === 'alien') {
      bk = [
        two(ln('M40 22Q34 10 24 8', SX, 2.6) + ci(23.4, 8, 4, B)),
        ln('M50 18Q46 6 52 -2', SX, 2.6) + ci(52, -2, 4.4, B),
        two(p('M34 24Q24 14 26 2Q38 8 42 18Z', SD)),
      ][v]!
      s =
        p('M38 62H62V84H38Z', SD) +
        cloak(A, AD, p('M36 74Q50 84 64 74L68 82Q50 94 32 82Z', AL) + ci(50, 92, 3.6, B)) +
        two(ln('M30 46H20', SX, 3) + ci(18.6, 46, 4.4, S)) +
        half(
          'M26 38C26 22 38 15 50 15C62 15 74 22 74 38C74 48 70 54 69 62C68 72 60 76 50 76C40 76 32 72 31 62C30 54 26 48 26 38Z',
          S,
          SD,
        )
      s +=
        eye(37.6, 45, 1.15, '#fff3b8') +
        eye(62.4, 45, 1.15, '#fff3b8') +
        ci(50, 32, 6, '#fff3b8') +
        ci(50, 32.6, 2.7, K) +
        ci(51, 31.4, 0.9, W) +
        [
          [33, 60],
          [36, 64],
          [66, 60],
          [63, 65],
          [42, 22],
          [60, 21],
        ]
          .map(([x, y]) => ci(x!, y!, 1.5, SX, 'opacity=".6"'))
          .join('') +
        mouth(60, 1.15)
    }
    if (who === 'cub') {
      const fur = (
        [
          [0.56, 0.1, 55],
          [0.9, 0.03, 80],
          [0.66, 0.13, 350],
        ] as readonly L3[]
      )[v]!
      const F = lch(...fur)
      const FD = D(fur)
      const FL = lch(Math.min(0.96, fur[0] + 0.14), fur[1] * 0.7, fur[2])
      s =
        p('M12 104C13 88 25 78 38 75H62C75 78 87 88 88 104Z', F) +
        p('M58 75H62C75 78 87 88 88 104H62Z', FD) +
        p('M39 84Q50 78 61 84V104H39Z', FL)
      s +=
        (v === 1
          ? two(
              p('M34 26C24 14 24 -4 32 -4C40 -2 43 10 44 20Z', F) +
                p('M35 20C30 10 29 2 32.6 1C37 3 38.6 11 39.4 17Z', FL),
            )
          : two(ci(28, 20, 10, F) + ci(28.6, 21, 5.6, FL))) +
        half(
          'M22 50C20 26 34 12 50 12C66 12 80 26 78 50C80 66 70 80 50 80C30 80 20 66 22 50Z',
          F,
          FD,
        )
      s +=
        p('M30 50C29 34 38 27 50 27C62 27 71 34 70 50C70 63 61 73 50 73C39 73 30 63 30 50Z', FD) +
        p(
          'M32.6 50C32 38 40 31 50 31C60 31 68 38 67.4 50C67 61 59 70 50 70C41 70 33 61 32.6 50Z',
          S,
        )
      s +=
        p('M33 45C34 36 41 31 50 31C59 31 66 36 67 45Q60 36 53 35Q48 41 40 39Q36 40 33 45Z', H) +
        two(ci(41.6, 18.6, 2, K)) +
        ell(50, 22, 3.4, 2.4, K) +
        eye(41.6, 49) +
        eye(58.4, 49) +
        nose(57, SX, 0.7) +
        mouth(61, 0.7) +
        two(ci(37, 57, 2.6, blush, 'opacity=".5"')) +
        (v !== 1 ? two(ln('M34 62L25 61M35 65L26 67', W, 1)) : '')
    }
    if (who === 'cyclops') {
      s =
        cloak(A, AD, p('M36 75L64 98L58 104L30 80Z', B)) +
        p('M37 62H63V80Q50 90 37 80Z', SD) +
        two(p('M28 44L17 36Q17 52 28 56Z', S)) +
        half(
          'M25 46C25 26 36 16 50 16C64 16 75 26 75 46C75 64 64 75 50 75C36 75 25 64 25 46Z',
          S,
          SD,
        )
      s += [
        p('M50 17L43 2Q54 -6 57 17Z', lch(0.92, 0.05, 88)) +
          ln('M46 7L54 5M47.6 12L56 10.4', lch(0.74, 0.08, 75), 1.5),
        two(p('M34 22Q24 14 24 4Q36 8 42 17Z', lch(0.92, 0.05, 88))),
        p('M28 32C28 16 40 10 50 10C60 10 72 16 72 32Q62 24 50 26Q38 24 28 32Z', H),
      ][v]
      s +=
        (ey === 'merry'
          ? ln('M38 46Q50 32 62 46', K, 3)
          : ci(50, 43, 12, W) +
            ci(51, 43.6, 6.8, lch(0.62, 0.15, B0[2])) +
            ci(51, 43.6, 3.6, K) +
            ci(53.4, 41, 1.9, W) +
            (ey === 'wide'
              ? ''
              : ey === 'calm'
                ? p('M37 41A13 13 0 0 1 63 41Z', SD) + ln('M37 41H63', K, 2.4)
                : p('M38 37.6A13 13 0 0 1 62 37.6Z', S) + ln('M37.4 37.6H62.6', K, 2.4))) +
        ln(ey === 'keen' ? 'M36 28Q50 24 63 29' : 'M37 29Q50 24 63 29', HD, 3.2) +
        mouth(61, 1.05) +
        // One rounded tooth, never a pointed fang.
        (mo === 'flat' ? '' : p('M43.2 62.4H47.4V65.4A2.1 2.1 0 0 1 43.2 65.4Z', W))
    }
    // Half the seeds face the other way, so a party does not stand in a line.
    if (flip) {
      bk = bk && mir(bk)
      s = mir(s)
    }
    if (TALL.includes(who)) {
      const back = (x: string) =>
        x && `<g transform="translate(50 100) scale(.91) translate(-50 -100)">${x}</g>`
      bk = back(bk)
      s = back(s)
    }
    const picks: Record<string, unknown> = { hero: who, scheme, eyes: ey, mouth: mo, rank }
    if (opts.shape === 'none')
      return { defs: tidy(defs.join('')), body: tidy(bk + s), picks: { ...picks, shape: 'none' } }
    let frame = ''
    let plaque = ''
    if (rank !== 'none') {
      const RC = RANKS[rank]
      const n = GUILD_RANKS.indexOf(rank)
      const r = lch(...RC)
      const rd = D(RC, 0.18)
      frame = ring(50, 54, 43.6, rd, 3.4) + ring(50, 53.4, 43.6, r, 2.6)
      plaque =
        p('M30 88H70L64 98.6H36Z', rd) +
        p('M32 88.6H68L62.8 96.6H37.2Z', r) +
        Array.from({ length: n }, (_, i) => {
          const x = 50 + (i - (n - 1) / 2) * 7
          return p(`M${x} 89.6L${x + 2.6} 92.6L${x} 95.6L${x - 2.6} 92.6Z`, W)
        }).join('')
    }
    const slab = opts.shape === 'square' || opts.shape === 'squircle'
    if (slab) picks.shape = opts.shape
    const [tile, open] = TILE[!slab ? 'disc' : opts.shape === 'square' ? 'sharp' : 'slab']
    const bd = lch(G0[0] - 0.06, G0[1], G0[2])
    defs.push(
      `<clipPath id="${id('gt')}"><path d="${tile}"/></clipPath>`,
      `<clipPath id="${id('gb')}"><path d="${open}"/></clipPath>`,
    )
    const deco = [
      ci(50, 56, 30, bd),
      p(
        'M50 54L20 0H44ZM50 54L62 0H86ZM50 54L100 30V56ZM50 54L0 34V58ZM50 54L10 100H36ZM50 54L70 100H96Z',
        bd,
      ),
      ci(28, 34, 16, bd) + ci(78, 70, 20, bd),
    ][ground]
    return {
      defs: tidy(defs.join('')),
      body: tidy(
        frame +
          p(tile, lch(...G0)) +
          `<g clip-path="url(#${id('gt')})">${deco}</g>` +
          `<g clip-path="url(#${id('gb')})">${bk + s}</g>` +
          plaque,
      ),
      picks,
    }
  },
}
