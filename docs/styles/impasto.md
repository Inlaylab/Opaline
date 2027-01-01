# Impasto

Tiny paintings in paint so thick that every stroke casts a shadow. No faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { impasto } from '@inlaylab/opaline/impasto'

createAvatar(impasto, { seed: 'ada@inlay.dev', texture: 'swirl', scheme: 'dusk' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={impasto}`), and as attributes on `<opaline-avatar look="impasto">`.

## Options

| Option    | Values                                                                                                                                                         | When unset                                         |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `subject` | `sunflower`, `poppy`, `lemon`, `sea`, `hills`, `moon`, `tulips`, `bird`, `cat`, `boat`, `tomato`, `cake`, `sunrise`, `forest`, `bear`, `fish`, `daisy`, `pear` | Chosen by the seed                                 |
| `scheme`  | `own`, `mate`, `dusk`, `meadow`, `blush`, `ocean`, `linen`                                                                                                     | Chosen by the seed                                 |
| `texture` | `level`, `sweep`, `swirl`, `weave`, `rain`                                                                                                                     | Chosen by the seed                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                      | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                                                                                          | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                         | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Impasto page](https://opaline.inlaylab.dev/styles/impasto/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=impasto).
