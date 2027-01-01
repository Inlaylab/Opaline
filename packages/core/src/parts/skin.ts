import type { Rng } from '../prng.ts'
import { col, lineOn, type Lch } from './family.ts'
import { lch } from '../styles/paint.ts'
import {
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
  type HairTone,
  type SkinName,
  type SkinTone,
} from './people.ts'

/** The seed's own hue or its companion, as a dye. */
export type Dye = 'own' | 'mate'
export const LOOKS = {
  skin: SKIN_OPTION,
  haircolor: /* @__PURE__ */ [...HAIR_NAMES, 'own', 'mate'] as readonly (HairName | Dye)[],
}
export type Look = {
  skin: Lch
  tone: SkinTone
  hair: Lch
  /** A lighter and a darker shade of the hair, for strands. */
  light: Lch
  dark: Lch
  grey: boolean
  keep: string[]
  /** For `toJSON`: the skin's place in `SKIN_NAMES`, and the hair colour's name. */
  picks: { skin: number; haircolor: string }
}
/** Skin and hair for one avatar, each from its own draw, so neither is tied to the other. */
export function look(
  rng: Rng,
  g: Rng,
  opts: { skin?: unknown; haircolor?: unknown },
  h: number,
  o: number,
  dyes = 0.14,
): Look {
  const drawn = drawSkin(rng)
  const asked = SKIN_NAMES.indexOf(opts.skin as SkinName)
  const at = asked < 0 ? drawn : asked
  const natural = g.pick(HAIR_DRAW)
  const dyed = g.next() < dyes
  const to = g.pick(['own', 'mate'] as const)
  const known = LOOKS.haircolor.includes(opts.haircolor as HairName)
  const dye = known ? opts.haircolor : dyed ? to : ''
  const isDye = dye === 'own' || dye === 'mate'
  const i = known && !isDye ? HAIR_NAMES.indexOf(opts.haircolor as HairName) : natural
  const nt: HairTone = hairTone(i)
  const hair: Lch = isDye ? [0.62, 0.16, dye === 'own' ? h : o] : [nt.l, nt.c, nt.h]
  const tone = skinTone(at)
  return {
    skin: SKIN_LCH[at]!,
    tone,
    hair,
    light: [hair[0] + (hair[0] < 0.35 ? 0.14 : 0.08), hair[1], hair[2]],
    dark: [hair[0] - 0.08, hair[1], hair[2]],
    grey: !isDye && isGrey(i),
    picks: { skin: at, haircolor: isDye ? dye : HAIR_NAMES[i]! },
    keep: [tone.b, tone.s, tone.d, tone.hi, ...(isDye ? [] : [nt.b, nt.s, nt.hi])],
  }
}

/** A cloth colour with yellows lifted: at middling lightness they turn to olive and mud. */
export const clean = ([l, c, h]: Lch): Lch => {
  const t = ((h % 360) + 360) % 360
  return t > 58 && t < 122 ? [Math.max(l, 0.8), Math.min(c + 0.01, 0.15), h] : [l, c, h]
}

/**
 * The line for a face on this skin: `ink` on light and mid tones, a warm tan from the skin's own
 * family on deep ones. Never cream or white: pale features on deep skin read as a caricature.
 */
export const lineFor = (skin: Lch, ink: string): string => (skin[0] < 0.5 ? lineOn(col(skin)) : ink)
/** Lips that belong to the skin: `red` on light and mid tones, a soft plum rose on deep ones. */
export const lipsFor = (skin: Lch, red: string): string =>
  skin[0] < 0.5 ? lch(0.53, 0.13, 14) : red
