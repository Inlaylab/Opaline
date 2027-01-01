import type { Style } from '@inlaylab/opaline'

// One dynamic import per style, so a page in the browser downloads only the styles it draws.
// Kept in step with catalog.ts by test (e2e: every catalog id has a loader).
const LOADERS: Record<string, () => Promise<Style<any>>> = {
  folk: () => import('@inlaylab/opaline/folk').then((m) => m.folk),
  moji: () => import('@inlaylab/opaline/moji').then((m) => m.moji),
  faces: () => import('@inlaylab/opaline/faces').then((m) => m.faces),
  pixel: () => import('@inlaylab/opaline/pixel').then((m) => m.pixel),
  studio: () => import('@inlaylab/opaline/studio').then((m) => m.studio),
  monoline: () => import('@inlaylab/opaline/monoline').then((m) => m.monoline),
  vapor: () => import('@inlaylab/opaline/vapor').then((m) => m.vapor),
  lids: () => import('@inlaylab/opaline/lids').then((m) => m.lids),
  chibi: () => import('@inlaylab/opaline/chibi').then((m) => m.chibi),
  crew: () => import('@inlaylab/opaline/crew').then((m) => m.crew),
  morph: () => import('@inlaylab/opaline/morph').then((m) => m.morph),
  gradient: () => import('@inlaylab/opaline/gradient').then((m) => m.gradient),
  clay: () => import('@inlaylab/opaline/clay').then((m) => m.clay),
  plush: () => import('@inlaylab/opaline/plush').then((m) => m.plush),
  pip: () => import('@inlaylab/opaline/pip').then((m) => m.pip),
  critters: () => import('@inlaylab/opaline/critters').then((m) => m.critters),
  isometric: () => import('@inlaylab/opaline/isometric').then((m) => m.isometric),
  automata: () => import('@inlaylab/opaline/automata').then((m) => m.automata),
  origami: () => import('@inlaylab/opaline/origami').then((m) => m.origami),
  botanical: () => import('@inlaylab/opaline/botanical').then((m) => m.botanical),
  pals: () => import('@inlaylab/opaline/pals').then((m) => m.pals),
  shapelings: () => import('@inlaylab/opaline/shapelings').then((m) => m.shapelings),
  snacks: () => import('@inlaylab/opaline/snacks').then((m) => m.snacks),
  mascots: () => import('@inlaylab/opaline/mascots').then((m) => m.mascots),
  peekers: () => import('@inlaylab/opaline/peekers').then((m) => m.peekers),
  rovers: () => import('@inlaylab/opaline/rovers').then((m) => m.rovers),
  beam: () => import('@inlaylab/opaline/beam').then((m) => m.beam),
  doodle: () => import('@inlaylab/opaline/doodle').then((m) => m.doodle),
  inkwell: () => import('@inlaylab/opaline/inkwell').then((m) => m.inkwell),
  halftone: () => import('@inlaylab/opaline/halftone').then((m) => m.halftone),
  offset: () => import('@inlaylab/opaline/offset').then((m) => m.offset),
  sketch: () => import('@inlaylab/opaline/sketch').then((m) => m.sketch),
  grain: () => import('@inlaylab/opaline/grain').then((m) => m.grain),
  reel: () => import('@inlaylab/opaline/reel').then((m) => m.reel),
  blueprint: () => import('@inlaylab/opaline/blueprint').then((m) => m.blueprint),
  massing: () => import('@inlaylab/opaline/massing').then((m) => m.massing),
  guild: () => import('@inlaylab/opaline/guild').then((m) => m.guild),
  patches: () => import('@inlaylab/opaline/patches').then((m) => m.patches),
  postage: () => import('@inlaylab/opaline/postage').then((m) => m.postage),
  millefiori: () => import('@inlaylab/opaline/millefiori').then((m) => m.millefiori),
  paws: () => import('@inlaylab/opaline/paws').then((m) => m.paws),
  beaks: () => import('@inlaylab/opaline/beaks').then((m) => m.beaks),
  socks: () => import('@inlaylab/opaline/socks').then((m) => m.socks),
  mugs: () => import('@inlaylab/opaline/mugs').then((m) => m.mugs),
  sleeves: () => import('@inlaylab/opaline/sleeves').then((m) => m.sleeves),
  patio: () => import('@inlaylab/opaline/patio').then((m) => m.patio),
  impasto: () => import('@inlaylab/opaline/impasto').then((m) => m.impasto),
  dinos: () => import('@inlaylab/opaline/dinos').then((m) => m.dinos),
  reef: () => import('@inlaylab/opaline/reef').then((m) => m.reef),
  wings: () => import('@inlaylab/opaline/wings').then((m) => m.wings),
  rides: () => import('@inlaylab/opaline/rides').then((m) => m.rides),
  aura: () => import('@inlaylab/opaline/aura').then((m) => m.aura),
  initials: () => import('@inlaylab/opaline/initials').then((m) => m.initials),
  glass: () => import('@inlaylab/opaline/glass').then((m) => m.glass),
  tiles: () => import('@inlaylab/opaline/tiles').then((m) => m.tiles),
  cosmos: () => import('@inlaylab/opaline/cosmos').then((m) => m.cosmos),
  contour: () => import('@inlaylab/opaline/contour').then((m) => m.contour),
  pockets: () => import('@inlaylab/opaline/pockets').then((m) => m.pockets),
  softies: () => import('@inlaylab/opaline/softies').then((m) => m.softies),
  minis: () => import('@inlaylab/opaline/minis').then((m) => m.minis),
  skies: () => import('@inlaylab/opaline/skies').then((m) => m.skies),
  orbits: () => import('@inlaylab/opaline/orbits').then((m) => m.orbits),
}
const cache = new Map<string, Promise<Style<any>>>()

/** The style module for `id`, fetched once. */
export function load(id: string): Promise<Style<any>> {
  let p = cache.get(id)
  if (!p) {
    const get = LOADERS[id]
    if (!get) return Promise.reject(new Error(`unknown style ${id}`))
    cache.set(id, (p = get()))
  }
  return p
}
export const LOOK_IDS = Object.keys(LOADERS)
