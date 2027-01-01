# Sleeves

Record covers in twelve geometric designs, with the vinyl sliding out.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { sleeves } from '@inlaylab/opaline/sleeves'

createAvatar(sleeves, { seed: 'ada@inlay.dev', art: 'moon', vinyl: 'split' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={sleeves}`), and as attributes on `<opaline-avatar look="sleeves">`.

## Options

| Option    | Values                                                                                                     | When unset                                                         |
| --------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| `art`     | `arches`, `circle`, `ramp`, `waves`, `rays`, `grid`, `stripes`, `moon`, `petals`, `steps`, `dots`, `peaks` | Chosen by the seed                                                 |
| `vinyl`   | `black`, `own`, `mate`, `cream`, `split`                                                                   | Chosen by the seed                                                 |
| `view`    | `out`, `tucked`                                                                                            | Chosen by the seed, mostly `tucked`. How far the record slides out |
| `scheme`  | `own`, `pale`, `deep`, `mate`                                                                              | Chosen by the seed                                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                  | Chosen by the seed: the avatar's main hue                          |
| `tone`    | `pale`, `mid`, `deep`                                                                                      | Chosen by the seed: a pale, mid or deep background                 |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`         | `vivid`: the style's own colours                                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                     | `circle`. `none` removes the tile                                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Sleeves page](https://opaline.inlaylab.dev/styles/sleeves/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=sleeves).
