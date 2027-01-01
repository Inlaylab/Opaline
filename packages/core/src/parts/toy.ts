/**
 * Shared by the toy sticker styles (Snacks, Mascots, Peekers): a toy face, the die-cut sticker
 * edge, a soft shine and the backdrop colours. Ported from the lab's round 4.
 */
import { ci, ell, f1, lch, ln, p } from './kit.ts'

export type ToyEyes = 'round' | 'shine' | 'happy' | 'wink' | 'sleepy'
export type ToyMouth = 'smile' | 'open' | 'grin' | 'smirk' | 'tongue' | 'flat'
export type ToyBackdrop = 'pastel' | 'bright' | 'cream'

/** Each eye and mouth with its mood (happy, funny, cocky or moody). */
export const R4_EYES: Record<ToyEyes, string> = {
  round: 'happy',
  shine: 'funny',
  happy: 'happy',
  wink: 'cocky',
  sleepy: 'moody',
}
export const R4_MOUTH: Record<ToyMouth, string> = {
  smile: 'happy',
  open: 'funny',
  grin: 'happy',
  smirk: 'cocky',
  tongue: 'funny',
  flat: 'moody',
}
export const TOY_EYES = /* @__PURE__ */ Object.keys(R4_EYES) as readonly ToyEyes[]
export const TOY_MOUTH = /* @__PURE__ */ Object.keys(R4_MOUTH) as readonly ToyMouth[]
export const TOY_BACKDROP: readonly ToyBackdrop[] = ['pastel', 'bright', 'cream']
export const R4_PUPIL = '#2a1f1c'
export const R4_TONGUE = '#ef7a8e'

export type ToyFaceOpts = {
  dx?: number
  my?: number
  noCheeks?: boolean
  blush?: string
  eyeLine?: string | null
}

/** Eyes at cx±dx on line cy, mouth at my; k scales everything; `line` strokes arcs and mouths. */
export function toyFace(
  cx: number,
  cy: number,
  k: number,
  eyes: ToyEyes,
  mouth: ToyMouth,
  line: string,
  o: ToyFaceOpts = {},
): string {
  const dx = (o.dx || 8) * k
  const r = 4.4 * k
  const my = o.my ?? cy + 9.5 * k
  const w = k * 1.7
  const shut = (x: number, up: boolean) =>
    ln(
      up
        ? `M${f1(x - r)} ${f1(cy + r * 0.35)}Q${f1(x)} ${f1(cy - r * 1.05)} ${f1(x + r)} ${f1(cy + r * 0.35)}`
        : `M${f1(x - r)} ${f1(cy - r * 0.2)}Q${f1(x)} ${f1(cy + r * 0.85)} ${f1(x + r)} ${f1(cy - r * 0.2)}`,
      o.eyeLine || line,
      w,
    )
  const open = (x: number, big: boolean) =>
    ell(x, cy, r * (big ? 1.08 : 1), r * (big ? 1.18 : 1.1), '#fff') +
    ci(x + 0.35 * k, cy + 0.55 * k, r * 0.64, R4_PUPIL) +
    ci(x - 0.6 * k, cy - 0.75 * k, r * (big ? 0.32 : 0.26), '#fff') +
    ci(x + 1.4 * k, cy + 1.5 * k, r * 0.12, '#fff')
  let s = ''
  for (const [x, side] of [
    [cx - dx, -1],
    [cx + dx, 1],
  ] as const)
    s +=
      eyes === 'happy'
        ? shut(x, true)
        : eyes === 'sleepy'
          ? shut(x, false)
          : eyes === 'wink' && side > 0
            ? shut(x, true)
            : open(x, eyes === 'shine')
  if (!o.noCheeks)
    s +=
      ell(cx - dx - 3 * k, cy + 5.6 * k, 3.2 * k, 1.9 * k, o.blush || '#f59aa8', 'opacity=".55"') +
      ell(cx + dx + 3 * k, cy + 5.6 * k, 3.2 * k, 1.9 * k, o.blush || '#f59aa8', 'opacity=".55"')
  const X = (n: number) => f1(cx + n * k)
  const Y = (n: number) => f1(my + n * k)
  const M: Record<ToyMouth, () => string> = {
    smile: () => ln(`M${X(-5)} ${Y(0)}Q${X(0)} ${Y(4.6)} ${X(5)} ${Y(0)}`, line, w),
    open: () =>
      p(
        `M${X(-4.2)} ${Y(-0.4)}Q${X(0)} ${Y(0.6)} ${X(4.2)} ${Y(-0.4)}Q${X(3.6)} ${Y(6)} ${X(0)} ${Y(6.2)}Q${X(-3.6)} ${Y(6)} ${X(-4.2)} ${Y(-0.4)}Z`,
        R4_PUPIL,
      ) + ell(cx, my + 4.3 * k, 2.2 * k, 1.3 * k, R4_TONGUE),
    grin: () =>
      p(
        `M${X(-5.6)} ${Y(-0.6)}Q${X(0)} ${Y(0.8)} ${X(5.6)} ${Y(-0.6)}Q${X(4.6)} ${Y(5.6)} ${X(0)} ${Y(5.8)}Q${X(-4.6)} ${Y(5.6)} ${X(-5.6)} ${Y(-0.6)}Z`,
        R4_PUPIL,
      ) +
      p(
        `M${X(-5)} ${Y(-0.3)}Q${X(0)} ${Y(1)} ${X(5)} ${Y(-0.3)}L${X(4.4)} ${Y(1.6)}Q${X(0)} ${Y(2.6)} ${X(-4.4)} ${Y(1.6)}Z`,
        '#fff',
      ),
    smirk: () => ln(`M${X(-4.6)} ${Y(1)}Q${X(1)} ${Y(3.4)} ${X(5)} ${Y(-1.4)}`, line, w),
    tongue: () =>
      ln(`M${X(-5)} ${Y(0)}Q${X(0)} ${Y(4.4)} ${X(5)} ${Y(0)}`, line, w) +
      p(
        `M${X(0.4)} ${Y(2.6)}Q${X(0.6)} ${Y(6.4)} ${X(2.8)} ${Y(6.2)}Q${X(4.6)} ${Y(5.6)} ${X(3.8)} ${Y(1.6)}Z`,
        R4_TONGUE,
      ),
    flat: () => ln(`M${X(-3.6)} ${Y(1)}Q${X(0)} ${Y(1.8)} ${X(3.6)} ${Y(1)}`, line, w),
  }
  return s + M[mouth]()
}

/** A soft white highlight. */
export const shine = (x: number, y: number, rx: number, ry: number, a = 0.5): string =>
  ell(x, y, rx, ry, '#fff', `opacity="${a}"`)

/** The backdrop colour behind a sticker. */
export const groundOf = (kind: ToyBackdrop, h: number): string =>
  ({
    pastel: lch(0.92, 0.05, h),
    bright: lch(0.8, 0.12, h),
    cream: lch(0.95, 0.03, 85),
  })[kind]

/**
 * The bare geometry of drawn art: colours, opacities and clipped parts gone, so a `<use>` can paint
 * it in one colour. Lines keep `fill="none"` and widen by `extra`.
 */
export const silhouette = (art: string, extra = 0): string =>
  art
    .replace(/<clipPath[\s\S]*?<\/clipPath>/g, '')
    .replace(/<\w+[^>]*clip-path="[^"]*"[^>]*\/>/g, '')
    .replace(
      / (?:fill|stroke)="(?!none")[^"]*"| (?:fill-|stroke-)?opacity="[^"]*"| stroke-dasharray="[^"]*"/g,
      '',
    )
    .replace(/ stroke-width="([\d.]+)"/g, (_, w: string) => ` stroke-width="${f1(+w + extra)}"`)

/** A clip path in the outline of the art's filled parts (lines left out). */
export const clipOf = (cid: string, art: string): string =>
  `<clipPath id="${cid}">${silhouette(art).replace(/<path[^>]*fill="none"[^>]*\/>/g, '')}</clipPath>`

/**
 * A die-cut sticker edge without filters: the art's silhouette, kept once in `def`, drawn under
 * the art as a soft offset shadow and then a white edge `w` wide. Put `def` in the defs and
 * `under` before the art.
 */
export function sticker(sid: string, art: string, w = 5): { def: string; under: string } {
  const use = (paint: string, x: string) =>
    `<use href="#${sid}" fill="${paint}" stroke="${paint}" stroke-width="${f1(w)}" stroke-linejoin="round"${x}/>`
  return {
    def: `<g id="${sid}">${silhouette(art, w)}</g>`,
    under: use('#2a2140', ' opacity=".2" transform="translate(0 1.8)"') + use('#fff', ''),
  }
}
