import { el, type Attrs } from '../svg.ts'
import { blobStyle, type BlobOptions } from './blob.ts'
import { formOutline, GRADIENT_FORMS, type GradientForm } from './gradient-forms.ts'
import { SUNRISE } from '../parts/eyes.ts'
import { known } from '../parts/known.ts'
import { ALL_FAMILIES } from '../parts/shape.ts'
import { BLOB_NATIVE, BLOB_OPTIONS } from './blob.ts'
import { lch } from './paint.ts'

export type { GradientForm } from './gradient-forms.ts'
export type GradientOptions = BlobOptions & {
  /** Gradient's own smooth outline, seeded by default (2.0). Ignored when `family` is set. */
  form?: GradientForm
  /** `classic` (default) is the shared set. `sunrise`: each eye is a small sunrise in the body’s own colours. */
  eyes?: 'classic' | 'sunrise'
}
const FORM_NAMES = Object.keys(GRADIENT_FORMS) as GradientForm[]

/** Liquid light: a wide sweep of hues away from one light, a bright rim and a soft inner glow. */
const style = blobStyle<GradientOptions>(
  'gradient',
  ({ rng, id }, d, b, color, finish) => {
    const base = color(lch(b.l, b.c, b.h))
    const g = rng.fork('mesh')
    // The hues sweep one way round the wheel, so neighbouring stops never mix to grey.
    const s = g.next() < 0.5 ? 1 : -1
    const h2 = b.h + s * g.float(50, 90)
    const h3 = b.h - s * g.float(35, 65)
    const h4 = h2 + s * g.float(45, 75)
    // One light, up and to one side; the colours run away from it.
    const a = g.float(-2.5, -1.3)
    const [x, y] = [Math.cos(a) / 2, Math.sin(a) / 2]
    const at = (k: number) => ({ cx: 0.5 + x * k, cy: 0.5 + y * k })
    const tone = (dl: number, h: number) => color(lch(Math.min(0.95, b.l + dl), b.c, h))
    const tint = lch(0.96, b.c * 0.5, h3)
    const axis = { x1: 0.5 + x, y1: 0.5 + y, x2: 0.5 - x, y2: 0.5 - y }
    const grad = (tag: string, n: string, attrs: Attrs, stops: [number, string, number?][]) =>
      el(
        tag,
        { id: id(n), ...attrs },
        stops
          .map(([offset, c, o]) => el('stop', { offset, 'stop-color': c, 'stop-opacity': o }))
          .join(''),
      )
    const paint = (n: string, more: Attrs = {}) =>
      el('path', { d, fill: `url(#${id(n)})`, ...more })
    // The finish light replaces the gleam.
    const flat = finish === 'flat'
    return {
      defs:
        grad('linearGradient', 'f', axis, [
          [0, tone(0.1, h4)],
          [0.26, tone(0.05, h2)],
          [0.52, base],
          [1, tone(-0.07, h3)],
        ]) +
        grad('radialGradient', 'g', { ...at(-0.45), r: 0.45 }, [
          [0, tint, 0.7],
          [1, tint, 0],
        ]) +
        grad('linearGradient', 'r', axis, [
          [0, '#fff', 0.95],
          [0.4, '#fff', 0],
          [0.7, tint, 0],
          [1, tint, 0.9],
        ]) +
        (flat
          ? grad('radialGradient', 'l', { ...at(0.55), r: 0.3 }, [
              [0, '#fff', 0.9],
              [0.4, '#fff', 0.3],
              [1, '#fff', 0],
            ])
          : ''),
      body:
        paint('f') +
        paint('g') +
        (flat ? paint('l') : '') +
        el('path', { d, fill: 'none', stroke: `url(#${id('r')})`, 'stroke-width': 2.2 }),
    }
  },
  (ctx, opts) => {
    // A set family asks for the Morph genome outline; otherwise Gradient draws its own forms.
    if (ALL_FAMILIES.includes(opts.family!) && !known(GRADIENT_FORMS, opts.form)) return undefined
    const o = formOutline(ctx.rng, opts.form)
    return { poly: o.poly, d: o.d, picks: { form: o.form } }
  },
  // Its own expression pick and a tone-on-tone face, so a seed's Gradient face is not its Morph one.
  { salt: 'gradient-face', look: 'tone', own: SUNRISE },
)
export const gradient: typeof style = {
  ...style,
  // `family` (the Morph outlines) still works but is left out: it replaces `form`, moving that pick.
  options: { form: FORM_NAMES, eyes: ['classic', 'sunrise'], ...BLOB_OPTIONS },
  native: BLOB_NATIVE,
}
