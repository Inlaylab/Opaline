import type { Style } from '../create.ts'
import { contrast } from '../color.ts'
import { box, col, family, lineOn, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import {
  beardOf,
  drawSkin,
  HAIR_DRAW,
  HAIR_NAMES,
  hairTone,
  isGrey,
  SKIN_LCH,
  SKIN_NAMES,
  SKIN_OPTION,
  skinTone,
  type HairName,
  type SkinName,
} from '../parts/people.ts'
import { lch } from './paint.ts'

const PARTS = {
  hair: [
    'crop',
    'quiff',
    'afro',
    'curls',
    'bob',
    'long',
    'locs',
    'buns',
    'bald',
    'ponytail',
    'braids',
    'wavy',
    'flattop',
    'fringe',
    'fade',
    'sidepart',
    'topknot',
    'cap',
    'beanie',
    'headband',
  ],
  head: ['oval', 'round', 'square', 'long'],
  eyes: ['open', 'soft', 'smile', 'wink', 'side', 'lashes', 'wide'],
  brows: ['soft', 'flat', 'arched', 'bold'],
  nose: ['soft', 'button', 'long', 'wide'],
  mouth: ['smile', 'closed', 'grin', 'lips', 'side', 'flat', 'laugh', 'beam', 'oh'],
  beard: ['none', 'stubble', 'moustache', 'goatee', 'full', 'curled'],
  glasses: ['none', 'round', 'square', 'cateye', 'half'],
  outfit: [
    'crew',
    'collar',
    'hoodie',
    'rollneck',
    'vneck',
    'stripes',
    'blazer',
    'dungarees',
    'cardigan',
    'dots',
  ],
  extra: ['none', 'freckles', 'earrings', 'studs', 'necklace'],
} as const
/** The seed's own hue, or its companion, as a hair dye. */
type Dye = 'own' | 'mate'
const MORE = {
  skin: SKIN_OPTION,
  haircolor: /* @__PURE__ */ [...HAIR_NAMES, 'own', 'mate'] as readonly (HairName | Dye)[],
}
export type StudioOptions = FamilyOptions<
  typeof PARTS & { skin: readonly SkinName[]; haircolor: readonly (HairName | Dye)[] }
>

/** The short cuts a seeded beard may come with. */
export const STUDIO_BEARDABLE: readonly string[] = [
  'crop',
  'quiff',
  'afro',
  'curls',
  'bald',
  'flattop',
  'fade',
  'sidepart',
  'cap',
  'beanie',
  'locs',
]
const HEADS = {
  oval: 'M25 47C25 30 34 21 50 21C66 21 75 30 75 47C75 67 64 83 50 83C36 83 25 67 25 47Z',
  round: 'M23 50C23 31 34 21 50 21C66 21 77 31 77 50C77 70 66 81 50 81C34 81 23 70 23 50Z',
  square: 'M25 46C25 30 34 21 50 21C66 21 75 30 75 46V60C75 74 65 82 50 82C35 82 25 74 25 60Z',
  long: 'M27 46C27 30 36 20 50 20C64 20 73 30 73 46C73 68 62 86 50 86C38 86 27 68 27 46Z',
}
const WHITE = '#ffffff'
const LID = '#170a05'
/** Irises from nature; the first three also read on deep skin. */
const IRISES: readonly Lch[] = [
  [0.3, 0.05, 45],
  [0.36, 0.07, 50],
  [0.45, 0.08, 60],
  [0.5, 0.08, 120],
  [0.55, 0.09, 235],
  [0.52, 0.03, 250],
]
/** Long hair parted in the middle, shared by three cuts. */
const PARTED = 'M21 56C17 26 30 11 50 11C70 11 83 26 79 56C76 42 62 36 50 22C38 36 24 42 21 56Z'

/** People: calm drawn eyes under a lid, with brows and mouth for the mood. */
export const studio: Style<StudioOptions> = /* @__PURE__ */ family({
  name: 'studio',
  parts: PARTS,
  more: MORE,
  rare: { glasses: 0.28, beard: 0.55, extra: 0.45 },
  palettes: PRESETS.people,
  draw({ rng, g, p, opts, h, m, o, deep, inside, form }) {
    // Skin has its own fork, so it is never tied to hair, clothes or expression.
    const drawnSkin = drawSkin(rng)
    const asked = SKIN_NAMES.indexOf(opts.skin as SkinName)
    const at = asked < 0 ? drawnSkin : asked
    const tone = skinTone(at)
    const skin: Lch = SKIN_LCH[at]!
    const L = skin[0]

    const drawnHair = g.pick(HAIR_DRAW)
    const dyed = g.next() < 0.13
    const dyeTo = g.pick(['own', 'mate'] as const)
    const irisAt = g.next()
    const wornOwn = g.next() < 0.3
    const known = (MORE.haircolor as readonly unknown[]).includes(opts.haircolor)
    const dye: unknown = known ? opts.haircolor : dyed ? dyeTo : 0
    const isDye = dye === 'own' || dye === 'mate'
    const natural = known && !isDye ? HAIR_NAMES.indexOf(opts.haircolor as HairName) : drawnHair
    const nt = hairTone(natural)
    const hair: Lch = isDye ? [0.6, 0.16, dye === 'own' ? h : o] : [nt.l, nt.c, nt.h]
    const H = col(hair)
    const shine = lch(hair[0] + (hair[0] < 0.35 ? 0.14 : 0.07), hair[1], hair[2])
    const under = lch(hair[0] - 0.06, hair[1], hair[2])

    const cut = p.hair
    // A seeded beard only comes with short cuts, and never with grey or white hair.
    if (
      !PARTS.beard.includes(opts.beard!) &&
      (!STUDIO_BEARDABLE.includes(cut) || (!isDye && isGrey(natural)))
    )
      p.beard = 'none'

    const line = lineOn(tone.b)
    // Light lines on deep skin look heavier than dark ones on light skin, so they are drawn finer.
    const fine = L < 0.5 ? 2.2 : 3
    const top = (d: string) => form(d, hair)
    const glint = (d: string, w = 2.6) => ln(d, shine, w)
    const cap = (low: string) =>
      top(`M22 50C18 27 31 12 50 12C69 12 82 27 78 50C76 47 75 43 74 39${low}C25 43 24 47 22 50Z`) +
      glint('M29 29C32 21 39 17 46 16.6')
    const cloth: Lch = deep ? [0.84, 0.1, m] : [0.5, 0.14, m]
    const band = lch(cloth[0] + (deep ? -0.1 : 0.12), cloth[1], m)
    const curl = (xs: number[], ys: number[], r: number) =>
      xs.map((x, i) => ci(x, ys[i]!, r, H)).join('')
    const tufts = path('M24 44H76V62H24Z', H)
    // Behind the head, then in front of it.
    const [back, front] = {
      bald: () => ['', ''],
      crop: () => ['', cap('C66 30 34 30 26 39')],
      fade: () => [
        '',
        top('M28 33C28 18 38 13 50 13C62 13 72 18 72 33C64 27 36 27 28 33Z') +
          path(
            'M24 46C23 38 25 32 28 29L29 38C27 40 26 43 25 47ZM76 46C77 38 75 32 72 29L71 38C73 40 74 43 75 47Z',
            lch((hair[0] + L) / 2, hair[1], hair[2]),
          ),
      ],
      quiff: () => [
        '',
        cap('C70 33 62 31 56 33C44 36 32 33 26 39') +
          top('M29 25C30 7 58 2 73 13C67 14 65 18 67 26C54 20 41 20 29 25Z') +
          glint('M36 17C42 11 51 9 58 10', 2.4),
      ],
      sidepart: () => [
        '',
        top(
          'M22 50C17 26 31 11 51 11C70 11 83 27 78 50C76 44 74 38 69 33C56 35 44 31 38 23C35 31 27 38 22 50Z',
        ) + glint('M43 19C50 15 60 16 67 22', 2.4),
      ],
      flattop: () => [
        '',
        top(
          'M24 44C22 32 23 20 25 11C40 7 60 7 75 11C77 20 78 32 76 44C74 38 73 34 71 32C58 28 42 28 29 32C27 34 26 38 24 44Z',
        ),
      ],
      afro: () => [
        top('M50 1C75 1 91 17 91 38C91 55 82 65 73 67H27C18 65 9 55 9 38C9 17 25 1 50 1Z') +
          glint('M20 29C23 18 31 11 41 8.5', 2.8),
        path('M21 50C18 28 32 17 50 17C68 17 82 28 79 50C75 39 67 34 50 34C33 34 25 39 21 50Z', H),
      ],
      curls: () => [
        curl([22, 29, 41, 55, 68, 77], [36, 23, 15, 14, 20, 33], 12),
        path('M24 43C28 27 72 27 76 43C73 23 62 16 50 16C38 16 27 23 24 43Z', H) +
          curl([30, 41, 53, 65], [31, 27, 26, 30], 7) +
          glint('M23 20Q27 15 31 20M37 11Q41 6 45 11M52 11Q56 6 60 11', 2),
      ],
      bob: () => [
        path(
          'M50 9C78 9 86 28 85 50V70C85 78 80 80 75 80H25C20 80 15 78 15 70V50C14 28 22 9 50 9Z',
          H,
        ),
        top(
          'M21 52C17 26 30 11 50 11C70 11 83 26 79 52C77 46 76 42 75 38.5C60 40 40 40 25 38.5C24 42 23 46 21 52Z',
        ) + glint('M29 26C32 20 38 16.6 45 16'),
      ],
      fringe: () => [
        path('M50 9C76 9 83 28 82 48C82 58 80 64 78 68H22C20 64 18 58 18 48C17 28 24 9 50 9Z', H),
        top(
          'M20 54C17 26 30 11 50 11C70 11 83 26 80 54C78 48 77 44 76 40C72 41 69 39 66 35C60 41 52 41 47 36C41 42 31 42 25 40C23 44 22 48 20 54Z',
        ) + glint('M29 26C32 20 38 16.6 45 16'),
      ],
      long: () => [
        path('M50 8C80 8 86 30 87 54C88 74 92 88 94 104H6C8 88 12 74 13 54C14 30 20 8 50 8Z', H),
        top(PARTED) + glint('M28 27C31 20 37 16.4 43 15.4'),
      ],
      wavy: () => [
        path(
          'M50 7C78 7 87 24 86 40C92 48 86 56 90 66C96 76 88 84 92 94V104H8V94C12 84 4 76 10 66C14 56 8 48 14 40C13 24 22 7 50 7Z',
          H,
        ),
        top('M21 56C16 26 32 10 52 10C72 10 84 28 79 56C77 46 74 36 62 28C52 38 30 36 21 56Z') +
          glint('M28 27C31 20 37 16.4 43 15.4'),
      ],
      ponytail: () => [
        top('M70 14C90 10 96 30 90 46C87 56 91 64 84 72C78 66 78 56 79 46C80 34 76 26 66 24Z'),
        cap('C60 26 40 26 26 39') + ci(74, 18, 4.2, lch(0.7, 0.15, h)),
      ],
      topknot: () => [
        ci(50, 9, 10.5, H) + glint('M43 6Q46 1.6 51 1.8', 2.2),
        cap('C62 27 38 27 26 39') + ln('M43 16Q50 19 57 16', lch(0.7, 0.15, h), 3.4),
      ],
      buns: () => [
        ci(24, 18, 11.5, H) + ci(76, 18, 11.5, under) + glint('M17 17Q18 12 23 10.6', 2.4),
        cap('C60 27 54 27 50 20C46 27 40 27 26 39'),
      ],
      braids: () => [
        [21, 79]
          .map(
            (x) =>
              [56, 66, 76, 86]
                .map((y, i) => ell(x + (i % 2 ? 1.2 : -1.2), y, 6.2, 6.6, i % 2 ? under : H))
                .join('') + box(x - 3.4, 91, 6.8, 4, 2, lch(0.72, 0.15, h)),
          )
          .join(''),
        top(PARTED) + glint('M28 27C31 20 37 16.4 43 15.4', 2.4),
      ],
      locs: () => [
        [11, 16.5, 22, 27.5, 72.5, 78, 83.5, 89]
          .map((x, i) =>
            ln(
              `M${50 + (x - 50) * 0.72} 26Q${x} 34 ${x} ${[62, 78, 88, 80, 82, 90, 76, 64][i]}`,
              i > 3 ? under : H,
              5.6,
            ),
          )
          .join(''),
        top('M20 50C16 26 30 11 50 11C70 11 84 26 80 50C76 42 69 35 50 32C31 35 24 42 20 50Z') +
          glint('M50 12V31M41 13Q35 20 34 34M59 13Q65 20 66 34', 1.6),
      ],
      beanie: () => [
        tufts,
        form('M23 36C22 16 34 8 50 8C66 8 78 16 77 36Z', cloth) +
          box(20, 30, 60, 11, 5.5, band) +
          ci(50, 7, 6, lch(0.95, 0.02, h)),
      ],
      cap: () => [
        tufts,
        form('M23 36C22 17 34 9 50 9C66 9 78 17 77 36Z', cloth) +
          path(
            'M18 37C32 27 68 27 82 37C84 41 82 43.6 78 42.4C62 36.4 38 36.4 22 42.4C18 43.6 16 41 18 37Z',
            band,
          ) +
          ci(50, 9.4, 2.4, band),
      ],
      headband: () => [
        top('M50 2C74 2 90 18 90 38C90 54 82 64 72 66H28C18 64 10 54 10 38C10 18 26 2 50 2Z'),
        path('M21 48C18 28 32 17 50 17C68 17 82 28 79 48C75 39 67 34 50 34C33 34 25 39 21 48Z', H) +
          ln('M24 37C34 25 66 25 76 37', col(cloth), 6.5),
      ],
    }[cut]()

    const wear: Lch = deep ? [0.8, 0.1, wornOwn ? h : m] : [0.47, 0.13, wornOwn ? h : m]
    const K = col(wear)
    const trim = deep ? lch(0.94, 0.03, m) : lch(0.9, 0.05, h)
    const dusk = lch(wear[0] - 0.12, wear[1], wear[2])
    const torso = (art = '', c = wear) =>
      form('M8 106C10 90 24 84 38 82C42 90 58 90 62 82C76 84 90 90 92 106Z', c, art)
    const open = path('M40 82L50 98L60 82Z', tone.s)
    const body = {
      crew: () => torso(),
      stripes: () => torso([88, 96, 104].map((y) => box(0, y, 100, 3.6, 0, trim)).join('')),
      dots: () =>
        torso(
          [20, 32, 68, 80, 26, 50, 74, 14, 38, 62, 86]
            .map((x, i) => ci(x, i < 4 ? 91 : i < 7 ? 97 : 103, 1.9, trim))
            .join(''),
        ),
      collar: () => torso() + path('M37 80L50 92L42 99L31 84ZM63 80L50 92L58 99L69 84Z', trim),
      hoodie: () =>
        form('M6 106C6 88 20 80 34 78C40 88 60 88 66 78C80 80 94 88 94 106Z', wear) +
        ln('M44 90V99M56 90V99', trim, 2.2),
      rollneck: () => torso() + form('M36 77H64L66 90C58 95 42 95 34 90Z', wear),
      vneck: () => torso() + open + ln('M39 83L50 99L61 83', trim, 2.4),
      blazer: () =>
        torso() +
        path('M39 82L50 106L61 82Q50 90 39 82Z', trim) +
        path('M38 81L30 86L36 92L33 95L47 106H50ZM62 81L70 86L64 92L67 95L53 106H50Z', dusk),
      dungarees: () =>
        torso('', deep ? [0.94, 0.03, m] : [0.9, 0.05, h]) +
        path('M30 84L35 83L39 94H61L65 83L70 84L67 106H33Z', K) +
        ci(38, 95, 1.7, trim) +
        ci(62, 95, 1.7, trim),
      cardigan: () =>
        torso() +
        path('M39 82L50 104L61 82Q50 90 39 82Z', trim) +
        ln('M50 104V107', dusk, 2) +
        ln('M38 82L49 104M62 82L51 104', dusk, 2.4),
    }[p.outfit]()

    const gold = lch(0.82, 0.13, 88)
    const jewel = {
      none: () => '',
      freckles: () => '',
      earrings: () =>
        ln('M23 61V66M77 61V66', gold, 2.2) + ci(23, 67, 2.6, gold) + ci(77, 67, 2.6, gold),
      studs: () => ci(23, 59.5, 2, lch(0.95, 0.02, 90)) + ci(77, 59.5, 2, lch(0.95, 0.02, 90)),
      necklace: () => ln('M39 84Q50 97 61 84', gold, 1.8) + ci(50, 91, 2.4, gold),
    }[p.extra]()

    const k = p.eyes
    const y = 50
    const iris = col(IRISES[Math.floor(irisAt * (L < 0.55 ? 3 : 6))]!)
    const lid = (x: number, d: number) =>
      ln(`M${x - 6.8} ${y - 0.4}Q${x + d} ${y - 7.6} ${x + 6.8} ${y - 0.6}`, LID, 2.6) +
      (k === 'lashes' ? ln(`M${x + d * 7} ${y - 1}L${x + d * 9.4} ${y - 3.6}`, LID, 2.2) : '')
    const eye = (x: number, d: number) => {
      const s = k === 'wide' ? 1.25 : 1
      const almond = `M${x - 6.8} ${y}Q${x} ${y - 7.6 * s} ${x + 6.8} ${y}Q${x} ${y + 6.6 * s} ${x - 6.8} ${y}Z`
      const dx = k === 'side' ? 2.3 : 0
      const soft = k === 'soft'
      return (
        path(almond, WHITE) +
        inside(
          almond,
          ci(x + dx, y - 0.2, 3.6, iris) +
            ci(x + dx, y - 0.2, 2, LID) +
            (soft ? path(`M${x - 8} ${y - 8}H${x + 8}V${y - 1.3}H${x - 8}Z`, tone.s) : ''),
        ) +
        ci(x + dx - 1.2, y - 1.6, 1, WHITE) +
        (soft ? ln(`M${x - 6.4} ${y - 1.4}H${x + 6.4}`, LID, 2.4) : lid(x, d))
      )
    }
    const arc = (x: number) => ln(`M${x - 6} ${y + 1.6}Q${x} ${y - 5} ${x + 6} ${y + 1.6}`, line, 3)
    const eyes =
      k === 'smile'
        ? arc(38.5) + arc(61.5)
        : eye(38.5, -1) + (k === 'wink' ? arc(61.5) : eye(61.5, 1))

    const b = y - 12.5
    const brow = {
      soft: `M32.2 ${b + 1}Q37.6 ${b - 2.6} 43.8 ${b + 0.2}M56.2 ${b + 0.2}Q62.4 ${b - 2.6} 67.8 ${b + 1}`,
      flat: `M32.4 ${b}H43.4M56.6 ${b}H67.6`,
      arched: `M32 ${b + 1.6}Q38 ${b - 5} 44 ${b + 0.6}M56 ${b + 0.6}Q62 ${b - 5} 68 ${b + 1.6}`,
      bold: `M32.2 ${b + 1}Q37.6 ${b - 2} 43.8 ${b + 0.2}M56.2 ${b + 0.2}Q62.4 ${b - 2} 67.8 ${b + 1}`,
    }[p.brows]
    const brows = ln(brow, contrast(H, tone.b) < 3.2 ? line : H, p.brows === 'bold' ? 4 : 3)

    const edge = lch(L + (L < 0.45 ? 0.1 : -0.13), skin[1], skin[2] - 6)
    const nose = {
      soft: () =>
        path(
          'M50 55C52.6 58 54.2 60 53.4 61.6C52.6 63 48.6 63 47.4 61.8C49.6 61 50.4 58.4 50 55Z',
          edge,
        ),
      button: () => ell(50, 60.4, 3.6, 2.3, edge),
      long: () =>
        path(
          'M50 51C53 57 55 60.6 53.8 62.4C52.8 63.6 48.4 63.4 47.2 62.2C49.6 61 50.4 57 50 51Z',
          edge,
        ),
      wide: () => path('M44.6 61.6C45 58.6 55 58.6 55.4 61.6C53 64 47 64 44.6 61.6Z', edge),
    }[p.nose]()

    // The hair colour, but always darker than the skin.
    const B = beardOf({ ...nt, l: hair[0], c: hair[1], h: hair[2] }, tone)
    const beard = {
      none: () => '',
      moustache: () => '',
      curled: () => '',
      stubble: () =>
        inside(
          HEADS[p.head],
          path(
            'M20 54C28 62 34 70 42 67C46 65 54 65 58 67C66 70 72 62 80 54V90H20Z',
            B,
            'fill-opacity=".15"',
          ),
        ),
      goatee: () => path('M42 74C45 72 55 72 58 74C58 84 54 87.4 50 87.4C46 87.4 42 84 42 74Z', B),
      full: () =>
        path(
          'M25 53C28 59 33 61 38 62C44 60 56 60 62 62C67 61 72 59 75 53C76 72 65 88 50 88C35 88 24 72 25 53Z',
          B,
        ),
    }[p.beard]()
    const full = p.beard === 'full'
    const lip = full ? lineOn(B) : line
    const tache =
      p.beard === 'curled'
        ? ln('M36 63Q38 69 44 67Q48 65.6 50 64.6Q52 65.6 56 67Q62 69 64 63', B, 3.4)
        : full || p.beard === 'moustache' || p.beard === 'goatee'
          ? ln('M41.5 66.6Q46 63.4 50 65.4Q54 63.4 58.5 66.6', B, 4)
          : ''
    const teeth = '#2c0b12'
    const mark = (d: string) => ln(d, lip, fine)
    const mouth = {
      smile: () => mark('M42.5 70.4Q50 76.4 57.5 70.4'),
      closed: () => mark('M44.5 71.4Q50 74.4 55.5 71.4'),
      beam: () => mark('M40 69.4Q50 79 60 69.4'),
      side: () => mark('M44 73Q52 74.4 57 69.4'),
      flat: () => mark('M44.5 72H55.5'),
      grin: () =>
        path('M41.5 69H58.5Q57 76.4 50 76.4Q43 76.4 41.5 69Z', teeth) +
        path('M43 69.4H57L56.4 72H43.6Z', WHITE),
      laugh: () =>
        path('M41 68H59Q58 78.6 50 78.6Q42 78.6 41 68Z', teeth) +
        path('M43 69.4H57L56.4 72H43.6Z', WHITE) +
        ell(50, 77, 4, 2, lch(0.62, 0.15, 20)),
      oh: () => ell(50, 72.6, 3.6, 4.2, teeth) + ell(50, 75, 2.2, 1.5, lch(0.62, 0.15, 20)),
      lips: () =>
        path(
          'M42 71Q46.4 67.6 50 69.4Q53.6 67.6 58 71Q50 77 42 71Z',
          lch(Math.max(0.2, L - 0.16), 0.12, 20),
        ) + ln('M43 71Q50 72.6 57 71', lch(Math.max(0.1, L - 0.34), 0.07, 20), 1.6),
    }[p.mouth]()

    const wire =
      contrast(lch(0.25, 0.04, m), tone.b) >= 2.6 ? lch(0.25, 0.04, m) : lch(0.85, 0.1, 88)
    const pane = `fill-opacity=".14" stroke="${wire}" stroke-width="2.3" stroke-linejoin="round"`
    const frames = (f: (x: number) => string) =>
      f(38.5) + f(61.5) + ln(`M47.8 ${y - 1.4}Q50 ${y - 3} 52.2 ${y - 1.4}`, wire, 2.3)
    const glasses = {
      none: () => '',
      round: () => frames((x) => ci(x, y, 9.4, WHITE, pane)),
      square: () =>
        frames((x) =>
          path(
            `M${x - 6} ${y - 7.4}h12q3.6 0 3.6 3.6v7.8q0 3.6 -3.6 3.6h-12q-3.6 0 -3.6 -3.6v-7.8q0 -3.6 3.6 -3.6Z`,
            WHITE,
            pane,
          ),
        ),
      cateye: () =>
        frames(
          (x) =>
            path(
              `M${x - 9} ${y - 5}Q${x} ${y - 8} ${x + 9} ${y - 5}Q${x + 9} ${y + 8} ${x} ${y + 8}Q${x - 9} ${y + 8} ${x - 9} ${y - 5}Z`,
              WHITE,
              pane,
            ) +
            ln(
              x < 50
                ? `M${x - 9} ${y - 5}L${x - 11} ${y - 9}`
                : `M${x + 9} ${y - 5}L${x + 11} ${y - 9}`,
              wire,
              2.3,
            ),
        ),
      half: () =>
        frames((x) =>
          ln(
            `M${x - 9} ${y - 1}Q${x - 8} ${y + 8} ${x} ${y + 8}Q${x + 8} ${y + 8} ${x + 9} ${y - 1}`,
            wire,
            2.3,
          ),
        ),
    }[p.glasses]()
    const freckles =
      p.extra === 'freckles'
        ? [31, 35, 38, 62, 65, 69]
            .map((x, i) => ci(x, [59, 61.5, 58.6][i < 3 ? i : 5 - i]!, 1.1, edge))
            .join('')
        : ''

    return {
      keep: [tone.b, tone.s, tone.hi, edge, ...(isDye ? [] : [H, shine, under, B])],
      picks: { skin: at, haircolor: isDye ? (dye as string) : HAIR_NAMES[natural] },
      body:
        back +
        path('M39 74H61V88C58 93 42 93 39 88Z', tone.s) +
        body +
        ci(24, 53, 5.8, tone.b) +
        ci(76, 53, 5.8, tone.s) +
        jewel +
        form(HEADS[p.head], skin) +
        beard +
        freckles +
        nose +
        brows +
        eyes +
        tache +
        mouth +
        glasses +
        front,
    }
  },
})
