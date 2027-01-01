import type { Style } from '../create.ts'
import { box, col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  art: [
    'arches',
    'circle',
    'ramp',
    'waves',
    'rays',
    'grid',
    'stripes',
    'moon',
    'petals',
    'steps',
    'dots',
    'peaks',
  ],
  vinyl: ['black', 'own', 'mate', 'cream', 'split'],
  view: ['out', 'tucked'],
  scheme: ['own', 'pale', 'deep', 'mate'],
} as const
export type SleevesOptions = FamilyOptions<typeof PARTS>

/** Record sleeves: no face, so the cover art is the character. */
export const sleeves: Style<SleevesOptions> = /* @__PURE__ */ family({
  name: 'sleeves',
  parts: PARTS,
  palettes: PRESETS.all,
  draw({ g, p, h, m, o, inside }) {
    const cells = Array.from({ length: 9 }, () => g.int(0, 3))
    const turn = g.int(0, 3) * 90
    const own = lch(0.66, 0.15, h)
    const pale = lch(0.95, 0.04, h)
    const deep = lch(0.38, 0.1, h)
    const X = col([0.82, 0.14, o])
    const Y = lch(0.6, 0.16, o + 50)
    const cover = { own, pale, deep, mate: lch(0.9, 0.07, m + 30) }[p.scheme]
    const A = p.scheme === 'pale' ? own : pale
    const B = p.scheme === 'deep' ? own : deep
    const four = [A, X, B, Y]
    const list = (n: number, f: (i: number) => string) =>
      Array.from({ length: n }, (_, i) => f(i)).join('')

    // The cover is a 68-unit square from (4, 16).
    const art = {
      arches: () =>
        [32, 21, 10]
          .map((r, i) => path(`M${38 - r} 84V60A${r} ${r} 0 0 1 ${38 + r} 60V84Z`, [A, X, B][i]!))
          .join(''),
      circle: () => ci(38, 50, 24, A) + path('M38 26A24 24 0 0 1 38 74Z', X) + ci(38, 50, 9, B),
      ramp: () => path('M4 16L72 84H4Z', B) + ci(52, 36, 13, X),
      waves: () =>
        path('M4 58Q21 42 38 58T72 58V84H4Z', A) +
        path('M4 70Q21 54 38 70T72 70V84H4Z', B) +
        ci(54, 34, 10, X),
      rays: () =>
        list(6, (i) => path(`M38 84L${i * 26 - 30} 0L${i * 26 - 17} 0Z`, i % 2 ? X : A)) +
        path('M20 84A18 18 0 0 1 56 84Z', B),
      grid: () =>
        cells
          .map((t, i) => {
            const s = 68 / 3
            const x = 4 + (i % 3) * s
            const y = 16 + Math.floor(i / 3) * s
            return [
              () => ci(x + s / 2, y + s / 2, 9, A),
              () => path(`M${x} ${y}H${x + s}L${x} ${y + s}Z`, X),
              () => path(`M${x} ${y + s}A${s} ${s} 0 0 1 ${x + s} ${y}V${y + s}Z`, B),
              () => box(x + 3, y + 3, s - 6, s - 6, 0, Y),
            ][t]!()
          })
          .join(''),
      stripes: () =>
        list(4, (i) =>
          path(`M${i * 26 - 20} 84L${i * 26 + 10} 16H${i * 26 + 23}L${i * 26 - 7} 84Z`, four[i]!),
        ),
      moon: () => ci(38, 48, 22, X) + ci(48, 42, 19, cover) + ln('M4 76H72', B, 8),
      petals: () =>
        list(8, (i) => ell(38, 33, 7, 14, i % 2 ? X : A, `transform="rotate(${i * 45} 38 50)"`)) +
        ci(38, 50, 7, B),
      steps: () => list(4, (i) => box(4 + i * 17, 66 - i * 15, 80, 80, 0, four[i]!)),
      dots: () =>
        list(16, (i) =>
          ci(
            13 + (i % 4) * 16.6,
            25 + Math.floor(i / 4) * 16.6,
            2 + ((i % 4) + Math.floor(i / 4)) * 0.9,
            four[cells[i % 9]!]!,
          ),
        ),
      peaks: () =>
        ci(52, 34, 9, X) +
        path('M-6 84L26 36L58 84Z', A) +
        path('M26 84L54 50L82 84Z', B) +
        path('M26 36L35 50L27 47L19 50Z', Y),
    }[p.art]()
    const x = p.view === 'out' ? 70 : 62
    const disc = {
      black: '#17151c',
      own: lch(0.5, 0.14, h),
      mate: lch(0.6, 0.15, o),
      cream: lch(0.93, 0.03, 85),
      split: lch(0.5, 0.14, h),
    }[p.vinyl]
    const groove = `stroke="${p.vinyl === 'cream' ? '#000000' : '#ffffff'}" stroke-opacity=".18" stroke-width="1.5"`
    const turned = turn ? `<g transform="rotate(${turn} 38 50)">${art}</g>` : art
    // Art with no up or down may turn with the seed.
    const spins = ['circle', 'ramp', 'stripes', 'dots', 'steps'].includes(p.art)
    const fold: Lch = [0, 0, 0]
    return {
      body:
        ci(x, 50, 30, disc) +
        (p.vinyl === 'split' ? path(`M${x} 20A30 30 0 0 1 ${x} 80Z`, X) : '') +
        ci(x, 50, 24, 'none', groove) +
        ci(x, 50, 18, 'none', groove) +
        ci(x, 50, 10.5, p.vinyl === 'split' ? A : X) +
        ci(x, 50, 2.4, disc) +
        inside(
          'M7 16H69C71 16 72 17 72 19V81C72 83 71 84 69 84H7C5 84 4 83 4 81V19C4 17 5 16 7 16Z',
          box(4, 16, 68, 68, 0, cover) +
            (spins ? turned : art) +
            path('M67 16H72V84H67Z', col(fold), 'fill-opacity=".13"'),
        ),
    }
  },
})
