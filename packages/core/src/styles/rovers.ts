import type { Rendered, Style } from '../create.ts'
import {
  ci,
  ell,
  f1,
  framed,
  hueOf,
  lch,
  ln,
  p,
  pk,
  rr,
  shapeOf,
  SHAPE_NAMES,
  two,
} from '../parts/kit.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type RoversHead = 'box' | 'dome' | 'round' | 'wide' | 'cyclops'
export type RoversBody = 'box' | 'barrel' | 'egg' | 'trapeze'
export type RoversLimbs = 'claws' | 'raised' | 'stubs'
export type RoversMove = 'legs' | 'wheel' | 'tracks' | 'hover' | 'spider' | 'wheels'
export type RoversTop = 'none' | 'antenna' | 'twin' | 'ears'
export type RoversEyes = 'visor' | 'round' | 'happy' | 'wink' | 'sleepy' | 'wide'
export type RoversMouth = 'grille' | 'smile' | 'flat' | 'o' | 'smirk'
export type RoversBackdrop = 'soft' | 'white' | 'deep'
export type RoversOptions = {
  head?: RoversHead
  body?: RoversBody
  limbs?: RoversLimbs
  move?: RoversMove
  top?: RoversTop
  eyes?: RoversEyes
  mouth?: RoversMouth
  backdrop?: RoversBackdrop
  palette?: PaletteName
  /** Default `circle`. */
  shape?: PersonaShape
}

export const ROVERS_HEAD: readonly RoversHead[] = ['box', 'dome', 'round', 'wide', 'cyclops']
export const ROVERS_BODY: readonly RoversBody[] = ['box', 'barrel', 'egg', 'trapeze']
export const ROVERS_LIMBS: readonly RoversLimbs[] = ['claws', 'raised', 'stubs']
export const ROVERS_MOVE: readonly RoversMove[] = [
  'legs',
  'wheel',
  'tracks',
  'hover',
  'spider',
  'wheels',
]
export const ROVERS_TOP: readonly RoversTop[] = ['none', 'antenna', 'twin', 'ears']
export const ROVERS_EYES: readonly RoversEyes[] = [
  'visor',
  'round',
  'happy',
  'wink',
  'sleepy',
  'wide',
]
export const ROVERS_MOUTH: readonly RoversMouth[] = ['grille', 'smile', 'flat', 'o', 'smirk']
export const ROVERS_BACKDROP: readonly RoversBackdrop[] = ['soft', 'white', 'deep']

/** Whole robots that move: on legs, one wheel, two wheels, tracks, a hover jet or spider legs. */
export const rovers: Style<RoversOptions> = {
  name: 'rovers',
  defaults: { shape: 'circle' },
  options: {
    head: ROVERS_HEAD,
    body: ROVERS_BODY,
    limbs: ROVERS_LIMBS,
    move: ROVERS_MOVE,
    top: ROVERS_TOP,
    eyes: ROVERS_EYES,
    mouth: ROVERS_MOUTH,
    backdrop: ROVERS_BACKDROP,
    palette: PRESETS.characters,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('rovers')
    const h = hueOf(rng)
    const head = pk(g, opts.head, ROVERS_HEAD)
    const body = pk(g, opts.body, ROVERS_BODY)
    const limbs = pk(g, opts.limbs, ROVERS_LIMBS)
    const move = pk(g, opts.move, ROVERS_MOVE)
    const top = pk(g, opts.top, ROVERS_TOP)
    const eyes = pk(g, opts.eyes, ROVERS_EYES)
    const mouth = pk(g, opts.mouth, ROVERS_MOUTH)
    const drawnBg = g.pick(['soft', 'soft', 'white', 'deep'] as const)
    const backdrop = ROVERS_BACKDROP.includes(opts.backdrop!) ? opts.backdrop! : drawnBg
    const main = lch(0.72, 0.14, h)
    const shade = lch(0.6, 0.14, h - 6)
    const hi = lch(0.9, 0.06, h + 4)
    const J = lch(0.28, 0.05, 265)
    const acc = lch(0.8, 0.14, h + 160)
    const scr = lch(0.24, 0.04, 265)
    const glow = lch(0.9, 0.11, 195)
    const bg = {
      soft: lch(0.94, 0.03, h + 40),
      white: '#ffffff',
      // Light enough that the near-black wheels, tracks and legs still read at 24px.
      deep: lch(0.48, 0.1, h + 180),
    }[backdrop]
    const [hp, ty, hx] = (
      {
        box: [rr(33, 12, 34, 25, 7), 12, 33],
        dome: ['M32 37V28A18 16 0 0 1 68 28V37Z', 12, 32],
        round: ['M50 12A17 13 0 1 1 49.9 12Z', 12, 33],
        wide: [rr(26, 15, 48, 21, 10), 15, 26],
        cyclops: ['M50 12A13 13 0 1 1 49.9 12Z', 12, 37],
      } as const
    )[head]
    // On the deep ground a pale floor sits under the wheels and feet.
    let s = backdrop === 'deep' ? ell(50, 84.6, 27, 5.4, lch(0.74, 0.06, h + 180)) : ''
    // Short enough that the tip stays inside the circle tile after the 1.14 scale below.
    if (top === 'antenna') s += ln(`M50 ${ty + 1}V${ty - 4}`, J, 2) + ci(50, ty - 5, 2.4, acc)
    if (top === 'twin') s += two(ln(`M43 ${ty + 1}L40 ${ty - 4}`, J, 2) + ci(40, ty - 5, 2.4, acc))
    // What it moves on.
    if (move === 'legs') s += two(p(rr(38.5, 64, 5.5, 15, 2.7), J) + p(rr(33, 78, 14, 6, 3), main))
    else if (move === 'wheel')
      s += ln('M44 64L48 80M56 64L52 80', J, 2.4) + ci(50, 82, 9, J) + ci(50, 82, 3.4, hi)
    else if (move === 'tracks')
      s +=
        p(rr(29, 69, 42, 17, 8.5), J) +
        [37, 50, 63].map((x) => ci(x, 77.5, 4.6, shade) + ci(x, 77.5, 1.6, hi)).join('')
    else if (move === 'hover')
      s +=
        p('M43 70Q50 96 57 70Z', lch(0.78, 0.17, 60)) +
        p('M46 70Q50 85 54 70Z', lch(0.92, 0.15, 95)) +
        p(rr(41, 64, 18, 7, 2.5), J)
    else if (move === 'spider')
      s += two(
        ln('M38 62Q26 66 22 86M43 65Q36 74 34 88', J, 2.6) + ci(22, 87, 2, J) + ci(34, 89, 2, J),
      )
    else s += p(rr(31, 68, 38, 6, 3), J) + two(ci(37, 81, 7.5, J) + ci(37, 81, 2.6, hi))
    // Arms, behind the body.
    if (limbs === 'claws')
      s += two(ln('M33 46L24 59', J, 3) + ln('M19.6 61A4.6 4.6 0 1 0 28.4 61', J, 2.6))
    else if (limbs === 'raised')
      s += two(ln('M33 46L23 30', J, 3) + ln('M18.4 27A4.6 4.6 0 0 0 27.2 27', J, 2.6))
    else s += two(p(rr(23, 42, 9, 17, 4.5), main) + ci(31, 45, 2.6, J))
    const BD = {
      box: rr(32, 39, 36, 27, 6),
      barrel: rr(30, 39, 40, 27, 13),
      egg: 'M50 39A18 14 0 1 1 49.9 39Z',
      // Its round stroke adds 2 all round, so the top sits lower to leave the neck showing.
      trapeze: 'M34 41H66L62.3 64H37.7Z',
    }[body]
    s +=
      p(rr(45, 34, 10, 7, 2), J) +
      p(
        BD,
        main,
        body === 'trapeze' ? `stroke="${main}" stroke-width="4" stroke-linejoin="round"` : '',
      )
    s +=
      p(rr(35, 42, 4.6, 13, 2.3), hi, 'opacity=".7"') +
      p(rr(42, 46, 16, 10, 3), scr) +
      ci(46.5, 51, 1.8, glow) +
      ln('M51 49.4H55M51 52.6H55', glow, 1.2)
    // Head and face.
    s += p(hp, main) + p(rr(hx + 3, ty + 3, 4, 7, 2), hi, 'opacity=".7"')
    if (top === 'ears') s += two(p(rr(hx - 4.5, 19, 6, 12, 3), J) + ci(hx - 1.5, 25, 1.4, acc))
    const fy = 25
    const eye = (x: number, k: number) => {
      if (eyes === 'happy' || (eyes === 'wink' && x > 50))
        return ln(
          `M${f1(x - 3.4 * k)} ${f1(fy + 1)}Q${f1(x)} ${f1(fy - 4 * k)} ${f1(x + 3.4 * k)} ${f1(fy + 1)}`,
          J,
          2,
        )
      const r = (eyes === 'wide' ? 4.6 : 3.8) * k
      let e =
        ci(x, fy, r, '#fff') +
        ci(x + 0.4, fy + 0.4, r * 0.5, J) +
        ci(x - 0.6 * k, fy - 0.8 * k, r * 0.18, '#fff')
      if (eyes === 'sleepy')
        e +=
          p(
            `M${f1(x - r - 0.4)} ${fy}A${f1(r + 0.4)} ${f1(r + 0.4)} 0 0 1 ${f1(x + r + 0.4)} ${fy}Z`,
            main,
          ) + ln(`M${f1(x - r)} ${fy}H${f1(x + r)}`, J, 1.2)
      return e
    }
    if (eyes === 'visor') {
      const w = head === 'cyclops' ? 18 : 24
      s +=
        p(rr(50 - w / 2, fy - 4.5, w, 9, 4.5), scr) +
        (head === 'cyclops' ? ci(50, fy, 3.2, glow) : ci(44, fy, 2.8, glow) + ci(56, fy, 2.8, glow))
    } else s += head === 'cyclops' ? eye(50, 1.9) : eye(43.4, 1.2) + eye(56.6, 1.2)
    const my = 32.4
    s += {
      grille:
        p(rr(43, my - 1.8, 14, 4.4, 1.4), J) +
        ln(`M46 ${my - 1}V${my + 1.8}M50 ${my - 1}V${my + 1.8}M54 ${my - 1}V${my + 1.8}`, hi, 1),
      smile: ln(`M45 ${my - 1}Q50 ${my + 3} 55 ${my - 1}`, J, 1.8),
      flat: ln(`M46 ${my}H54`, J, 1.8),
      o: ci(50, my, 1.8, J),
      smirk: ln(`M45.6 ${my + 0.6}Q51 ${my + 2.4} 54.6 ${my - 1.6}`, J, 1.8),
    }[mouth]
    return framed(
      id,
      shapeOf(opts.shape, 'circle'),
      bg,
      [],
      // Drawn larger than the 1.x sprite, so the robot still reads at 32px.
      `<g transform="translate(50 54) scale(1.14) translate(-50 -50)">${s}</g>`,
      { head, body, limbs, move, top, eyes, mouth, backdrop },
      undefined,
      'circle',
    )
  },
}
