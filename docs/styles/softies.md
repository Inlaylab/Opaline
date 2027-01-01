# Softies

Toys sewn by hand from two different cloths, with every seam showing.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { softies } from '@inlaylab/opaline/softies'

createAvatar(softies, { seed: 'ada@inlay.dev', animal: 'koala', pattern: 'halves', eyes: 'bead' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={softies}`), and as attributes on `<opaline-avatar look="softies">`.

## Options

| Option      | Values                                                                                                                        | When unset                                         |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `animal`    | `bear`, `bunny`, `cat`, `dog`, `elephant`, `lamb`, `dragon`, `duck`, `mouse`, `monster`, `fox`, `koala`, `pig`                | Chosen by the seed                                 |
| `pattern`   | `halves`, `whole`, `quarters`, `brow`, `mask`                                                                                 | Chosen by the seed. Where the second cloth goes    |
| `eyes`      | `bead`, `felt`, `sleepy`, `happy`, `wink`, `heart`, `daisy`, `odd`                                                            | Chosen by the seed                                 |
| `mouth`     | `smile`, `whisker`, `tongue`, `dot`, `wobble`, `grin`                                                                         | Chosen by the seed                                 |
| `material`  | `felt`, `fleece`, `corduroy`, `gingham`, `dots`                                                                               | Chosen by the seed. The weave of the first cloth   |
| `accessory` | `none`, `beret`, `beanie`, `bow`, `flower`, `cherry`, `crown`, `headphones`, `party`, `sprout`, `glasses`, `muffler`, `heart` | Chosen by the seed, mostly `none`                  |
| `scheme`    | `own`, `oat`, `mate`, `cocoa`, `berry`                                                                                        | Chosen by the seed. The colour of the toy          |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                     | Chosen by the seed: the avatar's main hue          |
| `tone`      | `pale`, `mid`, `deep`                                                                                                         | Chosen by the seed: a pale, mid or deep background |
| `palette`   | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                               | `vivid`: the style's own colours                   |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                        | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Softies page](https://opaline.inlaylab.dev/styles/softies/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=softies).
