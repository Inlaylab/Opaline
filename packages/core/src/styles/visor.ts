import type { Rendered, Style } from '../create.ts'
import {
  ci,
  ell,
  framed,
  hueOf,
  lch,
  ln,
  p,
  pk,
  poly,
  rr,
  shapeOf,
  SHAPE_NAMES,
  two,
} from '../parts/kit.ts'
import { motion, MOTIONS, type Motion } from '../parts/motion.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type VisorHead = 'box' | 'round' | 'octa' | 'tv' | 'pod' | 'helm'
export type VisorTop =
  'ears' | 'antennae' | 'antenna' | 'headphones' | 'horns' | 'crest' | 'bolts' | 'sprout' | 'none'
export type VisorEyes = 'dots' | 'arcs' | 'squint' | 'hearts' | 'pills' | 'wink' | 'lines' | 'uwu'
export type VisorMouth = 'smile' | 'grille' | 'o' | 'grin' | 'flat' | 'smirk'
/** The colour of the glowing face. */
export type VisorScheme = 'cyan' | 'pink' | 'lime' | 'amber' | 'white'
/** The shoulders under the neck. */
export type VisorBody = 'dome' | 'box' | 'pads' | 'collar' | 'puffy'
/** The screen: dark glass, a coloured one, a light one or clear glass over the face. */
export type VisorTone = 'dark' | 'tinted' | 'light' | 'clear'
export type VisorOptions = {
  head?: VisorHead
  top?: VisorTop
  eyes?: VisorEyes
  mouth?: VisorMouth
  scheme?: VisorScheme
  body?: VisorBody
  tone?: VisorTone
  palette?: PaletteName
  /** Default `squircle`. */
  shape?: PersonaShape
  /** `idle`: a slow blink and a gentle bob. Off under reduced motion. */
  motion?: Motion
}

export const VISOR_HEAD: readonly VisorHead[] = ['box', 'round', 'octa', 'tv', 'pod', 'helm']
export const VISOR_TOP: readonly VisorTop[] = [
  'ears',
  'antennae',
  'antenna',
  'headphones',
  'horns',
  'crest',
  'bolts',
  'sprout',
  'none',
]
export const VISOR_EYES: readonly VisorEyes[] = [
  'dots',
  'arcs',
  'squint',
  'hearts',
  'pills',
  'wink',
  'lines',
  'uwu',
]
export const VISOR_MOUTH: readonly VisorMouth[] = ['smile', 'grille', 'o', 'grin', 'flat', 'smirk']
const GLOW: Record<VisorScheme, readonly [number, number, number]> = {
  cyan: [0.86, 0.13, 200],
  pink: [0.8, 0.15, 350],
  lime: [0.9, 0.17, 125],
  amber: [0.88, 0.15, 80],
  white: [0.96, 0.02, 250],
}
export const VISOR_SCHEME = Object.keys(GLOW) as readonly VisorScheme[]
export const VISOR_BODY: readonly VisorBody[] = ['dome', 'box', 'pads', 'collar', 'puffy']
export const VISOR_TONE: readonly VisorTone[] = ['dark', 'tinted', 'light', 'clear']

/** Head outline, screen (x, y, width, height, radius), and the top edge where the gear sits. */
const HEADS: Record<
  VisorHead,
  readonly [string, readonly [number, number, number, number, number], number]
> = {
  box: [rr(20, 20, 60, 54, 14), [27, 29, 46, 36, 9], 20],
  round: ['M50 16A31 31 0 1 1 49.9 16Z', [28, 33, 44, 30, 13], 16],
  octa: [
    poly([
      [38, 18],
      [62, 18],
      [80, 34],
      [80, 58],
      [64, 74],
      [36, 74],
      [20, 58],
      [20, 34],
    ]),
    [28, 32, 44, 32, 8],
    18,
  ],
  tv: [rr(17, 24, 66, 50, 9), [23, 31, 42, 36, 6], 24],
  pod: [rr(15, 28, 70, 42, 21), [24, 35, 52, 28, 14], 28],
  helm: [
    'M20 50C20 26 34 18 50 18C66 18 80 26 80 50V62Q80 74 68 74H32Q20 74 20 62Z',
    [26, 34, 48, 30, 12],
    18,
  ],
}

/** A toy helmet bot whose visor, dark, tinted, light or clear, shows a simple expression. */
export const visor: Style<VisorOptions> = {
  name: 'visor',
  defaults: { shape: 'squircle', motion: 'none' },
  options: {
    head: VISOR_HEAD,
    top: VISOR_TOP,
    eyes: VISOR_EYES,
    mouth: VISOR_MOUTH,
    scheme: VISOR_SCHEME,
    body: VISOR_BODY,
    tone: VISOR_TONE,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
    motion: MOTIONS,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('visor')
    const h = hueOf(rng)
    const head = pk(g, opts.head, VISOR_HEAD)
    const top = pk(g, opts.top, VISOR_TOP)
    const eyes = pk(g, opts.eyes, VISOR_EYES)
    const mouth = pk(g, opts.mouth, VISOR_MOUTH)
    const scheme = pk(g, opts.scheme, VISOR_SCHEME)
    const blush = g.next() < 0.45
    const accH = h + g.pick([120, 150, 180, 210])
    const body = pk(g, opts.body, VISOR_BODY)
    const tone = pk(g, opts.tone, VISOR_TONE)
    const main = lch(0.7, 0.14, h)
    const shade = lch(0.58, 0.13, h - 6)
    const acc = lch(0.78, 0.14, accH)
    const accD = lch(0.6, 0.14, accH)
    const dark = lch(0.32, 0.04, h)
    const [gL, gC, gH] = GLOW[scheme]
    // Screen fill and the colour of the face drawn on it, per tone.
    const [scr, gl] = (
      {
        dark: [lch(0.23, 0.04, 275), lch(gL, gC, gH)],
        tinted: [lch(0.6, 0.15, gH), lch(0.98, 0.03, gH)],
        light: [lch(0.95, 0.03, gH), lch(0.34, 0.1, gH)],
        clear: [lch(0.86, 0.05, h), lch(0.24, 0.05, h)],
      } as const
    )[tone]
    const bg = lch(0.93, 0.035, h + 60)
    const [hd, [sx, sy, sw, sh, sr], ty] = HEADS[head]
    const cx = sx + sw / 2
    const cy = sy + sh / 2
    const soft = head === 'octa' ? `stroke="${main}" stroke-width="6" stroke-linejoin="round"` : ''
    let back = ''
    let front = ''
    if (top === 'ears')
      back = two(
        p(
          `M24 ${ty + 14}L28 ${ty - 8}L44 ${ty + 3}Z`,
          main,
          `stroke="${main}" stroke-width="4" stroke-linejoin="round"`,
        ) + p(`M28 ${ty + 8}L30 ${ty - 2}L38 ${ty + 4}Z`, acc),
      )
    else if (top === 'antennae')
      back = two(ln(`M38 ${ty + 3}L31 ${ty - 10}`, dark, 2.4) + ci(31, ty - 11, 3.6, acc))
    else if (top === 'antenna')
      back =
        ln(`M50 ${ty + 1}V${ty - 11}`, dark, 2.4) +
        ci(50, ty - 12, 4.2, acc) +
        p(rr(44, ty - 3, 12, 5, 2.5), dark)
    else if (top === 'headphones') {
      back = ln(`M17 48C17 ${ty - 14} 83 ${ty - 14} 83 48`, dark, 4.4)
      front = two(p(rr(10, 37, 11, 24, 5.5), accD) + p(rr(13, 41, 5, 16, 2.5), acc))
    } else if (top === 'horns')
      back = two(
        p(
          `M29 ${ty + 8}Q25 ${ty - 8} 35 ${ty - 13}Q35 ${ty - 3} 41 ${ty + 4}Z`,
          acc,
          `stroke="${acc}" stroke-width="2" stroke-linejoin="round"`,
        ),
      )
    else if (top === 'crest')
      back = p(
        `M36 ${ty + 6}Q38 ${ty - 9} 45 ${ty - 3}Q50 ${ty - 15} 55 ${ty - 3}Q62 ${ty - 9} 64 ${ty + 6}Z`,
        acc,
      )
    else if (top === 'bolts')
      front = two(p(rr(12, 40, 9, 16, 3), dark) + p(rr(9, 44, 5, 8, 2), accD))
    else if (top === 'sprout')
      back =
        ln(`M50 ${ty + 1}V${ty - 9}`, lch(0.5, 0.12, 140), 2.2) +
        p(
          `M50 ${ty - 8}Q42 ${ty - 17} 37 ${ty - 10}Q44 ${ty - 5} 50 ${ty - 8}Z`,
          lch(0.72, 0.16, 140),
        ) +
        p(
          `M50 ${ty - 9}Q57 ${ty - 19} 63 ${ty - 13}Q57 ${ty - 6} 50 ${ty - 9}Z`,
          lch(0.78, 0.15, 135),
        )
    const lit = lch(gL, gC, gH)
    let s =
      {
        dome: p('M20 100C20 86 33 80 50 80C67 80 80 86 80 100Z', acc) + ci(50, 90, 3, lit),
        box:
          p(rr(23, 81, 54, 26, 8), acc) +
          p(rr(38, 86, 24, 9, 3), dark) +
          [44, 50, 56].map((x) => ci(x, 90.5, 1.6, lit)).join(''),
        pads:
          p('M22 100C22 90 34 83 50 83C66 83 78 90 78 100Z', acc) +
          two(p(rr(14, 83, 22, 13, 6.5), accD) + ln('M19 89.5H31', acc, 1.6)) +
          ci(50, 93, 3, lit),
        collar:
          p('M24 100C24 89 35 85 50 85C65 85 76 89 76 100Z', acc) +
          ln('M50 88V100', accD, 1.6) +
          ci(44, 93, 1.4, accD) +
          ci(44, 98, 1.4, accD),
        puffy:
          p('M15 100C15 87 28 80 50 80C72 80 85 87 85 100Z', acc) +
          ln('M21 91Q50 82 79 91M17 99Q50 90 83 99', accD, 1.8) +
          p(rr(44, 86, 12, 7, 2.5), dark) +
          ci(50, 89.5, 1.8, lit),
      }[body] +
      p(rr(42, 70, 16, 12, 3), dark) +
      (body === 'collar' ? p(rr(34, 77, 32, 9, 4.5), accD) + p(rr(38, 79, 24, 2.4, 1.2), acc) : '')
    // The head bobs on its neck; everything drawn from here on is the head.
    const b = s.length
    s += back + p(hd, main, soft)
    s +=
      p(rr(44, ty + 3.5, 12, 3.4, 1.7), acc) +
      ci(sx + 5, sy + sh + 5, 1.5, shade) +
      ci(sx + sw - 5, sy + sh + 5, 1.5, shade)
    if (head === 'tv')
      s += ci(74, 42, 3.4, acc) + ci(74, 52, 2.4, shade) + ln('M71 60H77M71 63.6H77', shade, 1.6)
    s +=
      p(rr(sx, sy, sw, sh, sr), scr, `stroke="${dark}" stroke-width="1.6"`) +
      p(rr(sx + 3, sy + 2.4, sw * 0.35, 2, 1), '#fff', 'opacity=".12"')
    // Clear glass: a pale inner plate seen through it, then glare streaks over the face.
    const glare =
      tone === 'clear'
        ? p(
            `M${sx + sw * 0.55} ${sy + 1}H${sx + sw * 0.72}L${sx + sw * 0.5} ${sy + sh - 1}H${sx + sw * 0.33}Z`,
            '#fff',
            'opacity=".2"',
          ) + p(rr(sx + 3, sy + 3, sw - 6, 2.4, 1.2), '#fff', 'opacity=".5"')
        : ''
    const ex = 8.6
    const ey = cy - 3.2
    const my = cy + 6.6
    const G = (d: string, w = 2.6) => ln(d, gl, w)
    let eyeS = ''
    for (const k of [-1, 1]) {
      const x = cx + k * ex
      eyeS +=
        eyes === 'dots'
          ? ci(x, ey, 3.2, gl)
          : eyes === 'arcs'
            ? G(`M${x - 4} ${ey + 1.8}Q${x} ${ey - 4.6} ${x + 4} ${ey + 1.8}`)
            : eyes === 'squint'
              ? G(`M${x - k * 3} ${ey - 3.4}L${x + k * 2.6} ${ey}L${x - k * 3} ${ey + 3.4}`)
              : eyes === 'hearts'
                ? p(
                    `M${x} ${ey + 3.6}C${x - 5.6} ${ey - 0.4} ${x - 3.6} ${ey - 5} ${x} ${ey - 2}C${x + 3.6} ${ey - 5} ${x + 5.6} ${ey - 0.4} ${x} ${ey + 3.6}Z`,
                    gl,
                  )
                : eyes === 'pills'
                  ? p(rr(x - 2.4, ey - 4.8, 4.8, 9.6, 2.4), gl)
                  : eyes === 'wink'
                    ? k < 0
                      ? ci(x, ey, 3.2, gl)
                      : G(`M${x - 4} ${ey + 1.4}Q${x} ${ey - 4} ${x + 4} ${ey + 1.4}`)
                    : eyes === 'lines'
                      ? G(`M${x - 4} ${ey}H${x + 4}`)
                      : G(
                          `M${x - 3.4} ${ey - 2.6}Q${x - 3.4} ${ey + 3.2} ${x} ${ey + 3.2}Q${x + 3.4} ${ey + 3.2} ${x + 3.4} ${ey - 2.6}`,
                        )
    }
    const mo = motion(opts.motion, id)
    s += mo.g('mb', eyeS)
    if (blush)
      s +=
        ell(cx - 15, cy + 3.6, 3.2, 1.8, lch(0.72, 0.15, 355), 'opacity=".55"') +
        ell(cx + 15, cy + 3.6, 3.2, 1.8, lch(0.72, 0.15, 355), 'opacity=".55"')
    s += {
      smile: G(`M${cx - 4.6} ${my}Q${cx} ${my + 4} ${cx + 4.6} ${my}`, 2.2),
      // A speaker grille: a rounded slot with three bars.
      grille:
        p(rr(cx - 5.6, my - 1.2, 11.2, 4.8, 2.4), gl) +
        ln(
          `M${cx - 2.4} ${my - 0.4}V${my + 2.8}M${cx} ${my - 0.4}V${my + 2.8}M${cx + 2.4} ${my - 0.4}V${my + 2.8}`,
          scr,
          1,
        ),
      o: ci(cx, my + 1, 2.3, 'none', `stroke="${gl}" stroke-width="2"`),
      grin: p(
        `M${cx - 5} ${my - 1}H${cx + 5}Q${cx + 5} ${my + 5} ${cx} ${my + 5}Q${cx - 5} ${my + 5} ${cx - 5} ${my - 1}Z`,
        gl,
      ),
      flat: G(`M${cx - 3.4} ${my + 1}H${cx + 3.4}`, 2.2),
      smirk: G(`M${cx - 4.4} ${my + 1.2}Q${cx + 1} ${my + 3.2} ${cx + 4.6} ${my - 1}`, 2.2),
    }[mouth]
    const picks: Record<string, unknown> = { head, top, eyes, mouth, scheme, body, tone }
    if (mo.on) picks.motion = 'idle'
    return framed(
      id,
      shapeOf(opts.shape),
      bg,
      mo.on
        ? [
            mo.css([
              ['mb', 'blink', 4.6],
              ['mh', 'bob', 3.6],
            ]),
          ]
        : [],
      s.slice(0, b) + mo.g('mh', s.slice(b) + glare + front),
      picks,
      // Electric pulls every colour toward mid-tone: the screen and its face stay as drawn.
      opts.palette === 'electric' ? [scr, gl, dark] : undefined,
    )
  },
}
