import type { Rendered, Style } from '../create.ts'
import { ellipse, path, tidy } from '../parts/draw.ts'
import { drawOr, known } from '../parts/known.ts'
import { pickBase } from '../parts/palette.ts'
import { tiled, type PersonaShape } from '../parts/persona.ts'
import { linear, radial, rr, stop } from '../parts/shapes.ts'
import { SHAPES } from '../parts/tile.ts'
import { escapeXml } from '../svg.ts'
import { FONT, letters } from './initials.ts'
import { lch } from './paint.ts'

/** The glass piece the mark sits on; `full` fills the whole tile. */
export type GlassForm = 'panel' | 'disc' | 'drop' | 'full'
export type GlassOptions = {
  /** A team or company name. One word shows its first letter; several show the first and last. */
  text?: string
  form?: GlassForm
  /** Default `squircle`. */
  shape?: PersonaShape
}

const FORMS: Record<GlassForm, string> = {
  panel: rr(16, 16, 68, 68, 21),
  disc: 'M50 16A34 34 0 1 1 50 84A34 34 0 1 1 50 16Z',
  drop: 'M50 16C69 16 84 31 84 50C84 69 69 84 50 84H16V50C16 31 31 16 50 16Z',
  full: 'M0 0H100V100H0Z',
}
export const GLASS_FORMS = Object.keys(FORMS) as GlassForm[]

/**
 * The 1 or 2 letters Glass shows. Own `text` splits at whitespace: one word gives its first
 * letter, several give the first and last. Without text, the Initials rule on the seed. Code points,
 * like Initials, so every engine agrees.
 */
export function glassMark(seed: string, text?: string): string {
  const words = typeof text === 'string' ? text.trim().split(/\s+/).filter(Boolean) : []
  if (!words.length) return letters(seed)
  const first = Array.from(words[0]!)[0]!
  const last = words.length > 1 ? Array.from(words[words.length - 1]!)[0]! : ''
  return (first + last).toUpperCase()
}

/** Liquid-glass monograms for teams, orgs and workspaces. */
export const glass: Style<GlassOptions> = {
  name: 'glass',
  defaults: { shape: 'squircle' },
  render({ rng, id, seed }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('glass')
    const h = pickBase(rng, 'vivid').h
    const form = drawOr(g, opts.form, GLASS_FORMS)
    const blobs = Array.from(
      { length: 3 },
      () =>
        [
          g.float(12, 88),
          g.float(12, 88),
          g.float(30, 44),
          g.pick([45, -45, 160, 95, -100]),
        ] as const,
    )
    const U = (n: string) => `url(#${id(n)})`
    const mark = glassMark(seed, opts.text) || '·'
    const full = form === 'full'
    const GP = FORMS[form]
    // Yellow-green hues go muddy at depth, so they lighten and lean warm.
    const yl = Math.max(0, 1 - Math.abs(((h - 88 + 540) % 360) - 180) / 50)
    const defs = [
      linear(
        id('gb'),
        1,
        1,
        stop(0, lch(0.62 + 0.12 * yl, 0.15, h - 18 * yl)) +
          stop(1, lch(0.42 + 0.16 * yl, 0.16, h + 38)),
      ) +
        blobs
          .map(([, , , dh], i) =>
            radial(
              id('gl' + i),
              0.5,
              0.5,
              0.5,
              stop(0, lch(0.8, 0.17, h + dh), 0.95) +
                stop(0.6, lch(0.75, 0.16, h + dh), 0.4) +
                stop(1, lch(0.7, 0.15, h + dh), 0),
            ),
          )
          .join('') +
        linear(
          id('ge'),
          1,
          1,
          stop(0, '#fff', 0.95) + stop(0.45, '#fff', 0.12) + stop(1, '#fff', 0.6),
        ) +
        linear(
          id('gg'),
          0,
          1,
          stop(0, '#fff', 0.5) + stop(0.5, '#fff', 0.06) + stop(1, '#fff', 0),
        ) +
        `<clipPath id="${id('gc')}"><path d="${GP}"/></clipPath>`,
    ]
    const r1 = (n: number) => Math.round(n * 10) / 10
    const blobS = blobs
      .map(
        ([x, y, r], i) =>
          `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${U('gl' + i)}"/>`,
      )
      .join('')
    const fs = ([...mark].length > 1 ? 35 : 44) * (full ? 1.15 : 1)
    const text = (fill: string) =>
      `<text x="50" y="50" dy=".35em" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="${fs}" letter-spacing="-1" fill="${fill}">${escapeXml(mark)}</text>`
    const fig =
      blobS +
      (full ? '' : path(GP, '#000', 'opacity=".18" transform="translate(0 3.5)"')) +
      `<g clip-path="url(#${id('gc')})"><g transform="translate(50 50) scale(1.3) translate(-50 -50) translate(-5 4)">${blobS}</g>${path(GP, '#fff', 'opacity=".2"')}<rect width="100" height="56" fill="${U('gg')}"/>${ellipse(50, 98, 44, 16, '#fff', 'opacity=".14"')}${full ? path('M-10 46L46 -10H62L-10 62Z', '#fff', 'opacity=".14"') : ''}</g>` +
      (full ? '' : path(GP, 'none', `stroke="${U('ge')}" stroke-width="1.8"`)) +
      `<g opacity=".22" transform="translate(0 1.8)">${text('#000')}</g>` +
      text('#fff')
    const shape = opts.shape === 'none' ? 'none' : (known(SHAPES, opts.shape) ?? 'squircle')
    const body = tiled(
      `<rect width="100" height="100" fill="${U('gb')}"/>`,
      fig,
      defs,
      id,
      shape,
      null,
    )
    const picks: Record<string, unknown> = { form, text: mark }
    if (shape !== 'squircle') picks.shape = shape
    return { defs: defs.join(''), body: tidy(body), picks }
  },
}
