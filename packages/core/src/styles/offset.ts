import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch, lineOn } from '../parts/family.ts'
import { bumps, ci, f1, ln, p as path, smooth, two, type Pt } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { look, LOOKS, lineFor, lipsFor } from '../parts/skin.ts'

const SHORT = ['quiff', 'curls', 'fringe', 'part', 'swirl', 'crop', 'spiky', 'bald'] as const
const PARTS = {
  hair: [
    ...SHORT,
    'long',
    'bob',
    'ponytail',
    'waves',
    'curly',
    'pixie',
    'bun',
    'afro',
    'braids',
    'beanie',
  ],
  eyes: ['print', 'easy', 'dots', 'lids', 'happy', 'wink', 'side', 'wide', 'lash'],
  mouth: ['smile', 'grin', 'smirk', 'calm', 'laugh', 'oh', 'tongue'],
  beard: ['none', 'moustache', 'beard', 'goatee'],
  outfit: ['plain', 'stripes', 'dots', 'collar', 'check', 'muffler', 'zip'],
  print: ['disc', 'stripes', 'split', 'dots', 'waves', 'blocks', 'rays', 'checker', 'hills'],
  extra: ['none', 'glasses', 'square', 'shades', 'hoops', 'cheeks', 'flower', 'pencil'],
} as const

/** The ground prints, in tile units. */
const GROUND = {
  disc: 'M44 32a28 28 0 1 0 56 0a28 28 0 1 0-56 0Z',
  stripes: 'M0 6h100v9H0ZM0 26h100v9H0ZM0 46h100v9H0ZM0 66h100v9H0ZM0 86h100v9H0Z',
  split: 'M0 0H100L0 100Z',
  dots: '',
  waves: '',
  blocks: 'M0 8H50V52H0ZM60 48H100V100H60Z',
  rays: '',
  checker: '',
  hills: 'M-4 62C12 34 30 36 44 58C58 30 84 26 104 56V104H-4Z',
} as const

export type OffsetOptions = FamilyOptions<typeof PARTS & typeof LOOKS>

/** Offset: flat hand-cut colour with the ink drawing printed a little off it, in two spot inks. */
export const offset: Style<OffsetOptions> = /* @__PURE__ */ family({
  name: 'offset',
  parts: PARTS,
  more: LOOKS,
  rare: { beard: 0.4, extra: 0.62 },
  palettes: PRESETS.people,
  draw({ rng, g, p, opts, h, o, deep, tone, inside }) {
    const { skin, tone: sk, hair, grey, keep, picks } = look(rng, g, opts, h, o, 0.4)
    if (
      !PARTS.beard.includes(opts.beard!) &&
      (grey || !(SHORT as readonly string[]).includes(p.hair))
    )
      p.beard = 'none'
    // The misprint: the ink plate slides one way and the spot colour slides the other, so every
    // block has a dark line off one side and a bright sliver off the other.
    const a = (g.pick([25, 155, 205, 335]) * Math.PI) / 180
    const m = g.float(2.1, 2.9)
    const dx = m * Math.cos(a)
    const dy = m * Math.sin(a)
    const ON = `transform="translate(${f1(dx)} ${f1(dy)})"`
    const OFF = `translate(${f1(-dx * 1.25)} ${f1(-dy * 1.25)})`
    const INK = lch(0.22, 0.05, h)
    const spot = col([deep ? 0.8 : 0.72, 0.17, o])
    const H = col(hair)
    const B = col([hair[0] - (hair[0] > 0.45 ? 0.1 : -0.06), hair[1], hair[2]])
    const S = col(skin)
    const W = '#fffdf6'
    const shirt: Lch = [
      0.72,
      0.16,
      h + 180 - (Math.abs(((((o - h) % 360) + 360) % 360) - 180) < 50 ? 1 : 0) * 70,
    ]
    const C = col(shirt)
    const C2 = col([0.93, 0.06, shirt[2] + 30])
    /** A hand-cut outline through the points, each nudged up to `j`. */
    const J = (xy: string, j = 1) => {
      const q = xy.split(' ').map(Number)
      const pts: Pt[] = []
      for (let i = 0; i < q.length; i += 2)
        pts.push([q[i]! + g.float(-j, j), q[i + 1]! + g.float(-j, j)])
      return smooth(pts)
    }
    // Every block goes on all three plates: the spot ink under, the colour, and the line over.
    let under = ''
    let line = ''
    const blk = (d: string, fill: string, art = '') => {
      if (!d) return ''
      under += d
      const out = path(d, fill) + (art && inside(d, art)) + ln(d, INK, 1.9, ON)
      return out
    }
    const ink = (d: string, w = 1.8) => ln(d, INK, w)
    const head = J('30 44 35 25 65 25 70 44 69 58 61 73 39 73 31 58')
    /** Scallops clockwise round an oval: tight curls, so a big round cut reads as hair, not cloth. */
    const puffs = (cx: number, cy: number, rx: number, ry: number, n: number) =>
      Array.from({ length: n + 1 }, (_, i) => {
        const t = ((i / n) * 2 - 0.5) * Math.PI
        const at = `${f1(cx + rx * Math.cos(t))} ${f1(cy + ry * Math.sin(t))}`
        return i ? `A${f1((rx * 3.5) / n)} ${f1((rx * 3.5) / n)} 0 0 1 ${at}` : `M${at}`
      }).join('') + 'Z'
    const back = {
      long: () => J('27 44 29 22 50 12 71 22 73 44 77 80 74 104 26 104 23 80'),
      bob: () => J('26 42 28 22 50 13 72 22 75 44 78 72 64 75 36 75 22 72'),
      ponytail: () => J('62 22 80 22 90 42 85 66 76 82 77 58 70 40'),
      waves: () =>
        J('26 42 29 21 50 12 71 21 74 42 81 56 75 70 80 86 64 94 36 94 20 86 25 70 19 56', 0.8),
      curly: () => J('21 44 24 19 50 7 76 19 79 44 84 66 74 84 26 84 16 66', 1.8),
      afro: () => puffs(50, 34, 36, 31, 15),
      bun: () => J('50 4 58 6 61 12 57 19 43 19 39 12 42 6', 0.5),
      braids: () =>
        J('28 48 32 56 29 66 33 76 28 90 20 88 18 76 22 66 19 56 22 48', 0.5) +
        J('72 48 78 48 81 56 78 66 82 76 80 88 72 90 67 76 71 66 68 56', 0.5),
    }[p.hair as 'long']?.()
    const top = {
      quiff: () => J('28 46 28 26 39 12 57 8 71 19 73 36 71 45 65 32 50 30 38 33 32 41'),
      curls: () =>
        J('28 45 29 25 42 15 58 15 71 25 72 45 65 34 50 31 35 34') +
        bumps(50, 34, 21, 185, 355, 9, 5.6),
      fringe: () => J('28 47 28 25 44 13 60 14 72 25 72 47 66 39 60 42 54 37 48 42 42 37 35 42'),
      part: () => J('28 48 28 26 42 14 58 13 71 23 72 47 66 34 56 29 46 30 35 39'),
      swirl: () => J('28 48 27 24 42 10 60 11 73 24 72 48 63 29 52 45 39 29'),
      crop: () => J('28 44 29 28 41 19 59 19 71 28 72 44 67 34 50 32 33 34', 0.6),
      spiky: () =>
        'M28 47C25 38 25 32 27 28L19 23L30 21L28 11L40 15L46 5L53 14L64 7L64 17L77 15L71 25L80 31L72 35L71 47C69 38 64 33 50 31C36 33 31 38 28 47Z',
      bald: () => '',
      long: () => J('28 54 28 26 44 13 60 14 72 26 72 54 67 37 54 29 41 36'),
      bob: () => J('28 52 28 25 44 13 60 14 72 25 72 52 67 39 58 42 50 37 42 42 33 39'),
      ponytail: () => J('29 44 32 24 48 15 64 18 71 31 71 44 63 31 50 29 37 32'),
      waves: () => J('28 54 28 26 44 13 60 14 72 26 72 54 65 38 50 31 37 38'),
      curly: () => J('27 47 27 25 42 13 58 13 73 25 73 47 65 36 50 33 35 36'),
      pixie: () => J('28 48 29 24 46 12 63 15 73 29 71 46 62 34 48 33 37 41'),
      bun: () => J('28 46 30 26 44 16 58 16 71 27 72 46 64 33 50 30 36 33'),
      afro: () => '',
      braids: () => J('28 52 28 26 44 14 58 14 72 26 72 52 66 36 50 20 34 36', 0.5),
      beanie: () => J('28 54 29 38 50 35 71 38 72 54 69 44 50 41 31 44', 0.4),
    }[p.hair]()
    const body = J('12 108 18 89 38 80 62 80 82 89 88 108', 0.8)
    const pattern = {
      plain: '',
      stripes: ln('M0 88H100M0 96H100M0 104H100', C2, 3.4),
      dots: ln('M8 88H100M13 96H100M8 104H100', C2, 4.6, 'stroke-dasharray="0 10"'),
      collar: '',
      check: ln('M0 88H100M0 98H100M22 70V108M34 70V108M66 70V108M78 70V108', C2, 2.6),
      muffler: '',
      zip: path('M50 70H100V110H50Z', C2),
    }[p.outfit]
    const ear = two(
      path('M32 46Q24 44 25 52.4Q26 59.6 32.6 58Z', S) +
        ln('M32 46Q24 44 25 52.4Q26 59.6 32.6 58', INK, 1.9),
    )
    under += 'M32 46Q24 44 25 52.4Q26 59.6 32.6 58ZM68 46Q76 44 75 52.4Q74 59.6 67.4 58Z'
    let art =
      blk(back ?? '', H) +
      blk(body, C, pattern) +
      path('M42.5 62H57.5V82Q50 90 42.5 82Z', S) +
      path('M42.5 67Q50 80 57.5 67V76Q50 84 42.5 76Z', sk.s) +
      ln('M42.5 70V81M57.5 70V81', INK, 1.9, ON)
    art += ln('M40 81Q50 91 60 81', INK, 1.9, ON)
    if (p.outfit === 'collar') art += blk('M40 79L50 89L42 98L32 84ZM60 79L50 89L58 98L68 84Z', W)
    if (p.outfit === 'muffler')
      art += blk('M34 76Q50 86 66 76L69 85Q50 96 31 85ZM58 88L70 86L74 104H62Z', spot)
    if (p.outfit === 'zip') line += ink('M50 88V106')
    art += ear + blk(head, S)
    if (p.extra === 'cheeks')
      art += two(ln('M30 57H42M33 61H42', lch(0.66, 0.19, 15), 2.6, 'stroke-dasharray="0 4"'))
    else
      art += two(ci(36.6, 58.4, 4, lch(skin[0] < 0.5 ? 0.55 : 0.68, 0.17, 15), 'fill-opacity=".4"'))
    art += blk(top, H)
    // The afro's hairline is a row of curls with no line above it.
    if (p.hair === 'afro') {
      const curls =
        'M29 47C27 38 30 33 34 33a5 5 0 0 1 8-3a5 5 0 0 1 8-1a5 5 0 0 1 8 1a5 5 0 0 1 8 3C70 33 73 38 71 47'
      art += path(curls + 'C78 34 68 14 50 14C32 14 22 34 29 47Z', H) + ln(curls, INK, 1.9, ON)
    }
    if (p.hair === 'beanie')
      art +=
        blk('M27 38C26 16 38 8 50 8C62 8 74 16 73 38Z', C) +
        blk('M25 32Q50 26 75 32V42Q50 36 25 42Z', spot) +
        blk('M50 3a4.6 4.6 0 1 1-.1 0Z', spot)
    line += ink(
      {
        quiff: 'M37 29Q43 15 61 13',
        curls: '',
        fringe: 'M45 22Q42 30 43 37M56 22Q57 30 54 37',
        part: 'M47 16Q45 25 37 33',
        swirl: 'M62 16Q47 15 46.6 27Q47.6 35.6 52.6 33.4Q55.4 30.4 51.6 28.4',
        crop: 'M40 25L42 28M50 23V27M60 25L58 28',
        spiky: 'M42 26L44 20M56 24L58 18',
        bald: '',
        long: 'M60 17Q52 25 43 32M26 58Q24 78 29 98M74 58Q76 78 71 98',
        bob: 'M46 20Q42 29 42 39M55 19Q58 29 58 39',
        ponytail: 'M70 31l5-3.4M80 42Q84 56 78 70',
        waves: 'M25 54q-4 7 1 14q-4 7 0 16M75 54q4 7-1 14q4 7 0 16',
        curly: 'M22 54q-3 7 2 14M78 54q3 7-2 14M29 30q4-5 8-2',
        pixie: 'M52 15Q46 25 39 38',
        bun: 'M45 10Q50 14 55 10M50 21V29',
        afro: 'M24 24q4-7 10-8M70 18q5 3 7 9M45 12q5-3 10 0M20 46q1 5 5 8M80 46q-1 5-5 8',
        braids: 'M50 15V21M21 62L29 58M21 72L31 69M21 82L30 79M79 62L71 58M79 72L69 69M79 82L70 79',
        beanie: '',
      }[p.hair],
      1.6,
    )
    if (p.hair === 'bald') art += ln('M38 32.6Q43 26.8 51 26.4', sk.hi, 2.6)
    if (p.beard === 'beard')
      art += blk(J('30 50 39 66 50 63 61 66 70 50 70 65 60 82 40 82 30 65', 0.6), B)
    if (p.beard === 'goatee') art += blk(J('43 70 50 68 57 70 56 79 50 83 44 79', 0.4), B)
    // Features. Skin darker than the ink could print takes a light line instead, so the face always reads.
    const night = skin[0] < 0.5
    const F = lineFor(skin, INK)
    const fl = (d: string, w = 2.3) => ln(d, F, w)
    const eyeW = (x: number) => ci(x, 49, 5, W)
    const iris = lch(0.66, 0.16, o)
    let colour = ''
    let face = ''
    const open = (x: number, kind: string) => {
      if (kind === 'print') {
        // The eye is a misprint too: its colour stays put while its ink ring slides off.
        colour += ci(x, 49, 5.2, W) + ci(x, 49, 3.6, iris)
        face += ci(x, 49, 5, 'none', `stroke="${INK}" stroke-width="1.7"`) + ci(x, 49, 2.1, INK)
      } else if (kind === 'easy') face += fl(`M${x - 4.4} 48Q${x} 52.6 ${x + 4.4} 48`)
      else if (kind === 'dots') {
        if (night) colour += ci(x, 49, 4, W)
        face += ci(x, 49, 2.8, INK)
      } else if (kind === 'happy') face += fl(`M${x - 4.4} 51Q${x} 44.6 ${x + 4.4} 51`)
      else if (kind === 'lids') {
        colour += path(`M${x - 5} 48H${x + 5}Q${x + 4} 54 ${x} 54Q${x - 4} 54 ${x - 5} 48Z`, W)
        face += fl(`M${x - 5.4} 48H${x + 5.4}`) + ci(x, 50.4, 2.1, INK)
      } else if (kind === 'side') {
        colour += eyeW(x)
        face += ci(x + 1.8, 49, 2.6, INK)
      } else if (kind === 'wide') {
        colour += ci(x, 49, night ? 5.4 : 6, W)
        face +=
          ci(x, 49, night ? 5.2 : 5.8, 'none', `stroke="${INK}" stroke-width="1.6"`) +
          ci(x, 49, 1.9, INK)
      } else {
        const s = x < 50 ? -1 : 1
        face += fl(
          `M${x - 4.4} 48Q${x} 52.6 ${x + 4.4} 48M${x + s * 4} 49.6L${x + s * 6.4} 52M${x + s * 1.4} 50.8L${x + s * 2.4} 53.6`,
          2,
        )
      }
    }
    if (p.eyes === 'wink') {
      open(40.5, 'print')
      open(59.5, 'happy')
    } else for (const x of [40.5, 59.5]) open(x, p.eyes)
    face +=
      fl('M36.6 41.4Q40.4 38.8 44.4 40.2M55.6 40.2Q59.6 38.8 63.4 41.4', 2) +
      fl('M51 52Q54.4 57.6 52.6 59.6Q51 60.8 48.8 59.6', 1.8)
    const lips = lipsFor(skin, lch(0.63, 0.18, 18))
    const on = p.beard === 'beard' && B !== S
    const ml = on ? (hair[0] < 0.55 ? lineOn(B) : INK) : F
    const mouth = {
      smile: () => (face += ln('M44 65Q50 70.6 56 65', ml, 2.3)),
      grin: () => {
        // Inside a mouth nothing is misprinted: teeth past the lip line would look like fangs.
        face += path('M43.4 64.4Q50 66 56.6 64.4Q55 71.6 50 71.6Q45 71.6 43.4 64.4Z', W)
        face += ln('M43.4 64.4Q50 66 56.6 64.4Q55 71.6 50 71.6Q45 71.6 43.4 64.4Z', INK, 1.7)
      },
      smirk: () => (face += ln('M45 66.4Q51.6 67.6 56.6 63.2', ml, 2.3)),
      calm: () => (face += ln('M45.4 66.2Q50 67.2 54.6 66.2', ml, 2.3)),
      laugh: () => {
        // One straight row of teeth across the top, and a tongue that stays clear of it.
        face +=
          path('M43 64Q50 65.6 57 64Q56 73 50 73Q44 73 43 64Z', lch(0.34, 0.1, 15)) +
          path('M43.2 64.2Q50 65.8 56.8 64.2L56.5 67.2H43.5Z', W) +
          path('M46.6 71.8Q50 69.4 53.4 71.8Q51.8 73 50 73Q48.2 73 46.6 71.8Z', lips)
        face += ln('M43 64Q50 65.6 57 64Q56 73 50 73Q44 73 43 64Z', INK, 1.5)
      },
      oh: () => {
        colour += ci(50, 67, 3.4, lips)
        face += ci(50, 67, 3.2, 'none', `stroke="${INK}" stroke-width="1.8"`)
      },
      tongue: () => {
        colour += path('M48.4 67H54.6V70.6A3.1 3.1 0 0 1 48.4 70.6Z', lips)
        face += ln('M43.6 65Q50 69.4 56.4 65', ml, 2.3)
      },
    }[p.mouth]
    mouth()
    if (p.beard === 'moustache' || p.beard === 'goatee')
      art += blk('M40.6 64Q45 58.4 50 61Q55 58.4 59.4 64Q54 63.4 50 63.6Q46 63.4 40.6 64Z', B)
    // Glasses: the lens is a tint on the colour plate and the frame is ink, so they never quite meet.
    const lens = (d: string, tint: string, more = '') => {
      colour += path(d, tint, more)
      face += ln(d, INK, 2) + ln('M47 48Q50 46 53 48M33 47L28.6 45.6M67 47L71.4 45.6', INK, 1.9)
    }
    const ring =
      'M33 49a7.3 7.3 0 1 0 14.6 0a7.3 7.3 0 1 0-14.6 0ZM52.4 49a7.3 7.3 0 1 0 14.6 0a7.3 7.3 0 1 0-14.6 0Z'
    const sq = 'M33 43H47.4V55H33ZM52.6 43H67V55H52.6Z'
    if (p.extra === 'glasses') lens(ring, spot, 'fill-opacity=".38"')
    if (p.extra === 'square') lens(sq, spot, 'fill-opacity=".38"')
    if (p.extra === 'shades') {
      colour +=
        path(
          'M32 43H48Q48 55.6 40 55.6Q32 55.6 32 43ZM52 43H68Q68 55.6 60 55.6Q52 55.6 52 43Z',
          col([0.5, 0.17, o]),
        ) + ln('M36 51L41 45M56 51L61 45', lch(0.86, 0.1, o), 2.2)
    }
    const shade =
      p.extra === 'shades'
        ? ln(
            'M32 43H48Q48 55.6 40 55.6Q32 55.6 32 43ZM52 43H68Q68 55.6 60 55.6Q52 55.6 52 43ZM48 45Q50 43.6 52 45M32 45L28.6 44.4M68 45L71.4 44.4',
            INK,
            2.1,
          )
        : ''
    if (shade) {
      p.eyes = PARTS.eyes.includes(opts.eyes!) ? p.eyes : 'easy'
      face =
        face.slice(
          face.indexOf(fl('M36.6 41.4Q40.4 38.8 44.4 40.2M55.6 40.2Q59.6 38.8 63.4 41.4', 2)),
        ) + shade
    }
    if (p.extra === 'hoops')
      art +=
        two(ci(27, 63, 4, 'none', `stroke="${spot}" stroke-width="2.4"`)) +
        `<g ${ON}>${two(ci(27, 63, 4, 'none', `stroke="${INK}" stroke-width="1.2"`))}</g>`
    if (p.extra === 'flower')
      art +=
        blk('M70 24a5 5 0 1 1 7 -5a5 5 0 1 1 5 7a5 5 0 1 1 -6 6a5 5 0 1 1 -6 -8Z', W) +
        ci(76, 25, 3, spot)
    if (p.extra === 'pencil')
      art +=
        blk('M70 46L88 28L93 33L75 51L68 53Z', lch(0.84, 0.15, 88)) +
        path('M88 28L93 33L96 30L91 25Z', spot)
    // The ground: one shape in the seed's own ink, and the printer's registration mark in a corner.
    const P = lch(
      deep ? 0.53 : tone === 'mid' ? 0.9 : 0.82,
      deep ? 0.13 : 0.1,
      tone === 'pale' ? h : h + 24,
    )
    const ground = {
      ...GROUND,
      dots: ln(
        'M6 10H104M15 27H104M6 44H104M15 61H104M6 78H104M15 95H104',
        P,
        9,
        'stroke-dasharray="0 18"',
      ),
      waves: ln(
        [10, 32, 54, 76, 98].map((y) => `M-4 ${y}q8-9 16 0t16 0t16 0t16 0t16 0t16 0t16 0`).join(''),
        P,
        5.4,
      ),
      rays: Array.from(
        { length: 12 },
        (_, i) =>
          `<path d="M44 56L50 -30L56 56Z" fill="${P}" transform="rotate(${i * 30} 50 56)"/>`,
      ).join(''),
      checker: path(
        Array.from(
          { length: 18 },
          (_, i) => `M${(i % 3) * 34 + (((i / 3) | 0) % 2) * 17} ${((i / 3) | 0) * 17}h17v17h-17Z`,
        ).join(''),
        P,
      ),
    }[p.print]
    const floor = ground.startsWith('<') ? ground : path(ground, P)
    return {
      body:
        floor +
        `<g transform="translate(50 62) scale(1.06) translate(-50 -60)">` +
        `<path d="${under}" fill="${spot}" transform="${OFF}"/>` +
        art +
        colour +
        `<g ${ON}>${line}${face}</g></g>`,
      picks,
      keep,
    }
  },
})
