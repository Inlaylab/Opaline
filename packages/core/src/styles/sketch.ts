import type { Style } from '../create.ts'
import { col, family, type FamilyOptions } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { look, LOOKS, lineFor } from '../parts/skin.ts'

const PARTS = {
  hair: [
    'scribble',
    'bob',
    'long',
    'bun',
    'curls',
    'crop',
    'side',
    'waves',
    'pony',
    'fringe',
    'bald',
    'quiff',
    'plaits',
    'cloud',
    'spikes',
    'bucket',
  ],
  eyes: ['dots', 'rings', 'closed', 'happy', 'side', 'lash', 'wink', 'big'],
  mouth: ['curve', 'grin', 'small', 'open', 'wonky', 'lips', 'smirk', 'tongue', 'hum'],
  nose: ['ell', 'you', 'button', 'long', 'hook'],
  beard: ['none', 'stubble', 'scribble', 'moustache', 'chin'],
  extra: ['none', 'glasses', 'pencil', 'freckles', 'earring', 'muffler', 'heart'],
  backdrop: ['plain', 'grid', 'lines', 'dots', 'guides', 'tape'],
  outfit: [
    'stripes',
    'collar',
    'plain',
    'hatch',
    'dots',
    'zip',
    'turtle',
    'dungarees',
    'vee',
    'pocket',
  ],
} as const
const SHORT = ['scribble', 'bald', 'crop', 'side', 'quiff', 'curls', 'spikes', 'bucket']
const HEAD = 'M30 42C29 28 38 20 50 20C63 20 71 29 70 43C70 60 62 74 50 74C38 74 31 60 30 42Z'

export type SketchOptions = FamilyOptions<typeof PARTS & typeof LOOKS>

/** Sketch: a page from a sketchbook, with loose pencil, a wash of colour that misses, and working lines. */
export const sketch: Style<SketchOptions> = /* @__PURE__ */ family({
  name: 'sketch',
  parts: PARTS,
  more: LOOKS,
  rare: { beard: 0.4, extra: 0.65 },
  palettes: PRESETS.people,
  draw({ rng, g, p, opts, h, m, o, tone: depth, deep, inside }) {
    const { skin, tone, hair, grey, keep, picks } = look(rng, g, opts, h, o, 0.3)
    if (!PARTS.beard.includes(opts.beard!) && (grey || !SHORT.includes(p.hair))) p.beard = 'none'
    const tilt = g.int(-5, 5)
    const H = col(hair)
    // Pale and mid tones are cartridge paper and graphite; deep is dark paper and chalk.
    const paper = {
      pale: lch(0.97, 0.018, 88),
      mid: lch(0.89, 0.05, 78),
      deep: lch(0.33, 0.05, h),
    }[depth]
    const lead = deep ? '#fbf4e4' : lch(0.27, 0.04, h)
    const faint = deep ? lch(0.55, 0.05, h) : lch(0.78, 0.07, 235)
    const face = lineFor(skin, '#2a1d1a')
    // Every line is drawn twice, the second time a little off, the way a hand goes over it.
    const pen = (d: string, w = 2, k = lead) =>
      ln(d, k, w) + ln(d, k, w * 0.45, 'transform="rotate(1.6 50 50) translate(.9 -1)"')
    const wash = (d: string, k: string) => path(d, k, 'transform="translate(2.6 1.8)"')
    const sheet = path('M-4 -4H104V104H-4Z', paper)
    const page = {
      plain: '',
      grid: ln(
        'M0 12H100M0 24H100M0 36H100M0 48H100M0 60H100M0 72H100M0 84H100M12 0V100M24 0V100M36 0V100M48 0V100M60 0V100M72 0V100M84 0V100',
        faint,
        0.9,
        'stroke-opacity=".6"',
      ),
      lines:
        ln(
          'M0 16H100M0 28H100M0 40H100M0 52H100M0 64H100M0 76H100M0 88H100',
          faint,
          1.1,
          'stroke-opacity=".7"',
        ) + ln('M15 0V100', lch(0.68, 0.14, 20), 1.1, 'stroke-opacity=".8"'),
      dots: ln(
        [10, 20, 30, 40, 50, 60, 70, 80, 90].map((y) => `M5 ${y}H100`).join(''),
        faint,
        1.7,
        'stroke-dasharray="0 10"',
      ),
      guides:
        `<circle cx="50" cy="46" r="38" fill="none" stroke="${faint}" stroke-width="1.2"/>` +
        ln('M50 0V100M4 46H96M14 64H86', faint, 1.2, 'stroke-dasharray="5 3"'),
      tape: '',
    }[p.backdrop]
    const blot = path(
      'M14 50C8 26 30 8 54 10C80 12 94 30 90 54C88 78 70 88 48 86C26 86 18 70 14 50Z',
      lch(deep ? 0.5 : 0.84, 0.11, h),
      'transform="rotate(-8 50 50)"',
    )
    const shirt = 'M50 75C70 76 84 84 88 106H12C16 84 30 76 50 75Z'
    const K = lch(deep ? 0.72 : 0.68, 0.14, m)
    const on = lch(0.24, 0.05, h)
    const fit = {
      stripes: ln('M10 86Q50 80 90 86M10 94Q50 88 90 94M10 102Q50 96 90 102', on, 1.8),
      collar:
        path('M38 76L50 90L62 76L68 82L54 96H46L32 82Z', '#fffaf0') +
        pen('M38 76L50 90L62 76M32 82L44 96M68 82L56 96', 1.6, on),
      plain: pen('M40 79Q50 88 60 79', 1.7, on),
      hatch: ln(
        Array.from({ length: 13 }, (_, i) => `M${8 + i * 7} 108L${20 + i * 7} 78`).join(''),
        on,
        1.2,
      ),
      dots: ln('M18 90H90M14 99H90', on, 3.4, 'stroke-dasharray="0 9"'),
      zip: pen('M50 82V106M40 78L50 85L60 78', 1.7, on),
      turtle:
        path('M39 72H61V82Q50 87 39 82Z', K) +
        pen('M39 73V82Q50 87 61 82V73M44 75V82M50 76V84M56 75V82', 1.5, on),
      dungarees:
        path('M34 84H66V106H34Z', lch(0.5, 0.12, 250)) +
        pen('M34 84H66V106M34 84V106M36 84L30 76M64 84L70 76', 1.7, on),
      vee: pen('M38 78L50 94L62 78', 2, on) + ln('M41 79L50 90L59 79', '#fffaf0', 2),
      pocket: pen('M58 90H70V100L64 103L58 100ZM40 79Q50 87 60 79', 1.6, on),
    }[p.outfit]
    // Hair: [wash, pencil] — the wash stays loose and the pencil gives the strands.
    const CAP =
      'M28 46C22 26 34 11 51 11C69 11 79 26 72 47C70 38 66 33 61 31C50 35 38 34 32 32C30 36 29 41 28 46Z'
    const capLines =
      'M28 46C22 26 34 11 51 11C69 11 79 26 72 47M33 32C37 22 43 16 50 15M40 33C43 25 48 20 55 18M49 33C52 27 57 23 64 23'
    const PART = 'M27 52C21 26 33 11 50 11C67 11 79 26 73 52C70 42 62 36 50 21C40 36 30 42 27 52Z'
    const partLines =
      'M50 12C34 20 27 36 27 52M50 12C66 20 73 36 73 52M50 21C42 33 33 39 29 46M50 21C58 33 67 39 71 46'
    const zig = (x0: number, x1: number, y0: number, y1: number, n: number) =>
      Array.from(
        { length: n },
        (_, i) =>
          `${i ? 'L' : 'M'}${(x0 + ((x1 - x0) * i) / (n - 1)).toFixed(1)} ${i % 2 ? y1 : y0}`,
      ).join('')
    const loops = (q: number[][]) =>
      q.map(([x, y, r]) => `M${x! - r!} ${y}a${r} ${r} 0 1 1 ${r} ${r}`).join('')
    const puffs = (q: number[][]) => q.map(([x, y, r]) => ci(x!, y!, r!, H)).join('')
    const C = [
      [28, 38, 8],
      [28, 25, 8],
      [38, 15, 8],
      [51, 12, 8],
      [64, 17, 8],
      [72, 28, 8],
      [72, 41, 7],
    ]
    const BIG = [
      [24, 40, 12],
      [24, 24, 12],
      [37, 12, 13],
      [54, 9, 13],
      [70, 17, 13],
      [77, 32, 12],
      [74, 46, 9],
    ]
    const [back, front]: [string, string] = (
      {
        scribble: () => [
          '',
          wash('M27 44C22 28 32 10 50 10C70 10 80 28 73 44C66 32 36 30 27 44Z', H) +
            pen(zig(28, 73, 36, 9, 21), 1.7),
        ],
        bob: () => [
          wash('M50 10C76 10 80 32 78 64H22C20 32 24 10 50 10Z', H) +
            pen('M24 62C20 32 24 10 50 10C76 10 80 32 76 62M28 62V46M72 62V46', 1.9),
          wash(CAP, H) + pen(capLines),
        ],
        long: () => [
          wash('M50 10C78 10 82 40 82 92H18C18 40 22 10 50 10Z', H) +
            pen('M20 92C18 40 22 10 50 10C78 10 82 40 80 92M25 90V50M75 90V50', 1.9),
          wash(PART, H) + pen(partLines),
        ],
        bun: () => [
          wash('M50 -2C62 -2 62 15 50 15C38 15 38 -2 50 -2Z', H) +
            pen('M50 -1C61 -1 61 14 50 14C39 14 40 0 51 1C58 2 57 10 50 10', 1.8),
          wash(CAP, H) + pen(capLines),
        ],
        curls: () => [
          puffs(C),
          pen(loops(C), 1.8) +
            pen(
              loops([
                [38, 28, 5],
                [50, 25, 5],
                [62, 28, 5],
              ]),
              1.5,
            ),
        ],
        crop: () => [
          '',
          wash('M29 40C26 22 36 13 50 13C65 13 74 22 71 40L66 30C56 27 44 27 34 30Z', H) +
            ln(zig(31, 69, 30, 16, 17), lead, 1.3),
        ],
        side: () => [
          '',
          wash(
            'M28 46C21 24 36 9 54 11C72 12 80 30 72 47C72 38 69 33 65 30C54 34 42 30 39 21C37 31 31 38 28 46Z',
            H,
          ) +
            pen(
              'M28 46C21 24 36 9 54 11C72 12 80 30 72 47M39 21C44 30 54 34 65 30M44 17C50 24 60 27 69 26',
              1.9,
            ),
        ],
        waves: () => [
          wash(
            'M50 10C76 10 80 30 78 44C86 54 78 64 84 74C88 84 80 90 82 98H18C20 90 12 84 16 74C22 64 14 54 22 44C20 30 24 10 50 10Z',
            H,
          ) +
            pen(
              'M22 44C14 54 22 64 16 74C12 84 20 90 18 98M78 44C86 54 78 64 84 74C88 84 80 90 82 98M27 56C22 66 28 74 24 86M73 56C78 66 72 74 76 86',
              1.8,
            ),
          wash(PART, H) + pen(partLines),
        ],
        pony: () => [
          wash('M68 16C90 8 94 34 86 50C84 60 90 66 82 76C74 68 78 56 78 44Z', H) +
            pen('M68 16C90 8 94 34 86 50C84 60 90 66 82 76M74 22C86 24 82 44 82 62', 1.9),
          wash(CAP, H) + pen(capLines),
        ],
        fringe: () => [
          wash('M50 10C74 10 78 30 76 56H24C22 30 26 10 50 10Z', H) +
            pen('M26 56C20 30 26 10 50 10C74 10 80 30 74 56', 1.9),
          wash('M27 42C23 24 34 11 50 11C66 11 77 24 73 42L69 37H31Z', H) +
            pen('M31 37V24M37 37V19M43 37V16M50 37V15M57 37V16M63 37V19M69 37V24M30 37H70', 1.5),
        ],
        bald: () => ['', pen('M40 25Q44 22 48 22', 1.4)],
        quiff: () => [
          '',
          wash(
            'M29 42C25 30 28 24 33 22C30 4 62 -1 74 12C71 15 71 18 73 24C76 30 75 36 72 42L66 31C54 34 42 31 35 27C31 32 30 37 29 42Z',
            H,
          ) +
            pen(
              'M33 22C30 4 62 -1 74 12M38 23C38 12 54 7 68 11M45 27C46 18 58 14 70 17M29 42C25 30 28 24 33 22M73 24C76 30 75 36 72 42',
              1.8,
            ),
        ],
        plaits: () => [
          two([0, 1, 2, 3].map((i) => ell(25 - i, 62 + i * 9, 6 - i * 0.5, 5.6, H)).join('')) +
            pen(
              'M19 60Q25 66 31 60M18 69Q24 75 30 69M17 78Q23 84 29 78M69 60Q75 66 81 60M70 69Q76 75 82 69M71 78Q77 84 83 78',
              1.7,
            ),
          wash(PART, H) + pen(partLines),
        ],
        cloud: () => [
          puffs(BIG) + pen(loops(BIG), 1.8),
          wash('M30 40C29 26 38 19 50 19C62 19 71 26 70 40C62 29 38 29 30 40Z', H),
        ],
        spikes: () => [
          '',
          wash(
            'M28 44L22 28L32 28L28 13L41 20L46 5L54 18L66 8L66 22L78 20L72 32L74 44L66 32H34Z',
            H,
          ) + pen('M28 44L22 28L32 28L28 13L41 20L46 5L54 18L66 8L66 22L78 20L72 32L74 44', 1.8),
        ],
        bucket: () => [
          wash('M27 40H73V58H27Z', H),
          path('M32 30L36 10H64L68 30Z', K) +
            path('M32 28H68L80 41Q50 32 20 41Z', lch(0.58, 0.14, m)) +
            pen('M32 30L36 10H64L68 30M32 28H68L80 41Q50 32 20 41Z', 1.8, deep ? lead : on),
        ],
      } satisfies Record<(typeof PARTS.hair)[number], () => [string, string]>
    )[p.hair]()
    const shade = inside(
      HEAD,
      ln(
        Array.from({ length: 9 }, (_, i) => `M${58 + i * 3} 76L${70 + i * 3} 22`).join(''),
        face,
        1,
        'stroke-opacity=".35"',
      ),
    )
    const ring = (x: number, r: number) =>
      `M${x - r} 46a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0`
    const eyes = {
      dots: ci(41, 46, 3, face) + ci(59, 46, 3, face),
      rings:
        pen(ring(41, 5.4) + ring(59, 5.4), 1.7, face) +
        ci(42, 46.6, 2.4, face) +
        ci(60, 46.6, 2.4, face),
      closed: pen('M35 46Q41 51 46 46M54 46Q59 51 65 46', 1.9, face),
      happy: pen('M35 48Q41 40 46 48M54 48Q59 40 65 48', 2, face),
      side:
        pen('M34 46Q41 39 47 46Q41 51 34 46M53 46Q59 39 66 46Q59 51 53 46', 1.6, face) +
        ci(43.6, 45.4, 2.8, face) +
        ci(62, 45.4, 2.8, face),
      lash:
        ci(41, 47, 2.8, face) +
        ci(59, 47, 2.8, face) +
        pen(
          'M35 45Q41 39 47 45M53 45Q59 39 65 45M35 44L32 42M37 41.6L35 38.6M65 44L68 42M63 41.6L65 38.6',
          1.5,
          face,
        ),
      wink: ci(41, 46, 3.2, face) + pen('M54 47Q59 41 65 47', 2, face),
      big:
        ci(40, 46, 7, '#fffaf0') +
        ci(60, 46, 7, '#fffaf0') +
        pen(ring(40, 7) + ring(60, 7), 1.6, '#2a1d1a') +
        ci(41, 46.4, 3, '#2a1d1a') +
        ci(61, 46.4, 3, '#2a1d1a'),
    }[p.eyes]
    const brows =
      p.eyes === 'lash' ? '' : pen('M35 36.6Q40 33 46 35.6M54 35.6Q60 33 65 36.6', 1.5, face)
    const nose = {
      ell: 'M50 45L47 56H52',
      you: 'M47 55Q50 59 53 55',
      button: 'M48 54a2.4 2.4 0 1 1 4 2',
      long: 'M51 42C50 50 46 56 48 58H53',
      hook: 'M49 44C54 50 55 55 51 57H48',
    }[p.nose]
    const mouth = {
      curve: pen('M42 63Q50 69 58 63', 1.9, face),
      grin:
        path('M41 61.6Q50 64 59 61.6Q57 70 50 70Q43 70 41 61.6Z', '#fffaf0') +
        pen('M41 61.6Q50 64 59 61.6Q57 70 50 70Q43 70 41 61.6', 1.6, '#2a1d1a'),
      small: pen('M47 64Q50 66 53 64', 1.9, face),
      open: ell(50, 65, 4, 4.6, '#5b1a22') + pen('M46 65a4 4.6 0 1 1 4 4.6', 1.3, face),
      wonky: pen('M42 65Q46 61 50 65T58 64', 1.9, face),
      lips:
        path(
          'M42 64Q46 60.6 50 62.4Q54 60.6 58 64Q50 70.6 42 64Z',
          lch(0.62, 0.17, 18),
          'transform="translate(1 .8)"',
        ) + pen('M42 64Q46 60.6 50 62.4Q54 60.6 58 64Q50 70.6 42 64M43 64H57', 1.2, face),
      smirk: pen('M43 65Q52 67 58 61.6', 1.9, face),
      tongue:
        pen('M42 62.6Q50 67 58 62.6', 1.9, face) +
        path('M49 65H55.6V69C55.6 72.6 49 72.6 49 69Z', lch(0.68, 0.17, 15)),
      hum: pen('M44 64H56', 1.9, face),
    }[p.mouth]
    const B = lch(Math.min(hair[0], skin[0] - 0.2), hair[1], hair[2])
    const beard = {
      none: '',
      stubble: inside(
        HEAD,
        ln('M32 60H70M35 64H42M58 64H68M36 69H66M40 73H60', B, 1.3, 'stroke-dasharray="0 3.4"'),
      ),
      // A soft block of hair along the jaw with pencil strokes over it, open round the mouth.
      scribble:
        inside(
          HEAD,
          path('M28 50Q33 60 41 58Q50 55 59 58Q67 60 72 50V90H28Z', B) +
            ln(
              'M33 58L35 64M37 62L39 68M42 70L44 75M48 72L49 77M54 72L53 77M59 69L57 75M63 62L61 68M67 58L65 64',
              lch(Math.min(hair[0], skin[0] - 0.2) + 0.12, hair[1], hair[2]),
              1.5,
            ),
        ) + ell(50, 65, 10.4, 5.6, tone.b),
      moustache:
        path('M50 59Q44 57 38 62Q45 64 50 61Q55 64 62 62Q56 57 50 59Z', B) +
        pen('M38 62Q44 57 50 60Q56 57 62 62', 1.1, B),
      chin: pen('M46 70L48 79L50 71L52 79L54 70', 2, B),
    }[p.beard]
    const spot = lch(0.66, 0.18, o)
    const extra = {
      none: '',
      glasses: pen(
        ring(40, 8.4) + ring(60, 8.4) + 'M48.4 45Q50 43.6 51.6 45M31.6 45L29 43M68.4 45L71 43',
        1.9,
        face,
      ),
      pencil: `<g transform="rotate(38 76 40)">${path('M66 37H88V43H66Z', lch(0.84, 0.15, 88))}${path('M88 37H92V43H88Z', spot)}${path('M66 37L58 40L66 43Z', '#f2d6ab')}${path('M60.6 39L58 40L60.6 41Z', '#2a1d1a')}</g>`,
      freckles: ln('M36 54H43M57 54H65M38 57H42M59 57H64', face, 1.5, 'stroke-dasharray="0 3.2"'),
      earring: pen('M70 56a3 4 0 1 1 -.1 0', 1.7, lch(0.8, 0.14, 85)),
      muffler:
        path('M34 74Q50 84 66 74L68 83Q50 93 32 83Z', spot) +
        path('M58 85L67 82L70 100H60Z', spot) +
        pen('M34 74Q50 84 66 74L68 83Q50 93 32 83ZM58 86L60 100M67 83L70 99', 1.5, on),
      heart: pen('M81 33C72 26 74 18 81 23C88 18 90 26 81 33', 1.9, spot),
    }[p.extra]
    const tape =
      p.backdrop === 'tape'
        ? path(
            'M34 -2H66V8H34Z',
            lch(0.9, 0.09, 95),
            'transform="rotate(-4 50 4)" fill-opacity=".9"',
          ) + path('M-6 78L16 92L10 102L-10 88Z', lch(0.9, 0.09, 95), 'fill-opacity=".9"')
        : ''
    return {
      body:
        sheet +
        page +
        blot +
        `<g transform="rotate(${tilt} 50 90)">${back}${wash('M43 66H57V82H43Z', tone.s)}${wash(shirt, K)}${inside(shirt, fit)}${pen('M14 104C18 86 30 77 43 76M86 104C82 86 70 77 57 76', 2)}${wash(HEAD, tone.b)}${wash('M30 46C24 44 24 54 31 54ZM70 46C76 44 76 54 69 54Z', tone.b)}${shade}${pen(HEAD, 1.9)}${pen('M30 46C25 44 25 54 31 54M70 46C75 44 75 54 69 54', 1.6)}${beard}${pen(nose, 1.6, face)}${mouth}${eyes}${brows}${front}${extra}</g>` +
        tape,
      picks,
      keep,
    }
  },
})
