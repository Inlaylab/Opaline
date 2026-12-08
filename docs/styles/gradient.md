# Gradient

Smooth shapes with expressive faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { gradient } from '@inlaylab/opaline/gradient'

createAvatar(gradient, { seed: 'ada@inlay.dev', form: 'leaf', expression: 'wink' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={gradient}`), and as attributes on `<opaline-avatar look="gradient">`.

## Options

| Option       | Values                                                                                                                                                                      | When unset                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `form`       | `pebble`, `bean`, `cloud`, `leaf`, `shell`, `wave`, `bun`, `kite`, `cushion`                                                                                                | Its classic outline                                                                |
| `family`     | `egg`, `duo`, `tri`, `cushion`, `clover`, `petal`, `star`, `drop`, `bloom`                                                                                                  | Chosen by the seed                                                                 |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow` | Chosen by the seed from its mood. The last eight (`starry` to `wow`) only when set |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                     | Chosen by the seed                                                                 |
| `finish`     | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                            | `flat`                                                                             |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`                                                                                                              | `vivid`                                                                            |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                              | No tile. A shape adds a soft tinted tile                                           |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Gradient page](https://inlaylab.github.io/Opaline/styles/gradient/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=gradient).
