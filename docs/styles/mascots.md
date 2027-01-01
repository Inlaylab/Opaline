# Mascots

The team's biggest fan: eighteen animals with a heavy outline, a team shirt and a sticker edge.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { mascots } from '@inlaylab/opaline/mascots'

createAvatar(mascots, { seed: 'ada@inlay.dev', animal: 'walrus', outfit: 'hoops' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={mascots}`), and as attributes on `<opaline-avatar look="mascots">`.

## Options

| Option    | Values                                                                                                                                                            | When unset                                         |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `animal`  | `bear`, `tiger`, `bull`, `shark`, `ram`, `eagle`, `gator`, `moose`, `bee`, `panther`, `rhino`, `rooster`, `fox`, `gorilla`, `turtle`, `unicorn`, `wolf`, `walrus` | Chosen by the seed                                 |
| `eyes`    | `bold`, `cool`, `happy`, `wink`, `side`, `pumped`, `chill`                                                                                                        | Chosen by the seed                                 |
| `mouth`   | `grin`, `cheer`, `smirk`, `smile`, `tongue`, `whistle`                                                                                                            | Chosen by the seed                                 |
| `prop`    | `none`, `cap`, `headband`, `megaphone`, `ball`, `cup`, `pennant`, `visor`, `muffler`, `medal`                                                                     | Chosen by the seed                                 |
| `outfit`  | `number`, `chevron`, `stripe`, `bolt`, `heart`, `hoops`                                                                                                           | Chosen by the seed                                 |
| `finish`  | `team`, `natural`, `away`, `hue`                                                                                                                                  | Chosen by the seed                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                         | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                                                                                             | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                   | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                            | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Mascots page](https://opaline.inlaylab.dev/styles/mascots/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=mascots).
