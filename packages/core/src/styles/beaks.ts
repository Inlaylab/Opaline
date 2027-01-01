import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

/** Head colour, bib colour, beak colour and the beak's second colour. */
type Bird = readonly [Lch, Lch, Lch, Lch]
const BIRDS = {
  toucan: [
    [0.27, 0.03, 280],
    [0.98, 0.02, 95],
    [0.8, 0.17, 72],
    [0.58, 0.2, 30],
  ],
  puffin: [
    [0.27, 0.02, 270],
    [0.98, 0.008, 90],
    [0.66, 0.2, 38],
    [0.84, 0.14, 90],
  ],
  pelican: [
    [0.92, 0.04, 30],
    [0.99, 0.006, 85],
    [0.84, 0.14, 82],
    [0.77, 0.14, 48],
  ],
  flamingo: [
    [0.78, 0.13, 10],
    [0.86, 0.09, 15],
    [0.95, 0.03, 60],
    [0.25, 0.02, 20],
  ],
  kingfisher: [
    [0.6, 0.15, 240],
    [0.75, 0.16, 58],
    [0.3, 0.03, 260],
    [0.5, 0.06, 240],
  ],
  hornbill: [
    [0.3, 0.03, 60],
    [0.96, 0.03, 90],
    [0.86, 0.14, 88],
    [0.68, 0.19, 45],
  ],
  duck: [
    [0.5, 0.12, 155],
    [0.98, 0.01, 90],
    [0.83, 0.15, 88],
    [0.7, 0.15, 65],
  ],
  hummingbird: [
    [0.66, 0.15, 160],
    [0.62, 0.21, 10],
    [0.28, 0.02, 280],
    [0.4, 0.03, 280],
  ],
  heron: [
    [0.78, 0.035, 245],
    [0.97, 0.01, 245],
    [0.82, 0.13, 80],
    [0.66, 0.1, 70],
  ],
  spoonbill: [
    [0.93, 0.04, 10],
    [0.84, 0.1, 10],
    [0.68, 0.04, 200],
    [0.5, 0.04, 210],
  ],
  macaw: [
    [0.58, 0.21, 27],
    [0.85, 0.16, 92],
    [0.95, 0.02, 85],
    [0.27, 0.02, 30],
  ],
  crow: [
    [0.3, 0.03, 275],
    [0.42, 0.04, 275],
    [0.24, 0.02, 275],
    [0.42, 0.03, 275],
  ],
} as const satisfies Record<string, Bird>
const PARTS = {
  species: /* @__PURE__ */ Object.keys(BIRDS) as readonly (keyof typeof BIRDS)[],
  eyes: ['bright', 'happy', 'sleepy', 'look', 'wide', 'proud', 'lash'],
  plumage: ['natural', 'hue', 'mate', 'snow'],
  crest: ['own', 'curl', 'fan', 'tuft', 'sweep', 'none'],
  prop: ['none', 'berry', 'flower', 'letter', 'fish', 'twig', 'note'],
  wear: ['none', 'muffler', 'bow', 'medal', 'cap', 'beads'],
} as const
const NECK =
  'M6 108C6 84 14 74 18 60C10 50 10 26 30 18C52 10 70 24 68 46C67 62 56 68 52 76C52 88 62 96 64 108Z'

export type BeaksOptions = FamilyOptions<typeof PARTS>

/** Beaks: birds side-on, because the beak is the best bit. One eye, and often something to carry. */
export const beaks: Style<BeaksOptions> = /* @__PURE__ */ family({
  name: 'beaks',
  parts: PARTS,
  rare: { plumage: 0.35, crest: 0.45, prop: 0.55, wear: 0.45 },
  palettes: PRESETS.characters,
  draw({ p, h, m, o, deep, form }) {
    const s = p.species
    const [c0, bib, beak, tip] = BIRDS[s] as Bird
    const c: Lch = {
      natural: c0,
      hue: [Math.min(0.8, Math.max(0.5, c0[0])), 0.15, h],
      mate: [0.74, 0.14, o],
      snow: [0.97, 0.012, 85],
    }[p.plumage] as Lch
    const T = col(tip)
    const B = col(bib)
    const second = col([c[0] > 0.5 ? c[0] - 0.13 : c[0] + 0.14, c[1], c[2]])
    const mouthLine = (d: string) =>
      ln(d, lch(beak[0] > 0.5 ? beak[0] - 0.24 : beak[0] + 0.22, beak[1] * 0.7, beak[2]), 1.9)
    const low = (d: string) => path(d, lch(beak[0] - 0.1, beak[1], beak[2] - 8))
    // [beak art, where a carried thing hangs]. Each joins the head near x 62, y 44.
    const [bill, at]: [string, [number, number]] = (
      {
        toucan: () => [
          low('M60 52C74 56 90 60 98 70C86 70 70 66 58 62Z') +
            form(
              'M58 32C84 18 108 40 100 72C94 60 78 56 56 56Z',
              beak,
              path('M84 20H110V80H92C98 58 94 40 80 30Z', T),
            ) +
            mouthLine('M60 55C78 54 92 60 98 70'),
          [92, 68],
        ],
        puffin: () => [
          form(
            'M58 28C80 26 94 42 96 54C90 66 74 72 58 66Z',
            beak,
            path('M50 24H66C72 38 72 56 66 70H50Z', lch(0.42, 0.06, 250)) +
              ln('M68 28C74 42 74 54 69 68', T, 4),
          ) + mouthLine('M60 50Q78 50 95 54'),
          [84, 60],
        ],
        pelican: () => [
          form('M56 46C62 84 84 82 100 50Z', tip) +
            form('M56 36C74 34 92 40 104 48L100 54C84 52 70 54 56 54Z', beak),
          [88, 60],
        ],
        flamingo: () => [
          form(
            'M58 34C76 34 88 44 88 58C88 68 82 76 74 78C76 68 70 60 56 58Z',
            beak,
            path('M96 50H76C78 62 76 70 70 82H100Z', T),
          ) + mouthLine('M60 48C70 48 78 54 80 62'),
          [78, 72],
        ],
        kingfisher: () => [
          low('M60 49L102 50L58 60Z') + form('M58 36L104 48L58 51Z', beak) + mouthLine('M60 50H98'),
          [90, 50],
        ],
        hornbill: () => [
          low('M58 52C76 54 90 62 96 76C82 72 70 66 56 62Z') +
            form('M58 34C80 30 100 46 98 78C90 62 76 56 56 54Z', beak) +
            form('M50 30C54 12 78 10 88 24C80 24 70 28 62 36Z', tip),
          [90, 70],
        ],
        duck: () => [
          low('M58 54C72 56 84 60 92 60C90 68 70 68 58 62Z') +
            form('M58 38C70 38 78 48 94 48C100 50 100 58 92 60C78 60 68 58 56 56Z', beak) +
            ci(70, 46, 1.6, T) +
            mouthLine('M60 56C72 58 84 60 94 58'),
          [88, 60],
        ],
        hummingbird: () => [
          form('M58 42C76 38 92 34 108 24L109 27C94 40 78 48 58 50Z', beak),
          [90, 38],
        ],
        heron: () => [
          low('M58 48L106 54L58 57Z') + form('M58 38C76 40 92 46 108 54L58 50Z', beak),
          [90, 53],
        ],
        spoonbill: () => [
          form(
            'M58 38C70 42 80 46 86 42C98 38 106 48 102 58C98 68 84 66 78 56C72 52 64 54 58 54Z',
            beak,
            ci(95, 52, 6, T),
          ) + mouthLine('M60 47C72 50 80 54 88 54'),
          [90, 62],
        ],
        macaw: () => [
          low('M62 58C72 58 76 64 74 72C66 74 60 68 58 62Z') +
            form(
              'M58 26C82 22 96 46 82 76C80 64 74 58 58 58Z',
              beak,
              path('M84 40H104V84H70C80 66 84 54 80 42Z', T),
            ),
          [76, 72],
        ],
        crow: () => [
          low('M58 50L92 52L58 60Z') +
            form('M58 36C76 34 90 44 98 54C84 52 72 52 58 52Z', beak) +
            mouthLine('M60 52H92'),
          [84, 53],
        ],
      } satisfies Record<(typeof PARTS.species)[number], () => [string, [number, number]]>
    )[s]()
    const art = {
      toucan:
        path('M70 30C50 34 40 50 42 70C44 84 54 92 62 96H90V30Z', B) +
        ell(46, 38, 15, 14, lch(0.78, 0.13, 220)),
      puffin: ell(48, 42, 21, 19, B) + path('M40 76C34 86 36 98 38 108H80V70H56Z', B),
      pelican: path('M30 76C24 88 26 100 26 108H10Z', second),
      flamingo: path('M14 90C26 84 40 86 52 82V108H4Z', B),
      kingfisher:
        path('M36 56C48 50 58 52 70 50V60C60 64 50 66 40 66Z', B) +
        path('M34 76C30 90 36 100 38 108H80V72Z', B) +
        ell(24, 54, 7, 9, '#fffaf0') +
        ln('M22 26H24M32 22H34M42 20H44M18 36H20M28 32H30M40 29H42', lch(0.85, 0.09, 220), 3.4),
      hornbill: path('M28 60C40 58 54 62 58 70V80C44 76 34 80 24 86Z', B),
      duck:
        path('M12 74C26 82 44 82 56 74L57 82C44 90 24 90 10 82Z', B) +
        path('M8 86C26 92 46 92 58 84L70 108H4Z', lch(0.5, 0.08, 45)),
      hummingbird:
        path('M68 54C56 54 40 58 30 68C28 82 44 90 58 84Z', B) +
        ln('M36 70H37M44 66H45M52 62H53M42 76H43M50 72H51', lch(0.82, 0.12, 20), 3),
      heron:
        path('M14 30C26 20 44 18 58 30C44 30 30 34 16 44Z', lch(0.32, 0.04, 260)) +
        path('M42 78C38 90 42 100 44 108H70V74Z', B),
      spoonbill: path('M10 92C26 84 42 88 54 82V108H4Z', B),
      macaw:
        path('M70 30C56 28 46 36 46 48C48 60 58 64 72 62Z', '#fffaf0') +
        ln('M52 54C58 58 64 58 68 56M50 49C56 53 62 53 66 51', lch(0.5, 0.15, 27), 1.3) +
        path('M6 92C22 84 42 88 56 84V94C40 98 22 96 4 102Z', B) +
        path('M4 100C22 94 42 98 60 92V112H0Z', lch(0.58, 0.16, 245)),
      crow: ln('M18 84Q26 78 34 84M28 92Q36 86 44 92M14 98Q22 92 30 98', B, 2.6),
    }[s] as string
    const crestKind =
      p.crest === 'own'
        ? ((
            {
              heron: 'sweep',
              kingfisher: 'tuft',
              macaw: 'none',
              hummingbird: 'none',
              spoonbill: 'none',
              flamingo: 'none',
              pelican: 'sweep',
              hornbill: 'tuft',
              duck: 'curl',
            } as Record<string, string>
          )[s] ?? 'none')
        : p.crest
    const k2 = s === 'heron' && p.plumage === 'natural' ? lch(0.32, 0.04, 260) : second
    const crest =
      {
        curl: ln('M34 20C30 6 46 0 48 10C48 16 40 16 41 11', k2, 4.4),
        fan: [-44, -24, -4, 16]
          .map(
            (a, i) =>
              `<g transform="rotate(${a} 40 34)">${path('M36 22C34 10 38 2 40 0C42 2 46 10 44 22Z', i % 2 ? k2 : col([0.78, 0.15, o]))}</g>`,
          )
          .join(''),
        tuft: path('M20 30L8 16L22 20L18 4L32 16L36 2L46 18Z', k2),
        sweep: path('M44 18C24 8 6 14 -2 30C10 24 20 26 26 32Z', k2),
        none: '',
      }[crestKind as 'curl'] ?? ''

    const X = 46
    const Y = 40
    const ringC =
      s === 'macaw'
        ? ''
        : col(p.plumage === 'snow' || c[0] > 0.85 ? [0.8, 0.12, h] : [0.96, 0.03, 90])
    const ring = ringC ? ci(X, Y, 10, ringC) : ''
    const INK = '#17100f'
    const iris = lch(0.72, 0.16, s === 'crow' ? 85 : o)
    const orb = (r: number, dx = 0) =>
      ci(X, Y, r + 1, '#fffaf0') +
      ci(X + dx, Y, r * 0.82, iris) +
      ci(X + dx, Y, r * 0.54, INK) +
      ci(X + dx - r * 0.24, Y - r * 0.26, r * 0.22, '#ffffff')
    const eyes = {
      bright: () => ring + orb(6.6),
      happy: () => ring + ln(`M${X - 6} ${Y + 2}Q${X} ${Y - 7} ${X + 6} ${Y + 2}`, INK, 3.2),
      sleepy: () => ring + ln(`M${X - 6} ${Y - 1}Q${X} ${Y + 6} ${X + 6} ${Y - 1}`, INK, 3.2),
      look: () => ring + orb(6.6, 2.2),
      wide: () => ci(X, Y, 12.6, ringC || '#fffaf0') + orb(9),
      proud: () =>
        ring + orb(6.8) + path(`M${X - 9} ${Y - 1}A9 9 0 0 1 ${X + 9} ${Y - 1}Z`, second),
      lash: () =>
        ring +
        orb(6.6) +
        ln(
          `M${X - 7} ${Y - 5}L${X - 12} ${Y - 9}M${X - 3} ${Y - 8}L${X - 6} ${Y - 14}M${X + 2} ${Y - 9}L${X + 2} ${Y - 15}`,
          c[0] < 0.5 ? '#fffaf0' : INK,
          2.2,
        ),
    }[p.eyes]()
    const [x, y] = at
    const green = lch(0.62, 0.14, 142)
    const prop = {
      none: '',
      berry:
        ln(`M${x} ${y}V${y + 7}M${x} ${y + 2}L${x - 7} ${y + 9}`, green, 1.9) +
        ci(x, y + 11, 4.8, lch(0.58, 0.21, 20)) +
        ci(x - 9, y + 12, 4.8, lch(0.58, 0.21, 20)) +
        ci(x - 1.6, y + 9.4, 1.3, '#ffffff'),
      flower:
        ln(`M${x - 14} ${y + 4}Q${x - 4} ${y - 2} ${x} ${y + 6}`, green, 2.4) +
        [0, 72, 144, 216, 288]
          .map(
            (a) =>
              `<g transform="rotate(${a} ${x} ${y + 11})">${ell(x, y + 5.6, 3.4, 4.8, lch(0.95, 0.04, o))}</g>`,
          )
          .join('') +
        ci(x, y + 11, 3, lch(0.83, 0.16, 85)),
      letter:
        path(`M${x - 11} ${y + 1}h19v13h-19Z`, '#fffaf0') +
        ln(`M${x - 11} ${y + 1}l9.5 7l9.5 -7`, lch(0.66, 0.08, h), 1.8) +
        ci(x - 1.5, y + 8, 2.4, lch(0.6, 0.2, 22)),
      fish:
        path(
          `M${x - 9} ${y + 6}C${x - 4} ${y - 1} ${x + 4} ${y - 1} ${x + 8} ${y + 6}L${x + 13} ${y + 1}V${y + 11}L${x + 8} ${y + 6}C${x + 4} ${y + 13} ${x - 4} ${y + 13} ${x - 9} ${y + 6}Z`,
          lch(0.72, 0.1, 225),
        ) + ci(x - 4, y + 5, 1.3, INK),
      twig:
        ln(`M${x - 16} ${y + 1}L${x + 12} ${y + 6}`, lch(0.48, 0.07, 55), 2.8) +
        path(
          `M${x + 2} ${y + 4}C${x + 2} ${y - 5} ${x + 9} ${y - 7} ${x + 13} ${y - 5}C${x + 12} ${y + 1} ${x + 8} ${y + 4} ${x + 2} ${y + 4}ZM${x - 6} ${y + 3}C${x - 6} ${y + 10} ${x} ${y + 13} ${x + 4} ${y + 12}C${x + 3} ${y + 7} ${x} ${y + 3} ${x - 6} ${y + 3}Z`,
          green,
        ),
      note:
        ln('M80 30V16L92 13V26', deep ? '#fffaf0' : lch(0.34, 0.08, h), 2.8) +
        ell(77.4, 30, 3.6, 2.8, deep ? '#fffaf0' : lch(0.34, 0.08, h)) +
        ell(89.4, 26.6, 3.6, 2.8, deep ? '#fffaf0' : lch(0.34, 0.08, h)),
    }[p.prop]
    const K = col(deep ? [0.82, 0.13, m] : [0.56, 0.17, m])
    const K2 = col(deep ? [0.72, 0.13, m] : [0.46, 0.16, m])
    const wear = {
      none: '',
      muffler:
        path('M14 68C26 76 42 76 54 68L54 79C42 87 24 87 11 79Z', K) +
        path('M20 82L32 84L28 104H16Z', K2),
      bow: path('M44 78L30 70V88ZM44 78L58 70V88Z', K) + ci(44, 78, 4, K2),
      medal:
        ln('M14 74Q34 92 53 74', K, 4) +
        ci(35, 92, 7.4, lch(0.84, 0.15, 88)) +
        ci(35, 92, 4, lch(0.74, 0.14, 78)),
      cap:
        path('M16 28C18 6 54 2 62 24Q38 20 16 28Z', K) +
        path('M52 20C64 14 76 18 80 24C70 28 62 28 54 26Z', K2),
      beads: [
        [16, 72],
        [23, 77],
        [31, 80],
        [39, 80],
        [47, 77],
        [53, 72],
      ]
        .map(([a, b], i) => ci(a!, b!, 4, i % 2 ? K : '#fffaf0'))
        .join(''),
    }[p.wear]
    return {
      body:
        crest + form(NECK, c, art, 'M-4 -4H14C2 30 20 60 18 108H-4Z') + bill + eyes + prop + wear,
    }
  },
})
