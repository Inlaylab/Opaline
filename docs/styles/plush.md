# Plush

Gummy critters, now and then wearing a hat, glasses or a flower.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { plush } from '@inlaylab/opaline/plush'

createAvatar(plush, { seed: 'ada@inlay.dev', accessory: 'beret', material: 'soft' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={plush}`), and as attributes on `<opaline-avatar look="plush">`.

## Options

| Option       | Values                                                                                                                                                                      | When unset                                                                                           |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `accessory`  | `none`, `beret`, `cap`, `beanie`, `glasses`, `shades`, `flower`, `sprout`, `bow`, `star`, `pumpkin`, `party`, `headphones`, `crown`                                         | Chosen by the seed. `pumpkin`, `party`, `headphones` and `crown` only when set. Eyewear needs a face |
| `material`   | `gummy`, `flat`, `soft`                                                                                                                                                     | `gummy`                                                                                              |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow` | Chosen by the seed from its mood                                                                     |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                     | Chosen by the seed                                                                                   |
| `family`     | `egg`, `duo`, `tri`, `cushion`, `clover`, `petal`, `star`, `drop`, `bloom`                                                                                                  | Chosen by the seed                                                                                   |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`                                                                                                              | `vivid`                                                                                              |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                              | No tile. A shape adds a soft tinted tile                                                             |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Plush ignores `finish`, as in 1.2, so a finish shared across looks never changes it. Use `material`.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Plush page](https://inlaylab.github.io/Opaline/styles/plush/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=plush).
