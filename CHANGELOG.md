# Changelog

All six packages share one version number. Within 1.x, the same seed and options draw the same SVG, byte for byte; the one exception is listed under 1.1.1.

Changesets writes the per-package notes in `packages/*/CHANGELOG.md`. The docs site's changelog page reads `packages/core/CHANGELOG.md` and the short summaries in `apps/docs/src/data/releases.ts`.

## 1.4.0 (unreleased)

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
- These values can be set by name and are never drawn by a seed: eight expressions (`starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow`), nine Gradient `form` outlines, Morph families `star`, `drop` and `bloom`, Pip forms `star`, `clover`, `shield`, `octagon` and `ghost`, Clay `body: 'ghost'` and `ears: 'fox' | 'mouse'`, and the Plush hats `pumpkin`, `party`, `headphones` and `crown`.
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

### Improvements

- The same seed and options give a byte-identical SVG in every 1.x release. A checksum file in CI checks it.
- An option set to its default gives exactly the unset output, gradient IDs included.
- Every package ships a README, the MIT license and full npm metadata.

## 0.4.0

Clay.

### New

- `clay`, with `jelly` and `hood` bodies, in every wrapper.
- `soft` and `gloss` finishes for Morph, Gradient and Clay. Morph and Gradient output is unchanged from 0.2.

## 0.3.0

Vue and Svelte.

### New

- Vue and Svelte wrappers that pass the shared contract suite.
- SSR sample apps for Next, Angular SSR, Nuxt and SvelteKit.

## 0.2.0

The blob family.

### New

- Aura, Morph and Gradient, a seeded shape genome, 12 expressions and OKLCH palettes.
- The `<opaline-avatar>` custom element, React `Avatar` and Angular `op-avatar`. They share image fallback, an accessible name from `alt` and unique gradient IDs.

## 0.1.0

The seeded core, an SVG builder, OKLCH colour and golden tests.
