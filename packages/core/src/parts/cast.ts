import type { Rng } from '../prng.ts'
import { num } from '../svg.ts'
import { known } from './known.ts'

/**
 * The expressions Moji, Inkwell and Isometric share: funny, happy, moody or cocky, never mean. Each
 * style draws its own eyes and mouths; this is only which parts go together.
 */
export type CastExpression =
  | 'calm'
  | 'happy'
  | 'content'
  | 'grin'
  | 'beam'
  | 'laugh'
  | 'giggle'
  | 'love'
  | 'starry'
  | 'proud'
  | 'wink'
  | 'cheeky'
  | 'whistle'
  | 'smug'
  | 'cool'
  | 'boss'
  | 'meh'
  | 'moody'
  | 'dreamy'
  | 'sleepy'
  | 'yawn'
  | 'shy'
  | 'thinking'
  | 'curious'
  | 'wow'
  | 'oops'
  | 'chuffed'
  | 'gleeful'
  | 'smitten'
  | 'thrilled'
  | 'silly'
  | 'goofy'
  | 'humming'
  | 'sly'
  | 'sassy'
  | 'chill'
  | 'sulky'
  | 'bored'
  | 'awkward'
export type CastEye =
  | 'dot'
  | 'arc'
  | 'lid'
  | 'half'
  | 'wide'
  | 'side'
  | 'up'
  | 'squint'
  | 'heart'
  | 'star'
  | 'shades'
  | 'wink'
export type CastBrow = 'flat' | 'up' | 'raise' | 'high' | 'worry'
export type CastMouth =
  | 'soft'
  | 'smile'
  | 'grin'
  | 'laugh'
  | 'cat'
  | 'smirk'
  | 'tongue'
  | 'whistle'
  | 'flat'
  | 'side'
  | 'pout'
  | 'o'
  | 'yawn'
export type CastSpec = {
  eyes: CastEye
  brow: CastBrow
  mouth: CastMouth
  mark?: 'blush' | 'note' | 'zzz' | 'sweat'
}

export const CAST: Record<CastExpression, CastSpec> = {
  calm: { eyes: 'dot', brow: 'flat', mouth: 'soft' },
  happy: { eyes: 'dot', brow: 'up', mouth: 'smile' },
  content: { eyes: 'arc', brow: 'up', mouth: 'smile', mark: 'blush' },
  grin: { eyes: 'dot', brow: 'up', mouth: 'grin' },
  beam: { eyes: 'arc', brow: 'up', mouth: 'grin', mark: 'blush' },
  laugh: { eyes: 'squint', brow: 'high', mouth: 'laugh' },
  giggle: { eyes: 'arc', brow: 'up', mouth: 'cat', mark: 'blush' },
  love: { eyes: 'heart', brow: 'up', mouth: 'grin' },
  starry: { eyes: 'star', brow: 'high', mouth: 'grin' },
  proud: { eyes: 'arc', brow: 'raise', mouth: 'smirk' },
  wink: { eyes: 'wink', brow: 'raise', mouth: 'smile' },
  cheeky: { eyes: 'wink', brow: 'up', mouth: 'tongue' },
  whistle: { eyes: 'side', brow: 'raise', mouth: 'whistle', mark: 'note' },
  smug: { eyes: 'half', brow: 'raise', mouth: 'smirk' },
  cool: { eyes: 'shades', brow: 'flat', mouth: 'smirk' },
  // Cocky, not cross: one raised brow. No brow ever slopes in and down.
  boss: { eyes: 'dot', brow: 'raise', mouth: 'smirk' },
  meh: { eyes: 'up', brow: 'flat', mouth: 'side' },
  moody: { eyes: 'half', brow: 'worry', mouth: 'pout' },
  dreamy: { eyes: 'lid', brow: 'up', mouth: 'soft', mark: 'blush' },
  sleepy: { eyes: 'lid', brow: 'flat', mouth: 'o', mark: 'zzz' },
  yawn: { eyes: 'lid', brow: 'high', mouth: 'yawn' },
  shy: { eyes: 'dot', brow: 'worry', mouth: 'soft', mark: 'blush' },
  thinking: { eyes: 'side', brow: 'raise', mouth: 'side' },
  curious: { eyes: 'wide', brow: 'raise', mouth: 'o' },
  wow: { eyes: 'wide', brow: 'high', mouth: 'yawn' },
  // Sheepish, not scared: a small sideways mouth and a sweat drop, never clenched teeth.
  oops: { eyes: 'wide', brow: 'worry', mouth: 'side', mark: 'sweat' },
  // 2.0: new pairings of the same parts, so every style that draws the parts draws these too.
  chuffed: { eyes: 'squint', brow: 'up', mouth: 'grin', mark: 'blush' },
  gleeful: { eyes: 'arc', brow: 'high', mouth: 'laugh' },
  smitten: { eyes: 'heart', brow: 'up', mouth: 'soft', mark: 'blush' },
  thrilled: { eyes: 'star', brow: 'high', mouth: 'laugh' },
  silly: { eyes: 'squint', brow: 'high', mouth: 'tongue' },
  goofy: { eyes: 'up', brow: 'high', mouth: 'tongue' },
  humming: { eyes: 'lid', brow: 'up', mouth: 'whistle', mark: 'note' },
  sly: { eyes: 'side', brow: 'raise', mouth: 'smirk' },
  sassy: { eyes: 'wink', brow: 'raise', mouth: 'smirk' },
  chill: { eyes: 'shades', brow: 'up', mouth: 'smile' },
  sulky: { eyes: 'up', brow: 'worry', mouth: 'pout' },
  bored: { eyes: 'half', brow: 'flat', mouth: 'flat' },
  awkward: { eyes: 'side', brow: 'worry', mouth: 'side', mark: 'sweat' },
}
const NAMES = /* @__PURE__ */ Object.keys(CAST) as CastExpression[]

/** Always takes its draw, so a set expression never shifts the others. */
export function pickCast(g: Rng, asked: unknown): CastExpression {
  const drawn = g.pick(NAMES)
  return known(CAST, asked) ?? drawn
}

const at = (x: number, y: number, scale: number, d: string, fill: string) =>
  `<path transform="translate(${num(x)} ${num(y)}) scale(${num(scale)})" d="${d}" fill="${fill}"/>`
export const heart = (x: number, y: number, scale: number, fill: string): string =>
  at(
    x,
    y,
    scale,
    'M0 4C-2 2.6 -5.4 .2 -4.4 -2.6C-3.5 -4.8 -.8 -4.4 0 -2C.8 -4.4 3.5 -4.8 4.4 -2.6C5.4 .2 2 2.6 0 4Z',
    fill,
  )
export const spark = (x: number, y: number, scale: number, fill: string): string =>
  at(x, y, scale, 'M0 -5Q.9 -.9 5 0Q.9 .9 0 5Q-.9 .9 -5 0Q-.9 -.9 0 -5Z', fill)
