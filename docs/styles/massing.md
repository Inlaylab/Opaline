# Massing

Bold buildings as an architect's model, in any light and from any angle. No faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { massing } from '@inlaylab/opaline/massing'

createAvatar(massing, { seed: 'ada@inlay.dev', view: 'drone', material: 'brass', setting: 'dusk' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={massing}`), and as attributes on `<opaline-avatar look="massing">`.

## Options

| Option     | Values                                                                                                                                                                                                 | When unset                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| `form`     | `twist`, `shells`, `diagrid`, `geodesic`, `lotus`, `arena`, `ramp`, `canopy`, `tents`, `lattice`, `shard`, `ring`, `swell`, `pleats`, `vaults`, `terraces`, `hive`, `ribbon`, `sail`, `pods`, `blades` | Chosen by the seed                                 |
| `view`     | `street`, `drone`, `corner`, `bird`, `lean`, `looming`                                                                                                                                                 | Chosen by the seed. Where you look from            |
| `material` | `plaster`, `glass`, `clay`, `candy`, `brass`, `mint`, `ink`, `coral`                                                                                                                                   | Chosen by the seed                                 |
| `setting`  | `day`, `dawn`, `dusk`, `night`                                                                                                                                                                         | Chosen by the seed                                 |
| `variant`  | `shadow`, `mirror`, `plan`, `mist`, `echo`                                                                                                                                                             | Chosen by the seed. What lies beside the building  |
| `backdrop` | `sun`, `bands`, `rays`, `clouds`, `plain`                                                                                                                                                              | Chosen by the seed                                 |
| `color`    | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                                              | Chosen by the seed: the avatar's main hue          |
| `tone`     | `pale`, `mid`, `deep`                                                                                                                                                                                  | Chosen by the seed: a pale, mid or deep background |
| `palette`  | `vivid`, `gray`, `muted`, `bold`                                                                                                                                                                       | `vivid`: the style's own colours                   |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                                                 | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `gray`, `muted`, `bold`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Massing page](https://opaline.inlaylab.dev/styles/massing/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=massing).
