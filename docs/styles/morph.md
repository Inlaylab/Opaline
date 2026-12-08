# Morph

An organic blob with a face. A seed keeps its hue here and in every other style that reads `palette`.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { morph } from '@inlaylab/opaline/morph'

createAvatar(morph, { seed: 'ada@inlay.dev', family: 'clover', finish: 'gloss' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={morph}`), and as attributes on `<opaline-avatar look="morph">`.

## Options

| Option       | Values                                                                                                                                                                      | When unset                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `family`     | `egg`, `duo`, `tri`, `cushion`, `clover`, `petal`, `star`, `drop`, `bloom`                                                                                                  | Chosen by the seed. `star`, `drop` and `bloom` only when set                       |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow` | Chosen by the seed from its mood. The last eight (`starry` to `wow`) only when set |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                     | Chosen by the seed                                                                 |
| `finish`     | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                            | `flat`                                                                             |
| `backdrop`   | `none`, `tint`                                                                                                                                                              | `none`. `tint` adds a soft circle behind the body                                  |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`                                                                                                              | `vivid`                                                                            |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                              | No tile. A shape adds a soft tinted tile                                           |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Morph page](https://inlaylab.github.io/Opaline/styles/morph/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=morph).
