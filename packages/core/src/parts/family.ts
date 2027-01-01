import type { Rendered, RenderContext, Style } from '../create.ts'
import { contrast, cssVar } from '../color.ts'
import type { Rng } from '../prng.ts'
import { lch } from '../styles/paint.ts'
import { tidy } from './draw.ts'
import { known } from './known.ts'
import { BODY_COLOR_NAMES, pickBase, type BodyColor, type PaletteName } from './palette.ts'
import { SHAPES, type Shape } from './tile.ts'

/**
 * The styles drawn to one set of rules: one family, a different character per style.
 * They share the seed's hue, one light from the top left and a round frame, all kept here. Faces are
 * never shared: every style draws its own from what it is made of. See docs/avatar-rules.md.
 */
export type Tone = 'pale' | 'mid' | 'deep'
type Table = Readonly<Record<string, readonly string[]>>
/** The options of a style with these parts. */
export type FamilyOptions<T extends Table> = { [K in keyof T]?: T[K][number] } & {
  /** The main hue. Unset: the seed's own, the same in every style. */
  color?: BodyColor
  /** How deep the background is. */
  tone?: Tone
  palette?: PaletteName
  /** `circle` unless set. `none` removes the background. */
  shape?: Shape | 'none'
}
/** Lightness, chroma and hue. */
export type Lch = readonly [number, number, number]

const TONES: Record<Tone, Lch> = {
  pale: [0.92, 0.05, 0],
  mid: [0.82, 0.105, 0],
  deep: [0.44, 0.11, 0],
}
/** The plane turned away from the light: a side of the drawing, in one flat shade. */
const SIDE = 'M70 -4C82 28 80 70 58 106H106V-4Z'

/** A colour, with pale cyans calmed: at full chroma they turn neon beside every other hue. */
export const col = ([l, c, h]: Lch): string => {
  const cyan = l > 0.78 && Math.abs((((h % 360) + 360) % 360) - 205) < 35
  return lch(Math.min(1, Math.max(0, l)), cyan ? Math.min(c, 0.09) : c, h)
}
/** A rounded rectangle. */
export const box = (x: number, y: number, w: number, h: number, r: number, fill: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${fill}"/>`
/** A line that reads on `bg`: dark where dark is clear enough, else a lighter warm shade. */
export function lineOn(bg: string): string {
  const dark = lch(0.15, 0.03, 40)
  if (contrast(dark, bg) >= 3.9) return dark
  let l = 0.5
  while (l < 1 && contrast(lch(l, 0.06, 58), bg) < 3.3) l += 0.01
  return lch(Math.min(1, l), 0.06, 58)
}

export type Kit<T extends Table> = RenderContext & {
  g: Rng
  /** The drawn or asked part for each name. Change one here and `toJSON()` reports the change. */
  p: { -readonly [K in keyof T]: T[K][number] }
  opts: FamilyOptions<T>
  /** The own hue, its companion (may be the same) and a companion that always differs. */
  h: number
  m: number
  o: number
  deep: boolean
  tone: Tone
  /** `svg` cut to the outline `d`. */
  inside(d: string, svg: string): string
  /** A solid shape: its colour, any art on it, then the shade on the right. */
  form(d: string, c: Lch, art?: string, plane?: string): string
}
type Drawn = {
  body: string
  picks?: Record<string, unknown>
  keep?: readonly string[]
  /** The body's colour, which a page can set as `--avatar-c1`. */
  main?: Lch
  /** A `<style>` from `motion()`, if the drawing moves. */
  css?: string
}

/**
 * A style of the family. `parts` is both the seeded pool and the option list; `more` are options the
 * style draws itself. `rare` is the share of seeds that get anything but a part's first value.
 */
export function family<T extends Table, M extends Table = {}>(spec: {
  name: string
  parts: T
  more?: M
  rare?: { [K in keyof T]?: number }
  palettes: readonly PaletteName[]
  /** Values of `more` that change nothing, so setting one keeps the ids. */
  defaults?: { [K in keyof M]?: M[K][number] }
  /** The background's shape when none is asked for. */
  frame?: Shape
  draw(kit: Kit<T & M>): Drawn
}): Style<FamilyOptions<T & M>> {
  const { name, parts, more, rare = {} as { [K in keyof T]?: number }, frame = 'circle' } = spec
  return {
    name,
    ...(spec.defaults && { defaults: spec.defaults as FamilyOptions<T & M> }),
    options: {
      ...parts,
      ...more,
      color: BODY_COLOR_NAMES,
      tone: Object.keys(TONES),
      palette: spec.palettes,
      shape: [...Object.keys(SHAPES), 'none'],
    },
    render(ctx, opts): Rendered {
      const asked = opts as Record<string, unknown>
      const g = ctx.rng.fork(name)
      const p = {} as Record<string, string>
      // Two draws a part, always taken, so a set option never moves another.
      for (const k in parts) {
        const list = parts[k]!
        const drawn = g.pick(list)
        const common = g.next() >= (rare[k] ?? 1)
        p[k] = list.includes(asked[k] as string) ? (asked[k] as string) : common ? list[0]! : drawn
      }
      const { h } = pickBase(ctx.rng, 'vivid', opts.color)
      const turn = g.pick([0, 35, -35, 180, 120, -120])
      const drawnTone = g.pick(['pale', 'mid', 'deep'] as const)
      const tone = known(TONES, opts.tone) ?? drawnTone
      const [l, c] = TONES[tone]
      let defs = ''
      let n = 0
      const clip = (d: string, svg: string) => {
        const id = ctx.id('c' + n++)
        defs += `<clipPath id="${id}"><path d="${d}"/></clipPath>`
        return `<g clip-path="url(#${id})">${svg}</g>`
      }
      const {
        body: drawn,
        picks,
        keep,
        main,
        css = '',
      } = spec.draw({
        ...ctx,
        g,
        p: p as Kit<T & M>['p'],
        opts,
        h,
        m: h + turn,
        o: h + (turn || 150),
        tone,
        deep: tone === 'deep',
        inside: clip,
        form: (d, c, art = '', plane = SIDE) => {
          const shade = lch(
            Math.max(0, c[0] - 0.28),
            c[1] + 0.03,
            c[2] + (c[2] % 360 < 115 ? -18 : 18),
          )
          return (
            `<path d="${d}" fill="${col(c)}"/>` +
            clip(
              d,
              `${art}<path d="${plane}" fill="${shade}" fill-opacity="${c[0] < 0.4 ? 0.5 : 0.3}"/>`,
            )
          )
        },
      })
      const own = main && col(main)
      const body = own ? drawn.replaceAll(`"${own}"`, `"${cssVar(1, own)}"`) : drawn
      const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? frame)
      const svg =
        shape === 'none'
          ? body
          : clip(
              SHAPES[shape],
              `<path d="M0 0H100V100H0Z" fill="var(--avatar-bg, ${lch(l, c, h)})"/>${body}`,
            )
      return {
        defs: tidy(defs) + css,
        body: tidy(svg),
        picks: {
          ...p,
          ...picks,
          tone,
          hue: Math.round(h),
          ...(BODY_COLOR_NAMES.includes(opts.color!) && { color: opts.color }),
          ...(shape !== frame && { shape }),
        },
        ...(keep && { keep }),
      }
    },
  }
}
