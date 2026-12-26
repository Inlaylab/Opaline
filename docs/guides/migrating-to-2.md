# Migrating to Opaline 2.0

2.0 keeps the API you already use. `createAvatar`, the wrapper components, `look`, `seed` and every 1.x option still work. What changes is the art: most seeds now draw a different avatar than they did in 1.5.

## Your users' avatars will change

1.x promised that a seed draws the same SVG in every 1.x release. 2.0 is the one release allowed to break that, and it does:

- The 19 existing styles seed from much wider pools. Morph has 12 families instead of 6, Plush 18 accessories instead of 10, Critters 28 animals instead of 18, and People styles gained hair, outfits, glasses and expressions. A seed that drew one shape in 1.5 can land on a new one.
- Faces draws from 10 skin tones instead of 6. Tones 0 to 5 in `toJSON().skin` keep their meaning, but seeds now spread over all ten.
- Gradient draws its own nine forms (`pebble`, `bean`, `cloud` and so on) when `form` is unset. In 1.x it used the Morph outline unless you set `form`.
- Aura, Initials, Glass and Contour seed new compositions: Aura `form`, Initials `backdrop`, Glass textures and more Contour terrains.

Within 2.x the new output is frozen again, byte for byte, by `frozen-2.json`.

### If you need the old avatars

Stay on 1.5. It keeps working and keeps its promise:

```sh
npm i @inlaylab/opaline@^1.5 @inlaylab/opaline-react@^1.5
```

If you store rendered SVGs or PNGs (in a database, a CDN or sent emails), those copies keep the old look until you render them again. Avatars drawn on the fly change as soon as you upgrade. If some users would notice, tell them, or upgrade along with a visible redesign.

## Code changes

Most apps need none. Check these:

| You use                                               | In 2.0                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `avatar.toJSON().facial` (Folk, Moji, Inkwell)        | The pick is called `beard`. `beard` is also a new option: `beard: 'none'` turns facial hair off.                                                                                                                                                                                                |
| `@inlaylab/opaline/png`                               | Still works. The new name is `@inlaylab/opaline/raster`, which also exports `toJpeg`.                                                                                                                                                                                                           |
| Glass `form`                                          | The glass pieces are gone. `form` now picks a texture: `crystal`, `facets`, `stained`, `hammered`, `waves` or `liquid`. An old value falls back to the seeded texture.                                                                                                                          |
| Removed values                                        | Moji hair `mohawk` and `sidebun`, Faces eyes `squint`, Inkwell mouths `cat` and `kitten`, Beasties eyes `tiny` and `happy` and mouths `tiny`, `zigzag` and `buck`, Pip form `clover`. Gradient `leaf` and `bun` became `heart` and `egg`. Each falls back to the seeded value.                  |
| Values with new art                                   | Kept by name, redrawn friendlier: Beasties mouths `fangs`, `roar` and `grin` and brows `grumpy` (no teeth, no frown); Faces mouths `grin` and `bite`; Inkwell mouths `teeth` and `bigteeth`; Automata mouth `grin`; the `star` in Pip, Cosmos, Plush and Isometric is now a four-point sparkle. |
| Beasties `body`, `top` and `limbs`                    | Gone: the skin fills the tile and the face sits in the middle, like Faces. A value you pass is ignored.                                                                                                                                                                                         |
| Clay `body: 'ghost'`                                  | Gone. A `ghost` you pass falls back to the seeded body. Every Clay body now takes its outline from `family`.                                                                                                                                                                                    |
| Clay `face`                                           | Gone: Clay always has a face. A value you pass is ignored.                                                                                                                                                                                                                                      |
| Automata `state`                                      | Changes only the colour of the face and lamp. In 1.5 it also swapped the eyes and mouth.                                                                                                                                                                                                        |
| `palette` on Moji, Faces, Automata, Beasties or Glass | These ignored `palette` in 1.x and now take presets, so a `palette` you pass changes their colours.                                                                                                                                                                                             |
| `palette` on Critters with a natural coat             | Ignored in 1.x. In 2.0 every preset recolours the coat; leave `palette` unset to keep the natural colours.                                                                                                                                                                                      |
| `palette` on Inkwell                                  | Still ignored. Its presets were dropped after review because they barely changed the ink.                                                                                                                                                                                                       |
| A size budget on `@inlaylab/opaline`                  | The core is 3.0 KB gzipped, up from 1.6 KB: `createAvatar` now carries the preset pass and OKLab colour maths. A style plus the core is 4.5 to 16 KB.                                                                                                                                           |
| `<opaline-avatar>` from `@inlaylab/opaline-element`   | Unchanged. For a smaller bundle, import `@inlaylab/opaline-element/core` and `register` only the styles you use.                                                                                                                                                                                |
| Angular `op-avatar`                                   | Takes an input for every new option, such as `variant`, `beard`, `skin`, `haircolor` and `motion`. `OPTION_NAMES` lists them all.                                                                                                                                                               |

## Colour presets

`palette` now takes twelve presets. The first seven are the 1.x palettes; the rest are new:

`vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `gray`, `bold`, `inverted`, `earth`, `duo`

A preset recolours the finished drawing. People styles keep skin and natural hair colours, except under `gray` and `duo`, which recolour the whole picture. Each style offers only the presets that suit it, listed in `style.options.palette` and on its page in [docs/styles](../styles). A preset a style does not offer draws the default, so passing one `palette` to every style is safe.

## New in 2.0

- 42 new styles, 61 in all. See the [style list](../../README.md#styles).
- Every style lists its option values in `style.options`, so a picker can build itself from the style.
- `@inlaylab/opaline/all` exports `STYLES` (every style by name), `StyleName` and `NEW_IN_2`. It bundles all 61, so use it for playgrounds and pickers, not in an app that needs one style.
- `toJpeg(avatar, { size, background, quality })` renders a JPEG in the browser. JPEG has no transparency, so `background` (white by default) is painted behind the avatar.
- `skin` and `haircolor` now work in Faces and Pixel too.
- `motion: 'idle'` adds a gentle loop to Automata, Visor and Socks. It respects `prefers-reduced-motion`, and PNG and JPEG output stays still.
