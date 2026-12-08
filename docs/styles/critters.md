# Critters

Soft vinyl-toy animals, nineteen of them, in natural coats or your palette.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { critters } from '@inlaylab/opaline/critters'

createAvatar(critters, { seed: 'ada@inlay.dev', animal: 'owl', coat: 'palette', finish: 'gummy' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={critters}`), and as attributes on `<opaline-avatar look="critters">`.

## Options

| Option       | Values                                                                                                                                                                      | When unset                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `animal`     | `cat`, `sloth`, `dog`, `hamster`, `rabbit`, `ferret`, `fox`, `panda`, `koala`, `penguin`, `deer`, `frog`, `owl`, `chick`, `axolotl`, `lion`, `pig`, `mouse`, `octopus`      | Chosen by the seed                                 |
| `coat`       | `natural`, `palette`                                                                                                                                                        | `natural`. With `palette` the fur follows the seed |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow` | Jolly unless you set a `mood`                      |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                     | Jolly                                              |
| `finish`     | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                            | `soft`                                             |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`                                                                                                              | `vivid`, with `coat: 'palette'`                    |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                              | No tile. A shape adds a soft tinted tile           |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Critters page](https://inlaylab.github.io/Opaline/styles/critters/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=critters).
