# @inlaylab/opaline-angular

## 3.0.0

### Major Changes

- Opaline 3.0 redraws 25 styles, adds five and retires four, for 62 in all. Existing seeds draw new avatars in the redrawn styles: stay on 2.x to keep the old ones. See `docs/guides/migrating-to-3.md`.
  
  - The new styles are `pockets`, `softies`, `minis`, `skies` and `orbits`. Each is its own import.
  - The redrawn styles are `automata`, `beaks`, `beam`, `blueprint`, `clay`, `crew`, `faces`, `glass`, `grain`, `halftone`, `impasto`, `mascots`, `massing`, `morph`, `mugs`, `offset`, `paws`, `pip`, `postage`, `rovers`, `sketch`, `sleeves`, `socks`, `studio` and `vapor`. They take `color` and `tone`, and many of their other options changed.
  - `beasties`, `blocks`, `mood` and `visor` are retired. Try `clay`, `shapelings`, `doodle` and `automata`.
  - Reel, Moji, Chibi and Botanical get a small touch-up. The other 28 styles render the same bytes as in 2.0.
  - Critters, Plush, Gradient and Cosmos take `eyes`, for eyes only that style has. The seed never picks them.
  - `--avatar-bg` colours the background of the redrawn and new styles.
  - The types that listed the values of a redrawn style are gone; read them from its options type, as in `CrewOptions['hair']`. `@inlaylab/opaline/all` exports `NEW_IN_3` in place of `NEW_IN_2`.
  - The npm package is 309 KB, down from 368 KB, and most redrawn styles are smaller.
  - The inputs `jewel`, `site`, `value` and `fur` are gone with the options they set.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@3.0.0

## 2.0.0

### Major Changes

- Opaline 2.0 adds 42 styles, for 61 in all, and twelve colour presets. Existing seeds draw new avatars: stay on 1.5 to keep the old ones. See `docs/guides/migrating-to-2.md`.
  
  - The new styles are `pixel`, `halftone`, `studio`, `monoline`, `vapor`, `offset`, `lids`, `chibi`, `sketch`, `crew`, `origami`, `botanical`, `pals`, `shapelings`, `blocks`, `snacks`, `mascots`, `peekers`, `grain`, `reel`, `visor`, `rovers`, `beam`, `mood`, `blueprint`, `tiles`, `massing`, `guild`, `patches`, `postage`, `millefiori`, `paws`, `beaks`, `socks`, `mugs`, `sleeves`, `patio`, `impasto`, `dinos`, `reef`, `wings` and `rides`. Each is its own import.
  - `palette` takes twelve presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `gray`, `bold`, `inverted`, `earth` and `duo`. Each style lists the ones it takes in `style.options.palette` and draws the default for the rest. People styles keep skin and natural hair, except under `gray` and `duo`.
  - Every style lists its option values in `style.options`. `@inlaylab/opaline/all` exports `STYLES`, `StyleName` and `NEW_IN_2`.
  - The 19 existing styles seed from wider pools: more Morph families, Pip forms, Clay bodies and ears, Plush accessories, Critters animals, Cosmos objects, hair, outfits and expressions. Gradient draws its own nine forms by default. Folk, Moji and Inkwell take a `beard` option, and their `toJSON()` names the pick `beard` instead of `facial`.
  - `toJpeg` renders a JPEG on a solid background. Raster helpers move to `@inlaylab/opaline/raster`; `@inlaylab/opaline/png` stays as an alias.
  - `@inlaylab/opaline-element/core` registers no style itself: pass the ones you use to `register`.
  - The wrappers take the new option names `variant`, `beard`, `texture`, `weight`, `jewel`, `haircolor`, `count`, `nose`, `move`, `site`, `hero`, `rank`, `skin`, `color` and `motion`.
  - The core rises from 1.6 to 3.0 KB gzipped, because the preset pass and OKLab colour maths ship with `createAvatar`.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@2.0.0

## 1.5.0

### Minor Changes

- Opaline 1.5 adds four styles. Every 1.4 seed and option set renders the same bytes.

  - The new styles are `faces` (a face that fills the tile; `eyes`, `brows`, `mouth`, `moustache`, `extra`, `hair`, a `squircle` by default), `automata` (bots for AI agents; `head`, `antenna`, `ears`, `body`, `tone`, `material`, and `state` for the face), `beasties` (little monsters; `body`, `top`, `eyes`, `mouth`, `pattern`, `limbs`, a `circle` by default) and `glass` (liquid-glass monograms for teams; `text`, `form`, a `squircle` by default). Each takes `shape: 'none'` to drop its tile.
  - The wrappers and `LookOptions` take every new style and option. The element and Angular wrappers read `tone` as a number for Cosmos or a word for Automata.
  - The Angular package's size budget rises from 4 to 4.6 KB for the nine new inputs.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@1.5.0

## 1.4.0

### Minor Changes

- Opaline 1.4 adds four styles. Every 1.3 seed and option set renders the same bytes.
  
  - The new styles are `moji` (bright cartoon people; `hair`, `outfit`, a `circle` by default), `inkwell` (ink-line people; `hair`, `glasses`, `mouth`, `prop`, a `square` tile by default), `isometric` (little block characters; `body`, `topper`, `prop`, `pattern`, `palette`, a `square` tile by default) and `contour` (a contour map in the seed's hue; `terrain`: `layers`, `island`, `lakes` or `thermal`). Moji, Inkwell and Isometric share 26 expressions and take `shape: 'none'` to drop their tile. Skin tone in Moji and Inkwell depends on nothing but the seed.
  - The Angular group takes `shape: 'none'` and passes every per-style option to its members, as the React, Vue and Svelte groups do. Its size budget rises from 3.35 to 4 KB.
  - The wrappers and `LookOptions` take every new style and option.
  - Bundles are slightly smaller with the same output: core + morph 6.61 to 6.56 KB gzipped. Making shared parts optional moves to 2.0, since it would change what 1.3 calls such as `finish: 'gummy'` load.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@1.4.0

## 1.3.0

### Minor Changes

- Opaline 1.3 adds four styles and a set of opt-in options. Every 1.2 seed and option set renders the same bytes.
  
  - The new styles are `critters` (19 soft vinyl-toy animals; `animal`, `coat: 'natural' | 'palette'`), `cosmos` (15 glowing space objects; `object`, `tone`, and a night-sky tile with `shape`), `folk` (human-like people) and `doodle` (face-only line drawings). Folk and Doodle have their own expression set (18, by mood: happy, playful, attitude, moody, surprised), eleven colour looks (`scheme`), and a `square` tile by default (`shape: 'none'` drops it).
  - Every style takes `status: 'online' | 'away' | 'busy' | 'offline'`, which draws a badge, but not below 20px. With `title` or `alt`, the label reads `Ada (away)`. Group members take their own status. Without `title` or `alt` the status is not announced, and below 20px the label still names it though no badge is drawn.
  - `finish: 'gummy'` works on Morph, Gradient, Pip, Clay and Critters. Plush takes `material`: `gummy` (its 1.2 look, the default), `flat` or `soft`. Plush still ignores `finish`, as in 1.2, so a finish shared across looks never changes it.
  - These values are set by name, and seeds never land on them: eight expressions (`starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow`), Gradient `form` (nine smooth outlines), Morph families `star`, `drop`, `bloom`, Pip forms `star`, `clover`, `shield`, `octagon`, `ghost`, Clay `body: 'ghost'` and `ears: 'fox' | 'mouse'`, Plush `accessory: 'pumpkin' | 'party' | 'headphones' | 'crown'`.
  - The wrappers take every new style and option. `LookOptions` (core) is the shared props type.
  - The types `Expression`, `Family`, `Finish`, `Accessory`, `PipForm` and Clay `body` and `ears` take new values. Code that switches over every value or uses `Record<Expression, …>` needs the new keys.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@1.3.0

## 1.2.0

### Patch Changes

- New `accessory` and `form` options for the Plush and Pip styles.
- Updated dependencies
  - @inlaylab/opaline@1.2.0

## 1.1.2

### Patch Changes

- Support React 18 (peer `react >=18`) and Angular 20 to 22 (peer `@angular/core >=20 <23`). Component output is unchanged. With React 18, use `@types/react` 18.2.6 or later.
- @inlaylab/opaline@1.1.2

## 1.1.1

### Patch Changes

- New `OpalineAvatarGroup` (`<op-avatar-group>`): overlapping avatars with a `+N` chip past `max`. `max` and `size` also take static attributes.
- Initials are easier to read: the letters are now a deep shade of the tile's own hue, chosen to clear WCAG AA (4.5:1) on every palette. White letters on 1.1.0's bright tiles were as low as 1.9:1. Only the letter color changes, and pastel tiles keep their 1.1.0 output. `--avatar-fg` still overrides it.
- Hotfix: remove the `ellipse` shape. `shape` takes `circle`, `squircle` or `square`. `shape: 'ellipse'` now falls back like any unknown value: a circle on Aura and Initials, and no tile on Morph, Gradient and Clay. 1.0 output is unchanged.
- Updated dependencies
  - @inlaylab/opaline@1.1.1

## 1.1.0

### Minor Changes

- New `initials` style (`@inlaylab/opaline/initials`): the person's initials on a seeded tile, taken from the seed or set with `text`. Every style now takes `shape`: `circle`, `squircle`, `square` or `ellipse`. Aura and Initials draw their tile in that shape; Morph, Gradient and Clay draw a tinted tile behind the character. Leaving `shape` unset gives exactly the 1.0 output.

### Patch Changes

- Clear static `finish`, `body` and `ears` attributes from the `<op-avatar>` host, like every other input.
- Updated dependencies
  - @inlaylab/opaline@1.1.0

## 1.0.0

### Major Changes

- 1.0: stable output. The same seed and options now give a byte-identical SVG for every 1.x release, guarded by a checksum file in CI. Options set to their default give exactly the unset output, including gradient IDs, in every style. Every package now ships a README, the MIT license and full npm metadata.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@1.0.0

## 0.4.0

### Minor Changes

- Clay style with `jelly` and `hood` bodies, `soft` and `gloss` finishes for Morph, Gradient and Clay, and Clay support in every wrapper. Morph and Gradient output is unchanged from 0.2.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@0.4.0

## 0.3.0

### Minor Changes

- Vue and Svelte wrappers that pass the shared contract suite, and SSR sample apps for Next, Angular SSR, Nuxt and SvelteKit.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@0.3.0

## 0.2.0

### Minor Changes

- Blob family: Aura, Morph and Gradient styles (`@inlaylab/opaline/aura`, `/morph`, `/gradient`), a seeded shape genome, 12 curated expressions and OKLCH palettes. New wrappers: `<opaline-avatar>` custom element, React `Avatar`, Angular `op-avatar`. All share one contract: image fallback, accessible name from `alt`, and unique gradient IDs per instance.

### Patch Changes

- Updated dependencies
  - @inlaylab/opaline@0.2.0
