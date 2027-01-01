# Morph

Fourteen soft, flat shapes with big glossy eyes and two-colour patterns.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { morph } from '@inlaylab/opaline/morph'

createAvatar(morph, { seed: 'ada@inlay.dev', body: 'ghost', color: 'teal' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={morph}`), and as attributes on `<opaline-avatar look="morph">`.

## Options

| Option    | Values                                                                                                                 | When unset                                         |
| --------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `body`    | `blob`, `flower`, `squircle`, `arch`, `drop`, `cloud`, `pebble`, `gem`, `bean`, `ghost`, `egg`, `clover`, `sun`, `bun` | Chosen by the seed                                 |
| `eyes`    | `open`, `happy`, `wink`, `sleepy`, `left`, `right`, `up`, `wide`, `half`                                               | Chosen by the seed                                 |
| `mouth`   | `smile`, `small`, `gasp`, `flat`, `side`, `grin`, `tongue`, `cat`                                                      | Chosen by the seed                                 |
| `pattern` | `plain`, `half`, `spots`, `band`, `cap`, `stripes`                                                                     | Chosen by the seed                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                              | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                                                  | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                        | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                 | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Morph page](https://opaline.inlaylab.dev/styles/morph/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=morph).
