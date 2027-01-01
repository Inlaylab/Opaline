# Halftone

A panel from a pop comic: black ink, flat colour and printed dots.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { halftone } from '@inlaylab/opaline/halftone'

createAvatar(halftone, { seed: 'ada@inlay.dev', backdrop: 'burst', eyes: 'star' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={halftone}`), and as attributes on `<opaline-avatar look="halftone">`.

## Options

| Option      | Values                                                                                                                                                 | When unset                                                                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `hair`      | `wave`, `bob`, `flip`, `quiff`, `curls`, `long`, `short`, `afro`, `bun`, `pixie`, `pony`, `fringe`, `slick`, `bald`, `swirl`, `locs`, `crop`, `volume` | Chosen by the seed                                                                                        |
| `eyes`      | `star`, `lash`, `wink`, `closed`, `side`, `wide`, `happy`                                                                                              | Chosen by the seed                                                                                        |
| `mouth`     | `lips`, `grin`, `gasp`, `smirk`, `smile`, `pout`, `laugh`, `calm`                                                                                      | Chosen by the seed                                                                                        |
| `beard`     | `none`, `stubble`, `full`, `moustache`, `goatee`                                                                                                       | Chosen by the seed, mostly `none`                                                                         |
| `glasses`   | `none`, `shades`, `round`, `cat`                                                                                                                       | Chosen by the seed, mostly `none`                                                                         |
| `outfit`    | `collar`, `dots`, `stripes`, `pearls`, `jacket`, `turtle`, `bow`, `muffler`, `vest`, `plain`                                                           | Chosen by the seed                                                                                        |
| `backdrop`  | `fade`, `burst`, `rings`, `split`, `bubble`, `zap`                                                                                                     | Chosen by the seed                                                                                        |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                      | Chosen by the seed                                                                                        |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `own`, `mate`        | Chosen by the seed: mostly a natural colour. `own` and `mate` dye it in the avatar's hue or its companion |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                              | Chosen by the seed: the avatar's main hue                                                                 |
| `tone`      | `pale`, `mid`, `deep`                                                                                                                                  | Chosen by the seed: a pale, mid or deep background                                                        |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                    | `vivid`: the style's own colours                                                                          |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                 | `circle`. `none` removes the tile                                                                         |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Halftone page](https://opaline.inlaylab.dev/styles/halftone/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=halftone).
