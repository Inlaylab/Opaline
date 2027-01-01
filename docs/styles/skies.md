# Skies

A shape that holds a whole sky, in flat bands of light over a strip of land.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { skies } from '@inlaylab/opaline/skies'

createAvatar(skies, { seed: 'ada@inlay.dev', terrain: 'pines', scheme: 'aurora' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={skies}`), and as attributes on `<opaline-avatar look="skies">`.

## Options

| Option    | Values                                                                                               | When unset                                                        |
| --------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `form`    | `orb`, `squircle`, `drop`, `egg`, `arch`, `cloud`, `gem`, `petal`, `heart`, `pebble`, `wave`, `hill` | Chosen by the seed. The outline                                   |
| `scheme`  | `own`, `sunrise`, `noon`, `sunset`, `dusk`, `night`, `aurora`                                        | Chosen by the seed. The time of day; `own` takes the avatar's hue |
| `pattern` | `dawn`, `tide`, `ripple`, `slant`                                                                    | Chosen by the seed. How the bands of light run                    |
| `terrain` | `hills`, `sea`, `pines`, `peaks`, `dunes`, `clouds`, `town`, `meadow`                                | Chosen by the seed                                                |
| `extra`   | `sun`, `moon`, `stars`, `birds`, `kite`, `none`                                                      | Chosen by the seed. What is in the sky                            |
| `eyes`    | `glow`, `rise`, `set`, `wink`, `wide`, `side`, `spark`, `rings`                                      | Chosen by the seed                                                |
| `mouth`   | `none`, `curve`, `dawn`, `dot`, `wave`, `side`                                                       | Chosen by the seed                                                |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`            | Chosen by the seed: the avatar's main hue                         |
| `tone`    | `pale`, `mid`, `deep`                                                                                | Chosen by the seed: a pale, mid or deep background                |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                      | `vivid`: the style's own colours                                  |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                               | `circle`. `none` removes the tile                                 |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Skies page](https://opaline.inlaylab.dev/styles/skies/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=skies).
