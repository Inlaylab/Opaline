# Faces

Close-ups that turn to look left, right, up or down, with twenty hairstyles and eight moustaches.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { faces } from '@inlaylab/opaline/faces'

createAvatar(faces, { seed: 'ada@inlay.dev', view: 'left', moustache: 'walrus' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={faces}`), and as attributes on `<opaline-avatar look="faces">`.

## Options

| Option      | Values                                                                                                                                                                               | When unset                                                                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `view`      | `front`, `left`, `right`, `up`, `down`                                                                                                                                               | Chosen by the seed. Where the head turns                                                                  |
| `head`      | `round`, `oval`, `square`, `heart`                                                                                                                                                   | Chosen by the seed                                                                                        |
| `eyes`      | `open`, `round`, `wide`, `side`, `up`, `down`, `half`, `sleepy`, `happy`, `closed`, `wink`, `lash`, `squint`, `dot`, `heart`, `spark`, `tired`, `swirl`                              | Chosen by the seed                                                                                        |
| `paint`     | `bare`, `colour`, `liner`                                                                                                                                                            | Chosen by the seed. Eyeshadow or liner                                                                    |
| `variant`   | `plain`, `colour`                                                                                                                                                                    | Chosen by the seed, mostly `plain`                                                                        |
| `brows`     | `arch`, `flat`, `high`, `raised`, `thick`, `soft`, `none`                                                                                                                            | Chosen by the seed                                                                                        |
| `nose`      | `wedge`, `line`, `button`, `broad`, `long`, `hook`                                                                                                                                   | Chosen by the seed                                                                                        |
| `mouth`     | `smile`, `soft`, `grin`, `laugh`, `beam`, `o`, `smirk`, `tongue`, `flat`, `wavy`, `cat`, `bite`, `whistle`, `open`, `blep`, `pout`, `kiss`, `lopsided`, `gap`, `tiny`, `lips`, `hum` | Chosen by the seed                                                                                        |
| `moustache` | `none`, `pencil`, `chevron`, `handlebar`, `brush`, `walrus`, `curly`, `thin`, `horseshoe`                                                                                            | Chosen by the seed, mostly `none`                                                                         |
| `hair`      | `fringe`, `side`, `spiky`, `wave`, `part`, `curls`, `bangs`, `buzz`, `peak`, `tuft`, `center`, `messy`, `swoop`, `zigzag`, `none`, `bob`, `long`, `afro`, `braids`, `bun`            | Chosen by the seed                                                                                        |
| `extra`     | `none`, `freckles`, `blush`, `glasses`, `mole`, `dimples`, `bandaid`, `sparkle`, `heart`, `earring`, `shades`                                                                        | Chosen by the seed, mostly `none`                                                                         |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                                    | Chosen by the seed                                                                                        |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `own`, `mate`                                      | Chosen by the seed: mostly a natural colour. `own` and `mate` dye it in the avatar's hue or its companion |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                            | Chosen by the seed: the avatar's main hue                                                                 |
| `tone`      | `pale`, `mid`, `deep`                                                                                                                                                                | Chosen by the seed: a pale, mid or deep background                                                        |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                                  | `vivid`: the style's own colours                                                                          |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                               | `circle`. `none` removes the tile                                                                         |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Faces page](https://opaline.inlaylab.dev/styles/faces/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=faces).
