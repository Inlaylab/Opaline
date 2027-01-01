# Blueprint

Machines from the near future, worked out in 3D and drawn from any angle. No faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { blueprint } from '@inlaylab/opaline/blueprint'

createAvatar(blueprint, { seed: 'ada@inlay.dev', view: 'quarter', finish: 'exploded' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={blueprint}`), and as attributes on `<opaline-avatar look="blueprint">`.

## Options

| Option     | Values                                                                                                                                                                                                                                                                                    | When unset                                         |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `object`   | `turbine`, `thruster`, `capsule`, `lander`, `probe`, `walker`, `drone`, `hoverbike`, `maglev`, `ringship`, `tokamak`, `gyroscope`, `collider`, `dish`, `mirror`, `submersible`, `arm`, `tesla`, `quantum`, `fuelcell`, `lens`, `planetary`, `solarsail`, `borer`, `airship`, `shuttlepod` | Chosen by the seed                                 |
| `view`     | `quarter`, `high`, `low`, `level`, `tilt`, `dive`                                                                                                                                                                                                                                         | Chosen by the seed. Where you look from            |
| `finish`   | `solid`, `split`, `exploded`, `xray`, `turning`                                                                                                                                                                                                                                           | Chosen by the seed                                 |
| `scheme`   | `duo`, `trio`, `copper`, `signal`, `mono`                                                                                                                                                                                                                                                 | Chosen by the seed                                 |
| `backdrop` | `grid`, `dots`, `iso`, `rings`, `plain`, `fold`                                                                                                                                                                                                                                           | Chosen by the seed                                 |
| `extra`    | `none`, `axis`, `size`, `callout`                                                                                                                                                                                                                                                         | Chosen by the seed                                 |
| `color`    | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                                                                                                                                 | Chosen by the seed: the avatar's main hue          |
| `tone`     | `pale`, `mid`, `deep`                                                                                                                                                                                                                                                                     | Chosen by the seed: a pale, mid or deep background |
| `palette`  | `vivid`, `gray`, `muted`, `bold`                                                                                                                                                                                                                                                          | `vivid`: the style's own colours                   |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                                                                    | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `gray`, `muted`, `bold`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Blueprint page](https://opaline.inlaylab.dev/styles/blueprint/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=blueprint).
