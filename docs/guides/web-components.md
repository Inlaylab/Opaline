# Opaline for Web Components: seeded avatars with no framework

<img src="../assets/cover.png" alt="One name, 61 ways to draw it: seven avatars drawn from the same name" width="100%">

Most users never upload a photo. This guide shows how to give each of them their own avatar with one custom element, `<opaline-avatar>`. It works in plain HTML, a server-rendered template, a CMS or any framework.

You will learn how to install Opaline, add your first avatar, pick a style, add photo fallback, build a team group and theme the colors.

**You need:** a modern browser. Node 22 or later if you use a bundler.

## 1. Why avatars need a seed

<img src="../assets/why.png" alt="An activity feed with grey silhouettes, then the same feed with Opaline avatars" width="100%">

Most apps ship the same grey silhouette for everyone. One attribute, `seed`, gives each user a face instead.

- **Initials** collide. Two people are both "JS".
- **Random colors** change on every render unless you store them.
- **Generated avatars** that use `Math.random()` give a different face on every load.

Opaline has one input, the seed. The same seed and options always give the same SVG.

## 2. Install

```sh
npm i @inlaylab/opaline-element
```

Import it once. Importing registers the `<opaline-avatar>` and `<opaline-avatar-group>` elements.

```html
<script type="module">
  import '@inlaylab/opaline-element'
</script>
```

With a bundler, put `import '@inlaylab/opaline-element'` in your entry file.

The default entry registers all 61 styles, so any `look` works. To ship only the styles you use, import the slim entry and register them yourself:

```js
import { register } from '@inlaylab/opaline-element/core'
import { clay } from '@inlaylab/opaline/clay'
import { pixel } from '@inlaylab/opaline/pixel'

register(clay, pixel)
```

Elements already on the page draw as soon as their style is registered. A `look` that is not registered falls back to Morph, or to the first registered style when Morph is missing.

## 3. Your first avatar

```html
<opaline-avatar
  seed="ada@inlay.dev"
  look="clay"
  finish="gloss"
  size="64"
  alt="Ada"
></opaline-avatar>
```

<img src="../assets/code.png" alt="The install command and createAvatar code, next to the avatar they draw" width="100%">

Attributes:

| Attribute | What it does                                                                                                                              |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `seed`    | The string that decides the avatar. Use a stable ID or email.                                                                             |
| `look`    | The style name, such as `clay`, `pixel` or `glass`. Any of the 61 styles in the [style list](#4-choose-a-style) works.                    |
| `size`    | Width and height in pixels.                                                                                                               |
| `src`     | A photo URL. See [photo fallback](#6-photo-fallback).                                                                                     |
| `alt`     | The accessible name. With `alt` the avatar is `role="img"`. Without it, the avatar is hidden from assistive tech.                         |
| others    | `palette`, `shape`, `status`, `finish`, `expression` and every other core option. `OPTION_NAMES` from `@inlaylab/opaline` lists them all. |

Use the user ID rather than an email if people can change their email. Changing the seed changes the face.

Here `look` is a name, not an object, so there is nothing else to import.

## 4. Choose a style

<img src="../assets/styles.png" alt="All 61 styles in nine families, each with its name" width="100%">

```html
<opaline-avatar seed="ada@inlay.dev" look="aura"></opaline-avatar>
<opaline-avatar seed="ada@inlay.dev" look="morph"></opaline-avatar>
<opaline-avatar seed="ada@inlay.dev" look="gradient"></opaline-avatar>
<opaline-avatar seed="ada@inlay.dev" look="clay"></opaline-avatar>
<opaline-avatar seed="ada@inlay.dev" look="initials"></opaline-avatar>
```

| Group               | Styles                                                                                                                                                                                                                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| People              | [Folk](../styles/folk.md), [Moji](../styles/moji.md), [Faces](../styles/faces.md), [Lids](../styles/lids.md), [Chibi](../styles/chibi.md), [Crew](../styles/crew.md), [Studio](../styles/studio.md), [Vapor](../styles/vapor.md)                                                                                                      |
| Crafted people      | [Pixel](../styles/pixel.md), [Monoline](../styles/monoline.md), [Inkwell](../styles/inkwell.md), [Halftone](../styles/halftone.md), [Offset](../styles/offset.md), [Sketch](../styles/sketch.md)                                                                                                                                      |
| Animals             | [Critters](../styles/critters.md), [Plush](../styles/plush.md), [Origami](../styles/origami.md), [Pals](../styles/pals.md), [Mascots](../styles/mascots.md), [Paws](../styles/paws.md), [Beaks](../styles/beaks.md), [Dinos](../styles/dinos.md), [Reef](../styles/reef.md), [Wings](../styles/wings.md)                              |
| Creatures           | [Beasties](../styles/beasties.md), [Peekers](../styles/peekers.md), [Botanical](../styles/botanical.md), [Snacks](../styles/snacks.md), [Clay](../styles/clay.md), [Guild](../styles/guild.md), [Socks](../styles/socks.md)                                                                                                           |
| Robots              | [Automata](../styles/automata.md), [Visor](../styles/visor.md), [Rovers](../styles/rovers.md), [Isometric](../styles/isometric.md)                                                                                                                                                                                                    |
| Shapes with faces   | [Morph](../styles/morph.md), [Gradient](../styles/gradient.md), [Pip](../styles/pip.md), [Shapelings](../styles/shapelings.md), [Blocks](../styles/blocks.md), [Beam](../styles/beam.md), [Mood](../styles/mood.md), [Doodle](../styles/doodle.md), [Grain](../styles/grain.md), [Reel](../styles/reel.md), [Mugs](../styles/mugs.md) |
| Letters & marks     | [Initials](../styles/initials.md), [Glass](../styles/glass.md), [Patches](../styles/patches.md)                                                                                                                                                                                                                                       |
| Patterns & line art | [Aura](../styles/aura.md), [Tiles](../styles/tiles.md), [Blueprint](../styles/blueprint.md), [Millefiori](../styles/millefiori.md), [Sleeves](../styles/sleeves.md)                                                                                                                                                                   |
| Scenes              | [Cosmos](../styles/cosmos.md), [Contour](../styles/contour.md), [Massing](../styles/massing.md), [Postage](../styles/postage.md), [Patio](../styles/patio.md), [Impasto](../styles/impasto.md), [Rides](../styles/rides.md)                                                                                                           |

## 5. Customize Clay and Initials

### Clay finishes, bodies and ears

<img src="../assets/finishes.png" alt="Clay avatars in flat, soft, gloss and gummy finishes" width="100%">

```html
<opaline-avatar
  seed="ada@inlay.dev"
  look="clay"
  body="hood"
  ears="bunny"
  finish="gloss"
></opaline-avatar>
```

- `body`: `jelly`, `hood` or `mochi`
- `ears`: `cat`, `bear`, `bunny`, `fox`, `mouse` or `horn`. Seeds put ears on the hood only; set `ears` and any body wears them
- `finish`: `flat`, `soft`, `gloss` or `gummy`
- `expression`: 32 faces, such as `beam`, `wink` or `sleepy`. Clay always has a face

Any attribute you set fixes that part. The seed fills in everything else.

### Initials and shapes

<img src="../assets/new-in-1-1.png" alt="Initials, avatar groups, and PNG and JPEG export" width="100%">

```html
<opaline-avatar seed="ada.lovelace@inlay.dev" look="initials" shape="squircle"></opaline-avatar>
<opaline-avatar seed="user-42" look="initials" text="Op" palette="pastel"></opaline-avatar>
```

Letters come from the seed: `Zoë Nguyễn` gives ZN. Set `text` for your own, up to 3 characters. Every script works, and the letters clear WCAG AA (4.5:1) contrast.

Every style accepts `shape`: `circle`, `squircle` or `square`. Styles with a tile of their own, such as Folk, Moji and Glass, also take `none`, which drops it.

### Options in other styles

Each style has its own options, listed with every value on its page in the [style list](#4-choose-a-style). A few examples:

```html
<opaline-avatar seed="ada" look="critters" animal="fox" coat="palette"></opaline-avatar>
<opaline-avatar seed="ada" look="cosmos" object="ufo" shape="circle"></opaline-avatar>
<opaline-avatar
  seed="ada"
  look="folk"
  expression="smug"
  scheme="sunrise"
  shape="circle"
></opaline-avatar>
<opaline-avatar seed="ada" look="clay" finish="gummy" status="online" alt="Ada"></opaline-avatar>
```

- **Moji**: `hair`, `beard`, `skin`, `haircolor`, `outfit` and `expression`. Most people styles take a similar set. Folk has no `skin`; its `scheme` picks one of 11 colour looks.
- **Automata**: `head`, `antenna`, `ears`, `body`, `tone` (`friendly` or `pro`) and `material`. `state` (`idle`, `thinking`, `working`, `done`, `alert` or `offline`) changes only the colour of the face and lamp, so an AI agent keeps its look while it works. `motion="idle"` adds a gentle loop, here and in Visor and Socks.
- **Critters**: `animal` (28) and `coat` (`natural` or `palette`).
- **Cosmos**: `object` (24) and `tone`. A `shape` or `backdrop="night"` adds a night sky.
- **Glass**: `text`, a team or company name, shown as its first and last initials. `form` picks the glass texture.
- **Plush**: `material` (`gummy`, `flat` or `soft`). Plush ignores `finish`.

Every style also takes `status` (`online`, `away`, `busy` or `offline`). With `alt`, it is read out, e.g. `Ada (online)`. The badge is not drawn below 20px.

## 6. Photo fallback

```html
<opaline-avatar seed="ada@inlay.dev" look="clay" src="/ada.jpg" alt="Ada"></opaline-avatar>
```

The generated avatar shows first. When the photo loads, it replaces the avatar. If the photo fails, the generated avatar stays. You never get a broken image icon.

## 7. Avatar groups

```html
<opaline-avatar-group look="clay" size="40" max="4" alt="Project members">
  <opaline-avatar seed="ada@inlay.dev" src="/ada.jpg" alt="Ada"></opaline-avatar>
  <opaline-avatar seed="grace@inlay.dev"></opaline-avatar>
  <opaline-avatar seed="linus@inlay.dev"></opaline-avatar>
  <opaline-avatar seed="margaret@inlay.dev"></opaline-avatar>
  <opaline-avatar seed="alan@inlay.dev"></opaline-avatar>
</opaline-avatar-group>
```

The group overlaps its children and shows a `+N` chip past `max`. Its `look`, `size`, `palette`, `shape` and `finish` are defaults for every child that does not set its own.

## 8. Theme with CSS variables

Colors are CSS variables, so any parent element, or your global stylesheet, can restyle every avatar.

```css
opaline-avatar-group {
  --avatar-c1: #7c3aed; /* the body */
  --avatar-ring: #0b0b14; /* ring between grouped avatars: your background */
  --avatar-more-bg: #1f1f2e; /* the +N chip */
  --avatar-more-fg: #e5e5f0;
}
```

For Initials, `--avatar-fg` sets the letter color. For Clay, `--avatar-c2` is the second clay (arms, feet and hood rim) and `--avatar-c3` is the hood opening. Ears take the body colour.

## 9. Use it from JavaScript

Create avatars from data in a script. Set attributes like on any element:

```js
const list = document.querySelector('#members')

for (const user of users) {
  const el = document.createElement('opaline-avatar')
  el.setAttribute('seed', user.id)
  el.setAttribute('look', 'clay')
  el.setAttribute('alt', user.name)
  list.append(el)
}
```

## 10. Need the SVG itself?

<img src="../assets/ssr.png" alt="The server and the browser render the same bytes for the same seed" width="100%">

The element draws in the browser. If you need the avatar in server-rendered HTML, an email or a file, use the core package. The same seed gives the same bytes everywhere, in every 2.x release.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'

const { svg } = createAvatar(clay, { seed: 'ada@inlay.dev' })
```

`svg` is a plain string. Put it in HTML, save it as a file or send it in an email.

For places that take no SVG, such as profile uploads and push notifications, export a PNG:

```ts
import { toJpeg, toPng } from '@inlaylab/opaline/raster'

const blob = await toPng(createAvatar(clay, { seed: 'ada@inlay.dev' }), { size: 512 })
const jpeg = await toJpeg(createAvatar(clay, { seed: 'ada@inlay.dev' }), { size: 512 })
```

An avatar with `motion: 'idle'` exports as a still frame: `forRaster`, `toPng` and `toJpeg` drop its animation.

## Troubleshooting

| Problem                                        | Fix                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Nothing renders                                | Import `@inlaylab/opaline-element` once, before the element is used.                        |
| Avatar changed after a user edited their email | Seed with a stable user ID.                                                                 |
| Photo never shows                              | Check `src` loads in the network tab. A failed photo keeps the generated avatar on purpose. |
| Avatar group ring looks wrong on a dark page   | Set `--avatar-ring` to your page background.                                                |

## Next steps

- Try every setting in the [playground](https://opaline.inlaylab.dev/playground/).
- Read the [package README](../../packages/element/README.md).
- Using a framework? See the [React](react.md), [Vue](vue.md), [Svelte](svelte.md) or [Angular](angular.md) guides.

MIT for code and art.
