# Offset

Hand-cut colour with the ink drawing printed a little off it, in two spot inks.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { offset } from '@inlaylab/opaline/offset'

createAvatar(offset, { seed: 'ada@inlay.dev', print: 'waves', hair: 'afro' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={offset}`), and as attributes on `<opaline-avatar look="offset">`.

## Options

| Option      | Values                                                                                                                                                        | When unset                                                                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `hair`      | `quiff`, `curls`, `fringe`, `part`, `swirl`, `crop`, `spiky`, `bald`, `long`, `bob`, `ponytail`, `waves`, `curly`, `pixie`, `bun`, `afro`, `braids`, `beanie` | Chosen by the seed                                                                                        |
| `eyes`      | `print`, `easy`, `dots`, `lids`, `happy`, `wink`, `side`, `wide`, `lash`                                                                                      | Chosen by the seed                                                                                        |
| `mouth`     | `smile`, `grin`, `smirk`, `calm`, `laugh`, `oh`, `tongue`                                                                                                     | Chosen by the seed                                                                                        |
| `beard`     | `none`, `moustache`, `beard`, `goatee`                                                                                                                        | Chosen by the seed, mostly `none`                                                                         |
| `outfit`    | `plain`, `stripes`, `dots`, `collar`, `check`, `muffler`, `zip`                                                                                               | Chosen by the seed                                                                                        |
| `print`     | `disc`, `stripes`, `split`, `dots`, `waves`, `blocks`, `rays`, `checker`, `hills`                                                                             | Chosen by the seed. The printed ground                                                                    |
| `extra`     | `none`, `glasses`, `square`, `shades`, `hoops`, `cheeks`, `flower`, `pencil`                                                                                  | Chosen by the seed                                                                                        |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                             | Chosen by the seed                                                                                        |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `own`, `mate`               | Chosen by the seed: mostly a natural colour. `own` and `mate` dye it in the avatar's hue or its companion |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                     | Chosen by the seed: the avatar's main hue                                                                 |
| `tone`      | `pale`, `mid`, `deep`                                                                                                                                         | Chosen by the seed: a pale, mid or deep background                                                        |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                           | `vivid`: the style's own colours                                                                          |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                        | `circle`. `none` removes the tile                                                                         |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Offset page](https://opaline.inlaylab.dev/styles/offset/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=offset).
