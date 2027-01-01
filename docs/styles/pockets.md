# Pockets

Little round animals, each at home in somebody's pocket.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { pockets } from '@inlaylab/opaline/pockets'

createAvatar(pockets, { seed: 'ada@inlay.dev', animal: 'sloth', material: 'denim', limbs: 'wave' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={pockets}`), and as attributes on `<opaline-avatar look="pockets">`.

## Options

| Option     | Values                                                                                                                                                                                                                                                   | When unset                                                                          |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `animal`   | `cat`, `sloth`, `dog`, `hamster`, `rabbit`, `ferret`, `fox`, `panda`, `koala`, `penguin`, `deer`, `frog`, `owl`, `chick`, `axolotl`, `lion`, `pig`, `mouse`, `octopus`, `bear`, `tiger`, `hedgehog`, `sheep`, `red panda`, `bee`, `bat`, `whale`, `crab` | Chosen by the seed                                                                  |
| `eyes`     | `bright`, `happy`, `sleepy`, `wink`, `side`, `up`, `hearts`, `amazed`                                                                                                                                                                                    | Chosen by the seed                                                                  |
| `coat`     | `natural`, `palette`                                                                                                                                                                                                                                     | Chosen by the seed, mostly `natural`. `palette` dyes the animal in the avatar's hue |
| `material` | `denim`, `knit`, `corduroy`, `canvas`, `gingham`, `leather`, `stripe`, `quilt`                                                                                                                                                                           | Chosen by the seed. The cloth of the pocket                                         |
| `limbs`    | `wave`, `snug`, `hold`                                                                                                                                                                                                                                   | Chosen by the seed. What the paws do                                                |
| `prop`     | `none`, `button`, `heart`, `pencil`, `label`, `badge`                                                                                                                                                                                                    | Chosen by the seed, mostly `none`. What is on or in the pocket                      |
| `extra`    | `none`, `leaf`, `flower`, `bow`, `berry`, `cap`                                                                                                                                                                                                          | Chosen by the seed, mostly `none`                                                   |
| `color`    | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                                                                                                | Chosen by the seed: the avatar's main hue                                           |
| `tone`     | `pale`, `mid`, `deep`                                                                                                                                                                                                                                    | Chosen by the seed: a pale, mid or deep background                                  |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                                          | `vivid`: the style's own colours                                                    |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                                   | `circle`. `none` removes the tile                                                   |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Pockets page](https://opaline.inlaylab.dev/styles/pockets/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=pockets).
