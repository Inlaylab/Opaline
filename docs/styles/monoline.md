# Monoline

Hair and line in one coloured ink over a soft blob, in three-quarter view. Skin keeps its true tone.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { monoline } from '@inlaylab/opaline/monoline'

createAvatar(monoline, { seed: user.id })
createAvatar(monoline, { seed: user.id, scheme: 'plum' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={monoline}`), and as attributes on `<opaline-avatar look="monoline">`.

## Options

| Option    | Values                                                                                                                                                                                | When unset                        |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `scheme`  | `cobalt`, `plum`, `forest`, `brick`                                                                                                                                                   | Chosen by the seed                |
| `hair`    | `crop`, `spiky`, `slick`, `buzz`, `bald`, `fringe`, `flattop`, `wavy`, `bedhead`, `undercut`, `bob`, `long`, `ponytail`, `braids`, `afro`, `bangs`, `flick`, `waves`, `pixie`, `shag` | Chosen by the seed                |
| `skin`    | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                                     | Chosen by the seed                |
| `beard`   | `none`, `stubble`, `full`, `moustache`, `goatee`                                                                                                                                      | Chosen by the seed                |
| `extra`   | `headphones`, `glasses`, `earring`, `cap`, `beanie`, `freckles`, `none`                                                                                                               | Chosen by the seed                |
| `outfit`  | `tee`, `collar`, `turtle`, `jacket`, `tank`, `hoodie`, `stripe`, `overalls`                                                                                                           | Chosen by the seed                |
| `eyes`    | `open`, `shut`, `happy`, `wink`, `look`                                                                                                                                               | Chosen by the seed                |
| `mouth`   | `smile`, `grin`, `smirk`, `calm`, `laugh`, `o`                                                                                                                                        | Chosen by the seed                |
| `palette` | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                                   | `vivid`: the style's own colours  |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                                                | `circle`. `none` removes the tile |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Monoline page](https://opaline.inlaylab.dev/styles/monoline/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=monoline).
