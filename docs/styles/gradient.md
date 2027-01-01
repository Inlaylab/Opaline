# Gradient

Liquid light: smooth shapes in a wide sweep of hues, lit from one side, with a bright rim and a soft inner glow. The face is small, sits low, and is drawn in a deep shade of the body colour.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { gradient } from '@inlaylab/opaline/gradient'

createAvatar(gradient, { seed: 'ada@inlay.dev', form: 'heart', expression: 'wink' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={gradient}`), and as attributes on `<opaline-avatar look="gradient">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                                                    | When unset                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `form`       | `pebble`, `bean`, `cloud`, `heart`, `shell`, `wave`, `egg`, `kite`, `cushion`                                                                                                                                                                                                             | Its classic outline                                                              |
| `family`     | `egg`, `duo`, `tri`, `cushion`, `clover`, `petal`, `star`, `drop`, `bloom`, `tall`, `bud`, `gem`                                                                                                                                                                                          | Not used: Gradient draws its own `form`. Set, it draws the Morph outline instead |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow`, `kiss`, `dizzy`, `toothy`, `buck`, `blep`, `yum`, `skeptic`, `whistle`, `pout`, `gasp`, `flustered`, `adore` | Chosen by the seed. With `mood` set, from that mood                              |
| `eyes`       | `classic`, `sunrise`                                                                                                                                                                                                                                                                      | `classic`. `sunrise` lights each eye in three steps of the body’s colour         |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                                                                                                                                   | Chosen by the seed                                                               |
| `finish`     | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                                                                                                                                          | `flat`                                                                           |
| `color`      | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                                                                                                                                 | Chosen by the seed. The palette keeps its lightness                              |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                                                                           | `vivid`                                                                          |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                                                                                                                                            | No tile. A shape adds a soft tinted tile                                         |
| `face`       | `true`, `false`                                                                                                                                                                                                                                                                           | `true`                                                                           |
| `backdrop`   | `none`, `tint`                                                                                                                                                                                                                                                                            | `none`                                                                           |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Gradient page](https://opaline.inlaylab.dev/styles/gradient/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=gradient).
