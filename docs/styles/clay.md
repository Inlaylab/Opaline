# Clay

Little modelling-clay characters: a jelly body, a mochi on feet, or a hood with animal ears. Each has thumb dents, a fingerprint, slightly uneven edges and seams where the parts in a second clay colour are pressed on. The eyes are pressed-in holes and the mouth is a carved groove, all matte.

<img src="../assets/finishes.png" alt="Clay avatars in flat, soft, gloss and gummy finishes" width="100%">

```ts
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'

createAvatar(clay, { seed: 'ada@inlay.dev', body: 'hood', ears: 'bunny', finish: 'gloss' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={clay}`), and as attributes on `<opaline-avatar look="clay">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                                                    | When unset                                                                                     |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `body`       | `jelly`, `hood`, `mochi`                                                                                                                                                                                                                                                                  | Chosen by the seed                                                                             |
| `ears`       | `cat`, `bear`, `bunny`, `fox`, `mouse`, `horn`                                                                                                                                                                                                                                            | Seeded on the hood only; set, it shows on every body. Setting it with no `body` picks the hood |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow`, `kiss`, `dizzy`, `toothy`, `buck`, `blep`, `yum`, `skeptic`, `whistle`, `pout`, `gasp`, `flustered`, `adore` | Chosen by the seed. With `mood` set, from that mood                                            |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                                                                                                                                   | Chosen by the seed                                                                             |
| `finish`     | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                                                                                                                                          | `soft`                                                                                         |
| `color`      | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                                                                                                                                 | Chosen by the seed. The palette keeps its lightness                                            |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                                                                           | `vivid`                                                                                        |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                                                                                                                                            | No tile. A shape adds a soft tinted tile                                                       |
| `family`     | `egg`, `duo`, `tri`, `cushion`, `clover`, `petal`, `star`, `drop`, `bloom`, `tall`, `bud`, `gem`                                                                                                                                                                                          | Chosen by the seed. Shapes every body's outline                                                |
| `backdrop`   | `none`, `tint`                                                                                                                                                                                                                                                                            | `none`                                                                                         |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Clay page](https://opaline.inlaylab.dev/styles/clay/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=clay).
