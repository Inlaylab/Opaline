import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

/** In the order 2.0 drew them, so a name keeps the shape it had there. */
const FORMS = {
  circle: 'M50 8C73 8 92 27 92 50C92 73 73 92 50 92C27 92 8 73 8 50C8 27 27 8 50 8Z',
  squircle: 'M50 9C84 9 91 16 91 50C91 84 84 91 50 91C16 91 9 84 9 50C9 16 16 9 50 9Z',
  triangle: 'M42 14C46 7 54 7 58 14L93 76C97 84 93 90 85 90H15C7 90 3 84 7 76Z',
  hexagon:
    'M44 8C48 6 52 6 56 8L84 24C88 26 90 30 90 34V66C90 70 88 74 84 76L56 92C52 94 48 94 44 92L16 76C12 74 10 70 10 66V34C10 30 12 26 16 24Z',
  diamond:
    'M43 9C47 5 53 5 57 9L91 43C95 47 95 53 91 57L57 91C53 95 47 95 43 91L9 57C5 53 5 47 9 43Z',
  pill: 'M34 22H66C84 22 96 34 96 50C96 66 84 78 66 78H34C16 78 4 66 4 50C4 34 16 22 34 22Z',
  dome: 'M8 84V52C8 26 26 10 50 10C74 10 92 26 92 52V84C92 88 90 90 86 90H14C10 90 8 88 8 84Z',
  heart: 'M50 92C14 68 4 46 10 28C18 8 42 10 50 28C58 10 82 8 90 28C96 46 86 68 50 92Z',
  drop: 'M50 4C60 24 88 40 88 62C88 82 71 95 50 95C29 95 12 82 12 62C12 40 40 24 50 4Z',
  star: 'M41 12C45 4 55 4 59 12C64 26 74 36 88 41C96 45 96 55 88 59C74 64 64 74 59 88C55 96 45 96 41 88C36 74 26 64 12 59C4 55 4 45 12 41C26 36 36 26 41 12Z',
  shield: 'M50 6C62 14 76 16 90 16V48C90 72 74 88 50 96C26 88 10 72 10 48V16C24 16 38 14 50 6Z',
  octagon: 'M34 9H66L91 34V66L66 91H34L9 66V34Z',
  ghost:
    'M10 90V48C10 24 28 8 50 8C72 8 90 24 90 48V90C84 98 76 96 70 90C64 84 57 84 50 91C43 98 36 98 30 91C24 84 16 84 10 90Z',
  pentagon:
    'M44 9C48 6 52 6 56 9L90 35C93 38 94 42 93 46L80 84C79 88 75 90 71 90H29C25 90 21 88 20 84L7 46C6 42 7 38 10 35Z',
  bean: 'M50 27C58 27 64 19 75 20C89 21 97 34 97 51C97 71 77 82 50 82C23 82 3 71 3 51C3 34 11 21 25 20C36 19 42 27 50 27Z',
}
/** How far the eyes sit from the middle, where a shape is widest. */
const DROP: { [K in keyof typeof FORMS]?: number } = {
  triangle: 12,
  heart: -7,
  drop: 10,
  shield: -4,
  ghost: -4,
  bean: 4,
}
const PARTS = {
  form: /* @__PURE__ */ Object.keys(FORMS) as readonly (keyof typeof FORMS)[],
  eyes: [
    'pills',
    'tall',
    'round',
    'wide',
    'close',
    'aside',
    'lean',
    'odd',
    'happy',
    'wink',
    'sleepy',
    'hopeful',
  ],
  pattern: ['plain', 'dip', 'cap', 'side', 'patch', 'band', 'spots'],
  scheme: ['own', 'mate', 'ink', 'cream'],
} as const

export type PipOptions = FamilyOptions<typeof PARTS>

/** Pip: one bold shape with two pill eyes, made for lists and other small sizes. */
export const pip: Style<PipOptions> = /* @__PURE__ */ family({
  name: 'pip',
  parts: PARTS,
  rare: { eyes: 0.75, pattern: 0.65, scheme: 0.4 },
  palettes: PRESETS.characters,
  draw({ g, p, h, o, tone, deep, form }) {
    const lean = Math.round(g.next() * 16 - 8)
    const gaze = Math.round(g.next() * 6 - 3)
    // Yellows are only yellow when they are light.
    const bright = (x: number) => 0.09 * Math.max(0, Math.cos(((x - 95) * Math.PI) / 180))
    // A step darker on a mid background, which is the same hue.
    const l = tone === 'mid' ? 0.66 : 0.71
    const dark = p.scheme === 'ink' && !deep
    const c: Lch = {
      own: [l + bright(h), 0.17, h] as const,
      mate: [l + bright(o), 0.17, o] as const,
      ink: [deep ? 0.88 : 0.32, 0.07, h] as const,
      cream: [0.95, 0.035, 85] as const,
    }[p.scheme]
    // The second colour is light under dark eyes and dark under light ones, so eyes read on both.
    const U = col(
      dark ? [0.5, 0.13, o] : p.scheme === 'own' ? [0.87, 0.1, o] : [0.8 + bright(h) / 2, 0.13, h],
    )
    const E = 50 + (DROP[p.form] ?? 0)
    const art = {
      plain: '',
      dip: path(`M-9 ${E + 17}H109V109H-9Z`, U),
      cap: path(`M-9 -9H109V${E - 18}H-9Z`, U),
      side: path('M50 -9H-9V109H50Z', U),
      patch: ci(66, E, 19, U),
      band: path(`M-9 ${E - 17}H109V${E + 17}H-9Z`, U),
      spots: ci(20, E + 25, 11, U) + ci(50, E - 36, 11, U) + ci(80, E + 25, 11, U),
    }[p.pattern]
    const ink = dark ? '#fff3dc' : lch(0.2, 0.04, h)
    const glint = dark ? lch(0.3, 0.06, h) : '#ffffff'
    /** A pill, and one glint at its top left. */
    const pill = (x: number, w = 13, t = 26, a = 0) =>
      `<g transform="translate(${x} ${E})${a ? ` rotate(${a})` : ''}"><rect x="${-w / 2}" y="${-t / 2}" width="${w}" height="${t}" rx="${w / 2}" fill="${ink}"/>${ci(-w * 0.12, w * 0.55 - t / 2, w * 0.2, glint)}</g>`
    const arc = (x: number, k: number) =>
      ln(`M${x - 9} ${E + 4 * k}Q${x} ${E - 9 * k} ${x + 9} ${E + 4 * k}`, ink, 6)
    const eyes = {
      pills: () => pill(34) + pill(66),
      tall: () => pill(37, 11, 34) + pill(63, 11, 34),
      round: () => pill(34, 18, 18) + pill(66, 18, 18),
      wide: () => pill(28) + pill(72),
      close: () => pill(41) + pill(59),
      aside: () => pill(44) + pill(73),
      lean: () => pill(35, 13, 26, 16) + pill(65, 13, 26, 16),
      odd: () => pill(34, 16, 31) + pill(67, 11, 18),
      happy: () => arc(33, 1) + arc(67, 1),
      wink: () => pill(34) + arc(67, 1),
      sleepy: () => arc(33, -1) + arc(67, -1),
      hopeful: () => pill(34, 13, 26, 8) + pill(66, 13, 26, -8),
    }[p.eyes]()
    return {
      main: c,
      body: `<g transform="translate(50 50) rotate(${lean}) scale(.84) translate(-50 -50)">${form(FORMS[p.form], c, art)}<g transform="translate(${gaze} 0)">${eyes}</g></g>`,
    }
  },
})
