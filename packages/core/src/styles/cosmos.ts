import { hexToOklch, oklchToHex } from '../color.ts'
import type { Rendered, Style } from '../create.ts'
import { ALL_EXPRESSIONS, face, JOLLY, type Expression, type Mood } from '../parts/face.ts'
import { MOONS } from '../parts/eyes.ts'
import { PRESETS, type PaletteName } from '../parts/palette.ts'
import { known } from '../parts/known.ts'
import { SHAPES, type Shape } from '../parts/tile.ts'
import { num as n } from '../svg.ts'
import { lch as L } from './paint.ts'

export type CosmosObject =
  | 'sun'
  | 'galaxy'
  | 'black hole'
  | 'nebula'
  | 'comet'
  | 'moon'
  | 'crescent'
  | 'star'
  | 'quasar'
  | 'pulsar'
  | 'ufo'
  | 'rocket'
  | 'asteroid'
  | 'supernova'
  | 'satellite'
  | 'planet'
  | 'giant'
  | 'eclipse'
  | 'station'
  | 'alien'
  | 'meteor'
  | 'wormhole'
  | 'crystal'
  | 'binary'

export type CosmosOptions = {
  /** The space object. Unset: drawn from the seed. */
  object?: CosmosObject
  /** Index of the object's colour theme. Unset or out of range: drawn from the seed. */
  tone?: number
  face?: boolean
  mood?: Mood
  expression?: Expression
  /** `classic` (default) is the shared set. `moons`: each eye is a moon in one of its phases. */
  eyes?: 'classic' | 'moons'
  palette?: PaletteName
  /** Puts the object on a soft night-sky tile in this outline. Unset: no tile. */
  shape?: Shape
  /** `night` puts a night sky behind the object, square unless `shape` is set. Never seeded. */
  backdrop?: 'none' | 'night'
}

/**
 * Hue turns per object, in degrees; 0 is the reference look. Each set was picked by eye to stay
 * pleasant: a sun can go coral or lilac but never green, and no theme lands in olive or brown.
 */
const THEMES: Record<CosmosObject, readonly number[]> = {
  sun: [0, -20, 300, 150, -140, 100],
  galaxy: [0, 60, -70, 30, -120, -40],
  'black hole': [0, -90, 40, -150, 90, -50],
  nebula: [0, 50, -80, -40, 100, -120],
  comet: [0, 160, 260, 80, -150, -50],
  moon: [0, 60, -80, 30, -40, -120],
  crescent: [0, 260, 180, 90, -50, -140],
  star: [0, -25, 290, 140, -150, 80],
  quasar: [0, -90, 60, -150, -50, -120],
  pulsar: [0, 90, -40, 130, -90, 40],
  ufo: [0, 120, -60, 60, -30, 180],
  rocket: [0, 200, -50, 120, -110, 160],
  asteroid: [0, -60, 80, -40, -110, 40],
  supernova: [0, -60, 90, -150, 150, -110],
  satellite: [0, 140, -70, 70, -100, -40],
  planet: [0, 60, -60, 150, 100, -30],
  giant: [0, -30, 200, 110, -100, 150],
  eclipse: [0, -40, 260, 110, 50, -140],
  station: [0, 100, -60, -120, 50, -90],
  alien: [0, 120, -80, -160, 70, 160],
  meteor: [0, 50, -60, 30, -110, -30],
  wormhole: [0, 60, -90, 110, -50, 30],
  crystal: [0, 80, -60, -170, 130, 40],
  binary: [0, -70, 100, -170, -120, -40],
}
const NAMES = Object.keys(THEMES) as CosmosObject[]
export const COSMOS = Object.fromEntries(NAMES.map((k) => [k, true])) as Record<CosmosObject, true>

/** Turns every coloured hex in `svg` by `dh` degrees; whites and greys (low chroma) stay as they are. */
export function recolor(svg: string, dh: number): string {
  return svg.replace(/(?<!url\()#[0-9a-f]{6}\b/gi, (hex) => {
    const c = hexToOklch(hex)
    return c.c < 0.02 ? hex : oklchToHex({ ...c, h: (((c.h + dh) % 360) + 360) % 360 })
  })
}

type Stop = readonly [number, string, number?]

/** Glowing space objects with deep, lit surfaces, a soft glow and a few sparkles. */
export const cosmos: Style<CosmosOptions> = {
  name: 'cosmos',
  defaults: { face: true, backdrop: 'none' },
  options: {
    object: NAMES,
    tone: [0, 1, 2, 3, 4, 5],
    face: [true, false],
    // `mood` is left out: it filters `expression`, so it moves that pick by design.
    expression: ALL_EXPRESSIONS,
    eyes: ['classic', 'moons'],
    palette: PRESETS.scene.filter((p) => p !== 'gray'),
    shape: Object.keys(SHAPES),
    backdrop: ['none', 'night'],
  },
  render(ctx, opts): Rendered {
    const { rng, id } = ctx
    // Every draw is always taken, in this order, so a set option never shifts the others.
    const g = rng.fork('cosmos')
    const drawn = g.pick(NAMES)
    const object = known(COSMOS, opts.object) ?? drawn
    // New in 2.0: half the seeds see the object mirrored, light from the other side.
    const flip = g.int(0, 1)
    let defs = ''
    const stops = (list: readonly Stop[]) =>
      list
        .map(
          ([off, col, op = 1]) =>
            `<stop offset="${off}" stop-color="${col}" stop-opacity="${op}"/>`,
        )
        .join('')
    const radial = (k: string, list: readonly Stop[], a = 'cx=".4" cy=".34" r=".72"') => {
      defs += `<radialGradient id="${id(k)}" ${a}>${stops(list)}</radialGradient>`
      return `url(#${id(k)})`
    }
    const linear = (k: string, list: readonly Stop[], a = 'x1="0" y1="0" x2="1" y2="1"') => {
      defs += `<linearGradient id="${id(k)}" ${a}>${stops(list)}</linearGradient>`
      return `url(#${id(k)})`
    }
    // A body's own light, from three OKLCH tones: lit centre, deep colour, a dark shadow side.
    // The shadow leans warm on yellows and cool on greens, never into olive.
    const ball = (k: string, [l, c, h]: readonly [number, number, number]) =>
      radial(k, [
        [0, L(Math.min(l + 0.08, 0.98), c * 0.7, h)],
        [0.5, L(l - 0.08, c * 1.4, h)],
        [1, L(l - 0.34, c * 1.5, h + (h > 110 && h < 150 ? 25 : h > 50 && h < 111 ? -30 : 12))],
      ])
    // Craters: a dark pit with a lit far rim.
    const pits = (list: readonly (readonly number[])[], col: string) =>
      list
        .map(
          ([x, y, r]) =>
            `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity=".6"/><path d="M${n(x! - r! * 0.8)} ${n(y! + r! * 0.6)}A${r} ${r} 0 0 0 ${n(x! + r! * 0.8)} ${n(y! - r! * 0.6)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/>`,
        )
        .join('')
    // Cloud bands and storms on a round body, clipped to it.
    const banded = (
      k: string,
      cy: number,
      r: number,
      list: readonly (readonly [number, string, number])[],
    ) => {
      defs += `<clipPath id="${id(k)}"><circle cx="50" cy="${cy}" r="${r}"/></clipPath>`
      return (
        `<g clip-path="url(#${id(k)})" fill="none" stroke-linecap="round">` +
        list
          .map(
            ([y, col, w]) =>
              `<path d="M12 ${y}Q31 ${y - 5} 50 ${y}T88 ${y}" stroke="${col}" stroke-width="${w}" opacity=".7"/>`,
          )
          .join('') +
        '</g>'
      )
    }
    // The night side of a round body at (50, cy): a soft crescent of shadow, lower right.
    const shade = (cy: number, r: number) => {
      const a = `${n(50 + r * 0.7)} ${n(cy - r * 0.7)}`
      return `<path d="M${a}A${r} ${r} 0 0 1 ${n(50 - r * 0.7)} ${n(cy + r * 0.7)}A${n(r * 1.25)} ${n(r * 1.25)} 0 0 0 ${a}Z" fill="#1a1030" opacity=".22"/>`
    }
    const glow = (k: string, col: string, op = 0.45) =>
      radial(
        k,
        [
          [0, col, op],
          [1, col, 0],
        ],
        'cx=".5" cy=".5" r=".5"',
      )
    const twinkle = (x: number, y: number, r: number, col: string) =>
      `<path d="M${n(x)} ${n(y - r)}Q${n(x + r * 0.18)} ${n(y - r * 0.18)} ${n(x + r)} ${n(y)}Q${n(x + r * 0.18)} ${n(y + r * 0.18)} ${n(x)} ${n(y + r)}Q${n(x - r * 0.18)} ${n(y + r * 0.18)} ${n(x - r)} ${n(y)}Q${n(x - r * 0.18)} ${n(y - r * 0.18)} ${n(x)} ${n(y - r)}Z" fill="${col}"/>`
    // `round`: dots only, where a star beside the object would look like a symbol.
    const sparkles = (cols: readonly string[], round = false) => {
      const s = rng.fork('sparkles')
      let out = ''
      for (let i = 0; i < 5; i++) {
        const a = s.float(0, 6.28)
        const d = s.float(38, 46)
        const x = 50 + d * Math.cos(a)
        const y = 50 + d * Math.sin(a)
        out +=
          i % 2 || round
            ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(s.float(1, 1.8))}" fill="${cols[i % cols.length]}" opacity=".8"/>`
            : twinkle(x, y, s.float(2.4, 3.6), cols[i % cols.length]!)
      }
      return out
    }
    const shine = (x: number, y: number, rx: number, ry: number) =>
      `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(-28 ${x} ${y})" fill="${radial(
        'hl' + x,
        [
          [0, '#fff', 0.85],
          [1, '#fff', 0],
        ],
        'cx=".5" cy=".5" r=".5"',
      )}"/>`
    const rings = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      a: number,
      stroke: string,
      w: number,
      half: 0 | 1,
    ) =>
      `<path d="M${cx - rx} ${cy}A${rx} ${ry} 0 0 ${half} ${cx + rx} ${cy}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" transform="rotate(${a} ${cx} ${cy})"/>`
    const burst = (count: number, cx: number, cy: number, r: (i: number) => number) => {
      let d = 'M'
      for (let i = 0; i < count; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / count
        d += `${n(cx + r(i) * Math.cos(a))} ${n(cy + r(i) * Math.sin(a))}${i < count - 1 ? 'L' : 'Z'}`
      }
      return d
    }

    let out = ''
    let fx = 50
    let fy = 52
    let fr = 19
    let hue = 280
    let ink: string | undefined
    switch (object) {
      case 'sun': {
        hue = 70
        const f = radial(
          'sun',
          [
            [0, '#fff3b0'],
            [0.5, '#ffb020'],
            [1, '#f2602a'],
          ],
          'cx=".45" cy=".42" r=".6"',
        )
        out +=
          `<circle cx="50" cy="52" r="48" fill="${glow('g', '#ffb347')}"/><path d="${burst(24, 50, 52, (i) => (i % 2 ? 31 : 41))}" fill="${f}" stroke="#ff9a2a" stroke-width="5" stroke-linejoin="round"/>` +
          shine(38, 36, 9, 4.5) +
          sparkles(['#ffd36b', '#ff9fb2'])
        fy = 54
        break
      }
      case 'galaxy': {
        hue = 300
        // One solid swirl, no gaps: a filled disc in a blue-violet-pink sweep, two thick arms, and light
        // swirl lines on top to show the spin.
        const sweep = linear(
          'sw',
          [
            [0, '#3d9bff'],
            [0.45, '#8a55ff'],
            [1, '#ff5fae'],
          ],
          'x1="0" y1="0" x2="1" y2=".7"',
        )
        const arm = (k: number) => {
          const pts: string[] = []
          for (let i = 0; i <= 20; i++) {
            const t = i / 20
            const a = k * Math.PI + 0.5 + t * 1.25 * Math.PI
            const r = 18 + t * 22
            pts.push(`${n(50 + r * Math.cos(a))} ${n(50 + r * Math.sin(a) * 0.66)}`)
          }
          return pts.join('L')
        }
        out +=
          `<circle cx="50" cy="50" r="47" fill="${glow('g', '#b48cff', 0.35)}"/><g transform="rotate(-20 50 50)">` +
          [0, 1]
            .map(
              (k) =>
                `<path d="M${arm(k)}" fill="none" stroke="${sweep}" stroke-width="16" stroke-linecap="round"/>`,
            )
            .join('') +
          `<ellipse cx="50" cy="50" rx="33" ry="23" fill="${sweep}"/>` +
          [0, 1]
            .map(
              (k) =>
                `<path d="M${arm(k)}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>`,
            )
            .join('') +
          `</g><circle cx="50" cy="50" r="16" fill="${glow('core', '#fff3fb', 0.85)}"/>` +
          shine(36, 38, 8, 3.5) +
          sparkles(['#fff', '#ffc2e2', '#a9dcff'])
        fy = 51
        fr = 16
        break
      }
      case 'black hole': {
        hue = 300
        ink = '#fff6ff'
        const disk = linear(
          'disk',
          [
            [0, '#7a55ff'],
            [0.5, '#ff7fc0'],
            [1, '#ffb347'],
          ],
          'x1="0" y1="0" x2="1" y2="0"',
        )
        out +=
          `<circle cx="50" cy="50" r="46" fill="${glow('g', '#b48cff', 0.4)}"/>` +
          rings(50, 52, 44, 12, -14, disk, 6, 1) +
          `<circle cx="50" cy="50" r="23" fill="${radial('core', [
            [0, '#6a55a8'],
            [0.7, '#4a3a80'],
            [1, '#382b66'],
          ])}"/><circle cx="50" cy="50" r="23" fill="none" stroke="#c9a8ff" stroke-width="1.6" opacity=".7"/>` +
          rings(50, 52, 44, 12, -14, disk, 6, 0) +
          sparkles(['#fff', '#ffc2e2'])
        fy = 49
        fr = 17
        break
      }
      case 'nebula': {
        hue = 280
        const puffs = [
          [34, 54, 17, [0.8, 0.1, 300]],
          [64, 56, 17, [0.82, 0.09, 240]],
          [50, 40, 19, [0.84, 0.09, 330]],
          [48, 62, 18, [0.82, 0.08, 270]],
          [72, 42, 11, [0.86, 0.08, 200]],
        ] as const
        out +=
          `<circle cx="50" cy="52" r="46" fill="${glow('g', '#c3a2ff', 0.4)}"/>` +
          puffs
            .map(
              ([x, y, r, c], i) =>
                `<circle cx="${x}" cy="${y}" r="${r}" fill="${ball('p' + i, c)}"/>`,
            )
            .join('') +
          shine(42, 32, 8, 4) +
          sparkles(['#fff', '#ffd6f0', '#c8ecff'])
        fy = 54
        fr = 18
        break
      }
      case 'comet': {
        hue = 60
        const tail = (k: string, c1: string, c2: string) =>
          linear(
            k,
            [
              [0, c1, 0.95],
              [1, c2, 0],
            ],
            'x1="0" y1="1" x2="1" y2="0"',
          )
        out +=
          `<path d="M30 58Q48 28 92 10Q70 34 50 70Z" fill="${tail('t1', '#ffb347', '#ff7ab8')}"/><path d="M36 68Q60 50 94 30Q72 52 52 76Z" fill="${tail('t2', '#ff8fb8', '#c58cff')}" opacity=".85"/>` +
          `<circle cx="38" cy="64" r="30" fill="${glow('g', '#ffd36b', 0.4)}"/><circle cx="38" cy="64" r="21" fill="${ball('h', [0.88, 0.13, 85])}"/>` +
          shine(30, 54, 6, 3) +
          sparkles(['#fff', '#ffd36b'])
        fx = 38
        fy = 64
        fr = 16
        break
      }
      case 'moon':
        hue = 290
        out +=
          `<circle cx="50" cy="51" r="46" fill="${glow('g', '#b9a8ff', 0.35)}"/><circle cx="50" cy="51" r="32" fill="${ball('m', [0.8, 0.07, 290])}"/>` +
          pits(
            [
              [34, 38, 5],
              [68, 64, 6.5],
              [64, 34, 3.4],
              [31, 66, 3.6],
            ],
            L(0.5, 0.08, 290),
          ) +
          shade(51, 32) +
          shine(40, 33, 8, 4) +
          sparkles(['#fff', '#d9ccff'])
        fy = 52
        fr = 20
        break
      case 'crescent':
        hue = 80
        out +=
          `<circle cx="46" cy="52" r="44" fill="${glow('g', '#ffd36b', 0.35)}"/><path d="M62 12A40 40 0 1 0 88 72A31 31 0 1 1 62 12Z" fill="${ball('c', [0.88, 0.12, 80])}"/>` +
          shine(30, 34, 7, 3.5) +
          `<circle cx="78" cy="22" r="2.4" fill="#ffd36b"/><circle cx="84" cy="40" r="1.6" fill="#c58cff"/>` +
          sparkles(['#fff'], true)
        fx = 38
        fy = 56
        fr = 15
        break
      // A plump four-point sparkle, never a five-point star.
      case 'star':
        hue = 80
        out +=
          `<circle cx="50" cy="54" r="46" fill="${glow('g', '#ffd36b', 0.45)}"/><path d="M50 17Q65 40 88 55Q65 70 50 93Q35 70 12 55Q35 40 50 17Z" fill="${ball('s', [0.88, 0.14, 88])}" stroke="#ffb52e" stroke-width="7" stroke-linejoin="round"/>` +
          shine(40, 38, 6, 3) +
          [
            [16, 20],
            [86, 22],
            [12, 70],
            [88, 72],
          ]
            .map(
              ([x, y]) =>
                `<path d="M${x} ${y! - 3}L${x} ${y! + 3}M${x! - 3} ${y}L${x! + 3} ${y}" stroke="#ffc53d" stroke-width="1.8" stroke-linecap="round"/>`,
            )
            .join('')
        fy = 58
        fr = 16
        break
      case 'quasar': {
        hue = 300
        // A blazing core with twin jets through it and a bright disc around it.
        const jet = linear(
          'jet',
          [
            [0, '#a9e8ff', 0],
            [0.5, '#ffffff'],
            [1, '#a9e8ff', 0],
          ],
          'x1="0" y1="0" x2="0" y2="1"',
        )
        const disk = linear(
          'disk',
          [
            [0, '#7a55ff'],
            [0.5, '#ff7fc0'],
            [1, '#ffb347'],
          ],
          'x1="0" y1="0" x2="1" y2="0"',
        )
        out +=
          `<circle cx="50" cy="50" r="44" fill="${glow('g', '#c3a2ff', 0.45)}"/><g transform="rotate(10 50 50)"><path d="M47.6 2L52.4 2L54 50L52.4 98L47.6 98L46 50Z" fill="${jet}"/></g>` +
          rings(50, 52, 44, 11, -12, disk, 6.5, 1) +
          `<circle cx="50" cy="50" r="18" fill="${ball('core', [0.92, 0.07, 310])}"/><circle cx="50" cy="50" r="22" fill="${glow('halo', '#fff', 0.6)}"/>` +
          rings(50, 52, 44, 11, -12, disk, 6.5, 0) +
          sparkles(['#fff', '#a9e8ff', '#ffc2e2'])
        fy = 50
        fr = 14
        break
      }
      case 'ufo':
        hue = 300
        // A glass dome holds the face; the saucer below carries a ring of little lights.
        out +=
          `<circle cx="50" cy="52" r="46" fill="${glow('g', '#c3a2ff', 0.4)}"/><path d="M38 76L30 94H70L62 76Z" fill="${linear(
            'beam',
            [
              [0, '#fff3b0', 0.6],
              [1, '#fff3b0', 0],
            ],
            'x1="0" y1="0" x2="0" y2="1"',
          )}"/>` +
          `<ellipse cx="50" cy="44" rx="24" ry="24" fill="${ball('dome', [0.93, 0.05, 200])}"/>` +
          `<ellipse cx="50" cy="64" rx="42" ry="12" fill="${ball('saucer', [0.82, 0.11, 300])}"/><ellipse cx="50" cy="60" rx="30" ry="5" fill="#fff" opacity=".35"/>` +
          [16, 30, 50, 70, 84]
            .map(
              (x, i) =>
                `<circle cx="${x}" cy="${i % 4 ? 68 : 65}" r="2.6" fill="${['#ffd36b', '#ff9fd0', '#a9e8ff'][i % 3]}"/>`,
            )
            .join('') +
          shine(40, 30, 7, 3.5) +
          sparkles(['#fff', '#ffd6f0'])
        fy = 40
        fr = 15
        break
      case 'rocket': {
        hue = 20
        // A cream capsule with a coral nose and fins and a warm flame.
        const flame = radial(
          'fl',
          [
            [0, '#fff3b0'],
            [0.5, '#ffc53d'],
            [1, '#ff8a3d', 0],
          ],
          'cx=".5" cy=".2" r=".8"',
        )
        out +=
          `<circle cx="50" cy="50" r="46" fill="${glow('g', '#ffb38a', 0.35)}"/><path d="M40 74Q50 102 60 74Z" fill="${flame}"/>` +
          `<path d="M34 56L18 76L34 72Z" fill="${ball('f1', [0.76, 0.14, 20])}"/><path d="M66 56L82 76L66 72Z" fill="${ball('f2', [0.76, 0.14, 20])}"/>` +
          `<path d="M50 6C66 18 70 42 68 74L32 74C30 42 34 18 50 6Z" fill="${ball('body', [0.96, 0.02, 250])}"/>` +
          `<path d="M50 6C58 12 63 19 65.5 26L34.5 26C37 19 42 12 50 6Z" fill="${ball('nose', [0.76, 0.14, 20])}"/>` +
          `<rect x="32" y="70" width="36" height="5" rx="2.5" fill="${ball('band', [0.76, 0.14, 20])}"/>` +
          shine(42, 32, 4, 7) +
          sparkles(['#fff', '#ffd36b'])
        fy = 48
        fr = 13
        break
      }
      case 'asteroid':
        hue = 290
        // A lumpy lilac rock with soft craters and a little dust trail.
        out +=
          `<circle cx="50" cy="52" r="44" fill="${glow('g', '#c3b4ff', 0.35)}"/>` +
          [
            [12, 80, 2.4],
            [20, 86, 1.6],
            [8, 70, 1.4],
          ]
            .map(
              ([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9ccff" opacity=".8"/>`,
            )
            .join('') +
          `<path d="M28 30C36 18 54 16 66 22C80 28 88 42 84 58C81 72 70 84 54 84C38 85 22 78 17 64C13 50 20 40 28 30Z" fill="${ball('rock', [0.8, 0.05, 290])}"/>` +
          pits(
            [
              [34, 34, 5],
              [70, 66, 6],
              [68, 34, 3.4],
              [28, 66, 3.6],
            ],
            L(0.48, 0.07, 290),
          ) +
          shine(40, 30, 8, 3.5) +
          sparkles(['#fff', '#d9ccff'])
        fy = 53
        fr = 18
        break
      case 'supernova': {
        hue = 330
        // A bright burst: sixteen soft rays round a glowing core.
        const f = radial(
          'burst',
          [
            [0, '#fff7fb'],
            [0.45, '#ff7fc0'],
            [1, '#8a5cff'],
          ],
          'cx=".5" cy=".5" r=".55"',
        )
        out +=
          `<circle cx="50" cy="50" r="48" fill="${glow('g', '#ff9fd0', 0.45)}"/><path d="${burst(32, 50, 50, (i) => (i % 2 ? 30 : i % 4 ? 40 : 46))}" fill="${f}" stroke="#ffc2e2" stroke-width="3" stroke-linejoin="round"/>` +
          `<circle cx="50" cy="50" r="25" fill="${ball('core', [0.94, 0.06, 340])}"/>` +
          shine(41, 40, 6, 3) +
          sparkles(['#fff', '#ffd6f0', '#c8ecff'])
        fy = 50
        fr = 17
        break
      }
      case 'satellite': {
        hue = 230
        // A rounded body with two blue solar wings and a little dish.
        const panel = (x: number) =>
          `<rect x="${x}" y="42" width="22" height="18" rx="3" fill="${ball('p' + x, [0.76, 0.11, 240])}"/>` +
          `<path d="M${n(x + 7.3)} 42V60M${n(x + 14.6)} 42V60M${x} 51H${x + 22}" stroke="#fff" stroke-width="1.2" opacity=".55"/>`
        out +=
          `<circle cx="50" cy="52" r="46" fill="${glow('g', '#7cc8ff', 0.4)}"/><path d="M28 51H72" stroke="#c8d4ff" stroke-width="3" stroke-linecap="round"/>` +
          panel(5) +
          panel(73) +
          `<path d="M50 30L50 20" stroke="#c8d4ff" stroke-width="2.4" stroke-linecap="round"/><path d="M40 16Q50 26 60 16Z" fill="${ball('dish', [0.92, 0.03, 230])}"/><circle cx="50" cy="16" r="2" fill="#ffd36b"/>` +
          `<rect x="30" y="30" width="40" height="42" rx="12" fill="${ball('body', [0.9, 0.05, 230])}"/>` +
          shine(40, 38, 6, 3) +
          sparkles(['#fff', '#a9dcff'])
        fy = 51
        fr = 15
        break
      }
      case 'planet': {
        hue = 200
        const band = linear('rg', [
          [0, '#ffb36b'],
          [1, '#9a6bff'],
        ])
        out +=
          `<circle cx="50" cy="52" r="46" fill="${glow('g', '#9fd8ff', 0.35)}"/>` +
          rings(50, 54, 44, 12, -16, band, 5, 0) +
          `<circle cx="50" cy="52" r="26" fill="${ball('p', [0.8, 0.11, 200])}"/>` +
          banded('pc', 52, 26, [
            [38, L(0.58, 0.12, 235), 4],
            [66, L(0.92, 0.05, 180), 3],
          ]) +
          shade(52, 26) +
          rings(50, 54, 44, 12, -16, band, 5, 1) +
          shine(42, 40, 6, 3) +
          sparkles(['#fff', '#a9dcff'])
        fy = 51
        fr = 19
        break
      }
      case 'giant': {
        hue = 40
        out +=
          `<circle cx="50" cy="52" r="47" fill="${glow('g', '#ffc98a', 0.38)}"/>` +
          `<circle cx="50" cy="52" r="34" fill="${ball('b', [0.86, 0.1, 55])}"/>` +
          banded('gc', 52, 34, [
            [26, L(0.66, 0.13, 40), 5],
            [34, L(0.6, 0.14, 35), 4],
            [74, L(0.58, 0.14, 30), 6],
            [82, L(0.92, 0.06, 60), 3],
          ]) +
          `<ellipse cx="70" cy="66" rx="6.4" ry="3.8" fill="${L(0.56, 0.17, 28)}" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>` +
          shade(52, 34) +
          shine(38, 32, 8, 4) +
          sparkles(['#fff', '#ffd6a8'])
        fy = 52
        fr = 21
        break
      }
      case 'eclipse':
        hue = 280
        ink = '#fff8e8'
        out +=
          `<circle cx="50" cy="50" r="48" fill="${glow('g', '#ffd36b', 0.65)}"/>` +
          `<circle cx="50" cy="50" r="31" fill="none" stroke="#ffe9a8" stroke-width="3.4"/>` +
          `<circle cx="50" cy="50" r="28" fill="${ball('d', [0.38, 0.06, 280])}"/>` +
          `<path d="M28 40A24 24 0 0 1 44 25" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>` +
          sparkles(['#fff', '#ffe9a8'])
        fy = 50
        fr = 20
        break
      case 'station': {
        hue = 250
        const hull = linear('h', [
          [0, '#c8d0ff'],
          [1, '#6f7fe8'],
        ])
        out +=
          `<circle cx="50" cy="50" r="46" fill="${glow('g', '#a9b4ff', 0.38)}"/>` +
          `<ellipse cx="50" cy="52" rx="40" ry="15" fill="none" stroke="${hull}" stroke-width="8"/>` +
          `<path d="M14 52H86M50 37V67" stroke="#c8d0ff" stroke-width="2.4" stroke-linecap="round"/>` +
          [14, 86].map((x) => `<circle cx="${x}" cy="52" r="3" fill="#ffd36b"/>`).join('') +
          `<circle cx="50" cy="51" r="19" fill="${ball('hub', [0.9, 0.05, 250])}"/>` +
          shine(44, 42, 5, 2.6) +
          sparkles(['#fff', '#c8d0ff'])
        fy = 51
        fr = 15
        break
      }
      case 'alien':
        hue = 140
        out +=
          `<circle cx="50" cy="54" r="45" fill="${glow('g', '#9ff0b8', 0.38)}"/>` +
          `<path d="M41 24L33 9M59 24L67 9" stroke="${L(0.72, 0.13, 140)}" stroke-width="2.6" stroke-linecap="round"/>` +
          `<circle cx="33" cy="9" r="4" fill="${ball('a1', [0.86, 0.14, 95])}"/><circle cx="67" cy="9" r="4" fill="${ball('a2', [0.86, 0.14, 95])}"/>` +
          `<path d="M50 20C72 20 82 38 80 56C78 74 66 84 50 84C34 84 22 74 20 56C18 38 28 20 50 20Z" fill="${ball('h', [0.84, 0.13, 140])}"/>` +
          shine(38, 34, 7, 3.4) +
          sparkles(['#fff', '#c8ffd9'], true)
        fy = 54
        fr = 22
        break
      case 'meteor': {
        hue = 300
        const fire = linear(
          'tr',
          [
            [0, '#ffe08a', 0],
            [1, '#ff8a5c'],
          ],
          'x1="1" y1="0" x2="0" y2="1"',
        )
        out +=
          `<path d="M30 52Q58 22 94 6Q74 38 54 74Z" fill="${fire}" opacity=".9"/>` +
          `<path d="M40 62Q62 44 90 34Q72 56 56 78Z" fill="${fire}" opacity=".6"/>` +
          `<circle cx="40" cy="62" r="30" fill="${glow('g', '#ffb38a', 0.35)}"/>` +
          `<path d="M24 50C30 40 44 38 54 44C64 50 66 62 60 72C54 82 40 84 30 78C20 72 18 60 24 50Z" fill="${ball('rock', [0.76, 0.06, 300])}"/>` +
          pits(
            [
              [32, 54, 3.4],
              [52, 70, 4],
            ],
            L(0.45, 0.07, 300),
          ) +
          shine(34, 48, 5, 2.4) +
          sparkles(['#fff', '#ffd6a8'])
        fx = 41
        fy = 62
        fr = 15
        break
      }
      case 'wormhole':
        hue = 270
        out +=
          `<circle cx="50" cy="50" r="48" fill="${glow('g', '#c8a6ff', 0.45)}"/>` +
          [44, 37, 30, 24]
            .map(
              (r, i) =>
                `<ellipse cx="50" cy="${50 - i * 2}" rx="${r}" ry="${n(r * 0.9)}" fill="none" stroke="${i % 2 ? '#5fb0ff' : '#b07cff'}" stroke-width="${3.4 - i * 0.4}" opacity="${n(0.5 + i * 0.12)}"/>`,
            )
            .join('') +
          `<circle cx="50" cy="45" r="19" fill="${ball('core', [0.86, 0.08, 270])}"/>` +
          shine(43, 38, 5, 2.6) +
          sparkles(['#fff', '#d9b8ff'])
        fy = 45
        fr = 15
        break
      case 'crystal':
        hue = 190
        out +=
          `<circle cx="50" cy="52" r="46" fill="${glow('g', '#9ff0f0', 0.4)}"/>` +
          `<path d="M50 14L80 32L82 66L50 88L18 66L20 32Z" fill="${ball('cr', [0.88, 0.08, 190])}" stroke="#d8fbff" stroke-width="2.4" stroke-linejoin="round"/>` +
          `<path d="M20 32L50 46L80 32M50 46V88M18 66L50 46L82 66" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" stroke-linejoin="round"/>` +
          sparkles(['#fff', '#c8ffff'])
        fy = 58
        fr = 17
        break
      case 'binary':
        hue = 340
        out +=
          `<circle cx="42" cy="56" r="40" fill="${glow('g', '#ffb3d9', 0.38)}"/><circle cx="76" cy="26" r="20" fill="${glow('g2', '#ffe08a', 0.5)}"/>` +
          `<ellipse cx="56" cy="44" rx="40" ry="16" transform="rotate(-32 56 44)" fill="none" stroke="#ffd6f0" stroke-width="1.6" stroke-dasharray="3 4" opacity=".8"/>` +
          `<circle cx="76" cy="26" r="10" fill="${ball('s2', [0.9, 0.12, 80])}"/>` +
          `<circle cx="42" cy="56" r="24" fill="${ball('s1', [0.86, 0.1, 340])}"/>` +
          shine(35, 46, 6, 3) +
          sparkles(['#fff', '#ffd6f0'])
        fx = 42
        fy = 57
        fr = 18
        break
      case 'pulsar': {
        hue = 220
        const orbit = linear('o', [
          [0, '#5fb0ff'],
          [1, '#9a6bff'],
        ])
        const ell = (a: number) =>
          `<ellipse cx="50" cy="50" rx="42" ry="14" transform="rotate(${a} 50 50)" fill="none" stroke="${orbit}" stroke-width="3.2" opacity=".85"/>`
        out +=
          `<circle cx="50" cy="50" r="40" fill="${glow('g', '#7cc8ff', 0.5)}"/>` +
          ell(35) +
          ell(-35) +
          `<circle cx="50" cy="50" r="22" fill="${ball('core', [0.82, 0.11, 225])}"/><circle cx="50" cy="50" r="23.5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"/>` +
          shine(42, 41, 6, 3) +
          sparkles(['#fff', '#a9dcff'])
        fy = 51
        fr = 17
        break
      }
    }

    if (flip) {
      out = `<g transform="matrix(-1 0 0 1 100 0)">${out}</g>`
      fx = 100 - fx
    }
    // Colour themes: the whole object (never its face) turns by a hue picked for that object.
    const themes = THEMES[object]
    const drawnTone = rng.fork('tone').int(0, themes.length - 1)
    // HTML attributes and Vue/Angular static props arrive as strings; '' means unset, not 0.
    const raw: unknown = opts.tone
    const t = typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : raw
    const tone =
      typeof t === 'number' && Number.isInteger(t) && t >= 0 && t < themes.length ? t : drawnTone
    const turn = themes[tone]!
    // The face keeps the object's own hue, so it is the same face in every theme.
    const faceHue = hue
    if (turn) {
      out = recolor(out, turn)
      defs = recolor(defs, turn)
      hue += turn
    }
    const picks: Record<string, unknown> = {
      object,
      tone,
      hue: Math.round(((hue % 360) + 360) % 360),
    }
    if (opts.face !== false) {
      // Jolly unless asked: happy and playful only, blush always on. The face kit lifts a face by r*0.08.
      const f = face(
        rng,
        { x: fx, y: fy + fr * 0.08, r: fr, hue: faceHue },
        {
          mood: opts.mood,
          expression: opts.expression,
          eyes: opts.eyes,
          pool: JOLLY,
          blush: true,
          ink,
        },
        undefined,
        // Its own pick (Critters keeps 'face'), drawn as soft ink in a faint glow.
        { salt: 'cosmos-face', look: 'glow', own: MOONS },
      )
      out += f.svg
      picks.expression = f.expression
      if (f.eyes) picks.eyes = f.eyes
    }
    // The tile is a soft night sky, never a tint of the object, so the glowing pastels always stand out.
    // Without a shape, `backdrop: 'night'` fills the square; with neither, the object floats on clear.
    const tile = known(SHAPES, opts.shape)
    const night = opts.backdrop === 'night'
    if (tile || night) {
      defs +=
        (tile ? `<clipPath id="${id('tile')}"><path d="${SHAPES[tile]}"/></clipPath>` : '') +
        `<radialGradient id="${id('sky')}" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#3a3470"/><stop offset="1" stop-color="#1c1838"/></radialGradient>`
      const dots = [
        [14, 16, 0.9],
        [84, 12, 0.7],
        [90, 58, 0.8],
        [10, 70, 0.7],
        [70, 90, 0.6],
        [30, 92, 0.8],
      ]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".7"/>`)
        .join('')
      out = `<g${tile ? ` clip-path="url(#${id('tile')})"` : ''}><rect width="100" height="100" fill="url(#${id('sky')})"/>${dots}${out}</g>`
      if (tile) picks.shape = tile
      if (night) picks.backdrop = 'night'
    }
    return { defs, body: out, picks }
  },
}
