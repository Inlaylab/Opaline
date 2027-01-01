# Studio

Flat head-and-shoulders portraits with almond eyes, twenty hairstyles and ten skin tones, lit from one side.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { studio } from '@inlaylab/opaline/studio'

createAvatar(studio, { seed: 'ada@inlay.dev', hair: 'buns', glasses: 'round', skin: 'honey' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={studio}`), and as attributes on `<opaline-avatar look="studio">`.

## Options

| Option      | Values                                                                                                                                                                                 | When unset                                                                                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `hair`      | `crop`, `quiff`, `afro`, `curls`, `bob`, `long`, `locs`, `buns`, `bald`, `ponytail`, `braids`, `wavy`, `flattop`, `fringe`, `fade`, `sidepart`, `topknot`, `cap`, `beanie`, `headband` | Chosen by the seed                                                                                        |
| `head`      | `oval`, `round`, `square`, `long`                                                                                                                                                      | Chosen by the seed                                                                                        |
| `eyes`      | `open`, `soft`, `smile`, `wink`, `side`, `lashes`, `wide`                                                                                                                              | Chosen by the seed                                                                                        |
| `brows`     | `soft`, `flat`, `arched`, `bold`                                                                                                                                                       | Chosen by the seed                                                                                        |
| `nose`      | `soft`, `button`, `long`, `wide`                                                                                                                                                       | Chosen by the seed                                                                                        |
| `mouth`     | `smile`, `closed`, `grin`, `lips`, `side`, `flat`, `laugh`, `beam`, `oh`                                                                                                               | Chosen by the seed                                                                                        |
| `beard`     | `none`, `stubble`, `moustache`, `goatee`, `full`, `curled`                                                                                                                             | Chosen by the seed, mostly `none`                                                                         |
| `glasses`   | `none`, `round`, `square`, `cateye`, `half`                                                                                                                                            | Chosen by the seed, mostly `none`                                                                         |
| `outfit`    | `crew`, `collar`, `hoodie`, `rollneck`, `vneck`, `stripes`, `blazer`, `dungarees`, `cardigan`, `dots`                                                                                  | Chosen by the seed                                                                                        |
| `extra`     | `none`, `freckles`, `earrings`, `studs`, `necklace`                                                                                                                                    | Chosen by the seed, mostly `none`                                                                         |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                                      | Chosen by the seed                                                                                        |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `own`, `mate`                                        | Chosen by the seed: mostly a natural colour. `own` and `mate` dye it in the avatar's hue or its companion |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                              | Chosen by the seed: the avatar's main hue                                                                 |
| `tone`      | `pale`, `mid`, `deep`                                                                                                                                                                  | Chosen by the seed: a pale, mid or deep background                                                        |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                                    | `vivid`: the style's own colours                                                                          |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                                 | `circle`. `none` removes the tile                                                                         |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Studio page](https://opaline.inlaylab.dev/styles/studio/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=studio).
