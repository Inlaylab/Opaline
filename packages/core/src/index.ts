export {
  adjust,
  contrast,
  cssVar,
  hexToOklch,
  oklchToHex,
  resolveVars,
  type Oklch,
} from './color.ts'
export {
  createAvatar,
  type Avatar,
  type BaseOptions,
  type RenderContext,
  type Rendered,
  type Style,
} from './create.ts'
export { avatarGroup, type GroupLayout, type GroupMember } from './group.ts'
export { createIds } from './ids.ts'
export { createRng, hash, type Rng } from './prng.ts'
export type { StyleName } from './all.ts'
export { normalizeSeed } from './seed.ts'
export { OPTION_NAMES, type OptionName } from './options.ts'
export { el, escapeXml, num, type Attrs } from './svg.ts'
export type { BlobOptions } from './styles/blob.ts'
export type { AuraOptions } from './styles/aura.ts'
export type { InitialsOptions } from './styles/initials.ts'
export type { PlushOptions } from './styles/plush.ts'
export type { GradientForm, GradientOptions } from './styles/gradient.ts'
export type { Critter, CrittersOptions } from './styles/critters.ts'
export type { CosmosObject, CosmosOptions } from './styles/cosmos.ts'
export type { FolkOptions } from './styles/folk.ts'
export type { DoodleOptions } from './styles/doodle.ts'
export type {
  MojiBeard,
  MojiHair,
  MojiHaircolor,
  MojiOptions,
  MojiOutfit,
  MojiSkin,
} from './styles/moji.ts'
export type {
  InkBeard,
  InkGlasses,
  InkHair,
  InkMouth,
  InkProp,
  InkwellOptions,
} from './styles/inkwell.ts'
export type {
  IsoBody,
  IsometricOptions,
  IsoPattern,
  IsoProp,
  IsoTopper,
} from './styles/isometric.ts'
export type { Terrain, ContourOptions } from './styles/contour.ts'
export type { GlassOptions } from './styles/glass.ts'
export type { CastExpression } from './parts/cast.ts'
export type { PersonaExpression, PersonaMood, PersonaShape, Scheme } from './parts/persona.ts'
export { statusLabel, type Status } from './parts/status.ts'
export type { Accessory } from './parts/accessory.ts'
export type { Expression, Mood } from './parts/face.ts'
export type { Motion } from './parts/motion.ts'
export type { PxVariant } from './parts/sprite.ts'
export type { Family } from './parts/shape.ts'
export type { Shape } from './parts/tile.ts'
export type { Finish } from './parts/finish.ts'
export {
  BODY_COLOR_NAMES,
  PALETTE_NAMES,
  type BodyColor,
  type PaletteName,
} from './parts/palette.ts'
export type { HairName, SkinName } from './parts/people.ts'

// A style's options hold its value lists too: the hair styles of Crew are `CrewOptions['hair']`.
export type { AutomataOptions } from './styles/automata.ts'
export type { BeaksOptions } from './styles/beaks.ts'
export type { BeamOptions } from './styles/beam.ts'
export type { BlueprintOptions } from './styles/blueprint.ts'
export type { ClayOptions } from './styles/clay.ts'
export type { CrewOptions } from './styles/crew.ts'
export type { FacesOptions } from './styles/faces.ts'
export type { GrainOptions } from './styles/grain.ts'
export type { HalftoneOptions } from './styles/halftone.ts'
export type { ImpastoOptions } from './styles/impasto.ts'
export type { MascotsOptions } from './styles/mascots.ts'
export type { MassingOptions } from './styles/massing.ts'
export type { MinisOptions } from './styles/minis.ts'
export type { MorphOptions } from './styles/morph.ts'
export type { MugsOptions } from './styles/mugs.ts'
export type { OffsetOptions } from './styles/offset.ts'
export type { OrbitsOptions } from './styles/orbits.ts'
export type { PawsOptions } from './styles/paws.ts'
export type { PipOptions } from './styles/pip.ts'
export type { PocketsOptions } from './styles/pockets.ts'
export type { PostageOptions } from './styles/postage.ts'
export type { RoversOptions } from './styles/rovers.ts'
export type { SketchOptions } from './styles/sketch.ts'
export type { SkiesOptions } from './styles/skies.ts'
export type { SleevesOptions } from './styles/sleeves.ts'
export type { SocksOptions } from './styles/socks.ts'
export type { SoftiesOptions } from './styles/softies.ts'
export type { StudioOptions } from './styles/studio.ts'
export type { VaporOptions } from './styles/vapor.ts'

import type { STYLES } from './all.ts'
import type { Style as _Style } from './create.ts'
import type { Status as _Status } from './parts/status.ts'

type OptionsOf<S> = S extends _Style<infer O> ? O : never
type Each = OptionsOf<(typeof STYLES)[keyof typeof STYLES]>
type KeysOf<T> = T extends unknown ? keyof T : never
type ValuesOf<T, K extends PropertyKey> = T extends unknown
  ? K extends keyof T
    ? T[K]
    : never
  : never
export type { PixelOptions } from './styles/pixel.ts'
export type {
  MonolineBeard,
  MonolineExtra,
  MonolineEyes,
  MonolineHair,
  MonolineMenHair,
  MonolineMouth,
  MonolineOptions,
  MonolineOutfit,
  MonolineScheme,
  MonolineWomenHair,
} from './styles/monoline.ts'
export type {
  LidsColor,
  LidsExtra,
  LidsEyes,
  LidsHair,
  LidsMouth,
  LidsOptions,
} from './styles/lids.ts'
export type {
  ChibiExtra,
  ChibiEyes,
  ChibiHair,
  ChibiMouth,
  ChibiOptions,
  ChibiOutfit,
} from './styles/chibi.ts'
export type {
  OrigamiAnimal,
  OrigamiEyes,
  OrigamiMouth,
  OrigamiOptions,
  OrigamiPattern,
  OrigamiScheme,
} from './styles/origami.ts'
export type {
  BotanicalBackdrop,
  BotanicalEyes,
  BotanicalMouth,
  BotanicalObject,
  BotanicalOptions,
  BotanicalPot,
} from './styles/botanical.ts'
export type {
  PalsAnimal,
  PalsEyes,
  PalsMouth,
  PalsOptions,
  PalsOutfit,
  PalsProp,
  PalsSetting,
} from './styles/pals.ts'
export type {
  ShapelingsBody,
  ShapelingsEyes,
  ShapelingsLimbs,
  ShapelingsMouth,
  ShapelingsOptions,
  ShapelingsScheme,
  ShapelingsTexture,
} from './styles/shapelings.ts'
export type { SnacksFinish, SnacksObject, SnacksOptions } from './styles/snacks.ts'
export type {
  PeekersBody,
  PeekersMouth,
  PeekersOptions,
  PeekersPattern,
  PeekersTop,
  PeekersView,
} from './styles/peekers.ts'
export type {
  ReelBackdrop,
  ReelBrows,
  ReelExtra,
  ReelEyes,
  ReelMouth,
  ReelNose,
  ReelOptions,
} from './styles/reel.ts'
export type {
  TilesCount,
  TilesOptions,
  TilesPattern,
  TilesScheme,
  TilesWeight,
} from './styles/tiles.ts'
export type {
  GuildEyes,
  GuildHero,
  GuildMouth,
  GuildOptions,
  GuildRank,
  GuildScheme,
} from './styles/guild.ts'
export type { PatchesForm, PatchesMotif, PatchesOptions, PatchesScheme } from './styles/patches.ts'
export type { MillefioriOptions, MillefioriScale, MillefioriScheme } from './styles/millefiori.ts'
export type {
  DinosEyes,
  DinosKind,
  DinosMarkings,
  DinosOptions,
  DinosScheme,
  DinosSetting,
  DinosWear,
} from './styles/dinos.ts'
export type {
  ReefCreature,
  ReefMarkings,
  ReefOptions,
  ReefScheme,
  ReefSetting,
} from './styles/reef.ts'
export type {
  WingsCard,
  WingsHind,
  WingsInsect,
  WingsOptions,
  WingsPattern,
  WingsScheme,
  WingsWing,
} from './styles/wings.ts'
export type {
  RidesOptions,
  RidesPaint,
  RidesRide,
  RidesScheme,
  RidesSetting,
} from './styles/rides.ts'
export type { PatioOptions, PatioPlant, PatioScheme, PatioView } from './styles/patio.ts'

/**
 * Every option of every style, for wrappers that take any style: each option takes the union of its
 * values across all styles. A style ignores what it does not use, and unknown values fall back to
 * the style's default.
 */
export type LookOptions = { [K in KeysOf<Each>]?: Exclude<ValuesOf<Each, K>, undefined> } & {
  status?: _Status
}
