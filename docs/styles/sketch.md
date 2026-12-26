# Sketch

Coloured pencil on cream paper: a hatched colour disc, an ink line, hatched hair and clothes.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { sketch } from '@inlaylab/opaline/sketch'

createAvatar(sketch, { seed: user.id })
createAvatar(sketch, { seed: user.id, hair: 'buzz' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={sketch}`), and as attributes on `<opaline-avatar look="sketch">`.

## Options

| Option      | Values                                                                                                                                                            | When unset                                                                                                    |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `hair`      | `curly`, `wolf`, `waterfall`, `sweep`, `crownbraid`, `pixiecrop`, `shag`, `curlybob`, `wavytop`, `mullet`, `flop`, `mop`, `spiky`, `bedhead`, `droplocs`, `wings` | Chosen by the seed                                                                                            |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                 | Chosen by the seed                                                                                            |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`                                  | Chosen by the seed                                                                                            |
| `outfit`    | `overalls`, `muffler`, `puffer`, `bibcollar`, `scoop`, `henley`, `blazer`, `crew`, `turtle`, `shirt`                                                              | Chosen by the seed                                                                                            |
| `mouth`     | `lopsided`, `tiny`, `ooh`, `laugh`, `dimple`, `smile`, `grin`, `smirk`, `calm`                                                                                    | Chosen by the seed                                                                                            |
| `glasses`   | `none`, `round`, `square`                                                                                                                                         | Chosen by the seed                                                                                            |
| `beard`     | `none`, `stubble`, `boxed`, `long`, `goatee`, `moustache`, `circle`, `curled`, `short`                                                                            | Chosen by the seed                                                                                            |
| `extra`     | `none`, `headphones`, `cap`, `beanie`, `glasses`, `shades`                                                                                                        | Chosen by the seed; never headphones over `spiky`, `pixiecrop` or `bedhead`. `none` also drops seeded glasses |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                               | `vivid`: the style's own colours                                                                              |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                            | `circle`. `none` removes the tile                                                                             |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Sketch page](https://opaline.inlaylab.dev/styles/sketch/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=sketch).
