# Critters

Soft vinyl-toy animals, 28 of them, in natural coats or your palette. Every colour preset recolours a natural coat too.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { critters } from '@inlaylab/opaline/critters'

createAvatar(critters, { seed: 'ada@inlay.dev', animal: 'owl', coat: 'palette', finish: 'gummy' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={critters}`), and as attributes on `<opaline-avatar look="critters">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                                                    | When unset                                                    |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `animal`     | `cat`, `sloth`, `dog`, `hamster`, `rabbit`, `ferret`, `fox`, `panda`, `koala`, `penguin`, `deer`, `frog`, `owl`, `chick`, `axolotl`, `lion`, `pig`, `mouse`, `octopus`, `bear`, `tiger`, `hedgehog`, `sheep`, `red panda`, `bee`, `bat`, `whale`, `crab`                                  | Chosen by the seed                                            |
| `coat`       | `natural`, `palette`                                                                                                                                                                                                                                                                      | `natural`. With `palette` the fur follows the seed            |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow`, `kiss`, `dizzy`, `toothy`, `buck`, `blep`, `yum`, `skeptic`, `whistle`, `pout`, `gasp`, `flustered`, `adore` | Jolly unless you set a `mood`                                 |
| `eyes`       | `classic`, `natural`                                                                                                                                                                                                                                                                      | `classic`. `natural` gives each animal its own iris and pupil |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                                                                                                                                   | Jolly                                                         |
| `finish`     | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                                                                                                                                          | `soft`                                                        |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`                                                                                                                                                                                                                    | `vivid`, with `coat: 'palette'`                               |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                                                                                                                                            | No tile. A shape adds a soft tinted tile                      |
| `face`       | `true`, `false`                                                                                                                                                                                                                                                                           | `true`                                                        |
| `backdrop`   | `none`, `tint`                                                                                                                                                                                                                                                                            | `none`                                                        |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Critters page](https://opaline.inlaylab.dev/styles/critters/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=critters).
