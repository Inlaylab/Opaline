# Plush

Gummy critters, now and then wearing a hat, glasses or a flower.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { plush } from '@inlaylab/opaline/plush'

createAvatar(plush, { seed: 'ada@inlay.dev', accessory: 'beret', material: 'soft' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={plush}`), and as attributes on `<opaline-avatar look="plush">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                                                    | When unset                                                                                              |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `accessory`  | `none`, `beret`, `cap`, `beanie`, `glasses`, `shades`, `flower`, `sprout`, `bow`, `star`, `pumpkin`, `party`, `headphones`, `crown`, `cherry`, `heart`, `antenna`, `propeller`                                                                                                            | Chosen by the seed. Eyewear needs a face                                                                |
| `material`   | `flat`, `soft`, `gummy`                                                                                                                                                                                                                                                                   | `gummy`                                                                                                 |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow`, `kiss`, `dizzy`, `toothy`, `buck`, `blep`, `yum`, `skeptic`, `whistle`, `pout`, `gasp`, `flustered`, `adore` | Chosen by the seed from its mood                                                                        |
| `eyes`       | `classic`, `buttons`                                                                                                                                                                                                                                                                      | `classic`. `buttons` sews on buttons, beads and stitched lids                                           |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                                                                                                                                   | Chosen by the seed                                                                                      |
| `family`     | `egg`, `duo`, `tri`, `cushion`, `clover`, `petal`, `star`, `drop`, `bloom`, `tall`, `bud`, `gem`                                                                                                                                                                                          | Chosen by the seed from the eight that hold up when squashed: all but `star`, `drop`, `bloom` and `gem` |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                                                                           | `vivid`                                                                                                 |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                                                                                                                                            | No tile. A shape adds a soft tinted tile                                                                |
| `face`       | `true`, `false`                                                                                                                                                                                                                                                                           | `true`                                                                                                  |
| `backdrop`   | `none`, `tint`                                                                                                                                                                                                                                                                            | `none`                                                                                                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Plush ignores `finish`, as in 1.2, so a finish shared across looks never changes it. Use `material`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Plush page](https://opaline.inlaylab.dev/styles/plush/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=plush).
