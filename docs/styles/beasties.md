# Beasties

Furry, loud little monster faces: tufted, patterned skin fills the tile, with short fur round the rim and on the brow, big eyes and a round mouth. Some have a big soft nose.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { beasties } from '@inlaylab/opaline/beasties'

createAvatar(beasties, { seed: 'ada@inlay.dev', eyes: 'googly', pattern: 'spots' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={beasties}`), and as attributes on `<opaline-avatar look="beasties">`.

## Options

| Option    | Values                                                                                                                                           | When unset                                   |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| `eyes`    | `duo`, `cyclops`, `trio`, `sleepy`, `grumpy`, `googly`, `quad`, `sparkle`, `wink`, `big`, `lashes`, `shades`, `side`, `specs`, `brows`, `hearts` | Chosen by the seed                           |
| `mouth`   | `fangs`, `toothy`, `roar`, `grin`, `tongue`, `smile`, `o`, `blep`, `laugh`, `gaptooth`, `wavy`                                                   | Chosen by the seed                           |
| `pattern` | `spots`, `belly`, `stripes`, `freckles`, `patches`, `heart`, `topstripes`, `dots`, `zigzag`, `scales`, `sprinkles`, `none`                       | Chosen by the seed                           |
| `nose`    | `none`, `soft`, `snout`                                                                                                                          | Chosen by the seed: half have none           |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                  | `vivid`: the style's own colours             |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                           | `circle`. `none` draws the skin edge to edge |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

The skin colour follows the seed's hue.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Beasties page](https://opaline.inlaylab.dev/styles/beasties/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=beasties).
