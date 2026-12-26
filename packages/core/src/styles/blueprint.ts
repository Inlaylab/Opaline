import type { Rendered, Style } from '../create.ts'
import {
  ci,
  f1,
  framed,
  lch,
  ln,
  p,
  pk,
  poly,
  rr,
  shapeOf,
  SHAPE_NAMES,
  type Pt,
} from '../parts/kit.ts'
import type { PaletteName } from '../parts/palette.ts'
import type { PersonaShape } from '../parts/persona.ts'

export type BlueprintObject =
  | 'gear'
  | 'cube'
  | 'compass'
  | 'spiral'
  | 'rocket'
  | 'orbit'
  | 'prism'
  | 'bolt'
  | 'bulb'
  | 'circuit'
  | 'plane'
  | 'sine'
  | 'arch'
  | 'helix'
  | 'bicycle'
  | 'camera'
  | 'sailboat'
  | 'lighthouse'
  | 'violin'
  | 'teapot'
  | 'chair'
  | 'headphones'
  | 'watch'
  | 'microscope'
  | 'glider'
  | 'bridge'
  | 'windmill'
  | 'telescope'
  | 'typewriter'
  | 'balloon'
export type BlueprintBackdrop =
  'blue' | 'navy' | 'teal' | 'graphite' | 'cyan' | 'indigo' | 'paper' | 'sepia'
export type BlueprintOptions = {
  object?: BlueprintObject
  backdrop?: BlueprintBackdrop
  /** Blue by definition, so only the presets that keep it a blueprint. */
  palette?: 'vivid' | 'gray' | 'bold' | 'inverted'
  /** Default `squircle`. */
  shape?: PersonaShape
}

export const BLUEPRINT_OBJECTS: readonly BlueprintObject[] = [
  'gear',
  'cube',
  'compass',
  'spiral',
  'rocket',
  'orbit',
  'prism',
  'bolt',
  'bulb',
  'circuit',
  'plane',
  'sine',
  'arch',
  'helix',
  'bicycle',
  'camera',
  'sailboat',
  'lighthouse',
  'violin',
  'teapot',
  'chair',
  'headphones',
  'watch',
  'microscope',
  'glider',
  'bridge',
  'windmill',
  'telescope',
  'typewriter',
  'balloon',
]
const GROUNDS: Record<BlueprintBackdrop, readonly [number, number, number]> = {
  blue: [0.48, 0.13, 255],
  navy: [0.32, 0.09, 262],
  teal: [0.42, 0.08, 215],
  graphite: [0.3, 0.015, 260],
  cyan: [0.6, 0.11, 225],
  indigo: [0.36, 0.11, 272],
  // A whiteprint: blue line on white.
  paper: [0.96, 0.012, 240],
  // A brownline print.
  sepia: [0.42, 0.07, 55],
}
export const BLUEPRINT_BACKDROPS = Object.keys(GROUNDS) as readonly BlueprintBackdrop[]
const PALETTES: readonly PaletteName[] = ['vivid', 'gray', 'bold', 'inverted']

let GRID = ''
for (let v = 0; v <= 105; v += 5) GRID += `M${v} 0V105M0 ${v}H105`

/** Technical drawings of shapes, with no faces: white line on a blue grid. */
export const blueprint: Style<BlueprintOptions> = {
  name: 'blueprint',
  defaults: { shape: 'squircle' },
  options: {
    object: BLUEPRINT_OBJECTS,
    backdrop: BLUEPRINT_BACKDROPS,
    palette: PALETTES,
    shape: SHAPE_NAMES,
  },
  render({ rng, id }, opts): Rendered {
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('bp')
    const object = pk(g, opts.object, BLUEPRINT_OBJECTS)
    const backdrop = pk(g, opts.backdrop, BLUEPRINT_BACKDROPS)
    const B = GROUNDS[backdrop]
    const ground = lch(...B)
    const pale = B[0] > 0.7
    const W = pale ? lch(0.36, 0.13, 255) : '#f3f7ff'
    const dim = pale ? lch(0.55, 0.1, 250) : lch(0.86, 0.06, B[2])
    const fill = pale ? lch(0.88, 0.04, 240) : lch(B[0] + 0.12, B[1] * 0.8, B[2])
    // Main line twice the detail weight, so the drawing holds at 24 px.
    const L = (d: string, w = 1, x = '') => ln(d, W, w * 2, x)
    const D = (d: string, w = 0.6) => ln(d, dim, w)
    const F = (d: string) => p(d, fill) + L(d)
    const C = (x: number, y: number, r: number) =>
      `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
    const at = (x: number, y: number, a: number, d: string) =>
      `<g transform="translate(${x} ${y}) rotate(${a})">${d}</g>`
    const dash = 'stroke-dasharray="1.4 1.2"'
    const r1 = g.int(18, 26)
    // The lab's grid <pattern>, drawn as one path.
    // The grid sits at a seeded offset, and the newer drawings at a seeded size and facing.
    const [gx, gy, flip] = [g.int(0, 4), g.int(0, 4), g.int(0, 1)]
    let s = ln(GRID, W, 0.25, `opacity=".28" transform="translate(${gx - 5} ${gy - 5})"`)
    if (object === 'gear') {
      const n = g.int(8, 12)
      const R = r1 + 2
      const r = R - 5
      let d = ''
      for (let i = 0; i < n * 2; i++) {
        const a0 = (i / (n * 2)) * 2 * Math.PI
        const a1 = ((i + 1) / (n * 2)) * 2 * Math.PI
        const rr2 = i % 2 ? r : R
        d +=
          (i ? 'L' : 'M') +
          f1(50 + rr2 * Math.cos(a0 + 0.08)) +
          ' ' +
          f1(50 + rr2 * Math.sin(a0 + 0.08)) +
          'L' +
          f1(50 + rr2 * Math.cos(a1 - 0.08)) +
          ' ' +
          f1(50 + rr2 * Math.sin(a1 - 0.08))
      }
      s +=
        p(d + 'Z', fill) +
        L(d + 'Z', 1) +
        L(`M42 50a8 8 0 1 0 16 0a8 8 0 1 0-16 0`, 1) +
        D(`M${50 - R - 6} 50H${50 + R + 6}M50 ${50 - R - 6}V${50 + R + 6}`, 0.4)
    }
    if (object === 'cube') {
      const s0 = r1 * 0.9
      const c: Pt = [50, 54]
      const A: Pt = [c[0], c[1] - s0]
      const Bp: Pt = [c[0] + s0 * 0.87, c[1] - s0 * 0.5]
      const C: Pt = [c[0] + s0 * 0.87, c[1] + s0 * 0.5]
      const Dd: Pt = [c[0], c[1] + s0]
      const E: Pt = [c[0] - s0 * 0.87, c[1] + s0 * 0.5]
      const F: Pt = [c[0] - s0 * 0.87, c[1] - s0 * 0.5]
      s +=
        p(poly([A, Bp, c, F]), fill) +
        L(
          poly([A, Bp, C, Dd, E, F]) +
            `M${f1(F[0])} ${f1(F[1])}L${c[0]} ${c[1]}L${f1(Bp[0])} ${f1(Bp[1])}M${c[0]} ${c[1]}L${f1(Dd[0])} ${f1(Dd[1])}`,
          1,
        ) +
        ln(`M${f1(F[0])} ${f1(F[1])}L${f1(c[0])} ${f1(c[1] - s0)}`, W, 0.6, dash) +
        D(`M${f1(C[0] + 4)} ${f1(C[1])}L${f1(Bp[0] + 4)} ${f1(Bp[1])}`)
    }
    if (object === 'compass') {
      s +=
        L(`M${50 - r1} 54a${r1} ${r1} 0 1 0 ${2 * r1} 0a${r1} ${r1} 0 1 0 ${-2 * r1} 0`, 1) +
        ln(
          `M${50 - r1 * 0.5} 54a${r1} ${r1} 0 1 0 ${2 * r1} 0a${r1} ${r1} 0 1 0 ${-2 * r1} 0`,
          W,
          0.6,
          dash,
        )
      const tri: Pt[] = [
        [50, 54 - r1],
        [50 - r1 * 0.87, 54 + r1 * 0.5],
        [50 + r1 * 0.87, 54 + r1 * 0.5],
      ]
      s +=
        p(poly(tri), fill, 'opacity=".7"') +
        L(poly(tri), 0.9) +
        ci(50, 54, 1.2, W) +
        D(`M50 54L${f1(50 + r1 * 0.87)} ${f1(54 - r1 * 0.5)}`)
    }
    if (object === 'spiral') {
      let x = 22
      let y = 28
      let w = 56
      let hh = 56 * 0.618
      let d = ''
      let arc = ''
      const k = g.int(0, 1)
      for (let i = 0; i < 6; i++) {
        d += rr(f1(x), f1(y), f1(w), f1(hh), 0)
        const q = i % 4
        if (q === 0) {
          arc += `M${f1(x)} ${f1(y + hh)}A${f1(hh)} ${f1(hh)} 0 0 1 ${f1(x + hh)} ${f1(y)}`
          x += hh
          w -= hh
        } else if (q === 1) {
          arc += `M${f1(x)} ${f1(y)}A${f1(w)} ${f1(w)} 0 0 1 ${f1(x + w)} ${f1(y + w)}`
          y += w
          hh -= w
        } else if (q === 2) {
          arc += `M${f1(x + w)} ${f1(y)}A${f1(hh)} ${f1(hh)} 0 0 1 ${f1(x + w - hh)} ${f1(y + hh)}`
          w -= hh
        } else {
          arc += `M${f1(x + w)} ${f1(y + hh)}A${f1(w)} ${f1(w)} 0 0 1 ${f1(x)} ${f1(y + hh - w)}`
          hh -= w
        }
      }
      s +=
        `<g${k ? ' transform="translate(100 0) scale(-1 1)"' : ''}>` +
        ln(d, W, 0.5, 'opacity=".6"') +
        L(arc, 1.2) +
        '</g>'
    }
    if (object === 'rocket') {
      // A rocket in side elevation: nose cone, body, porthole, fins and an exhaust, with its height marked.
      const tall = g.int(0, 1)
      const top = tall ? 18 : 22
      const body = `M50 ${top}C58 ${top + 8} 60 ${top + 18} 60 ${top + 30}V70H40V${top + 30}C40 ${top + 18} 42 ${top + 8} 50 ${top}Z`
      s +=
        p(body, fill) +
        L(body, 1.1) +
        L(`M40 ${top + 20}H60`, 0.6) +
        ci(50, top + 30, 4.4, ground, `stroke="${W}" stroke-width="1.8"`) +
        L('M40 58L31 72V76L40 70M60 58L69 72V76L60 70', 1) +
        L('M44 70L42 76H58L56 70', 0.8) +
        D('M46 79L50 86L54 79', 0.6) +
        D(`M76 ${top}V76M73 ${top}H79M73 76H79`)
    }
    if (object === 'orbit') {
      s +=
        ci(50, 50, 7, fill) +
        L('M43 50a7 7 0 1 0 14 0a7 7 0 1 0-14 0', 1) +
        [0, 60, 120]
          .map(
            (a) =>
              `<ellipse cx="50" cy="50" rx="${r1 + 6}" ry="${f1((r1 + 6) * 0.36)}" fill="none" stroke="${W}" stroke-width="1.6" transform="rotate(${a + g.int(-8, 8)} 50 50)"/>`,
          )
          .join('') +
        ci(50 + r1 + 6, 50, 1.8, W)
    }
    if (object === 'prism') {
      const h2 = r1 * 1.6
      const tri: Pt[] = [
        [50, 50 - h2 / 2],
        [50 - h2 * 0.55, 50 + h2 / 2],
        [50 + h2 * 0.55, 50 + h2 / 2],
      ]
      s +=
        p(poly(tri), fill) +
        L(poly(tri), 1.1) +
        L(`M10 52L${f1(50 - h2 * 0.25)} 50`, 0.8) +
        [0, 1, 2, 3]
          .map((i) =>
            ln(
              `M${f1(50 + h2 * 0.25)} 50L92 ${44 + i * 5}`,
              W,
              1.2,
              `opacity="${f1(1 - i * 0.15)}"`,
            ),
          )
          .join('')
    }
    if (object === 'bolt') {
      const hx2 = r1 * 0.9
      const hex = poly(
        Array.from({ length: 6 }, (_, i): Pt => [
          50 + hx2 * Math.cos((i / 6) * 2 * Math.PI),
          40 + hx2 * Math.sin((i / 6) * 2 * Math.PI),
        ]),
      )
      s +=
        p(hex, fill) +
        L(hex, 1) +
        L(
          `M${f1(50 - hx2 * 0.5)} 40a${f1(hx2 * 0.5)} ${f1(hx2 * 0.5)} 0 1 0 ${f1(hx2)} 0a${f1(hx2 * 0.5)} ${f1(hx2 * 0.5)} 0 1 0 ${f1(-hx2)} 0`,
          0.8,
        )
      s +=
        L(`M44 ${f1(40 + hx2 * 0.86)}V88H56V${f1(40 + hx2 * 0.86)}`, 1) +
        Array.from({ length: 7 }, (_, i) =>
          D(`M44 ${f1(40 + hx2 + i * 4)}L56 ${f1(42 + hx2 + i * 4)}`, 0.6),
        ).join('')
    }
    if (object === 'bulb') {
      const d = 'M42 64C42 57 31 53 31 41A19 19 0 1 1 69 41C69 53 58 57 58 64Z'
      s +=
        p(d, fill) +
        L(d, 1.1) +
        L('M42 68H58M43 72H57M46 76H54', 1) +
        ln('M45 64V52L47.5 46L50 52L52.5 46L55 52V64', W, 1.2) +
        D('M24 22V64M22 22H26M22 64H26') +
        ln('M70 20l5-5M74 30h7M26 20l-5-5', dim, 0.8)
    }
    if (object === 'circuit') {
      const TR: readonly (readonly [string, number, number])[] = [
        ['M62 44H72L80 36', 80, 36],
        ['M62 56H74L82 64', 82, 64],
        ['M38 46H26L20 40', 20, 40],
        ['M38 54H28L18 64', 18, 64],
        ['M46 38V26L40 18', 40, 18],
        ['M54 38V22', 54, 22],
        ['M46 62V76L40 84', 40, 84],
        ['M54 62V76L62 84', 62, 84],
      ]
      s +=
        p(rr(38, 38, 24, 24, 2), fill) +
        L(rr(38, 38, 24, 24, 2), 1.1) +
        ci(43, 43, 1.2, W) +
        [42, 46, 50, 54, 58]
          .map((v) => D(`M${v} 35V38M${v} 62V65M35 ${v}H38M62 ${v}H65`, 0.7))
          .join('')
      // Short-circuit as in the lab: the first two traces take no draw.
      s += TR.filter((_, i) => i < 2 || g.next() < 0.7)
        .map(([d, x, y]) => L(d, 0.9) + ci(x, y, 2.2, ground, `stroke="${W}" stroke-width="1.8"`))
        .join('')
    }
    if (object === 'plane') {
      s +=
        p('M16 54L84 24L48 62Z', fill) +
        p('M48 62L84 24L60 80Z', lch(B[0] + 0.12, B[1] * 0.7, B[2])) +
        L('M16 54L84 24L60 80L48 62ZM48 62L84 24M48 62L46 74L54 70', 1) +
        ln('M10 86Q22 70 34 80T52 82', W, 0.7, dash) +
        D('M16 60L48 68')
    }
    if (object === 'sine') {
      const A = Math.round(r1 * 0.8)
      const n = g.int(1, 2)
      let d = ''
      for (let i = 0; i <= 40; i++) {
        const x = 16 + (i * 68) / 40
        const y = 50 - A * Math.sin((i / 40) * 2 * Math.PI * n)
        d += (i ? 'L' : 'M') + f1(x) + ' ' + f1(y)
      }
      s +=
        D('M12 50H88M16 18V82', 0.6) +
        L(d, 1.3) +
        ln(`M16 ${50 - A}H86M16 ${50 + A}H86`, W, 0.4, dash) +
        D(`M${f1(16 + 68 / (4 * n))} 50V${50 - A}`, 0.6)
    }
    if (object === 'arch') {
      const H2 = r1 * 1.8
      let hang = ''
      for (let x = 26; x <= 74; x += 6) {
        const t = (x - 20) / 60
        hang += `M${x} ${f1(70 - 2 * t * (1 - t) * H2)}V70`
      }
      s +=
        p(`M20 70Q50 ${f1(70 - H2)} 80 70Z`, fill, 'opacity=".7"') +
        L(`M10 70H90M20 70Q50 ${f1(70 - H2)} 80 70`, 1.2) +
        ln(hang, W, 0.5) +
        L('M18 70V86H22V70M78 70V86H82V70', 0.9) +
        ln('M6 86H94', dim, 0.6, dash) +
        D('M20 78H80')
    }
    if (object === 'helix') {
      const A = r1 * 0.75
      let d1 = ''
      let d2 = ''
      let rung = ''
      for (let i = 0; i <= 36; i++) {
        const y = 14 + (i * 72) / 36
        const ph = (i / 36) * 2 * Math.PI * 1.5
        d1 += (i ? 'L' : 'M') + f1(50 + A * Math.sin(ph)) + ' ' + f1(y)
        d2 += (i ? 'L' : 'M') + f1(50 - A * Math.sin(ph)) + ' ' + f1(y)
        if (i % 3 === 1)
          rung += `M${f1(50 + A * Math.sin(ph))} ${f1(y)}H${f1(50 - A * Math.sin(ph))}`
      }
      s +=
        ln(rung, dim, 0.8) +
        L(d1, 1.3) +
        ln(d2, W, 2.6, 'opacity=".75"') +
        D(`M${f1(50 - A)} 90H${f1(50 + A)}`)
    }
    const NEW: Partial<Record<BlueprintObject, () => string>> = {
      bicycle: () =>
        D('M30 50V74M18 62H42M70 50V74M58 62H82M50 62l3 5') +
        L(C(30, 62, 13) + C(70, 62, 13)) +
        L('M30 62H50L42 42ZM42 42H64L50 62M64 42L70 62M42 42V37M37 37H46M64 42L62 34H68'),
      camera: () =>
        F('M34 34L38 26H54L58 34Z') +
        F(rr(16, 34, 68, 44, 6)) +
        F(rr(22, 29, 8, 5, 1)) +
        L(C(50, 56, 14)) +
        D(C(50, 56, 9) + C(50, 56, 4)) +
        L(rr(66, 40, 11, 6, 1), 0.6) +
        D('M16 46H34M66 46H84'),
      sailboat: () =>
        F('M53 16V62H80Z') +
        F('M47 24V62H24Z') +
        L('M50 14V66') +
        F('M16 66H84L74 80H26Z') +
        D('M10 88q6-4 12 0t12 0t12 0t12 0t12 0t12 0t12 0M30 72H70'),
      lighthouse: () =>
        D('M58 23L88 14M58 27L88 36M42 23L12 14M42 27L12 36') +
        F('M42 30L36 82H64L58 30Z') +
        L('M41 44H59M39 60H61', 1.4) +
        F(rr(43, 18, 14, 12, 1)) +
        F('M40 18L50 9L60 18Z') +
        L('M36 30H64M26 82H74') +
        F(rr(46.5, 72, 7, 10, 3.5)),
      violin: () =>
        F(
          'M50 32C40 32 36 37 38 45C39 49 35 51 35 57C34 71 40 82 50 82C60 82 66 71 65 57C65 51 61 49 62 45C64 37 60 32 50 32Z',
        ) +
        F(rr(47.5, 12, 5, 34, 1.5)) +
        L(C(50, 11, 3)) +
        L('M44 53q-3 4 0 9M56 53q3 4 0 9M44 66H56', 0.7) +
        F('M47 70H53L52 78H48Z') +
        D('M48.8 14V72M51.2 14V72', 0.5),
      teapot: () =>
        L('M31 56C22 54 18 44 12 38M69 48C84 46 86 68 68 70', 1.4) +
        F('M28 60C28 46 38 40 50 40C62 40 72 46 72 60C72 72 64 80 50 80C36 80 28 72 28 60Z') +
        F('M37 41Q50 31 63 41Z') +
        L(C(50, 32, 2.6)) +
        D('M30 64H70M40 26q-3-4 0-8M48 24q-3-4 0-8'),
      chair: () =>
        F(rr(32, 14, 36, 36, 3)) +
        D('M40 18V46M50 18V46M60 18V46M30 74H70') +
        L('M30 58V86M70 58V86M38 58V80M62 58V80') +
        F('M28 50H72L76 58H24Z'),
      headphones: () =>
        ln('M25 60V48A25 25 0 0 1 75 48V60', W, 6) +
        ln('M25 60V48A25 25 0 0 1 75 48V60', fill, 2.4) +
        F(rr(16, 50, 15, 28, 6)) +
        F(rr(69, 50, 15, 28, 6)) +
        D('M27 54V74M73 54V74'),
      watch: () =>
        F(rr(40, 8, 20, 84, 5)) +
        D('M40 22H60M40 78H60') +
        F(rr(66, 46, 5, 8, 1)) +
        F(C(50, 50, 19)) +
        D(
          Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6
            return `M${f1(50 + 14 * Math.cos(a))} ${f1(50 + 14 * Math.sin(a))}L${f1(50 + 16 * Math.cos(a))} ${f1(50 + 16 * Math.sin(a))}`
          }).join(''),
          0.9,
        ) +
        L('M50 50V39M50 50L58 54'),
      microscope: () =>
        F('M54 80V70C64 64 64 46 54 38L58 32C74 42 74 66 62 74V80Z') +
        F(rr(24, 80, 52, 7, 2)) +
        L('M30 60H60') +
        F('M36 22L45 16L60 42L51 48Z') +
        F('M33 16L41 11L44 16L36 21Z') +
        L('M51 48L49 55') +
        F(C(62, 54, 4)),
      glider: () =>
        F('M5 38Q50 31 95 38V42Q50 39 5 43Z') +
        F('M50 12C54 12 55 20 55 30L53 80H47L45 30C45 20 46 12 50 12Z') +
        F('M36 78H64V83H36Z') +
        D('M50 17V27M30 37V41M70 37V41'),
      bridge: () =>
        D(
          'M14 62V52M20 62V45M38 62V40M44 62V47M56 62V47M62 62V40M80 62V45M86 62V52M8 80q6-4 12 0t12 0t12 0t12 0t12 0t12 0t12 0',
        ) +
        L('M6 60Q20 44 31 24Q50 64 69 24Q80 44 94 60') +
        F(rr(28, 22, 6, 54, 1)) +
        F(rr(66, 22, 6, 54, 1)) +
        F(rr(6, 60, 88, 5, 1)),
      windmill: () =>
        F('M38 88L43 42H57L62 88Z') +
        F(rr(46.5, 76, 7, 12, 3.5)) +
        [45, 135, 225, 315]
          .map((a) =>
            at(50, 38, a, F(rr(4, -4.5, 30, 9, 0)) + D('M11 -4.5V4.5M18 -4.5V4.5M25 -4.5V4.5')),
          )
          .join('') +
        F('M41 42Q50 30 59 42Z') +
        F(C(50, 38, 3)),
      telescope: () =>
        L('M50 58L36 88M50 58L64 88M50 58V88') +
        at(
          50,
          56,
          -30,
          F(rr(-30, -6, 50, 12, 2)) +
            F(rr(20, -7.5, 8, 15, 1.5)) +
            F(rr(-38, -3.5, 8, 7, 1)) +
            D('M-10 -6V6M8 -6V6'),
        ) +
        F(C(50, 57, 3)),
      typewriter: () =>
        F(rr(30, 14, 40, 34, 1)) +
        D('M35 22H65M35 28H65M35 34H58') +
        F(rr(20, 44, 60, 8, 4)) +
        F('M18 54H82L88 84H12Z') +
        [62, 69, 76]
          .map((y, r) =>
            Array.from({ length: 8 - r }, (_, i) => `M${23 + r * 3.5 + i * 7.6} ${y}h.1`).join(''),
          )
          .map((d) => ln(d, W, 4))
          .join(''),
      balloon: () =>
        F('M50 10C68 10 77 24 75 38C73 50 61 59 57 66H43C39 59 27 50 25 38C23 24 32 10 50 10Z') +
        L('M50 10C41 22 41 48 46 66M50 10C59 22 59 48 54 66', 0.7) +
        D('M43 66L45 74M57 66L55 74M27 36Q50 42 73 36') +
        F(rr(43, 74, 14, 10, 2)),
    }
    const sc = 0.84 + (r1 - 18) * 0.02
    const sx = flip ? -sc : sc
    if (NEW[object])
      s += `<g transform="matrix(${f1(sx)} 0 0 ${f1(sc)} ${f1(50 - 50 * sx)} ${f1(50 - 50 * sc)})">${NEW[object]!()}</g>`
    s += ln('M8 12V18M8 82V88M6 15H10M6 85H10', dim, 0.5)
    return framed(id, shapeOf(opts.shape), ground, [], s, { object, backdrop })
  },
}
