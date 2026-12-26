/**
 * Every style, by name: for playgrounds, the web component and anything else that takes a style by
 * its name. Importing this bundles all 61; import single styles from their own entries to keep
 * bundles small.
 */
import { morph } from './styles/morph.ts'
import { gradient } from './styles/gradient.ts'
import { aura } from './styles/aura.ts'
import { clay } from './styles/clay.ts'
import { initials } from './styles/initials.ts'
import { plush } from './styles/plush.ts'
import { pip } from './styles/pip.ts'
import { critters } from './styles/critters.ts'
import { cosmos } from './styles/cosmos.ts'
import { folk } from './styles/folk.ts'
import { doodle } from './styles/doodle.ts'
import { moji } from './styles/moji.ts'
import { inkwell } from './styles/inkwell.ts'
import { isometric } from './styles/isometric.ts'
import { contour } from './styles/contour.ts'
import { faces } from './styles/faces.ts'
import { automata } from './styles/automata.ts'
import { beasties } from './styles/beasties.ts'
import { glass } from './styles/glass.ts'
import { pixel } from './styles/pixel.ts'
import { halftone } from './styles/halftone.ts'
import { studio } from './styles/studio.ts'
import { monoline } from './styles/monoline.ts'
import { vapor } from './styles/vapor.ts'
import { offset } from './styles/offset.ts'
import { lids } from './styles/lids.ts'
import { chibi } from './styles/chibi.ts'
import { sketch } from './styles/sketch.ts'
import { crew } from './styles/crew.ts'
import { origami } from './styles/origami.ts'
import { botanical } from './styles/botanical.ts'
import { pals } from './styles/pals.ts'
import { shapelings } from './styles/shapelings.ts'
import { blocks } from './styles/blocks.ts'
import { snacks } from './styles/snacks.ts'
import { mascots } from './styles/mascots.ts'
import { peekers } from './styles/peekers.ts'
import { grain } from './styles/grain.ts'
import { reel } from './styles/reel.ts'
import { visor } from './styles/visor.ts'
import { rovers } from './styles/rovers.ts'
import { beam } from './styles/beam.ts'
import { mood } from './styles/mood.ts'
import { blueprint } from './styles/blueprint.ts'
import { tiles } from './styles/tiles.ts'
import { guild } from './styles/guild.ts'
import { massing } from './styles/massing.ts'
import { patches } from './styles/patches.ts'
import { postage } from './styles/postage.ts'
import { millefiori } from './styles/millefiori.ts'
import { paws } from './styles/paws.ts'
import { beaks } from './styles/beaks.ts'
import { socks } from './styles/socks.ts'
import { mugs } from './styles/mugs.ts'
import { sleeves } from './styles/sleeves.ts'
import { patio } from './styles/patio.ts'
import { impasto } from './styles/impasto.ts'
import { dinos } from './styles/dinos.ts'
import { reef } from './styles/reef.ts'
import { wings } from './styles/wings.ts'
import { rides } from './styles/rides.ts'

export const STYLES = {
  morph,
  gradient,
  aura,
  clay,
  initials,
  plush,
  pip,
  critters,
  cosmos,
  folk,
  doodle,
  moji,
  inkwell,
  isometric,
  contour,
  faces,
  automata,
  beasties,
  glass,
  pixel,
  halftone,
  studio,
  monoline,
  vapor,
  offset,
  lids,
  chibi,
  sketch,
  crew,
  origami,
  botanical,
  pals,
  shapelings,
  blocks,
  snacks,
  mascots,
  peekers,
  grain,
  reel,
  visor,
  rovers,
  beam,
  mood,
  blueprint,
  tiles,
  massing,
  guild,
  patches,
  postage,
  millefiori,
  paws,
  beaks,
  socks,
  mugs,
  sleeves,
  patio,
  impasto,
  dinos,
  reef,
  wings,
  rides,
} as const
export type StyleName = keyof typeof STYLES
/** The 2.0 styles, in catalog order. */
export const NEW_IN_2: readonly StyleName[] = [
  'pixel',
  'halftone',
  'studio',
  'monoline',
  'vapor',
  'offset',
  'lids',
  'chibi',
  'sketch',
  'crew',
  'origami',
  'botanical',
  'pals',
  'shapelings',
  'blocks',
  'snacks',
  'mascots',
  'peekers',
  'grain',
  'reel',
  'visor',
  'rovers',
  'beam',
  'mood',
  'blueprint',
  'tiles',
  'massing',
  'guild',
  'patches',
  'postage',
  'millefiori',
  'paws',
  'beaks',
  'socks',
  'mugs',
  'sleeves',
  'patio',
  'impasto',
  'dinos',
  'reef',
  'wings',
  'rides',
]
