# Socks

Sock puppets with button, pompom and stitched eyes, ten knits and fourteen things to wear on top.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { socks } from '@inlaylab/opaline/socks'

createAvatar(socks, { seed: 'ada@inlay.dev', eyes: 'buttons', knit: 'argyle' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={socks}`), and as attributes on `<opaline-avatar look="socks">`.

## Options

| Option    | Values                                                                                                                                     | When unset                                                             |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `eyes`    | `buttons`, `googly`, `stitch`, `pompom`, `lashes`, `cyclops`, `hearts`, `rings`, `specs`, `stalks`, `mismatch`, `sleepy`                   | Chosen by the seed                                                     |
| `mouth`   | `fold`, `grin`, `zip`, `smile`, `gasp`, `tongue`, `tooth`, `moustache`                                                                     | Chosen by the seed                                                     |
| `knit`    | `plain`, `stripes`, `dots`, `argyle`, `zigzag`, `fairisle`, `patch`, `ribbed`, `hearts`, `diamonds`                                        | Chosen by the seed                                                     |
| `top`     | `none`, `yarn`, `pompom`, `crest`, `bow`, `pigtails`, `party`, `flower`, `antennae`, `propeller`, `curls`, `crown`, `headphones`, `beanie` | Chosen by the seed                                                     |
| `form`    | `straight`, `snout`, `eared`                                                                                                               | Chosen by the seed                                                     |
| `nose`    | `none`, `pompom`, `button`, `felt`                                                                                                         | Chosen by the seed, mostly `none`                                      |
| `wear`    | `none`, `bowtie`, `muffler`, `badge`                                                                                                       | Chosen by the seed, mostly `none`                                      |
| `scheme`  | `own`, `mate`, `cream`, `deep`, `pale`                                                                                                     | Chosen by the seed                                                     |
| `motion`  | `none`, `idle`                                                                                                                             | `none`. `idle` is a gentle loop that respects `prefers-reduced-motion` |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                  | Chosen by the seed: the avatar's main hue                              |
| `tone`    | `pale`, `mid`, `deep`                                                                                                                      | Chosen by the seed: a pale, mid or deep background                     |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                            | `vivid`: the style's own colours                                       |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                     | `circle`. `none` removes the tile                                      |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Socks page](https://opaline.inlaylab.dev/styles/socks/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=socks).
