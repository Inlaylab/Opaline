import { lch } from '../styles/paint.ts'
import { circle, ellipse, line, mirror, path } from './draw.ts'

/** What grows on top of a creature's head: horns, ears, sprouts and the like. */
export type CreatureTop =
  | 'horns'
  | 'antennae'
  | 'cat'
  | 'bear'
  | 'unicorn'
  | 'tuft'
  | 'sprout'
  | 'horn'
  | 'leaf'
  | 'fin'
  | 'floppy'
  | 'ram'
  | 'bunny'
  | 'curl'
  | 'flame'
  | 'bow'
  | 'wings'
  | 'none'
export const CREATURE_TOPS: readonly CreatureTop[] = [
  'horns',
  'antennae',
  'cat',
  'bear',
  'unicorn',
  'tuft',
  'sprout',
  'horn',
  'leaf',
  'fin',
  'floppy',
  'ram',
  'bunny',
  'curl',
  'flame',
  'bow',
  'wings',
  'none',
]
/** Tops drawn behind the body; the rest sit on it. */
export const TOP_BEHIND: ReadonlySet<CreatureTop> = /* @__PURE__ */ new Set<CreatureTop>([
  'horns',
  'antennae',
  'cat',
  'bear',
  'sprout',
  'unicorn',
  'horn',
  'leaf',
  'fin',
  'ram',
  'bunny',
  'flame',
  'wings',
])

/**
 * One top for a head whose crown is at `t`, centred on x 50. `c(d, cm, dh)` is the body colour moved
 * by lightness `d`, chroma factor `cm` and hue `dh`; `accent` is a hue for bows and antenna tips.
 */
export function drawTop(
  top: CreatureTop,
  t: number,
  c: (d: number, cm?: number, dh?: number) => string,
  accent: number,
): string {
  const ivory = lch(0.95, 0.035, 85)
  const ivs = lch(0.82, 0.05, 75)
  const pinkin = lch(0.8, 0.1, 10)
  const side = (s: string) => s + mirror(s)
  switch (top) {
    case 'horns':
      return side(
        path(
          `M33 ${t + 11}C27 ${t} 29 ${t - 11} 36 ${t - 16}C35.5 ${t - 8} 38.5 ${t - 1} 44 ${t + 5}Z`,
          ivory,
        ) +
          path(
            `M36 ${t - 16}C35.5 ${t - 8} 38.5 ${t - 1} 44 ${t + 5}L40 ${t + 8}C36 ${t + 1} 34.5 ${t - 8} 36 ${t - 16}Z`,
            ivs,
          ),
      )
    case 'antennae':
      return side(
        line(`M42 ${t + 5}Q38 ${t - 5} 31 ${t - 11}`, c(-0.12), 2.8) +
          circle(30.5, t - 12.5, 4.8, lch(0.82, 0.15, accent)) +
          circle(29, t - 14, 1.6, '#fff', 'opacity=".8"'),
      )
    case 'cat':
      return side(
        path(`M21 ${t + 22}L24 ${t - 7}L45 ${t + 6}Z`, c(-0.03)) +
          path(`M26 ${t + 15}L27.5 ${t}L38.5 ${t + 7}Z`, pinkin),
      )
    case 'bear':
      return side(circle(27, t + 9, 11, c(-0.04)) + circle(27, t + 9, 5.5, pinkin))
    case 'unicorn':
      return (
        path(`M44.5 ${t + 6}L50 ${t - 18}L55.5 ${t + 6}Z`, lch(0.88, 0.11, 85)) +
        line(`M46.5 ${t - 1}L53.5 ${t - 4}M47.5 ${t - 8}L52.5 ${t - 10}`, lch(0.72, 0.12, 70), 1.6)
      )
    case 'tuft':
      return path(
        `M39 ${t + 7}C39 ${t - 6} 43 ${t - 12} 47 ${t - 15}C46 ${t - 8} 47.5 ${t - 4} 50 ${t}C51 ${t - 9} 55 ${t - 14} 61 ${t - 14}C57.5 ${t - 8} 58.5 ${t - 2} 61 ${t + 7}Z`,
        c(-0.13, 1, -12),
      )
    case 'sprout':
      return (
        line(`M50 ${t + 3}V${t - 8}`, lch(0.5, 0.12, 140), 2.6) +
        path(
          `M50 ${t - 7}C44 ${t - 7} 39 ${t - 11} 38 ${t - 18}C45 ${t - 18} 50 ${t - 14} 50 ${t - 7}Z`,
          lch(0.72, 0.17, 140),
        ) +
        path(
          `M50 ${t - 5}C55 ${t - 5} 60 ${t - 9} 61 ${t - 15}C55 ${t - 15} 50 ${t - 11} 50 ${t - 5}Z`,
          lch(0.64, 0.17, 145),
        )
      )
    case 'horn':
      return (
        path(`M44 ${t + 7}Q45 ${t - 9} 53 ${t - 17}Q55.6 ${t - 5} 56 ${t + 7}Z`, ivory) +
        path(`M53 ${t - 17}Q55.6 ${t - 5} 56 ${t + 7}H52Q53 ${t - 5} 53 ${t - 17}Z`, ivs)
      )
    case 'leaf':
      return (
        line(`M50 ${t + 3}Q50 ${t - 4} 53 ${t - 7}`, lch(0.48, 0.12, 140), 2.2) +
        path(
          `M53 ${t - 7}C52 ${t - 17} 60 ${t - 22} 68 ${t - 21}C68 ${t - 12} 62 ${t - 7} 53 ${t - 7}Z`,
          lch(0.7, 0.16, 135),
        ) +
        line(`M54.6 ${t - 8.6}L64 ${t - 17.6}`, lch(0.58, 0.14, 140), 1)
      )
    case 'fin':
      return path(
        `M37 ${t + 6}L39 ${t - 7}L44.6 ${t - 1}L50 ${t - 12}L55.4 ${t - 1}L61 ${t - 7}L63 ${t + 6}Z`,
        c(-0.16, 1.1, 40),
        `stroke="${c(-0.16, 1.1, 40)}" stroke-width="2.4" stroke-linejoin="round"`,
      )
    case 'floppy':
      return side(
        path(
          `M26 ${t + 12}C14 ${t + 9} 6 ${t + 24} 9 ${t + 40}C13 ${t + 45} 20 ${t + 36} 25 ${t + 24}Z`,
          c(-0.09, 1, -6),
        ) +
          path(
            `M22 ${t + 18}C15 ${t + 19} 12 ${t + 28} 13 ${t + 36}C16 ${t + 36} 19 ${t + 30} 21 ${t + 24}Z`,
            pinkin,
            'opacity=".7"',
          ),
      )
    case 'ram':
      return side(
        line(
          `M42 ${t + 5}C34 ${t - 6} 20 ${t - 3} 20 ${t + 8}C20 ${t + 17} 31 ${t + 17} 31 ${t + 9}C31 ${t + 4} 25 ${t + 4} 25.5 ${t + 8.5}`,
          ivory,
          5.2,
        ),
      )
    case 'bunny':
      return side(
        ellipse(38, t - 10, 6.4, 16, c(-0.03), `transform="rotate(-12 38 ${t - 10})"`) +
          ellipse(38, t - 9, 3, 11, pinkin, `transform="rotate(-12 38 ${t - 9})"`),
      )
    case 'curl':
      return line(
        `M50 ${t + 2}C49 ${t - 8} 58 ${t - 13} 59 ${t - 6}C60 ${t - 1} 52 ${t - 2} 54 ${t - 7}`,
        c(-0.15, 1, -12),
        3,
      )
    case 'flame':
      return (
        path(
          `M50 ${t + 5}C41 ${t + 2} 40 ${t - 9} 47 ${t - 19}C48 ${t - 11} 53 ${t - 11} 53 ${t - 17}C61 ${t - 8} 61 ${t + 2} 50 ${t + 5}Z`,
          lch(0.72, 0.17, 45),
        ) +
        path(
          `M50 ${t + 4}C45 ${t + 2} 45 ${t - 4} 49 ${t - 9}C50 ${t - 5} 53 ${t - 5} 53 ${t - 8}C56 ${t - 3} 55 ${t + 2} 50 ${t + 4}Z`,
          lch(0.88, 0.14, 85),
        )
      )
    case 'bow':
      return (
        path(`M62 ${t + 7}L52 ${t}Q50 ${t + 7} 52 ${t + 14}Z`, lch(0.68, 0.17, accent)) +
        path(`M62 ${t + 7}L72 ${t}Q74 ${t + 7} 72 ${t + 14}Z`, lch(0.68, 0.17, accent)) +
        circle(62, t + 7, 2.8, lch(0.58, 0.17, accent))
      )
    case 'wings':
      return side(
        path(
          `M24 ${t + 18}C12 ${t + 4} 2 ${t + 8} 4 ${t + 19}C8 ${t + 15} 10 ${t + 23} 14 ${t + 21}C14 ${t + 27} 19 ${t + 28} 24 ${t + 25}Z`,
          lch(0.95, 0.03, accent),
        ),
      )
    default:
      return ''
  }
}
