# Changelog

All six packages share one version number. Within a major version, the same seed and options draw the same SVG, byte for byte. 2.0.0 and 3.0.0 each reset that promise once; within 1.x the one exception is listed under 1.1.1.

Changesets writes the per-package notes in `packages/*/CHANGELOG.md`. The docs site's changelog page reads `packages/core/CHANGELOG.md` and the short summaries in `apps/docs/src/data/releases.ts`.

Versions 0.1.0 to 0.4.0 were never published to npm; their dates come from the git history.

## 3.0.0 (unreleased)

25 styles redrawn, five new and four retired, for 62 in all. Existing seeds draw new avatars in the redrawn styles: read [Migrating to 3.0](docs/guides/migrating-to-3.md), or stay on 2.x to keep the old ones. 28 styles draw exactly the same bytes as before.

Packages: `@inlaylab/opaline`, `-react`, `-vue`, `-svelte`, `-angular` and `-element` 3.0.0. Within 3.x, `frozen-3.json` locks every style's output.

### New

- `pockets` (28 animals, each in somebody's pocket), `softies` (toys sewn from two cloths), `minis` (tiny whole people on a stand), `skies` (a shape that holds a whole sky) and `orbits` (space, with a traveller going round).
- Critters, Plush, Gradient and Cosmos take `eyes`, for eyes only that style has: `natural`, `buttons`, `sunrise` and `moons`. They work with every expression. The seed never picks them, so no avatar changes unless you ask.
- `--avatar-bg` colours the background of the redrawn and new styles.
- `@inlaylab/opaline/all` exports `NEW_IN_3`, in place of `NEW_IN_2`.

### Redrawn

Every redrawn style takes `color` and `tone`, keeps one hue for one name, and has eyes of its own, or none. The rules are in [docs/avatar-rules.md](docs/avatar-rules.md).

- People: `studio` (flat portraits), `crew` (eighteen jobs in very big kit), `faces` (close-ups that turn), `vapor` (1986, always behind shades), `halftone` (pop-comic panels), `offset` (two spot inks) and `sketch` (a sketchbook page).
- Animals: `paws` (five pets and four birds, any coat with any marking), `beaks` (twelve birds side-on) and `mascots` (eighteen fans with a sticker edge).
- Creatures and robots: `clay` (stop-motion puppets), `socks`, `automata` (lit screens, still with `state`) and `rovers` (camera lenses).
- Shapes and things: `morph`, `pip` (the same shapes and pill eyes, now with a background, moods and patterns), `beam` (things that give off light), `grain` (whittled wood) and `mugs`.
- No faces: `glass` (a monogram on leaded panes), `blueprint` (machines worked out in 3D), `massing` (an architect's model), `impasto`, `postage` and `sleeves`.

### Changed

- Reel, Moji, Chibi and Botanical get a small touch-up. Reel keeps every face but spreads its backgrounds over 21 colours instead of five, so fewer people look alike: about six seeds in ten change colour. The others change a few seeds: Moji's plaster and its blush on deep skin, Chibi's curly hair, and no strawberry in Botanical, because Snacks has one.
- `toJSON()` reports the drawn `skin` and `haircolor` in every people style that was redrawn.
- Many options and values of the redrawn styles are gone or renamed, and so are the types that listed them. The guide has the full table.
- Angular loses the inputs `jewel`, `site`, `value` and `fur`, which no style reads any more.

### Retired

- `beasties`, `blocks`, `mood` and `visor`. Other styles now do their job better: Clay and Peekers, Shapelings and Tiles, Doodle and Reel, and Automata.

### Smaller

- The npm package is 309 KB, down from 368 KB in 2.0. The published files are minified.
- Most redrawn styles cost less. With the core, gzipped: Studio 15.8 to 10.2 KB, Sketch 15.0 to 9.9, Clay 11.6 to 7.0, Halftone 13.3 to 9.3, Crew 15.3 to 12.2, Morph 9.0 to 6.3 and Automata 9.7 to 7.2.
- Nine cost more, so their size limits went up: Blueprint (7.9 to 11.6 KB) and Massing (9.0 to 11.3), which are now drawn in 3D; Offset (7.7 to 10.1), Faces (8.9 to 10.7), Beam (6.7 to 8.5), Grain (6.1 to 7.7), Mugs (6.2 to 7.4), Glass (5.9 to 6.7) and Rovers (5.8 to 6.2). Every other limit is the same or lower, and the core's goes down from 3.1 to 3.0 KB.

## 2.0.0 (2026-12-26)

42 new styles, for 61 in all, and twelve colour presets. Existing seeds draw new avatars: read [Migrating to 2.0](docs/guides/migrating-to-2.md), or stay on 1.5 to keep the old ones.

Packages: `@inlaylab/opaline`, `-react`, `-vue`, `-svelte`, `-angular` and `-element` 2.0.0. Within 2.x, `frozen-2.json` locks every style's output.

### New

- People: `studio` (editorial busts), `vapor` (violet and mint duotone), `lids` (big lidded eyes), `chibi` (big-headed kids) and `crew` (glossy office cartoons).
- Crafted people: `pixel` (16×16 sprites, with an 8-bit variant), `monoline` (one-ink portraits), `halftone`, `offset` and `sketch`.
- Animals, creatures and robots: `origami`, `pals`, `mascots`, `peekers`, `botanical`, `snacks`, `visor` and `rovers`.
- Shapes with faces: `shapelings`, `blocks`, `beam`, `mood`, `grain` and `reel`.
- Patterns and line art: `tiles`, `blueprint` and `millefiori` (slices of glass cane).
- Buildings and heroes: `massing` (futuristic buildings as fine 3D models) and `guild` (friendly fantasy heroes with an optional rank frame).
- Pets and puppets: `paws` (cats, dogs and rabbits with real coats), `beaks` (pet birds) and `socks` (sock puppets).
- Mugs, records and paintings: `mugs` (smiling mugs), `sleeves` (record covers), `patio` (sunlit architecture) and `impasto` (tiny paintings in thick strokes).
- Dinosaurs, sea life, insects and vehicles: `dinos` (friendly dinosaur busts), `reef` (sea creatures in lit water), `wings` (butterflies and beetles on a card) and `rides` (small vans, trams and boats).
- Stamps and patches: `postage` (perforated stamps with a picture and a postmark) and `patches` (embroidered patches, with your own letters as one motif).
- Twelve colour presets for `palette`: the seven 1.x palettes plus `gray`, `bold`, `inverted`, `earth` and `duo`. A preset recolours the finished drawing. People styles keep skin and natural hair, except under `gray` and `duo`. Each style offers the presets that suit it and draws the default for any other.
- `style.options` lists every option value a style takes, and `@inlaylab/opaline/all` exports `STYLES`, `StyleName` and `NEW_IN_2`.
- `toJpeg` renders a JPEG on a solid background. `@inlaylab/opaline/raster` is the new name for the raster helpers; `/png` stays as an alias.
- New option names, in every wrapper, among them `variant`, `beard`, `texture`, `weight`, `jewel`, `haircolor`, `skin`, `count`, `nose`, `move`, `site`, `hero`, `rank` and `motion`.
- `skin` (ten tones) and `haircolor` (twelve natural colours) in Crew, Studio, Vapor, Sketch, Chibi and Offset (Halftone and Monoline take `skin` only); Moji takes its own six skins and seven hair colours. Vapor and Offset keep their own `haircolor` values too, and Crew adds five dyes: `teal`, `violet`, `coral`, `rose` and `navy`. Unset, the seed picks both.
- Faces and Pixel take `skin` and `haircolor`.
- `color` names the body colour in Morph, Gradient, Pip and Clay (ten hues, the palette keeps its lightness), in Blocks (its eight colours) and in Lids (ten candy colours).
- A set option reaches every animal and body: any Paws coat on any pet, any Beaks plumage on any bird (with a small crest tuft on birds that have none), Wings `wing` and `hind` on every insect, and Clay `ears` on every body. Offset names its six bright hair inks (`lemon`, `green`, `coral`, `violet`, `sky`, `pink`). Beards in Crew, Offset and Pixel take a set hair colour.
- `motion: 'idle'` adds a gentle loop to Automata, Visor and Socks. It respects `prefers-reduced-motion`, and raster output stays still.
- `@inlaylab/opaline-element/core` registers no style: pass the ones you use to `register` for a smaller bundle.

### Changed

- The 19 existing styles seed from wider pools: Morph 12 families, Pip 15 forms, Clay 3 bodies and 6 ears, Plush 18 accessories, Critters 28 animals, Cosmos 24 objects, and more hair, outfits, glasses, props and expressions in Folk, Moji, Inkwell, Faces, Doodle and Isometric. Aura, Initials, Glass and Contour seed new compositions.
- Gradient draws its own nine forms when `form` is unset.
- Glass sets its mark on a glass texture that fills the tile. `form` takes `crystal`, `facets`, `stained`, `hammered`, `waves` or `liquid`; the 1.x glass pieces (`panel`, `disc`, `drop`, `full` and the rest) are gone.
- Removed after an art review: Moji hair `mohawk` and `sidebun`, Faces eyes `squint`, Inkwell mouths `cat` and `kitten`, Beasties eyes `tiny` and `happy` and mouths `tiny`, `zigzag` and `buck`, and Pip form `clover`. Gradient forms `leaf` and `bun` are replaced by `heart` and `egg`. A removed value falls back to the seeded one.
- Studio, Sketch, Chibi and Crew take `hair` and no `variant`; the seed still picks the cut. Every people style seeds as many women's cuts as men's, and no seeded beard lands on a woman. Studio, Sketch, Halftone and Crew share no cut. Botanical gains seven eyes and six mouths.
- Folk, Moji and Inkwell take a `beard` option, and `toJSON()` names that pick `beard` instead of `facial`. No seeded beard lands on feminine-reading hair or with grey or white hair.
- Faces and the new people styles draw from ten skin tones; tones 0 to 5 keep their 1.x meaning.
- Beasties draws a face on skin that fills the tile, like Faces: `body`, `top` and `limbs` are gone. Its tops moved to Peekers, which now takes 16 of them. Beasties gains `specs`, `brows` and `hearts` eyes, `blep`, `laugh`, `gaptooth` and `wavy` mouths, and `dots`, `zigzag`, `scales` and `sprinkles` patterns. Its `fangs` are now two round milk teeth, `roar` has no teeth, `grin` shows one rounded tooth and `grumpy` has heavy, level lids.
- Moji, Faces, Automata, Beasties and Glass now take `palette` presets. Inkwell still ignores `palette`.
- A set `haircolor` keeps the seed's beard, and beards, moustaches and brows are a shade of the hair in Studio, Crew, Sketch, Vapor, Offset, Pixel and Faces.
- Faces presets other than `vivid` and `gray` dye seeded hair. Mugs has no `inverted` preset. `electric` keeps faces readable in Grain, Visor and Pals.
- Paws `coat` and `ears` no longer change the seeded animal.
- Automata `state` changes only the colour of the face and lamp; the bot keeps its eyes and mouth.
- Clay always has a face: it no longer takes `face`. `expression` sets which one.
- The core is 3.0 KB gzipped, up from 1.6 KB, because `createAvatar` carries the preset pass and OKLab colour maths.

### Maintenance

- `next` in the private `apps/ssr-next` sample moves to 16.4.5 or later, clearing the 16.4.4 advisories.
- A `NOTICE` file credits OKLab and the PRNG sources.

## 1.5.0 (2026-12-14)

Four new styles: human faces, bots for AI agents, little monsters and glass monograms.

Packages: `@inlaylab/opaline`, `-react`, `-vue`, `-svelte`, `-angular` and `-element` 1.5.0. Every 1.4 seed and option set renders the same bytes.

### New

- `faces`: a human face that fills the whole tile. Set `eyes` (12), `brows` (5 and `none`), `mouth` (14), `moustache` (4 and `none`), `extra` (`freckles`, `blush`, `glasses`, `mole`, `dimples` or `none`) and `hair` (8 and `none`). Skin tone depends only on the seed, and every moustache is darker than the skin. A `squircle` by default; `shape: 'none'` keeps the face and drops the clip.
- `automata`: bots for AI agents. Set `head` (13), `antenna` (7 and `none`), `ears` (6 and `none`), `body` (`none`, `bust` or `arms`), `tone` (`friendly` or `pro`) and `material` (`gloss`, `metal` or `matte`). `state` (`idle`, `thinking`, `working`, `done`, `alert` or `offline`) changes only the face, so a bot stays recognisable while it works. A `squircle` by default.
- `beasties`: little monsters. Set `body` (13), `top` (11 and `none`), `eyes` (10), `mouth` (10), `pattern` (7 and `none`) and `limbs` (`none`, `arms`, `feet` or `both`). A `circle` by default.
- `glass`: liquid-glass monograms for teams, orgs and workspaces. `text` takes a whole name: one word shows its first letter, several show the first and last. Without `text` it uses the Initials rule on the seed. Set `form`: `panel`, `disc`, `drop` or `full`. A `squircle` by default.
- `LookOptions` and every wrapper take the new styles and options.

### Improvements

- The element and Angular wrappers read `tone` as a number for Cosmos or a word for Automata.
- The Angular package's size budget rises from 4 to 4.6 KB for the ten new inputs.
- The docs site shows all nineteen styles, grouped by kind on the home page, the styles page and the playground. The product demos add a meeting screen and an agents screen.

## 1.4.0 (2026-12-03)

Four new styles and Angular group options.

Packages: `@inlaylab/opaline`, `-react`, `-vue`, `-svelte`, `-angular` and `-element` 1.4.0. Every 1.3 seed and option set renders the same bytes.

### New

- `moji`: bright cartoon people. Set `hair` (23), `outfit` (15) and `expression`. Moji sits on a `circle` by default; `shape: 'none'` draws the person alone.
- `inkwell`: ink-line people with a splash of colour. Set `hair` (27), `glasses` (7 and `none`), `mouth` (25), `prop` (16 and `none`) and `expression`. Inkwell sits on a `square` tile by default; `shape: 'none'` removes it.
- `isometric`: little block characters. Set `body` (12, from `cube` to `robot`), `topper` (13 and `none`), `prop` (10 and `none`), `pattern` (8 and `none`), `expression` and `palette`. A `square` tile by default; `shape: 'none'` removes it.
- `contour`: a contour map of a made-up land, in the seed's hue. Set `terrain`: `layers`, `island`, `lakes` or `thermal`. It always fills its tile, so it has no `shape: 'none'`. Every browser draws the same contours.
- Moji, Inkwell and Isometric share 26 expressions, from `calm` and `grin` to `wow` and `oops`. Each style draws them its own way.
- Skin tone in Moji and Inkwell is drawn on its own, so it never depends on hair, clothes, props or expression.
- `LookOptions` and every wrapper take the new styles and options.

### Improvements

- The Angular group takes `shape: 'none'` and passes every per-style option (`material`, `scheme`, `animal`, `hair` and the rest) to its members, as the React, Vue and Svelte groups do.
- Bundles for the older styles are slightly smaller, with the same output. Gzipped, from 1.3: core + morph 6.61 to 6.56 KB, core + gradient 7.42 to 7.38 KB, core + clay 7.60 to 7.56 KB, core + plush 8.88 to 8.83 KB. Making shared parts optional, so a style pays only for what it draws, moves to 2.0: it would change what 1.3 calls such as `finish: 'gummy'` load.
- The Angular package's size budget rises from 3.35 to 4 KB for the group options.
- The docs site shows all fifteen styles. The playground has controls for every new option, and each new style has its own page.

## 1.3.0 (2026-11-30)

Four new styles, a status badge and a gummy finish.

Packages: `@inlaylab/opaline`, `-react`, `-vue`, `-svelte`, `-angular` and `-element` 1.3.0. Every 1.2 seed and option set renders the same bytes, and the new styles and values appear only when you set them.

### New

- `critters`: 19 soft vinyl-toy animals. Set `animal`, and `coat: 'palette'` to colour the fur from the seed instead of the natural coat. Faces are jolly unless you set a `mood`.
- `cosmos`: 15 glowing space objects. Set `object`, `tone` for one of the object's colour themes, and `shape` for a night-sky tile. The face keeps its colour in every theme.
- `folk` (people, head and shoulders) and `doodle` (face-only line drawings) have their own 18 expressions, sorted into the moods `happy`, `playful`, `attitude`, `moody` and `surprised`, and 11 colour looks through `scheme`. Both sit on a `square` tile by default; `shape: 'none'` removes it.
- `status: 'online' | 'away' | 'busy' | 'offline'` draws a presence badge on every style. With `title` or `alt`, the label reads `Ada (away)`.
- `finish: 'gummy'` gives Morph, Gradient, Pip, Clay and Critters the jelly look Plush has had since 1.2.
- Plush takes `material`: `gummy` (the default and the 1.2 look), `flat` or `soft`.
- These values can be set by name and are never drawn by a seed: eight expressions (`starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow`), nine Gradient `form` outlines, Morph families `star`, `drop` and `bloom`, Pip forms `star`, `shield`, `octagon` and `ghost`, Clay `body: 'ghost'` and `ears: 'fox' | 'mouse'`, and the Plush hats `pumpkin`, `party`, `headphones` and `crown`.
- `LookOptions` in the core is one props type with every option of every style, for wrappers and your own components.

### Improvements

- Every wrapper takes every new style and option.
- React, Vue and Svelte groups pass each member's `status`. A `status` set on the group goes to members that have none.
- Cosmos `tone` also takes a numeric string, so `tone="1"` works as a plain attribute in Vue and Angular. An empty `tone` on the web component lets the seed pick.
- The docs site is redesigned, and its pages take the colour of the name you type. The home page shows one person in all eleven styles and can change the style of a whole product. The playground is one colour field with a style dock, and every style has a page where each option value is live. Each framework has a guide page, the docs have search, and fonts are served from the site itself.
- The README images and the share card are redrawn in the new design by one script, and show the 1.3 styles.

### Fixes

- The README's support section named the wrong project.
- Three images in each framework guide pointed at a folder that is not in the repository.

## 1.2.0 (2026-11-12)

Plush and Pip.

### New

- `plush` draws gummy critters, with a clear-looking body that sags into drips, a few bubbles inside, a face and a seeded `accessory` (`beret`, `cap`, `beanie`, `glasses`, `shades`, `flower`, `sprout`, `bow`, `star` or `none`).
- `pip` draws bold geometric forms with two pill eyes. `form` is `circle`, `squircle`, `triangle`, `hexagon`, `diamond`, `heart`, `drop`, `pill` or `dome`.
- Both keep the seed's colour, so a user stays one colour across styles. Every wrapper accepts `accessory` and `form`.

## 1.1.2 (2026-11-06)

Wider framework support.

### Improvements

- The wrappers work with React 18 and Angular 20 to 22. The core is unchanged.

## 1.1.1 (2026-11-06)

Readable initials, PNG export and groups.

### New

- `@inlaylab/opaline/png` is a new entry. In the browser, `toPng(avatar, { size, vars })` returns a PNG `Blob` with no dependencies. On a server, `forRaster(avatar, { size, vars })` prepares the SVG for a rasterizer such as resvg.
- `avatarGroup(members, { max, size, shape })` is the layout behind every wrapper's avatar group, with a `+N` chip past `max`.
- `contrast(a, b)` returns the WCAG contrast ratio of two hex colours.

### Changes

- Initials letters are a deep shade of the tile's hue, at least 4.5:1 on every palette. White letters on 1.1.0's bright tiles were as low as 1.9:1. Only the letter colour changed, and pastel tiles are unchanged. `--avatar-fg` still overrides it.
- The `ellipse` shape is removed. `shape` takes `circle`, `squircle` or `square`; any other value falls back like an unknown one. 1.0 output is unchanged.

## 1.1.0 (2026-11-04)

Initials and shapes.

### New

- `initials` draws the person's initials on a seeded tile, taken from the seed or set with `text`.
- `shape` on every style. Aura and Initials draw their tile in it; Morph, Gradient and Clay draw a tinted tile behind the character. Leaving it unset gives exactly the 1.0 output.

## 1.0.0 (2026-11-04)

Stable output. The first version on npm.

### Improvements

- The same seed and options give a byte-identical SVG in every 1.x release. A checksum file in CI checks it.
- An option set to its default gives exactly the unset output, gradient IDs included.
- Every package ships a README, the MIT license and full npm metadata.

## 0.4.0 (2026-11-04)

Clay.

### New

- `clay`, with `jelly` and `hood` bodies, in every wrapper.
- `soft` and `gloss` finishes for Morph, Gradient and Clay. Morph and Gradient output is unchanged from 0.2.

## 0.3.0 (2026-11-03)

Vue and Svelte.

### New

- Vue and Svelte wrappers that pass the shared contract suite.
- SSR sample apps for Next, Angular SSR, Nuxt and SvelteKit.

## 0.2.0 (2026-11-03)

The blob family.

### New

- Aura, Morph and Gradient, a seeded shape genome, 12 expressions and OKLCH palettes.
- The `<opaline-avatar>` custom element, React `Avatar` and Angular `op-avatar`. They share image fallback, an accessible name from `alt` and unique gradient IDs.

## 0.1.0 (2026-11-03)

The seeded core, an SVG builder, OKLCH colour and golden tests.
