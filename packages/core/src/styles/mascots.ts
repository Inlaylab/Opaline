import type { Style } from '../create.ts'
import { col, family, type FamilyOptions, type Lch } from '../parts/family.ts'
import { ci, ell, ln, p as path, two } from '../parts/kit.ts'
import { PRESETS } from '../parts/palette.ts'
import { lch } from './paint.ts'

const PARTS = {
  animal: [
    'bear',
    'tiger',
    'bull',
    'shark',
    'ram',
    'eagle',
    'gator',
    'moose',
    'bee',
    'panther',
    'rhino',
    'rooster',
    'fox',
    'gorilla',
    'turtle',
    'unicorn',
    'wolf',
    'walrus',
  ],
  eyes: ['bold', 'cool', 'happy', 'wink', 'side', 'pumped', 'chill'],
  mouth: ['grin', 'cheer', 'smirk', 'smile', 'tongue', 'whistle'],
  prop: [
    'none',
    'cap',
    'headband',
    'megaphone',
    'ball',
    'cup',
    'pennant',
    'visor',
    'muffler',
    'medal',
  ],
  outfit: ['number', 'chevron', 'stripe', 'bolt', 'heart', 'hoops'],
  finish: ['team', 'natural', 'away', 'hue'],
} as const
const INK = '#1a1420'
const WHITE = '#ffffff'

export type MascotsOptions = FamilyOptions<typeof PARTS>

/** Mascots: the team's biggest fan. Heavy outline, die-cut sticker edge, always up for it. */
export const mascots: Style<MascotsOptions> = /* @__PURE__ */ family({
  name: 'mascots',
  parts: PARTS,
  rare: { prop: 0.65 },
  palettes: PRESETS.characters,
  draw({ g, p, h, o, inside }) {
    const lean = g.int(-8, 8)
    const kinds: Record<(typeof PARTS.animal)[number], Lch> = {
      bear: [0.55, 0.1, 50],
      tiger: [0.75, 0.17, 58],
      bull: [0.5, 0.11, 35],
      shark: [0.62, 0.05, 245],
      ram: [0.9, 0.03, 80],
      eagle: [0.97, 0.01, 90],
      gator: [0.65, 0.15, 142],
      moose: [0.5, 0.08, 52],
      bee: [0.86, 0.17, 92],
      panther: [0.36, 0.05, 285],
      rhino: [0.68, 0.02, 260],
      rooster: [0.96, 0.02, 85],
      fox: [0.69, 0.18, 46],
      gorilla: [0.38, 0.02, 270],
      turtle: [0.72, 0.13, 135],
      unicorn: [0.97, 0.01, 320],
      wolf: [0.66, 0.02, 265],
      walrus: [0.57, 0.07, 40],
    }
    const nat = kinds[p.animal]
    const c: Lch = (
      { team: nat, natural: nat, away: [0.94, 0.02, h], hue: [0.68, 0.17, h] } satisfies Record<
        string,
        Lch
      >
    )[p.finish]
    const C = col(c)
    const shade = col([c[0] - 0.13, c[1] + 0.01, c[2] - 6])
    const pale = col([Math.min(0.97, c[0] + 0.22), Math.min(0.05, c[1]), c[2] + 20])
    const T: Lch = p.finish === 'natural' ? [0.5, 0.18, o] : [0.55, 0.19, h]
    const t = col(T)
    const t2 = lch(0.85, 0.15, o)
    const gold = lch(0.85, 0.16, 88)
    const horn = lch(0.94, 0.04, 85)
    type Part = [string, string]
    const pair = (d: string, f: string): Part[] => [
      [d, f],
      [mirrorPath(d), f],
    ]
    const HEAD = 'M50 16C72 16 82 30 82 46C82 66 68 78 50 78C32 78 18 66 18 46C18 30 28 16 50 16Z'
    const WIDE =
      'M50 18C74 18 84 32 83 46C82 56 88 62 80 72C72 82 62 80 50 80C38 80 28 82 20 72C12 62 18 56 17 46C16 32 26 18 50 18Z'
    // Outlined parts behind the head, the head outline, then flat marks inside it.
    const [behind, head, marks, over]: [Part[], string, string, Part[]] = (
      {
        bear: () => [pair('M16 26C10 12 24 4 34 14L30 30Z', C), HEAD, '', []],
        tiger: () => [
          pair('M17 32C10 14 20 6 34 16L30 32Z', C),
          HEAD,
          two(path('M17 40L32 44L17 49ZM17 54L30 56L18 62Z', INK)) +
            path('M46 14H54L50 30ZM34 16L42 18L41 29ZM66 16L58 18L59 29Z', INK),
          [],
        ],
        bull: () => [
          [
            ...pair('M28 26C12 26 2 16 4 2C12 12 24 10 36 16Z', horn),
            ...pair('M20 36C8 30 4 36 4 42C10 46 18 46 24 44Z', C),
          ],
          HEAD,
          path('M40 14H60L56 34C52 38 48 38 44 34Z', shade),
          [],
        ],
        shark: () => [
          [
            ['M50 22C46 8 54 -4 66 -6C62 6 66 14 70 22Z', C],
            ...pair('M22 56C8 54 0 62 -2 74C10 74 20 72 28 68Z', C),
          ],
          'M50 12C72 14 86 34 84 54C82 70 68 80 50 80C32 80 18 70 16 54C14 34 28 14 50 12Z',
          path('M12 60C30 50 70 50 88 60V90H12Z', WHITE) +
            two(ln('M21 46L26 43M21 51L26 49', shade, 2.4)),
          [],
        ],
        ram: () => [
          pair(
            'M32 20C10 8 -4 30 4 48C10 62 28 60 28 46C28 36 16 36 17 44C10 36 18 26 32 32Z',
            gold,
          ),
          HEAD,
          [34, 42, 50, 58, 66].map((x, i) => ci(x, [22, 17, 15, 17, 22][i]!, 7, WHITE)).join(''),
          [],
        ],
        eagle: () => [
          [['M26 24L14 12L30 12L28 0L42 8L50 -4L58 8L72 0L70 12L86 12L74 24Z', C]],
          HEAD,
          two(path('M16 34L46 42L44 36L18 26Z', gold)),
          [],
        ],
        gator: () => [
          pair('M26 30C20 12 42 10 44 26Z', C),
          WIDE,
          [32, 44, 56, 68].map((x) => path(`M${x - 4} 24L${x} 17L${x + 4} 24Z`, shade)).join(''),
          [],
        ],
        moose: () => [
          pair(
            'M36 22C28 20 24 16 22 8L16 14L12 2L6 10L-2 2C-6 22 10 34 30 32Z',
            lch(0.8, 0.08, 75),
          ),
          'M50 16C66 16 76 28 76 42C76 50 82 56 80 68C78 80 64 84 50 84C36 84 22 80 20 68C18 56 24 50 24 42C24 28 34 16 50 16Z',
          '',
          [],
        ],
        bee: () => [
          [
            ...pair('M36 20C32 8 26 4 18 4C20 10 26 14 30 24Z', INK),
            ...pair('M20 44C0 30 -10 50 2 64C12 72 22 64 24 58Z', lch(0.94, 0.04, 215)),
          ],
          HEAD,
          path('M10 62H90V70H10Z', INK) + path('M28 14H72V24Q50 30 28 24Z', INK),
          [],
        ],
        panther: () => [pair('M18 30C12 14 22 8 34 18L30 32Z', C), HEAD, '', []],
        rhino: () => [
          pair('M24 24C14 14 18 4 24 2C34 8 36 16 34 22Z', C),
          'M50 18C68 18 80 30 80 46C80 52 84 58 82 68C78 80 64 82 50 82C36 82 22 80 18 68C16 58 20 52 20 46C20 30 32 18 50 18Z',
          '',
          [['M42 62C42 44 48 32 54 26C58 38 60 50 58 62Z', horn]],
        ],
        rooster: () => [
          [
            [
              'M34 22C24 12 30 2 38 6C40 -6 52 -6 54 4C62 -4 72 4 66 12C72 14 72 20 66 24Z',
              lch(0.58, 0.22, 26),
            ],
          ],
          HEAD,
          '',
          [['M44 66C38 76 42 88 48 84C50 88 50 88 52 84C58 88 62 76 56 66Z', lch(0.58, 0.22, 26)]],
        ],
        fox: () => [
          pair('M17 38L14 4L42 20Z', C),
          HEAD,
          two(path('M12 48C26 46 42 56 50 74V90H8Z', WHITE) + path('M20 24L18 12L28 18Z', INK)),
          [],
        ],
        gorilla: () => [
          pair('M20 40C8 34 4 50 12 58C18 62 24 58 24 52Z', C),
          'M50 8C70 8 80 24 81 40C90 58 78 80 50 80C22 80 10 58 19 40C20 24 30 8 50 8Z',
          path(
            'M50 34C58 24 76 30 76 44C76 52 82 58 78 68C72 80 28 80 22 68C18 58 24 52 24 44C24 30 42 24 50 34Z',
            p.finish === 'hue' ? pale : lch(0.66, 0.03, 50),
          ),
          [],
        ],
        turtle: () => [
          [
            [
              'M50 88C14 88 2 66 6 46C12 28 30 20 50 20C70 20 88 28 94 46C98 66 86 88 50 88Z',
              lch(0.5, 0.11, 145),
            ],
          ],
          'M50 22C68 22 78 34 78 48C78 66 66 76 50 76C34 76 22 66 22 48C22 34 32 22 50 22Z',
          ell(50, 24, 12, 6, shade),
          [],
        ],
        unicorn: () => [
          [...pair('M20 30C14 12 20 4 24 2C34 8 38 16 36 24Z', C), ['M44 20L50 -12L56 20Z', gold]],
          HEAD,
          path(
            'M50 12C66 10 84 20 86 40C76 42 66 32 64 24C60 30 52 28 50 12Z',
            lch(0.72, 0.17, o),
          ) + path('M50 12C40 10 24 18 18 36C30 36 42 30 50 12Z', lch(0.78, 0.14, h)),
          [],
        ],
        wolf: () => [
          pair('M16 40L16 2L42 20Z', C),
          'M50 16C70 16 82 30 82 44L90 56L80 60L78 70L68 70C64 78 58 82 50 82C42 82 36 78 32 70L22 70L20 60L10 56L18 44C18 30 30 16 50 16Z',
          two(path('M10 56C24 46 44 50 50 60V90H10Z', WHITE) + path('M21 26L20 12L30 19Z', shade)),
          [],
        ],
        walrus: () => [[], WIDE, '', []],
      } satisfies Record<(typeof PARTS.animal)[number], () => [Part[], string, string, Part[]]>
    )[p.animal]()
    const body = 'M50 72C74 72 90 82 94 110H6C10 82 26 72 50 72Z'
    const all: Part[] = [[body, t], ...behind, [head, C], ...over]
    const edge = (k: string, w: number) =>
      all
        .map(([d]) => path(d, k, `stroke="${k}" stroke-width="${w}" stroke-linejoin="round"`))
        .join('')
    const solid = ([d, f]: Part) =>
      path(d, f, `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"`)
    const crest = {
      number: path(
        'M43 92L50 87V106M50 87V106',
        'none',
        `stroke="${WHITE}" stroke-width="5" stroke-linejoin="round"`,
      ),
      chevron: ln('M20 84L50 100L80 84', WHITE, 5) + ln('M16 94L50 110L84 94', t2, 4),
      stripe: path('M36 70H46V110H36ZM54 70H64V110H54Z', WHITE),
      bolt: path('M54 84L42 98H50L46 110L60 95H52Z', t2),
      heart: path('M50 107C38 99 41 87 50 92C59 87 62 99 50 107Z', WHITE),
      hoops: ln('M4 90H96M4 102H96', WHITE, 5),
    }[p.outfit]
    const jersey = solid([body, t]) + inside(body, crest + ln('M34 76Q50 88 66 76', t2, 4))

    // Joined goggles, flat on the brow: the classic mascot stare, minus the scowl.
    const masked = p.animal === 'gorilla'
    const Y = masked ? 47 : p.animal === 'eagle' || p.animal === 'moose' ? 42 : 43
    const frame = `M50 ${Y - 9}C44 ${Y - 15} 30 ${Y - 13} 30 ${Y}C30 ${Y + 11} 46 ${Y + 11} 50 ${Y + 2}C54 ${Y + 11} 70 ${Y + 11} 70 ${Y}C70 ${Y - 13} 56 ${Y - 15} 50 ${Y - 9}Z`
    const white = path(frame, WHITE, `stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"`)
    const pup = (dx = 0, dy = 0, r = 4.4) =>
      [42 + dx, 58 + dx]
        .map((x) => ci(x, Y + dy, r, INK) + ci(x - 1.4, Y + dy - 1.6, 1.4, WHITE))
        .join('')
    const lidded = (y: number) =>
      inside(frame, path(`M24 ${Y - 18}H76V${y}H24Z`, shade)) +
      ln(`M31 ${y}H69`, INK, 2.8) +
      path(frame, 'none', `stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"`)
    const arc = (x: number) =>
      ln(
        `M${x - 7} ${Y + 2}Q${x} ${Y - 9} ${x + 7} ${Y + 2}`,
        c[0] < 0.45 && !masked ? WHITE : INK,
        4,
      )
    const eyes = {
      bold: () => white + pup(),
      cool: () =>
        path(
          `M26 ${Y - 9}H74L72 ${Y + 1}C70 ${Y + 11} 55 ${Y + 11} 53 ${Y - 1}H47C45 ${Y + 11} 30 ${Y + 11} 28 ${Y + 1}Z`,
          INK,
        ) + ln(`M33 ${Y + 1}L40 ${Y - 5}M58 ${Y + 1}L65 ${Y - 5}`, t2, 3),
      happy: () => arc(38) + arc(62),
      wink: () =>
        ci(38, Y, 9.4, WHITE, `stroke="${INK}" stroke-width="2.8"`) +
        ci(39.4, Y, 4.4, INK) +
        ci(38, Y - 1.6, 1.4, WHITE) +
        arc(62),
      side: () => white + pup(4),
      pumped: () =>
        white +
        pup(0, 0.6, 5.6) +
        ln(
          `M32 ${Y - 18}Q38 ${Y - 22} 44 ${Y - 18}M56 ${Y - 18}Q62 ${Y - 22} 68 ${Y - 18}`,
          c[0] < 0.45 ? WHITE : INK,
          3.2,
        ),
      chill: () => white + pup(0, 2.4) + lidded(Y - 1),
    }[p.eyes]()
    const beakC = gold
    const snoutD =
      p.animal === 'moose' || p.animal === 'bull' || p.animal === 'rhino' || p.animal === 'gator'
        ? 'M50 54C66 54 76 60 76 69C76 78 64 81 50 81C36 81 24 78 24 69C24 60 34 54 50 54Z'
        : 'M50 53C60 53 67 58 67 65C67 73 60 77 50 77C40 77 33 73 33 65C33 58 40 53 50 53Z'
    const bird = p.animal === 'eagle' || p.animal === 'rooster'
    const noSnout =
      ['shark', 'bee', 'gorilla', 'turtle', 'fox', 'wolf', 'unicorn', 'walrus'].includes(
        p.animal,
      ) || bird
    const nose = bird
      ? solid(['M36 54C42 46 58 46 64 54C62 62 56 64 50 72C44 64 38 62 36 54Z', beakC])
      : p.animal === 'walrus'
        ? [
            [41, 74],
            [55, 74],
          ]
            .map(([x, y]) =>
              solid([
                `M${x} ${y}H${x! + 5}V${y! + 12}C${x! + 4} ${y! + 16} ${x! + 1} ${y! + 16} ${x} ${y! + 12}Z`,
                horn,
              ]),
            )
            .join('') +
          solid([
            'M50 54C58 50 72 54 72 65C72 76 56 78 50 70C44 78 28 76 28 65C28 54 42 50 50 54Z',
            pale,
          ]) +
          ell(50, 55, 5.6, 4, INK) +
          two(ci(36, 64, 1.3, INK) + ci(41, 67, 1.3, INK) + ci(36, 69, 1.3, INK))
        : (noSnout
            ? ''
            : solid([snoutD, p.animal === 'panther' ? col([c[0] + 0.14, c[1], c[2]]) : pale])) +
          (['gator', 'moose', 'bull', 'rhino', 'shark', 'turtle', 'unicorn'].includes(p.animal)
            ? two(
                ell(
                  p.animal === 'shark' || p.animal === 'turtle' ? 46.6 : 42,
                  p.animal === 'unicorn' ? 60 : 59.6,
                  1.9,
                  2.5,
                  INK,
                ),
              )
            : p.animal === 'bee'
              ? ''
              : path(
                  'M43 55C43 51.6 57 51.6 57 55C57 59.6 53 61.6 50 61.6C47 61.6 43 59.6 43 55Z',
                  INK,
                ) + ell(47, 54.6, 2, 1, WHITE))
    const M = 65
    const mouth =
      bird || p.animal === 'walrus'
        ? ''
        : {
            grin: path(
              `M36 ${M}Q50 ${M + 4} 64 ${M}Q62 ${M + 11} 50 ${M + 11}Q38 ${M + 11} 36 ${M}Z`,
              WHITE,
              `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`,
            ),
            cheer:
              path(
                `M36 ${M}Q50 ${M + 4} 64 ${M}Q62 ${M + 14} 50 ${M + 14}Q38 ${M + 14} 36 ${M}Z`,
                '#5b1020',
                `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`,
              ) + ell(50, M + 10.6, 6, 2.6, lch(0.68, 0.19, 15)),
            smirk: ln(`M42 ${M + 5}Q54 ${M + 7} 62 ${M - 1}`, INK, 3),
            smile: ln(`M38 ${M + 1}Q50 ${M + 10} 62 ${M + 1}`, INK, 3),
            tongue:
              ln(`M38 ${M + 1}Q50 ${M + 7} 62 ${M + 1}`, INK, 3) +
              path(
                `M48 ${M + 4}H57V${M + 10}C57 ${M + 15} 48 ${M + 15} 48 ${M + 10}Z`,
                lch(0.68, 0.19, 15),
                `stroke="${INK}" stroke-width="2"`,
              ),
            whistle: ci(54, M + 4, 3, '#5b1020', `stroke="${INK}" stroke-width="2"`),
          }[p.mouth]
    const shadeSide =
      inside(
        head,
        marks +
          path(
            'M68 0C80 24 78 62 56 96H110V0Z',
            lch(c[0] - 0.28, c[1] + 0.03, c[2] - 10),
            'fill-opacity=".28"',
          ),
      ) + path(head, 'none', `stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"`)
    const prop = {
      none: '',
      cap:
        solid(['M24 28C24 4 74 2 76 26Q50 18 24 28Z', t]) +
        solid(['M58 20C74 14 90 18 96 26C84 32 70 30 58 27Z', t2]),
      headband: path(
        'M19 34C30 24 70 24 81 34L82 26C70 16 30 16 20 26Z',
        t,
        `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"`,
      ),
      megaphone: `<g transform="rotate(-20 82 82)">${solid(['M70 78L92 66V96L70 88Z', t2])}${solid(['M64 78H72V88H64Z', WHITE])}</g>`,
      ball:
        ci(84, 84, 12.4, lch(0.7, 0.18, 48), `stroke="${INK}" stroke-width="3"`) +
        ln('M84 72V96M72 84H96M75 75Q84 84 75 93M93 75Q84 84 93 93', INK, 1.8),
      cup:
        solid(['M72 62H98C98 78 94 84 88 86V93H94V100H76V93H82V86C76 84 72 78 72 62Z', gold]) +
        ln('M79 68V74', WHITE, 2.6),
      pennant:
        ln('M80 104V46', INK, 4) + solid(['M80 46C88 40 94 50 104 44V66C94 72 88 62 80 68Z', t2]),
      visor: path(
        'M18 32C34 22 66 22 82 32L96 40Q50 28 14 42Z',
        t2,
        `stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"`,
      ),
      muffler:
        solid(['M24 72Q50 86 76 72L79 83Q50 98 21 83Z', t2]) +
        solid(['M62 86L75 82L79 106H66Z', WHITE]),
      medal:
        ln('M36 78L50 94L64 78', t2, 4) + ci(50, 99, 8, gold, `stroke="${INK}" stroke-width="2.6"`),
    }[p.prop]
    return {
      main: T,
      body: `<g transform="rotate(${lean} 50 80) translate(7.5 12) scale(.85)">${edge(WHITE, 13)}${jersey}${behind.map(solid).join('')}${path(head, C)}${shadeSide}${nose}${mouth}${over.map(solid).join('')}${eyes}${prop}</g>`,
      keep: [INK, WHITE],
    }
  },
})
/** A path mirrored about x 50. Only absolute M, L, C, Q, H, V and Z are used in these drawings. */
function mirrorPath(d: string): string {
  return d.replace(/([MLCQHVZ])([^MLCQHVZ]*)/g, (_, op: string, rest: string) => {
    if (op === 'V' || op === 'Z') return op + rest
    const n = rest
      .trim()
      .split(/[\s,]+|(?<=\d)(?=-)/)
      .map(Number)
    return op + n.map((v, i) => (op === 'H' || i % 2 === 0 ? 100 - v : v)).join(' ')
  })
}
