# Blueprint

Shapes and everyday objects drawn as technical plans, bold white line on a blue grid. No faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { blueprint } from '@inlaylab/opaline/blueprint'

createAvatar(blueprint, { seed: user.id })
createAvatar(blueprint, { seed: user.id, object: 'cube' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={blueprint}`), and as attributes on `<opaline-avatar look="blueprint">`.

## Options

| Option     | Values                                                                                                                                                                                                                                                                                                              | When unset                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `object`   | `gear`, `cube`, `compass`, `spiral`, `rocket`, `orbit`, `prism`, `bolt`, `bulb`, `circuit`, `plane`, `sine`, `arch`, `helix`, `bicycle`, `camera`, `sailboat`, `lighthouse`, `violin`, `teapot`, `chair`, `headphones`, `watch`, `microscope`, `glider`, `bridge`, `windmill`, `telescope`, `typewriter`, `balloon` | Chosen by the seed                                |
| `backdrop` | `blue`, `navy`, `teal`, `graphite`, `cyan`, `indigo`, `paper`, `sepia`                                                                                                                                                                                                                                              | Chosen by the seed. `paper` is blue line on white |
| `palette`  | `vivid`, `gray`, `bold`, `inverted`                                                                                                                                                                                                                                                                                 | `vivid`: the style's own colours                  |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                                                                                              | `squircle`. `none` removes the tile               |

`palette` recolours the finished drawing. Presets: `vivid`, `gray`, `bold`, `inverted`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Blueprint page](https://opaline.inlaylab.dev/styles/blueprint/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=blueprint).
