import type { Style } from '../create.ts'
import { col, family, type FamilyOptions } from '../parts/family.ts'
import { ci, ell, f1, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'
import { lineFor, lipsFor, look, LOOKS } from '../parts/skin.ts'

const PARTS = {
  view: ['front', 'left', 'right', 'up', 'down'],
  head: ['round', 'oval', 'square', 'heart'],
  eyes: [
    'open',
    'round',
    'wide',
    'side',
    'up',
    'down',
    'half',
    'sleepy',
    'happy',
    'closed',
    'wink',
    'lash',
    'squint',
    'dot',
    'heart',
    'spark',
    'tired',
    'swirl',
  ],
  paint: ['bare', 'colour', 'liner'],
  variant: ['plain', 'colour'],
  brows: ['arch', 'flat', 'high', 'raised', 'thick', 'soft', 'none'],
  nose: ['wedge', 'line', 'button', 'broad', 'long', 'hook'],
  mouth: [
    'smile',
    'soft',
    'grin',
    'laugh',
    'beam',
    'o',
    'smirk',
    'tongue',
    'flat',
    'wavy',
    'cat',
    'bite',
    'whistle',
    'open',
    'blep',
    'pout',
    'kiss',
    'lopsided',
    'gap',
    'tiny',
    'lips',
    'hum',
  ],
  moustache: [
    'none',
    'pencil',
    'chevron',
    'handlebar',
    'brush',
    'walrus',
    'curly',
    'thin',
    'horseshoe',
  ],
  hair: [
    'fringe',
    'side',
    'spiky',
    'wave',
    'part',
    'curls',
    'bangs',
    'buzz',
    'peak',
    'tuft',
    'center',
    'messy',
    'swoop',
    'zigzag',
    'none',
    'bob',
    'long',
    'afro',
    'braids',
    'bun',
  ],
  extra: [
    'none',
    'freckles',
    'blush',
    'glasses',
    'mole',
    'dimples',
    'bandaid',
    'sparkle',
    'heart',
    'earring',
    'shades',
  ],
} as const
const WHITE = '#fffdf8'
const INK = '#1d1416'
/** Cuts whose seed may also draw a moustache. */
const SHORT: readonly string[] = ['side', 'wave', 'buzz', 'peak', 'none', 'swoop', 'tuft', 'messy']
/** How far each shape lifts the jaw and widens the chin. */
const JAW = { round: [2, 4], oval: [-6, -2], square: [10, 12], heart: [-7, -7] } as const

export type FacesOptions = FamilyOptions<typeof PARTS & typeof LOOKS>

/** Faces: close enough to fill the frame, and caught turning to look at something. */
export const faces: Style<FacesOptions> = /* @__PURE__ */ family({
  name: 'faces',
  parts: PARTS,
  more: LOOKS,
  rare: { variant: 0.45, moustache: 0.35, extra: 0.42 },
  palettes: PRESETS.people,
  draw({ rng, g, p, opts, h, o, deep, inside }) {
    const { skin, tone, hair, dark, light, grey, keep, picks } = look(rng, g, opts, h, o, 0.2)
    if (!PARTS.moustache.includes(opts.moustache!) && (grey || !SHORT.includes(p.hair)))
      p.moustache = 'none'
    const H = col(hair)
    const D = col(dark)
    const line = lineFor(skin, INK)
    const lips = lipsFor(skin, lch(0.62, 0.17, 18))
    const pop = lch(deep ? 0.8 : 0.62, 0.17, o)
    // Coloured light on the shaded side, mixed at the skin's own depth so it never turns grey.
    const glow = lch(
      skin[0] < 0.5 ? skin[0] + 0.12 : skin[0] - 0.13,
      0.13,
      g.pick([350, 22, 300, 262, 52]),
    )
    const t = p.view === 'left' ? -1 : p.view === 'right' ? 1 : 0
    const v = p.view === 'up' ? -1 : p.view === 'down' ? 1 : 0
    // A turned head leans a little into the turn; a still one may tip either way.
    const lean = t ? t * 3 : g.pick([-5, 0, 0, 5])

    // The head has two planes, a lit front and a shaded side, and the turn decides how much of the
    // side you see. That is the whole trick: no outline and no gradient.
    const [a, b] = JAW[p.head]
    const c = 50 + t * 5
    const HEAD = `M50 7C76 7 88 25 88 49C88 ${74 + a} ${c + 20 + b} 97 ${c} 97C${c - 20 - b} 97 12 ${74 + a} 12 49C12 25 24 7 50 7Z`
    const side =
      t > 0
        ? 'M0 0H34C26 24 27 62 40 104H0Z'
        : t < 0
          ? 'M100 0H66C74 24 73 62 60 104H100Z'
          : v < 0
            ? 'M0 104V80C30 97 70 97 100 80V104Z'
            : 'M100 0H76C84 26 84 66 68 104H100Z'
    const ear = (x: number, s: number) =>
      ell(x, 56, 7.5, 10, tone.b) +
      ln(`M${x + s * 3} 51Q${x - s * 4} 51 ${x - s * 2} 60`, tone.d, 2.4)
    const ears = t ? '' : ear(11, 1) + ear(89, -1)
    const near = t ? ear(t > 0 ? 21 : 79, t > 0 ? 1 : -1) : ''

    // Hair: a back shape behind the head, and a cap whose lower edge is the hairline.
    const cap = (edge: string, top = 'M8 50C3 14 24 -2 50 -2C76 -2 97 14 92 50') =>
      path(`${top}${edge}Z`, H)
    const strand = (d: string, w = 2.4) => ln(d, col(hair[0] < 0.4 ? light : dark), w)
    const balls = (q: readonly (readonly [number, number, number])[]) =>
      q.map(([x, y, r]) => ci(x, y, r, H)).join('')
    const back = {
      bob: path(
        'M50 -4C92 -4 98 30 96 58C95 76 90 84 82 86H18C10 84 5 76 4 58C2 30 8 -4 50 -4Z',
        H,
      ),
      long: path('M50 -4C94 -4 98 30 98 60V104H2V60C2 30 6 -4 50 -4Z', H),
      afro: ell(50, 36, 54, 46, H),
      braids: [0, 1, 2, 3]
        .map(
          (i) =>
            ell(7, 48 + i * 14, 7.4, 8.6, i % 2 ? D : H) +
            ell(93, 48 + i * 14, 7.4, 8.6, i % 2 ? D : H),
        )
        .join(''),
      bun: ci(50, 0, 15, H) + ln('M42 2Q50 8 58 2', D, 2.4),
    }[p.hair as 'bob']
    const front = {
      fringe: () =>
        cap('C88 40 86 34 84 30L74 36L66 29L57 36L48 29L39 36L30 29L20 36C15 38 11 42 8 50') +
        strand('M50 6V18M34 9L31 20M66 9L69 20'),
      side: () =>
        cap('C89 38 86 32 80 28C60 34 40 28 30 16C28 28 18 34 8 50') +
        strand('M36 10C48 20 64 23 78 20'),
      spiky: () =>
        cap(
          'C88 40 84 32 78 26C60 20 40 20 22 26C16 32 12 40 8 50',
          'M8 50C4 36 6 26 10 18L2 10L18 9L18 -4L33 3L44 -8L54 2L68 -6L72 5L88 2L85 14L98 17L91 25C95 34 95 42 92 50',
        ),
      wave: () =>
        cap('C90 38 84 30 76 26C68 36 54 20 44 30C34 38 24 24 8 50') +
        strand('M24 14Q34 4 44 12T66 12T82 16'),
      part: () =>
        cap('C88 38 78 30 64 15C60 30 34 32 20 30C14 36 10 42 8 50') + strand('M64 15Q66 6 60 0'),
      curls: () =>
        cap('C86 36 76 28 50 27C24 28 14 36 8 50') +
        balls([
          [14, 34, 9],
          [24, 24, 10],
          [38, 19, 10],
          [53, 19, 10],
          [68, 20, 10],
          [80, 27, 9],
          [88, 38, 7],
        ]) +
        strand('M24 24a5 5 0 1 1 5 4M50 18a5 5 0 1 1 5 4M74 22a5 5 0 1 1 5 4', 2),
      bangs: () =>
        cap('C90 42 88 38 84 34H16C12 38 10 42 8 50') + strand('M34 12V26M50 8V26M66 12V26'),
      buzz: () =>
        path(
          'M12 44C10 18 28 5 50 5C72 5 90 18 88 44C84 30 72 23 50 23C28 23 16 30 12 44Z',
          lch((hair[0] + skin[0]) / 2, (hair[1] + skin[1]) / 2, hair[2]),
        ),
      peak: () =>
        cap('C88 36 80 24 68 20C60 20 54 26 50 32C46 26 40 20 32 20C20 24 12 36 8 50') +
        strand('M50 24V8M36 12V4M64 12V4'),
      tuft: () =>
        path(
          'M36 15C28 2 36 -6 44 -6C44 0 48 -4 56 -6C54 0 62 -2 68 0C64 6 66 10 62 15C54 19 44 19 36 15Z',
          H,
        ),
      center: () =>
        cap('C88 38 74 34 50 12C26 34 12 38 8 50') +
        strand('M50 12V0M62 10Q76 16 84 30M38 10Q24 16 16 30', 2),
      messy: () =>
        cap(
          'L86 32L76 37L70 26L59 35L52 24L42 36L35 26L24 38L19 30L8 50',
          'M8 50C0 40 6 32 4 24C10 22 8 12 16 10C22 10 22 0 32 1C40 4 46 -6 56 -3C62 2 72 -3 78 5C90 6 88 16 94 22C92 32 98 40 92 50',
        ),
      swoop: () =>
        cap(
          'C90 36 84 30 76 28C56 32 34 28 24 24C16 32 12 40 8 50',
          'M8 50C0 30 2 16 14 10C22 -8 60 -12 84 2C78 2 80 6 86 12C96 24 96 38 92 50',
        ) + strand('M22 16C40 2 62 2 76 8'),
      zigzag: () =>
        cap('L84 28L75 36L66 25L57 35L49 24L40 35L31 25L22 36L15 28L8 50') +
        strand('M50 6V14M32 8V16M68 8V16'),
      none: () => ell(37, 17, 10, 4, tone.hi, 'transform="rotate(-22 37 17)"'),
      bob: () =>
        cap('C90 40 86 34 82 31C62 38 44 32 34 18C32 30 18 36 8 50') +
        strand('M40 10C50 22 66 25 82 22'),
      long: () =>
        cap('C90 44 80 34 50 10C20 34 10 44 8 50') + strand('M6 56Q2 76 8 100M94 56Q98 76 92 100'),
      afro: () =>
        balls([
          [13, 42, 8],
          [16, 30, 9],
          [26, 21, 9],
          [38, 16, 9],
          [50, 15, 9],
          [62, 16, 9],
          [74, 21, 9],
          [84, 30, 9],
          [87, 42, 8],
        ]) + cap('C86 30 74 20 50 20C26 20 14 30 8 50'),
      braids: () =>
        cap('C88 36 74 30 50 12C26 30 12 36 8 50') +
        strand('M50 12V-2M36 22Q32 10 34 0M64 22Q68 10 66 0M22 32Q16 20 18 8M78 32Q84 20 82 8', 2),
      bun: () =>
        cap('C88 34 74 24 50 22C26 24 12 34 8 50') + strand('M30 22Q36 10 46 6M70 22Q64 10 54 6'),
    }[p.hair]()

    // Features sit on the front plane, so they travel with it, and the far eye narrows.
    const night = skin[0] < 0.5
    const iris = lch(0.55, 0.12, g.pick([45, 60, 145, 215, 245, h]))
    const lidC = p.paint === 'colour' ? pop : tone.d
    const E = 50
    const one = (x: number, kind: string) => {
      const s = x < 50 ? -1 : 1
      const bow = (up: number) => ln(`M${x - 9} ${E}Q${x} ${E - up} ${x + 9} ${E}`, line, 3.6)
      // `hi` and `lo` are how far the lids open, `dx`/`dy` where the eye looks.
      const eye = (hi: number, lo: number, r = 6, dx = 0, dy = 0, art = '') => {
        const shape = `M${x - 10} ${E}Q${x} ${E - 2 * hi} ${x + 10} ${E}Q${x} ${E + 2 * lo} ${x - 10} ${E}Z`
        const X = x + dx + t * 1.6
        const Y = E + dy + v * 1.6 + (lo - hi) * 0.25
        return (
          // The lid: one thick leaf over the eye, in skin or in colour.
          path(
            `M${x - 12} ${E + 1}Q${x} ${E - 2 * hi - 9} ${x + 12} ${E + 1}Q${x} ${E - 2 * hi + 2} ${x - 12} ${E + 1}Z`,
            lidC,
          ) +
          inside(shape, path(shape, WHITE) + ci(X, Y, r, iris) + (art || ci(X, Y, r * 0.55, INK))) +
          (p.paint === 'liner' || kind === 'lash'
            ? ln(
                `M${x - 10} ${E}Q${x} ${E - 2 * hi} ${x + 10} ${E}${s > 0 ? `L${x + 14} ${E - 4}` : `M${x - 10} ${E}L${x - 14} ${E - 4}`}`,
                night ? '#0d0808' : INK,
                2.6,
              )
            : '')
        )
      }
      switch (kind) {
        case 'round':
          return eye(10, 9, 6.6)
        case 'wide':
          return eye(12.5, 11.5, 5.4)
        case 'side':
          return eye(8, 7, 6, t < 0 ? -4 : 4)
        case 'up':
          return eye(9, 7, 6, 0, -3.6)
        case 'down':
          return eye(5, 8, 6, 0, 3)
        case 'half':
          return eye(3, 7, 6)
        case 'sleepy':
          return eye(0.6, 6, 5.6, 0, 1)
        case 'happy':
          return bow(13)
        case 'closed':
          return bow(-9) + ln(`M${x + s * 7} ${E + 2.6}l${s * 4} 3M${x} ${E + 4.6}v4`, line, 2.4)
        case 'squint':
          return eye(4, 3, 5)
        case 'dot':
          return (
            (night ? ci(x, E, 7, WHITE) : '') + ci(x, E, 5, INK) + ci(x - 1.6, E - 1.8, 1.5, WHITE)
          )
        case 'heart':
          return path(
            `M${x} ${E + 10}C${x - 17} ${E - 1} ${x - 8} ${E - 13} ${x} ${E - 5}C${x + 8} ${E - 13} ${x + 17} ${E - 1} ${x} ${E + 10}Z`,
            night ? lch(0.62, 0.17, 12) : lch(0.6, 0.2, 18),
          )
        case 'spark':
          return eye(
            10,
            9,
            7.4,
            0,
            0,
            path(
              `M${x} ${E - 6}Q${x + 1} ${E - 1} ${x + 6} ${E}Q${x + 1} ${E + 1} ${x} ${E + 6}Q${x - 1} ${E + 1} ${x - 6} ${E}Q${x - 1} ${E - 1} ${x} ${E - 6}Z`,
              WHITE,
            ),
          )
        case 'tired':
          return (
            eye(4, 7, 5.6, 0, 1) +
            ln(`M${x - 7} ${E + 11}Q${x} ${E + 15} ${x + 7} ${E + 11}`, tone.d, 2)
          )
        case 'swirl':
          return (
            ci(x, E, 9.6, WHITE) +
            ln(
              `M${x} ${E}a2 2 0 0 1 3.4 1.6a4 4 0 0 1-7.4 1a5.6 5.6 0 0 1 8.6-7.2a7 7 0 0 1 1.6 8`,
              INK,
              2.2,
            )
          )
        case 'lash':
          return (
            eye(8, 7) +
            ln(
              `M${x + s * 7} ${E - 7}l${s * 3} -4M${x + s * 2} ${E - 9}l${s * 1.4} -4.4`,
              night ? '#0d0808' : INK,
              2.2,
            )
          )
        default:
          return eye(8, 7)
      }
    }
    const far = (x: number, art: string) =>
      (t > 0 && x > 50) || (t < 0 && x < 50)
        ? `<g transform="translate(${f1(x * 0.16 - t * 2)} 0) scale(.84 1)">${art}</g>`
        : art
    const eyes = far(32, one(32, p.eyes)) + far(68, one(68, p.eyes === 'wink' ? 'happy' : p.eyes))
    const bc = lch(Math.min(hair[0], skin[0] - 0.17), hair[1], hair[2])
    const brow = (x: number, s: number) =>
      far(
        x,
        {
          arch: ln(`M${x - 10} 34Q${x + s * 3} 25 ${x + 10} 34`, bc, 4),
          flat: ln(`M${x - 10} 32H${x + 10}`, bc, 4.4),
          high: ln(`M${x - 9} 28Q${x} 20 ${x + 9} 28`, bc, 3.4),
          raised: ln(
            s < 0 ? `M${x - 10} 29Q${x} 19 ${x + 10} 28` : `M${x - 10} 34Q${x} 30 ${x + 10} 34`,
            bc,
            4,
          ),
          thick: path(
            `M${x - 12} 35Q${x + s * 2} 21 ${x + 12} 35Q${x} 30 ${x - 12} 35Z`,
            bc,
            `stroke="${bc}" stroke-width="2.6" stroke-linejoin="round"`,
          ),
          soft: ln(`M${x - s * 9} 30Q${x} 29 ${x + s * 9} 35`, bc, 3.6),
          none: '',
        }[p.brows],
      )
    // The nose points the way the head does.
    const d = t || (lean < 0 ? -1 : 1)
    const nx = (k: number) => f1(50 + d * k)
    const nose = {
      wedge:
        path(`M${nx(-1)} 42L${nx(9)} 64Q${nx(2)} 69 ${nx(-7)} 65Z`, tone.s) +
        ln(`M${nx(-5)} 65Q${nx(1)} 68 ${nx(6)} 65`, tone.d, 2.6),
      line: ln(`M${nx(0)} 44Q${nx(3)} 54 ${nx(9)} 62Q${nx(6)} 67 ${nx(-2)} 65.6`, tone.d, 3.2),
      button:
        ell(50 + d * 2, 62, 7.4, 6, tone.s) +
        ln(`M${nx(-3)} 66.4Q${nx(2)} 69 ${nx(7)} 66.4`, tone.d, 2.4),
      broad:
        path(
          `M${nx(0)} 50C${nx(6)} 54 ${nx(14)} 58 ${nx(12)} 64C${nx(8)} 69 ${nx(-8)} 69 ${nx(-10)} 64C${nx(-11)} 59 ${nx(-5)} 54 ${nx(0)} 50Z`,
          tone.s,
        ) + ln(`M${nx(-5)} 65.6h.1M${nx(7)} 65.6h.1`, tone.d, 3),
      long:
        path(`M${nx(-3)} 38H${nx(3)}L${nx(9)} 66Q${nx(2)} 72 ${nx(-6)} 67Z`, tone.s) +
        ln(`M${nx(-4)} 67.4Q${nx(1)} 70.4 ${nx(6)} 67.4`, tone.d, 2.4),
      hook:
        path(
          `M${nx(-1)} 42C${nx(12)} 46 ${nx(14)} 58 ${nx(9)} 66Q${nx(2)} 64 ${nx(-5)} 66C${nx(-2)} 58 ${nx(-2)} 50 ${nx(-1)} 42Z`,
          tone.s,
        ) + ln(`M${nx(9)} 66Q${nx(2)} 64 ${nx(-5)} 66`, tone.d, 2.4),
    }[p.nose]

    const M = 80
    const mark = (q: string, w = 3.2) => ln(q, line, w)
    const hole = '#561a24'
    const cut = (q: string, art: string) => inside(q, path(q, hole) + art)
    const tongue = (x = 50, y = M + 9, w = 8) => ell(x, y, w, 5, lch(0.68, 0.15, 15))
    const teeth = (x1: number, x2: number, y: number, k = 4) =>
      path(`M${x1} ${y}H${x2}V${y + k}H${x1}Z`, WHITE)
    const D1 = `M34 ${M - 5}Q50 ${M - 1} 66 ${M - 5}Q63 ${M + 11} 50 ${M + 11}Q37 ${M + 11} 34 ${M - 5}Z`
    const D2 = `M38 ${M - 3}H62Q60 ${M + 8} 50 ${M + 8}Q40 ${M + 8} 38 ${M - 3}Z`
    const mouth = {
      smile: () => mark(`M38 ${M - 2}Q50 ${M + 9} 62 ${M - 2}`),
      soft: () => mark(`M42 ${M}Q50 ${M + 5} 58 ${M}`),
      grin: () =>
        cut(D2, teeth(30, 70, M - 4, 16)) +
        mark(
          `M36 ${M - 4}Q37 ${M - 2} 38.6 ${M - 1.6}M64 ${M - 4}Q63 ${M - 2} 61.4 ${M - 1.6}`,
          2.4,
        ),
      laugh: () => cut(D1, teeth(30, 70, M - 6, 6.6) + tongue(50, M + 11, 9)),
      beam: () => cut(D1, teeth(30, 70, M - 6, 9)),
      o: () => ell(50, M + 1, 5.6, 7, hole) + ell(50, M + 5.4, 3.4, 2, lch(0.68, 0.15, 15)),
      smirk: () => mark(`M40 ${M + 1}Q54 ${M + 5} 62 ${M - 4}`),
      tongue: () =>
        path(`M49 ${M + 2}H60V${M + 7}A5.5 5.5 0 0 1 49 ${M + 7}Z`, lch(0.68, 0.16, 14)) +
        mark(`M38 ${M - 1}Q50 ${M + 7} 62 ${M - 1}`),
      flat: () => mark(`M41 ${M + 1}H59`),
      wavy: () => mark(`M38 ${M + 1}Q43 ${M - 4} 48 ${M + 1}T58 ${M + 1}Q60 ${M - 1} 62 ${M - 1}`),
      cat: () => mark(`M38 ${M - 1}Q44 ${M + 6} 50 ${M - 1}Q56 ${M + 6} 62 ${M - 1}`),
      bite: () =>
        path(`M45 ${M + 1}H55V${M + 5}Q50 ${M + 7} 45 ${M + 5}Z`, WHITE) +
        mark(`M39 ${M - 1}Q50 ${M + 4} 61 ${M - 1}`),
      whistle: () => ci(50 + d * 4, M, 4.6, lips) + ci(50 + d * 4, M, 2, hole),
      open: () => cut(D2, tongue(50, M + 9)),
      blep: () =>
        mark(`M43 ${M}H57`) +
        path(`M46 ${M + 1}H54V${M + 3}A4 4 0 0 1 46 ${M + 3}Z`, lch(0.7, 0.15, 12)),
      pout: () => mark(`M42 ${M + 2}Q50 ${M - 4} 58 ${M + 2}`) + ln(`M46 ${M + 7}H54`, tone.d, 2.4),
      kiss: () =>
        path(
          `M50 ${M + 7}C38 ${M + 1} 43 ${M - 6} 50 ${M - 2}C57 ${M - 6} 62 ${M + 1} 50 ${M + 7}Z`,
          lips,
        ),
      lopsided: () => mark(`M39 ${M - 3}Q46 ${M + 7} 62 ${M + 1}`),
      gap: () =>
        cut(D1, teeth(30, 47.8, M - 6, 7) + teeth(52.2, 70, M - 6, 7) + tongue(50, M + 11, 8)),
      tiny: () => mark(`M47 ${M}Q50 ${M + 3} 53 ${M}`),
      lips: () =>
        path(`M36 ${M}Q43 ${M - 7} 50 ${M - 3.4}Q57 ${M - 7} 64 ${M}Q50 ${M + 13} 36 ${M}Z`, lips) +
        ln(`M38 ${M}Q50 ${M + 3.4} 62 ${M}`, lch(skin[0] < 0.5 ? 0.36 : 0.44, 0.13, 14), 2.2),
      hum: () => mark(`M41 ${M + 1}Q45 ${M - 3} 50 ${M + 1}T59 ${M + 1}`, 3),
    }[p.mouth]()
    const tache = {
      none: '',
      pencil: ln('M39 73Q45 70 49 72M61 73Q55 70 51 72', bc, 2.6),
      chevron: path('M50 68Q62 68 65 77Q50 72 35 77Q38 68 50 68Z', bc),
      handlebar: path(
        'M50 69Q58 67 64 72Q70 75 74 69Q75 80 64 79Q55 78 50 74Q45 78 36 79Q25 80 26 69Q30 75 36 72Q42 67 50 69Z',
        bc,
      ),
      brush: path('M50 67.6Q66 66 70 76Q60 79 50 76.4Q40 79 30 76Q34 66 50 67.6Z', bc),
      walrus: path(
        'M50 67C64 66 72 76 70 88C64 84 62 79 50 76C38 79 36 84 30 88C28 76 36 66 50 67Z',
        bc,
      ),
      curly: ln(
        'M50 72Q58 68 65 74Q72 77 72 71Q71 67 68 70M50 72Q42 68 35 74Q28 77 28 71Q29 67 32 70',
        bc,
        3.4,
      ),
      thin: ln('M36 76Q43 70 50 71.6Q57 70 64 76', bc, 2.4),
      horseshoe: ln('M33 92V80Q34 72 50 71.6Q66 72 67 80V92', bc, 5.4),
    }[p.moustache]

    const rose = lch(night ? 0.52 : 0.72, 0.14, 18)
    const spec = (fill: string, stroke: string) =>
      `<g fill="${fill}" stroke="${stroke}" stroke-width="3"><circle cx="32" cy="50" r="15"/><circle cx="68" cy="50" r="15"/><path d="M47 47Q50 44 53 47" fill="none"/></g>`
    const extra = {
      none: '',
      freckles: [24, 30, 36, 64, 70, 76]
        .map((x, i) => ci(x, i % 3 === 1 ? 69 : 65, 1.5, tone.d))
        .join(''),
      blush:
        ell(23, 68, 9, 6, rose, 'fill-opacity=".55"') +
        ell(77, 68, 9, 6, rose, 'fill-opacity=".55"'),
      glasses: spec('none', pop),
      mole: ci(50 - d * 17, 73, 2, tone.d),
      dimples: ln('M27 74Q24 78 27 82M73 74Q76 78 73 82', tone.d, 2.4),
      bandaid: `<g transform="rotate(-18 72 68)">${path('M62 64.6Q62 64 63 64H81Q82 64 82 65V71Q82 72 81 72H63Q62 72 62 71Z', lch(0.84, 0.09, 65))}${path('M69 64H75V72H69Z', lch(0.93, 0.04, 75))}</g>`,
      sparkle: path('M76 62Q77 68 83 69Q77 70 76 76Q75 70 69 69Q75 68 76 62Z', WHITE),
      heart: path('M74 76C62 69 68 60 74 65C80 60 86 69 74 76Z', rose),
      earring: '',
      shades:
        path(
          'M14 42H86V46C86 62 78 66 68 66C58 66 55 58 53 50H47C45 58 42 66 32 66C22 66 14 62 14 46Z',
          INK,
          `stroke="${INK}" stroke-width="2" stroke-linejoin="round"`,
        ) + ln('M24 50L32 46M62 50L70 46', pop, 3.4),
    }[p.extra]
    const ring = lch(0.85, 0.14, 88)
    const hoop = (x: number) =>
      `<circle cx="${x}" cy="71" r="5" fill="none" stroke="${ring}" stroke-width="2.8"/>`
    const rings = p.extra === 'earring' ? (t ? hoop(t > 0 ? 21 : 79) : hoop(10) + hoop(90)) : ''

    return {
      body:
        `<g transform="translate(4.5 6) rotate(${lean} 45 86) scale(.91)">` +
        (back ? `<g transform="translate(${-t * 4} ${v * 2})">${back}</g>` : '') +
        ears +
        path(HEAD, tone.b) +
        inside(HEAD, path(side, tone.s) + (p.variant === 'colour' ? path(side, glow) : '')) +
        `<g transform="translate(${t * 8} ${v * 6 - 1})">` +
        (p.extra === 'glasses' || p.extra === 'shades' ? '' : extra) +
        brow(32, -1) +
        brow(68, 1) +
        (p.extra === 'shades' ? '' : eyes) +
        mouth +
        tache +
        nose +
        (p.extra === 'glasses' || p.extra === 'shades' ? extra : '') +
        '</g>' +
        near +
        rings +
        `<g transform="translate(${t * 2} ${v * 4})">${front}</g>` +
        '</g>',
      picks,
      keep,
    }
  },
})
