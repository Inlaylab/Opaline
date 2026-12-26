# Chibi

Kids with big heads, soft ink outlines and rosy cheeks, on bright tiles.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { chibi } from '@inlaylab/opaline/chibi'

createAvatar(chibi, { seed: user.id })
createAvatar(chibi, { seed: user.id, hair: 'messy' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={chibi}`), and as attributes on `<opaline-avatar look="chibi">`.

## Options

| Option      | Values                                                                                                                                                                  | When unset                          |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `hair`      | `spiky`, `messy`, `side`, `buzz`, `curly`, `beanie`, `curtain`, `bowl`, `swoop`, `long`, `bob`, `pigtails`, `braids`, `ponytail`, `curls`, `pixie`, `sidetail`, `waves` | Chosen by the seed                  |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                       | Chosen by the seed                  |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`                                                         | Chosen by the seed                  |
| `eyes`      | `dots`, `big`, `happy`, `wink`, `sparkle`, `side`                                                                                                                       | Chosen by the seed                  |
| `mouth`     | `smile`, `laugh`, `grin`, `small`                                                                                                                                       | Chosen by the seed                  |
| `outfit`    | `tee`, `hoodie`, `stripes`, `overalls`, `collar`                                                                                                                        | Chosen by the seed                  |
| `extra`     | `none`, `glasses`, `clip`, `headband`, `plaster`                                                                                                                        | Chosen by the seed                  |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                     | `vivid`: the style's own colours    |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                  | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Chibi page](https://opaline.inlaylab.dev/styles/chibi/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=chibi).
