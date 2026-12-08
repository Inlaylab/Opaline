# Beasties

Furry, horned, googly-eyed little monsters, now and then with arms and feet.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { beasties } from '@inlaylab/opaline/beasties'

createAvatar(beasties, { seed: 'ada@inlay.dev', top: 'horns', limbs: 'both' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={beasties}`), and as attributes on `<opaline-avatar look="beasties">`.

## Options

| Option    | Values                                                                                                        | When unset                        |
| --------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `body`    | `round`, `tall`, `blob`, `box`, `pear`, `fuzzy`, `squat`, `bean`, `ghost`, `noodle`, `cloud`, `spiky`, `drip` | Chosen by the seed                |
| `top`     | `horns`, `antennae`, `cat`, `bear`, `unicorn`, `tuft`, `sprout`, `horn`, `leaf`, `fin`, `floppy`, `none`      | Chosen by the seed                |
| `eyes`    | `duo`, `cyclops`, `trio`, `sleepy`, `grumpy`, `googly`, `quad`, `sparkle`, `tiny`, `happy`                    | Chosen by the seed                |
| `mouth`   | `fangs`, `toothy`, `roar`, `grin`, `tiny`, `tongue`, `zigzag`, `smile`, `o`, `buck`                           | Chosen by the seed                |
| `pattern` | `spots`, `belly`, `stripes`, `freckles`, `patches`, `heart`, `topstripes`, `none`                             | Chosen by the seed                |
| `limbs`   | `none`, `arms`, `feet`, `both`                                                                                | Chosen by the seed                |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                        | `circle`. `none` removes the tile |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

The body colour follows the seed's hue. Beasties ignores `palette`.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Beasties page](https://inlaylab.github.io/Opaline/styles/beasties/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=beasties).
