import { hexToOklch, oklchToHex } from '../color.ts'
import type { Rendered, Style } from '../create.ts'
import type { Rng } from '../prng.ts'
import { ci, ell, f1, framed, lch, ln, p, pk, rr, shapeOf, SHAPE_NAMES } from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type BotanicalObject =
  | 'sprout'
  | 'mushroom'
  | 'cactus'
  | 'succulent'
  | 'bud'
  | 'acorn'
  | 'leafling'
  | 'radish'
  | 'berry'
  | 'monstera'
  | 'tulip'
  | 'aloe'
  | 'bonsai'
  | 'sunflower'
  | 'fern'
  | 'lavender'
  | 'pumpkin'
export type BotanicalBackdrop = 'cream' | 'sage' | 'sky' | 'blush' | 'lilac' | 'dusk'
export type BotanicalPot = 'terracotta' | 'glaze' | 'stripes' | 'dots'
export type BotanicalEyes =
  'shut' | 'soft' | 'wink' | 'happy' | 'sleepy' | 'shine' | 'look' | 'wide' | 'heart' | 'star'
export type BotanicalMouth =
  'calm' | 'smile' | 'open' | 'tiny' | 'o' | 'grin' | 'tongue' | 'smirk' | 'wobble'
export type BotanicalOptions = {
  object?: BotanicalObject
  eyes?: BotanicalEyes
  mouth?: BotanicalMouth
  backdrop?: BotanicalBackdrop
  /** Only the potted plants show it. */
  pot?: BotanicalPot
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

export const BOTANICAL_OBJECTS: readonly BotanicalObject[] = [
  'sprout',
  'mushroom',
  'cactus',
  'succulent',
  'bud',
  'acorn',
  'leafling',
  'radish',
  'berry',
  'monstera',
  'tulip',
  'aloe',
  'bonsai',
  'sunflower',
  'fern',
  'lavender',
  'pumpkin',
]
export const BOTANICAL_EYES: readonly BotanicalEyes[] = [
  'shut',
  'soft',
  'wink',
  'happy',
  'sleepy',
  'shine',
  'look',
  'wide',
  'heart',
  'star',
]
export const BOTANICAL_MOUTHS: readonly BotanicalMouth[] = [
  'calm',
  'smile',
  'open',
  'tiny',
  'o',
  'grin',
  'tongue',
  'smirk',
  'wobble',
]

type C3 = readonly [number, number, number]
const BLOOM: readonly C3[] = [
  [0.72, 0.14, 25],
  [0.74, 0.12, 355],
  [0.84, 0.15, 90],
  [0.74, 0.1, 310],
  [0.7, 0.15, 45],
]
const GR: readonly C3[] = [
  [0.5, 0.09, 160],
  [0.42, 0.08, 200],
  [0.6, 0.1, 140],
  [0.36, 0.07, 230],
  [0.68, 0.08, 170],
  [0.55, 0.11, 120],
]
const GROUNDS: Record<BotanicalBackdrop, C3> = {
  cream: [0.94, 0.035, 85],
  sage: [0.86, 0.06, 145],
  sky: [0.87, 0.05, 235],
  blush: [0.88, 0.05, 15],
  lilac: [0.84, 0.06, 305],
  dusk: [0.36, 0.06, 275],
}
export const BOTANICAL_BACKDROPS = Object.keys(GROUNDS) as readonly BotanicalBackdrop[]
export const BOTANICAL_POTS: readonly BotanicalPot[] = ['terracotta', 'glaze', 'stripes', 'dots']
// Faces sit on the plant, or at 76 on the pot.
const FACE_Y: Record<BotanicalObject, number> = {
  sprout: 49,
  mushroom: 76,
  cactus: 44,
  succulent: 54,
  bud: 66,
  acorn: 68,
  leafling: 62,
  radish: 66,
  berry: 66,
  monstera: 76,
  tulip: 33,
  aloe: 76,
  bonsai: 76,
  sunflower: 34,
  fern: 76,
  lavender: 76,
  pumpkin: 66,
}
/** A shape drawn along +x from the origin, moved to (x, y) and turned `a` degrees. */
const at = (x: number, y: number, a: number, s: string) =>
  `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})">${s}</g>`
// A fern frond along +x, 30 long, toothed on both sides.
let FROND = 'M0 0'
let BACK = ''
for (let i = 1; i <= 10; i++) {
  const x = i * 3
  const w = 7 * Math.sin((Math.PI * x) / 32) + 0.6
  FROND += `L${x - 1.5} ${f1(-w)}L${x} -.6`
  BACK = `L${x - 1.5} ${f1(w)}L${x - 3} .6` + BACK
}
FROND += 'L31 0L30 .6' + BACK + 'Z'

/** A leaf from (x, y), `len` long and `w` wide, turned `ang` degrees; `v` is its vein. */
function leafD(x: number, y: number, len: number, w: number, ang: number) {
  const r = (ang * Math.PI) / 180
  const c = Math.cos(r)
  const s = Math.sin(r)
  const P = (u: number, v: number) => `${f1(x + u * c - v * s)} ${f1(y + u * s + v * c)}`
  const a = P(0, 0)
  return {
    d: `M${a}Q${P(len * 0.45, w)} ${P(len, 0)}Q${P(len * 0.45, -w)} ${a}Z`,
    v: `M${a}L${P(len * 0.72, 0)}`,
  }
}

const rot = (a: number, x: number, y: number) => `transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})"`

function bloomAt(x: number, y: number, r: number, c: C3, g: Rng, n = 7): string {
  const C1 = lch(c[0], c[1], c[2])
  const C2 = lch(c[0] - 0.08, c[1], c[2] - 6)
  const C3 = lch(Math.min(0.95, c[0] + 0.08), c[1] * 0.8, c[2] + 6)
  let s = ''
  for (const [k, rr, col, turn] of [
    [n, r, C2, 0],
    [n, r * 0.72, C1, 180 / n],
    [n - 2, r * 0.45, C3, 0],
  ] as const)
    for (let i = 0; i < k; i++) {
      const a = (i / k) * 360 + turn + g.float(-6, 6)
      const q = (a * Math.PI) / 180
      const px = x + Math.cos(q) * rr * 0.5
      const py = y + Math.sin(q) * rr * 0.5
      s += ell(px, py, rr * 0.52, rr * 0.34, col, rot(a, px, py))
    }
  return s + ci(x, y, r * 0.16, lch(c[0] - 0.18, c[1], c[2] - 10))
}

const tiny = (x: number, y: number, r: number, c: string, ce: string) => {
  let s = ''
  for (let i = 0; i < 5; i++) {
    const q = ((i * 72 - 90) * Math.PI) / 180
    const px = x + Math.cos(q) * r * 0.55
    const py = y + Math.sin(q) * r * 0.55
    s += ell(px, py, r * 0.5, r * 0.32, c, rot(i * 72 - 90, px, py))
  }
  return s + ci(x, y, r * 0.22, ce)
}

/**
 * `earth` folds the hue wheel so that leaves come out brown and pink blooms green. Turned to these
 * hues first, leaves land on moss and blooms on terracotta.
 */
const unswap = (svg: string): string =>
  svg.replace(/(?<=")#[0-9a-f]{6}(?=")/g, (m) => {
    const { l, c, h } = hexToOklch(m)
    if (c < 0.025) return m
    if (h > 100 && h < 180) return oklchToHex({ l, c, h: 325 })
    return h > 320 || h < 30 ? oklchToHex({ l, c, h: 35 }) : m
  })

/** Plant creatures with a calm face, in a fan of leaves: sprouts, mushrooms, cacti and more. No people. */
export const botanical: Style<BotanicalOptions> = {
  name: 'botanical',
  defaults: { shape: 'circle' },
  options: {
    object: BOTANICAL_OBJECTS,
    eyes: BOTANICAL_EYES,
    mouth: BOTANICAL_MOUTHS,
    backdrop: BOTANICAL_BACKDROPS,
    pot: BOTANICAL_POTS,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('botanical')
    const object = pk(g, opts.object, BOTANICAL_OBJECTS)
    const bc = g.pick(BLOOM)
    const eyes = pk(g, opts.eyes, BOTANICAL_EYES)
    const mouth = pk(g, opts.mouth, BOTANICAL_MOUTHS)
    let leaves = ''
    const n = g.int(9, 13)
    for (let i = 0; i < n; i++) {
      const a = -176 + i * (172 / (n - 1)) + g.float(-6, 6)
      const len = g.float(20, 30)
      const gc = g.pick(GR)
      const x = 50 + g.float(-3, 3)
      const { d, v } = leafD(x, 58, len, len * g.float(0.18, 0.3), a)
      leaves +=
        p(d, lch(gc[0], gc[1], gc[2]), 'opacity=".55"') +
        ln(v, lch(gc[0] - 0.12, gc[1], gc[2]), 0.6, 'opacity=".4"')
    }
    const pinkC = lch(0.8, 0.08, 355)
    const ink = '#2b211c'
    const G = lch
    const bh = g.pick([140, 160, 120, 190])
    const body = G(0.7, 0.12, bh)
    const bodyD = G(0.6, 0.12, bh)
    const backdrop = pk(g, opts.backdrop, BOTANICAL_BACKDROPS)
    const ground = lch(...GROUNDS[backdrop])
    const pot = pk(g, opts.pot, BOTANICAL_POTS)
    const ph = g.pick([240, 15, 185, 90, 300])
    const potted = !/mus|bud|aco|lea|rad|ber|pum/.test(object)
    const PC = pot === 'terracotta' ? G(0.62, 0.12, 42) : G(0.66, 0.11, ph)
    const PL = pot === 'terracotta' ? G(0.7, 0.11, 48) : G(0.76, 0.1, ph + 8)
    const W2 = G(0.95, 0.03, ph)
    const green = G(0.58, 0.12, 145)
    const greenL = G(0.68, 0.12, 135)
    const stem = (d: string, c = G(0.5, 0.1, 140), w = 2.2) => ln(d, c, w)
    // Each kind is a plant or fruit with a face; none is a person. Only the chosen kind draws.
    const BODY: Record<BotanicalObject, () => string> = {
      sprout: () =>
        p(
          'M32 52C30 38 38 30 50 30C62 30 70 38 68 52C67 62 61 68 50 68C39 68 33 62 32 52Z',
          G(0.74, 0.11, g.pick([140, 170, 200, 250, 290, 330])),
        ) +
        stem('M50 30Q48 22 52 16', G(0.45, 0.09, 140), 1.8) +
        p(leafD(52, 18, 12, 4, -40).d, G(0.6, 0.12, 135)) +
        p(leafD(51, 20, 10, 3.4, -150).d, greenL),
      mushroom: () =>
        p('M38 62H62L64 88Q50 93 36 88Z', G(0.93, 0.03, 80)) +
        p(
          'M16 62C16 40 32 28 50 28C68 28 84 40 84 62Q50 70 16 62Z',
          G(0.62, 0.17, g.pick([25, 350, 60])),
        ) +
        (
          [
            [32, 46, 4],
            [52, 38, 5],
            [68, 50, 3.6],
            [44, 56, 2.8],
          ] as const
        )
          .map(([x, y, r]) => ci(x, y, r, G(0.96, 0.02, 80)))
          .join(''),
      cactus: () =>
        p(rr(37, 26, 26, 44, 13), body) +
        p(rr(24, 36, 9, 18, 4.5), body) +
        p(rr(67, 30, 9, 18, 4.5), body) +
        p('M28.5 48H37V54H28.5ZM63 42H71.5V48H63Z', bodyD) +
        (
          [
            [44, 32],
            [57, 35],
            [42, 56],
            [58, 58],
          ] as const
        )
          .map(([x, y]) => ln(`M${x - 1} ${y}l2 0M${x} ${y - 1}l0 2`, G(0.92, 0.03, 90), 0.6))
          .join('') +
        bloomAt(50, 26, 6, bc, g, 5),
      succulent: () =>
        Array.from({ length: 7 }, (_, i) =>
          p(
            leafD(50, 68, 34, 10, -90 + (i - 3) * 26).d,
            G(0.7 - 0.02 * Math.abs(i - 3), 0.1, bh + i * 4),
          ),
        ).join(''),
      bud: () =>
        p(
          'M50 90C34 90 28 74 30 60C32 46 40 36 50 34C60 36 68 46 70 60C72 74 66 90 50 90Z',
          G(bc[0] + 0.06, bc[1], bc[2]),
        ) +
        p('M50 34C44 44 42 54 46 64C40 56 38 44 50 34Z', G(bc[0] - 0.06, bc[1], bc[2])) +
        p(leafD(50, 92, 20, 6, -160).d, G(0.56, 0.12, 140)) +
        p(leafD(50, 92, 20, 6, -20).d, G(0.6, 0.12, 140)),
      acorn: () =>
        p('M32 52C32 74 40 88 50 90C60 88 68 74 68 52Z', G(0.62, 0.1, 62)) +
        p('M28 54C28 42 38 34 50 34C62 34 72 42 72 54Z', G(0.46, 0.07, 55)) +
        ln('M34 46L66 46M32 50L68 50', G(0.4, 0.07, 55), 0.7, 'opacity=".6"') +
        ln('M50 34Q50 28 54 24', G(0.36, 0.06, 50), 2),
      leafling: () =>
        p('M50 92C26 80 24 52 36 34C42 26 48 20 50 14C52 20 58 26 64 34C76 52 74 80 50 92Z', body) +
        p('M50 92C62 76 66 52 50 14C52 20 58 26 64 34C76 52 74 80 50 92Z', bodyD) +
        ln('M50 22V88', G(0.86, 0.06, bh), 0.8, 'opacity=".7"'),
      radish: () =>
        p(
          'M50 94C40 88 30 76 30 64C30 50 40 44 50 44C60 44 70 50 70 64C70 76 60 88 50 94Z',
          G(0.66, 0.16, 355),
        ) +
        p(
          'M50 94C58 86 66 76 66 64C66 52 60 46 54 45C64 48 70 56 70 64C70 76 60 88 50 94Z',
          G(0.58, 0.16, 350),
        ) +
        p(leafD(50, 46, 20, 5, -110).d, G(0.58, 0.12, 140)) +
        p(leafD(50, 46, 18, 4.6, -70).d, G(0.66, 0.12, 135)),
      berry: () =>
        p(
          'M50 92C32 84 26 66 30 54C34 44 42 40 50 42C58 40 66 44 70 54C74 66 68 84 50 92Z',
          G(0.6, 0.19, 25),
        ) +
        Array.from({ length: 9 }, (_, i) =>
          ci(
            36 + (i % 3) * 12 + (Math.floor(i / 3) % 2) * 6,
            54 + Math.floor(i / 3) * 10,
            1,
            G(0.9, 0.1, 90),
          ),
        ).join('') +
        p('M36 44L42 36L50 42L58 36L64 44L50 46Z', G(0.56, 0.13, 140)),
      monstera: () =>
        stem('M50 68Q44 56 36 46M50 68V40M50 68Q56 56 64 48', green) +
        (
          [
            [36, 46, -150, 0.62],
            [64, 48, -30, 0.56],
            [50, 40, -90, 0.5],
          ] as const
        )
          .map(([x, y, a, l]) =>
            at(
              x,
              y,
              a,
              p('M0 0C3 14 22 15 27 0C22-15 3-14 0 0Z', G(l, 0.13, 150)) +
                ln('M1 0H23', G(l - 0.12, 0.1, 150), 0.8) +
                ln(
                  'M8 3L10 10M15 2.5L18 10M21 2L23 6M8-3L10-10M15-2.5L18-10M21-2L23-6',
                  ground,
                  1.5,
                ),
            ),
          )
          .join(''),
      tulip: () =>
        stem('M50 68V40', green, 2.6) +
        p(leafD(49, 68, 28, 6, -112).d, green) +
        p(leafD(51, 68, 26, 6, -66).d, greenL) +
        p(
          'M37 18C36 36 41 47 50 47C59 47 64 36 63 18L56.5 25L50 15L43.5 25Z',
          G(bc[0], bc[1], bc[2]),
        ) +
        p('M50 47C59 47 64 36 63 18L56.5 25C58 37 55 44 50 47Z', G(bc[0] - 0.08, bc[1], bc[2] - 6)),
      aloe: () =>
        Array.from({ length: 7 }, (_, i) =>
          p(
            leafD(50 + (i - 3) * 2, 68, 40 - Math.abs(i - 3) * 4, 8, -90 + (i - 3) * 20).d,
            G(0.62 + (i % 2) * 0.08, 0.08, 165),
          ),
        ).join(''),
      bonsai: () =>
        ln('M48 68C44 58 56 54 50 44C46 38 52 32 58 28', G(0.42, 0.06, 50), 5) +
        ln('M49 50Q40 46 32 42', G(0.42, 0.06, 50), 3) +
        (
          [
            [32, 38, 12, 7],
            [60, 26, 14, 8],
            [68, 44, 10, 6],
          ] as const
        )
          .map(
            ([x, y, rx, ry]) =>
              ell(x, y + 1.5, rx, ry, G(0.48, 0.11, 150)) +
              ell(x, y - 1, rx * 0.9, ry * 0.8, greenL),
          )
          .join(''),
      sunflower: () =>
        stem('M50 68V44', green, 2.6) +
        p(leafD(50, 60, 16, 6, -160).d, green) +
        p(leafD(50, 56, 16, 6, -20).d, greenL) +
        [0, 1]
          .map((k) =>
            Array.from({ length: 14 }, (_, i) =>
              at(
                50,
                34,
                (i + k / 2) * (360 / 14),
                ell(14 - k * 2, 0, 7, 3, G(0.84 - k * 0.06, 0.16, 88 - k * 14)),
              ),
            ).join(''),
          )
          .join('') +
        ci(50, 34, 12, G(0.62, 0.1, 65)) +
        ci(
          50,
          34,
          10.5,
          'none',
          `stroke="${G(0.48, 0.09, 55)}" stroke-width="1.6" stroke-dasharray="1 1.4"`,
        ),
      fern: () =>
        [-164, -132, -100, -76, -46, -16]
          .map((a, i) =>
            at(
              50,
              66,
              a,
              p(FROND, i % 2 ? green : greenL, `transform="scale(${i % 5 ? 1.1 : 0.9})"`),
            ),
          )
          .join(''),
      lavender: () =>
        p(leafD(50, 68, 22, 4, -140).d, G(0.66, 0.05, 150)) +
        p(leafD(50, 68, 22, 4, -40).d, G(0.62, 0.05, 150)) +
        (
          [
            [30, 26],
            [40, 18],
            [52, 14],
            [62, 20],
            [71, 28],
          ] as const
        )
          .map(([x, y]) => {
            let q = stem(`M50 68L${x} ${y}`, G(0.6, 0.06, 150), 1.2)
            for (let i = 0; i < 6; i++) {
              const cx = x + (50 - x) * i * 0.07
              const cy = y + (68 - y) * i * 0.07
              q +=
                ell(cx - 1.3, cy, 1.9, 2.4, G(0.6, 0.14, 300)) +
                ell(cx + 1.3, cy + 1, 1.9, 2.4, G(0.7, 0.12, 305))
            }
            return q
          })
          .join(''),
      pumpkin: () => {
        const c = g.pick([
          [0.72, 0.15, 55],
          [0.82, 0.14, 85],
          [0.9, 0.03, 95],
          [0.64, 0.1, 140],
        ] as const)
        const P = (k: number) => G(c[0] - k, c[1], c[2] - k * 40)
        return (
          stem('M50 46Q50 38 54 34', G(0.45, 0.08, 110), 4) +
          stem('M52 42Q62 34 66 40T74 38', green, 1.2) +
          ell(50, 66, 28, 21, P(0.08)) +
          ell(37, 66, 13, 20, P(0.04)) +
          ell(63, 66, 13, 20, P(0.04)) +
          ell(50, 66, 13, 21, P(0))
        )
      },
    }
    const FY = FACE_Y[object]
    const FX = 50
    const sp = 6
    const shut = (x: number) => `M${x - 3} ${FY}Q${x} ${FY + 2.4} ${x + 3} ${FY}`
    const dot = (x: number) => ci(x, FY, 2.2, ink) + ci(x + 0.7, FY - 0.7, 0.7, '#fff')
    const arc = (x: number) => `M${x - 3} ${FY + 1}Q${x} ${FY - 2.6} ${x + 3} ${FY + 1}`
    const both = (f: (x: number) => string) => f(FX - sp) + f(FX + sp)
    const EYES: Record<BotanicalEyes, () => string> = {
      shut: () => ln(both(shut), ink, 1.4),
      soft: () => both(dot),
      wink: () => dot(FX - sp) + ln(shut(FX + sp), ink, 1.4),
      happy: () => ln(both(arc), ink, 1.4),
      sleepy: () =>
        both((x) => p(`M${x - 2.4} ${FY}A2.4 2.4 0 0 0 ${x + 2.4} ${FY}Z`, ink)) +
        ln(
          both((x) => `M${x - 3} ${FY}H${x + 3}`),
          ink,
          1.2,
        ),
      shine: () =>
        both(
          (x) =>
            ell(x, FY, 2.4, 2.9, ink) +
            ci(x + 0.8, FY - 1, 0.9, '#fff') +
            ci(x - 0.7, FY + 1, 0.45, '#fff'),
        ),
      look: () =>
        both(
          (x) =>
            ci(x, FY, 2.6, '#fff', `stroke="${ink}" stroke-width=".6"`) + ci(x + 1, FY, 1.4, ink),
        ),
      wide: () =>
        both(
          (x) =>
            ci(x, FY, 3, '#fff', `stroke="${ink}" stroke-width=".6"`) +
            ci(x, FY + 0.3, 1.6, ink) +
            ci(x + 0.5, FY - 0.3, 0.5, '#fff'),
        ),
      heart: () =>
        both((x) =>
          p(
            `M${x} ${FY + 2.6}C${x - 4} ${FY} ${x - 3} ${FY - 3.2} ${x} ${FY - 1.4}C${x + 3} ${FY - 3.2} ${x + 4} ${FY} ${x} ${FY + 2.6}Z`,
            '#e0566b',
          ),
        ),
      star: () =>
        both((x) =>
          p(
            `M${x} ${FY - 3}L${x + 0.9} ${FY - 0.9}L${x + 3} ${FY}L${x + 0.9} ${FY + 0.9}L${x} ${FY + 3}L${x - 0.9} ${FY + 0.9}L${x - 3} ${FY}L${x - 0.9} ${FY - 0.9}Z`,
            ink,
          ),
        ),
    }
    let face = EYES[eyes]()
    face +=
      {
        calm: ln(`M${FX - 3} ${FY + 7}H${FX + 3}`, ink, 1.2),
        smile: ln(`M${FX - 4} ${FY + 6}Q${FX} ${FY + 9.4} ${FX + 4} ${FY + 6}`, ink, 1.3),
        open: p(`M${FX - 3.6} ${FY + 6}Q${FX} ${FY + 11} ${FX + 3.6} ${FY + 6}Z`, '#3a2322'),
        tiny: ln(`M${FX - 1.6} ${FY + 6.6}Q${FX} ${FY + 8} ${FX + 1.6} ${FY + 6.6}`, ink, 1.2),
        o: ell(FX, FY + 7.4, 1.6, 1.9, '#3a2322'),
        grin:
          p(
            `M${FX - 4.4} ${FY + 5.6}H${FX + 4.4}Q${FX + 4} ${FY + 10.6} ${FX} ${FY + 10.6}Q${FX - 4} ${FY + 10.6} ${FX - 4.4} ${FY + 5.6}Z`,
            '#3a2322',
          ) + p(`M${FX - 3.6} ${FY + 5.6}H${FX + 3.6}V${FY + 7}H${FX - 3.6}Z`, '#fff'),
        tongue:
          ln(`M${FX - 4} ${FY + 6}Q${FX} ${FY + 9} ${FX + 4} ${FY + 6}`, ink, 1.3) +
          p(`M${FX - 0.6} ${FY + 7.6}h3.2v1.6a1.6 1.6 0 0 1-3.2 0Z`, '#e8737f'),
        smirk: ln(`M${FX - 3.4} ${FY + 7.4}Q${FX + 1} ${FY + 8.6} ${FX + 4} ${FY + 5.8}`, ink, 1.3),
        wobble: ln(`M${FX - 4} ${FY + 7}q1 -1.4 2 0t2 0t2 0t2 0`, ink, 1.2),
      }[mouth] +
      ell(FX - sp - 5, FY + 5, 3, 1.8, pinkC, 'opacity=".7"') +
      ell(FX + sp + 5, FY + 5, 3, 1.8, pinkC, 'opacity=".7"')
    const low =
      tiny(18, 90, 5, pinkC, lch(0.6, 0.14, 20)) +
      tiny(84, 86, 4.6, lch(0.86, 0.14, 90), lch(0.6, 0.12, 60))
    const potS = potted
      ? p('M34 71H66L62 96H38Z', PC) +
        p(rr(32, 64, 36, 7, 2.5), PL) +
        {
          terracotta: ln('M35 72.5H65', G(0.5, 0.1, 40), 1.2, 'opacity=".5"'),
          glaze:
            p(
              'M34 71H66L65.4 75Q63 80 60 75Q57 82 53 75Q50 79 47 75Q43 81 40 75Q38 79 35 75Z',
              PL,
            ) + ln('M37.6 79L39.6 92', '#fff', 1.6, 'opacity=".35"'),
          stripes: p('M34.3 73H65.7L65.3 75.5H34.7ZM36.2 87H63.8L63.2 91H36.8Z', W2),
          dots: (
            [
              [38, 75],
              [62, 75],
              [40, 89],
              [50, 91],
              [60, 89],
            ] as const
          )
            .map(([x, y]) => ci(x, y, 1.6, W2))
            .join(''),
        }[pot]
      : ''
    const shape = shapeOf(opts.shape, 'circle')
    const art =
      leaves +
      `<g transform="matrix(1.3 0 0 1.3 -15 ${potted ? -18 : -24})">` +
      BODY[object]() +
      potS +
      face +
      '</g>' +
      low
    return framed(
      id,
      shape,
      ground,
      [],
      opts.palette === 'earth' ? unswap(art) : art,
      { object, eyes, mouth, backdrop, ...(potted ? { pot } : {}) },
      undefined,
      'circle',
    )
  },
}
