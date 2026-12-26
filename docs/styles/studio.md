# Studio

Busts in soft flat colour, with prints, jewellery and hats on a quiet ground.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { studio } from '@inlaylab/opaline/studio'

createAvatar(studio, { seed: user.id })
createAvatar(studio, { seed: user.id, hair: 'buzz' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={studio}`), and as attributes on `<opaline-avatar look="studio">`.

## Options

| Option      | Values                                                                                                                                                   | When unset                        |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `hair`      | `waves`, `curtains`, `sleek`, `sidebraid`, `cornrows`, `bulky`, `lob`, `short`, `fade`, `swoopfade`, `cloudfro`, `shoulder`, `centerpart`, `sweepfringe` | Chosen by the seed                |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                        | Chosen by the seed                |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`                         | Chosen by the seed                |
| `outfit`    | `boat`, `cowl`, `ruffle`, `shawl`, `doublebreast`, `henley`, `blazer`, `crew`, `turtle`, `shirt`                                                         | Chosen by the seed                |
| `mouth`     | `smile`, `full`, `dimple`, `side`, `beam`, `flat`, `grin`, `smirk`, `calm`, `o`                                                                          | Chosen by the seed                |
| `glasses`   | `none`, `round`, `square`                                                                                                                                | Chosen by the seed                |
| `beard`     | `none`, `stubble`, `boxed`, `goatee`, `moustache`, `circle`, `curled`, `long`, `short`                                                                   | Chosen by the seed                |
| `eyes`      | `open`, `lashes`, `happy`, `wink`, `sleepy`                                                                                                              | Chosen by the seed                |
| `backdrop`  | `sage`, `sand`, `mist`, `blush`                                                                                                                          | Chosen by the seed                |
| `pattern`   | `plain`, `stripes`, `pinstripe`, `plaid`, `gingham`, `dots`, `confetti`, `petals`, `arcs`, `waves`, `leaves`, `terrazzo`, `chevron`, `rib`               | Chosen by the seed                |
| `jewel`     | `none`, `hoops`, `studs`, `necklace`                                                                                                                     | Chosen by the seed                |
| `extra`     | `none`, `sunhat`, `bucket`, `beret`, `headband`                                                                                                          | Chosen by the seed                |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                      | `vivid`: the style's own colours  |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                   | `circle`. `none` removes the tile |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Studio page](https://opaline.inlaylab.dev/styles/studio/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=studio).
