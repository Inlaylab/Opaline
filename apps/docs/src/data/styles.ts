import { INK_GLASSES, INK_HAIR, INK_MOUTHS, INK_PROPS } from '@inlaylab/opaline/inkwell'
import { ISO_BODIES, ISO_PATTERNS, ISO_PROPS, ISO_TOPPERS } from '@inlaylab/opaline/isometric'
import { MOJI_EXPRESSIONS, MOJI_HAIR, MOJI_OUTFITS } from '@inlaylab/opaline/moji'
import { TERRAINS } from '@inlaylab/opaline/contour'
import {
  AUTOMATA_ANTENNAS,
  AUTOMATA_BODIES,
  AUTOMATA_EARS,
  AUTOMATA_HEADS,
  AUTOMATA_MATERIALS,
  AUTOMATA_STATES,
  AUTOMATA_TONES,
} from '@inlaylab/opaline/automata'
import {
  BEASTIES_BODIES,
  BEASTIES_EYES,
  BEASTIES_LIMBS,
  BEASTIES_MOUTHS,
  BEASTIES_PATTERNS,
  BEASTIES_TOPS,
} from '@inlaylab/opaline/beasties'
import {
  FACES_BROWS,
  FACES_EXTRAS,
  FACES_EYES,
  FACES_HAIR,
  FACES_MOUSTACHES,
  FACES_MOUTHS,
} from '@inlaylab/opaline/faces'
import { GLASS_FORMS } from '@inlaylab/opaline/glass'

/** Every Opaline style, in the order of `STYLES` in packages/contract. One source for every page. */
export type Kind = 'person' | 'character' | 'face' | 'colour'
export type StyleInfo = {
  id: string
  name: string
  /** A few words, for pickers. */
  hint: string
  /** One sentence, for lists and the styles page. */
  blurb: string
  kind: Kind
  since: string
  /** Hue of this style's colour tile, in degrees. Never violet (275 to 335). */
  hue: number
  /** Options only this style (or a few) reads, beyond the shared ones. */
  options: string[]
}

export const STYLE_INFO: StyleInfo[] = [
  {
    id: 'morph',
    name: 'Morph',
    hint: 'Blob with a face',
    blurb: 'An organic blob with a face.',
    kind: 'face',
    since: '0.2',
    hue: 190,
    options: ['family', 'finish', 'expression', 'backdrop'],
  },
  {
    id: 'gradient',
    name: 'Gradient',
    hint: 'Smooth and expressive',
    blurb: 'Smooth shapes with expressive faces.',
    kind: 'face',
    since: '0.2',
    hue: 245,
    options: ['form', 'family', 'finish', 'expression'],
  },
  {
    id: 'aura',
    name: 'Aura',
    hint: 'Glowing orb',
    blurb: 'A glowing orb of blended color. No face, just light.',
    kind: 'colour',
    since: '0.2',
    hue: 220,
    options: ['shape'],
  },
  {
    id: 'clay',
    name: 'Clay',
    hint: 'Little characters',
    blurb: 'Little characters: a jelly body, or a hood with cat, bear or bunny ears.',
    kind: 'character',
    since: '0.4',
    hue: 145,
    options: ['body', 'ears', 'finish', 'expression'],
  },
  {
    id: 'initials',
    name: 'Initials',
    hint: 'Letters on a tile',
    blurb: 'Readable letters on a seeded tile, WCAG AA on every palette.',
    kind: 'colour',
    since: '1.1',
    hue: 165,
    options: ['text', 'shape'],
  },
  {
    id: 'plush',
    name: 'Plush',
    hint: 'Gummy critters',
    blurb: 'Gummy critters, now and then wearing a hat, glasses or a flower.',
    kind: 'character',
    since: '1.2',
    hue: 350,
    options: ['accessory', 'finish', 'expression'],
  },
  {
    id: 'pip',
    name: 'Pip',
    hint: 'Shapes with pill eyes',
    blurb: 'Bold geometric shapes with two pill eyes. Reads well at 24px.',
    kind: 'face',
    since: '1.2',
    hue: 55,
    options: ['form', 'finish'],
  },
  {
    id: 'critters',
    name: 'Critters',
    hint: 'Vinyl-toy animals',
    blurb: 'Soft vinyl-toy animals, nineteen of them, in natural coats or your palette.',
    kind: 'character',
    since: '1.3',
    hue: 75,
    options: ['animal', 'coat', 'finish', 'expression'],
  },
  {
    id: 'cosmos',
    name: 'Cosmos',
    hint: 'Glowing space objects',
    blurb: 'Glowing pastel space objects. On a tile they sit on a night sky.',
    kind: 'face',
    since: '1.3',
    hue: 262,
    options: ['object', 'tone', 'shape'],
  },
  {
    id: 'folk',
    name: 'Folk',
    hint: 'People with personality',
    blurb: 'Head-and-shoulders people with funny, moody or cocky faces.',
    kind: 'person',
    since: '1.3',
    hue: 25,
    options: ['expression', 'scheme', 'shape'],
  },
  {
    id: 'doodle',
    name: 'Doodle',
    hint: 'Face-only line drawing',
    blurb: 'Face-only line drawings with big, expressive features and a colour look.',
    kind: 'person',
    since: '1.3',
    hue: 100,
    options: ['expression', 'scheme', 'shape'],
  },
  {
    id: 'moji',
    name: 'Moji',
    hint: 'Bright cartoon people',
    blurb: 'Bright cartoon people with big hair, bold outfits and a face for every mood.',
    kind: 'person',
    since: '1.4',
    hue: 340,
    options: ['hair', 'outfit', 'expression', 'shape'],
  },
  {
    id: 'inkwell',
    name: 'Inkwell',
    hint: 'Inked people with props',
    blurb: 'Ink-line people with a splash of colour, glasses, and something in hand.',
    kind: 'person',
    since: '1.4',
    hue: 40,
    options: ['hair', 'glasses', 'mouth', 'prop', 'expression', 'shape'],
  },
  {
    id: 'isometric',
    name: 'Isometric',
    hint: 'Little block characters',
    blurb:
      'Little isometric blocks with faces: houses, robots, sofas and more, each with a topper.',
    kind: 'character',
    since: '1.4',
    hue: 200,
    options: ['body', 'topper', 'prop', 'pattern', 'expression', 'shape'],
  },
  {
    id: 'contour',
    name: 'Contour',
    hint: 'Contour-map tiles',
    blurb: 'A contour map of a made-up land, drawn as layers, an island, lakes or a thermal map.',
    kind: 'colour',
    since: '1.4',
    hue: 160,
    options: ['terrain', 'shape'],
  },
  {
    id: 'faces',
    name: 'Faces',
    hint: 'Full-bleed faces',
    blurb: 'A face that fills the whole tile: eyes, brows, a moustache, freckles and a fringe.',
    kind: 'person',
    since: '1.5',
    hue: 15,
    options: ['eyes', 'brows', 'mouth', 'moustache', 'extra', 'hair', 'shape'],
  },
  {
    id: 'automata',
    name: 'Automata',
    hint: 'Bots for your agents',
    blurb: 'Friendly or pro bots for AI agents, with a state: thinking, working, done.',
    kind: 'character',
    since: '1.5',
    hue: 185,
    options: ['head', 'antenna', 'ears', 'body', 'state', 'tone', 'material', 'shape'],
  },
  {
    id: 'beasties',
    name: 'Beasties',
    hint: 'Little monsters',
    blurb: 'Furry, horned, googly-eyed little monsters, now and then with arms and feet.',
    kind: 'character',
    since: '1.5',
    hue: 125,
    options: ['body', 'top', 'eyes', 'mouth', 'pattern', 'limbs', 'shape'],
  },
  {
    id: 'glass',
    name: 'Glass',
    hint: 'Glass monograms',
    blurb: 'Liquid-glass monograms for teams, orgs and workspaces.',
    kind: 'colour',
    since: '1.5',
    hue: 240,
    options: ['text', 'form', 'shape'],
  },
]

/** The filter tabs on the styles page, grouped by what the avatar shows. */
export const KINDS: [Kind, string][] = [
  ['person', 'People'],
  ['character', 'Characters'],
  ['face', 'Shapes'],
  ['colour', 'Colour & letters'],
]

export const NEWEST = '1.5'

/** The order styles are shown in on the home page and the playground dock. Gradient leads. */
export const ROW = [
  'gradient',
  'critters',
  'moji',
  'cosmos',
  'plush',
  'inkwell',
  'folk',
  'isometric',
  'clay',
  'morph',
  'contour',
  'doodle',
  'pip',
  'aura',
  'initials',
  'faces',
  'automata',
  'beasties',
  'glass',
]

/** The home hero's and the playground dock's tabs: each kind's styles, in `ROW` order. */
export const HERO_KINDS: [Kind, string, string[]][] = KINDS.map(([kind, label]) => [
  kind,
  label,
  ROW.filter((id) => STYLE_INFO.find((s) => s.id === id)!.kind === kind),
])

const names = (table: Record<string, true>) => Object.keys(table)

export const SCHEMES = [
  'natural',
  'bare',
  'sepia',
  'greyscale',
  'duotone',
  'muted',
  'electric',
  'inverted',
  'pastel',
  'bold',
  'sunrise',
]

export const FACES = [
  'grin',
  'beam',
  'laugh',
  'hearts',
  'starry',
  'wink',
  'cheeky',
  'whistle',
  'smug',
  'cool',
  'boss',
  'meh',
  'chill',
  'thinking',
  'moody',
  'dreamy',
  'shook',
  'oops',
]

/** The one option each style is known for, with every value it takes. The Styles page draws them all. */
export const RANGES: Record<string, { option: string; values: string[] }> = {
  morph: {
    option: 'family',
    values: ['egg', 'duo', 'tri', 'cushion', 'clover', 'petal', 'star', 'drop', 'bloom'],
  },
  gradient: {
    option: 'form',
    values: ['pebble', 'bean', 'cloud', 'leaf', 'shell', 'wave', 'bun', 'kite', 'cushion'],
  },
  aura: {
    option: 'palette',
    values: ['vivid', 'pastel', 'electric', 'muted', 'warm', 'cool', 'mono'],
  },
  clay: { option: 'body', values: ['jelly', 'hood', 'ghost'] },
  initials: { option: 'shape', values: ['circle', 'squircle', 'square'] },
  plush: {
    option: 'accessory',
    values: [
      'beret',
      'cap',
      'beanie',
      'glasses',
      'shades',
      'flower',
      'sprout',
      'bow',
      'star',
      'pumpkin',
      'party',
      'headphones',
      'crown',
    ],
  },
  pip: {
    option: 'form',
    values: [
      'circle',
      'squircle',
      'triangle',
      'hexagon',
      'diamond',
      'heart',
      'drop',
      'pill',
      'dome',
      'star',
      'clover',
      'shield',
      'octagon',
      'ghost',
    ],
  },
  critters: {
    option: 'animal',
    values: [
      'cat',
      'sloth',
      'dog',
      'hamster',
      'rabbit',
      'ferret',
      'fox',
      'panda',
      'koala',
      'penguin',
      'deer',
      'frog',
      'owl',
      'chick',
      'axolotl',
      'lion',
      'pig',
      'mouse',
      'octopus',
    ],
  },
  cosmos: {
    option: 'object',
    values: [
      'sun',
      'galaxy',
      'black hole',
      'nebula',
      'comet',
      'moon',
      'crescent',
      'star',
      'quasar',
      'pulsar',
      'ufo',
      'rocket',
      'asteroid',
      'supernova',
      'satellite',
    ],
  },
  folk: { option: 'expression', values: FACES },
  doodle: { option: 'expression', values: FACES },
  moji: { option: 'hair', values: names(MOJI_HAIR) },
  inkwell: { option: 'hair', values: names(INK_HAIR) },
  isometric: { option: 'body', values: names(ISO_BODIES) },
  contour: { option: 'terrain', values: names(TERRAINS) },
  faces: { option: 'eyes', values: [...FACES_EYES] },
  automata: { option: 'head', values: [...AUTOMATA_HEADS] },
  beasties: { option: 'body', values: [...BEASTIES_BODIES] },
  glass: { option: 'form', values: [...GLASS_FORMS] },
}

/** The Moji, Inkwell and Isometric expressions. */
export const CAST_FACES = names(MOJI_EXPRESSIONS)

/**
 * The 1.4 styles' other options, every value read from the core's own tables so the site never
 * lists a value the core does not take.
 */
export const EXTRA_OPTIONS: Record<string, { option: string; values: string[] }[]> = {
  moji: [{ option: 'outfit', values: names(MOJI_OUTFITS) }],
  inkwell: [
    { option: 'glasses', values: names(INK_GLASSES) },
    { option: 'mouth', values: names(INK_MOUTHS) },
    { option: 'prop', values: names(INK_PROPS) },
  ],
  isometric: [
    { option: 'topper', values: names(ISO_TOPPERS) },
    { option: 'prop', values: names(ISO_PROPS) },
    { option: 'pattern', values: names(ISO_PATTERNS) },
  ],
  faces: [
    { option: 'brows', values: [...FACES_BROWS] },
    { option: 'mouth', values: [...FACES_MOUTHS] },
    { option: 'moustache', values: [...FACES_MOUSTACHES] },
    { option: 'extra', values: [...FACES_EXTRAS] },
    { option: 'hair', values: [...FACES_HAIR] },
  ],
  automata: [
    { option: 'state', values: names(AUTOMATA_STATES) },
    { option: 'tone', values: [...AUTOMATA_TONES] },
    { option: 'antenna', values: [...AUTOMATA_ANTENNAS] },
    { option: 'ears', values: [...AUTOMATA_EARS] },
    { option: 'body', values: [...AUTOMATA_BODIES] },
    { option: 'material', values: [...AUTOMATA_MATERIALS] },
  ],
  beasties: [
    { option: 'top', values: [...BEASTIES_TOPS] },
    { option: 'eyes', values: [...BEASTIES_EYES] },
    { option: 'mouth', values: [...BEASTIES_MOUTHS] },
    { option: 'pattern', values: [...BEASTIES_PATTERNS] },
    { option: 'limbs', values: [...BEASTIES_LIMBS] },
  ],
}

export type Control = {
  /** The playground control is `pg-<id>`, and a playground link carries this name. */
  id: string
  /** The core option it sets. */
  key: string
  styles: string[]
  label: string
  values: string[]
  /** Label of the unset tile. */
  seeded: string
  /** Tiles in a closed drawer, for long lists of faces. */
  more?: boolean
}

/**
 * The playground's style-specific tile rows, each shown only for its styles. Ids differ from keys
 * where two styles share a key with different values (Clay's and Isometric's `body`).
 */
export const CONTROLS: Control[] = [
  {
    id: 'gform',
    key: 'form',
    styles: ['gradient'],
    label: 'Form',
    values: RANGES.gradient!.values,
    seeded: 'Classic',
  },
  {
    id: 'body',
    key: 'body',
    styles: ['clay'],
    label: 'Body',
    values: RANGES.clay!.values,
    seeded: 'Seeded',
  },
  {
    id: 'accessory',
    key: 'accessory',
    styles: ['plush'],
    label: 'Wears',
    values: ['none', ...RANGES.plush!.values],
    seeded: 'Seeded',
  },
  {
    id: 'form',
    key: 'form',
    styles: ['pip'],
    label: 'Form',
    values: RANGES.pip!.values,
    seeded: 'Seeded',
  },
  {
    id: 'animal',
    key: 'animal',
    styles: ['critters'],
    label: 'Animal',
    values: RANGES.critters!.values,
    seeded: 'Seeded',
  },
  {
    id: 'object',
    key: 'object',
    styles: ['cosmos'],
    label: 'Object',
    values: RANGES.cosmos!.values,
    seeded: 'Seeded',
  },
  {
    id: 'scheme',
    key: 'scheme',
    styles: ['folk', 'doodle'],
    label: 'Colour look',
    values: SCHEMES,
    seeded: 'Default',
  },
  {
    id: 'mhair',
    key: 'hair',
    styles: ['moji'],
    label: 'Hair',
    values: RANGES.moji!.values,
    seeded: 'Seeded',
  },
  {
    id: 'outfit',
    key: 'outfit',
    styles: ['moji'],
    label: 'Outfit',
    values: names(MOJI_OUTFITS),
    seeded: 'Seeded',
  },
  {
    id: 'ihair',
    key: 'hair',
    styles: ['inkwell'],
    label: 'Hair',
    values: RANGES.inkwell!.values,
    seeded: 'Seeded',
  },
  {
    id: 'glasses',
    key: 'glasses',
    styles: ['inkwell'],
    label: 'Glasses',
    values: names(INK_GLASSES),
    seeded: 'Seeded',
  },
  {
    id: 'mouth',
    key: 'mouth',
    styles: ['inkwell'],
    label: 'Mouth',
    values: names(INK_MOUTHS),
    seeded: 'Seeded',
  },
  {
    id: 'iprop',
    key: 'prop',
    styles: ['inkwell'],
    label: 'Holds',
    values: names(INK_PROPS),
    seeded: 'Seeded',
  },
  {
    id: 'ibody',
    key: 'body',
    styles: ['isometric'],
    label: 'Body',
    values: RANGES.isometric!.values,
    seeded: 'Seeded',
  },
  {
    id: 'topper',
    key: 'topper',
    styles: ['isometric'],
    label: 'Topper',
    values: names(ISO_TOPPERS),
    seeded: 'Seeded',
  },
  {
    id: 'pattern',
    key: 'pattern',
    styles: ['isometric'],
    label: 'Pattern',
    values: names(ISO_PATTERNS),
    seeded: 'Seeded',
  },
  {
    id: 'bprop',
    key: 'prop',
    styles: ['isometric'],
    label: 'Beside it',
    values: names(ISO_PROPS),
    seeded: 'Seeded',
  },
  {
    id: 'terrain',
    key: 'terrain',
    styles: ['contour'],
    label: 'Terrain',
    values: RANGES.contour!.values,
    seeded: 'Seeded',
  },
  {
    id: 'feyes',
    key: 'eyes',
    styles: ['faces'],
    label: 'Eyes',
    values: RANGES.faces!.values,
    seeded: 'Seeded',
    more: true,
  },
  {
    id: 'fbrows',
    key: 'brows',
    styles: ['faces'],
    label: 'Brows',
    values: [...FACES_BROWS],
    seeded: 'Seeded',
  },
  {
    id: 'fmouth',
    key: 'mouth',
    styles: ['faces'],
    label: 'Mouth',
    values: [...FACES_MOUTHS],
    seeded: 'Seeded',
    more: true,
  },
  {
    id: 'moustache',
    key: 'moustache',
    styles: ['faces'],
    label: 'Moustache',
    values: [...FACES_MOUSTACHES],
    seeded: 'Seeded',
  },
  {
    id: 'extra',
    key: 'extra',
    styles: ['faces'],
    label: 'Extra',
    values: [...FACES_EXTRAS],
    seeded: 'Seeded',
  },
  {
    id: 'fhair',
    key: 'hair',
    styles: ['faces'],
    label: 'Hair',
    values: [...FACES_HAIR],
    seeded: 'Seeded',
  },
  {
    id: 'state',
    key: 'state',
    styles: ['automata'],
    label: 'State',
    values: names(AUTOMATA_STATES),
    seeded: 'Seeded',
  },
  {
    id: 'tone',
    key: 'tone',
    styles: ['automata'],
    label: 'Tone',
    values: [...AUTOMATA_TONES],
    seeded: 'Seeded',
  },
  {
    id: 'head',
    key: 'head',
    styles: ['automata'],
    label: 'Head',
    values: RANGES.automata!.values,
    seeded: 'Seeded',
    more: true,
  },
  {
    id: 'antenna',
    key: 'antenna',
    styles: ['automata'],
    label: 'Antenna',
    values: [...AUTOMATA_ANTENNAS],
    seeded: 'Seeded',
  },
  {
    id: 'aears',
    key: 'ears',
    styles: ['automata'],
    label: 'Ears',
    values: [...AUTOMATA_EARS],
    seeded: 'Seeded',
  },
  {
    id: 'abody',
    key: 'body',
    styles: ['automata'],
    label: 'Body',
    values: [...AUTOMATA_BODIES],
    seeded: 'Seeded',
  },
  {
    id: 'amaterial',
    key: 'material',
    styles: ['automata'],
    label: 'Material',
    values: [...AUTOMATA_MATERIALS],
    seeded: 'Seeded',
  },
  {
    id: 'bbody',
    key: 'body',
    styles: ['beasties'],
    label: 'Body',
    values: RANGES.beasties!.values,
    seeded: 'Seeded',
    more: true,
  },
  {
    id: 'top',
    key: 'top',
    styles: ['beasties'],
    label: 'Top',
    values: [...BEASTIES_TOPS],
    seeded: 'Seeded',
  },
  {
    id: 'beyes',
    key: 'eyes',
    styles: ['beasties'],
    label: 'Eyes',
    values: [...BEASTIES_EYES],
    seeded: 'Seeded',
  },
  {
    id: 'bmouth',
    key: 'mouth',
    styles: ['beasties'],
    label: 'Mouth',
    values: [...BEASTIES_MOUTHS],
    seeded: 'Seeded',
  },
  {
    id: 'bpattern',
    key: 'pattern',
    styles: ['beasties'],
    label: 'Pattern',
    values: [...BEASTIES_PATTERNS],
    seeded: 'Seeded',
  },
  {
    id: 'limbs',
    key: 'limbs',
    styles: ['beasties'],
    label: 'Limbs',
    values: [...BEASTIES_LIMBS],
    seeded: 'Seeded',
  },
  {
    id: 'glform',
    key: 'form',
    styles: ['glass'],
    label: 'Form',
    values: RANGES.glass!.values,
    seeded: 'Seeded',
  },
  {
    id: 'face',
    key: 'expression',
    styles: ['folk', 'doodle'],
    label: 'Face',
    values: FACES,
    seeded: 'seeded',
    more: true,
  },
  {
    id: 'cast',
    key: 'expression',
    styles: ['moji', 'inkwell', 'isometric'],
    label: 'Expression',
    values: CAST_FACES,
    seeded: 'seeded',
    more: true,
  },
]

/** The playground control that sets a style's core option, where its name differs from the option. */
export const controlFor = (style: string, key: string): string =>
  CONTROLS.find((c) => c.key === key && c.styles.includes(style))?.id ?? key
