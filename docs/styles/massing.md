# Massing

Futuristic buildings as fine 3D models. Each one is worked out as floors, ribs or facets that turn, sway, swell or step with height, then drawn under one light on a plaza, on water or in a garden.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { massing } from '@inlaylab/opaline/massing'

createAvatar(massing, { seed: workspace.id })
createAvatar(massing, { seed: workspace.id, form: 'helix', backdrop: 'night' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={massing}`), and as attributes on `<opaline-avatar look="massing">`.

## Options

| Option     | Values                                                                                                         | When unset                          |
| ---------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `form`     | `twist`, `sway`, `bloom`, `vault`, `ring`, `twins`, `terraces`, `spire`, `helix`, `cantilever`, `dome`, `loop` | Chosen by the seed                  |
| `scheme`   | `pearl`, `champagne`, `graphite`, `copper`, `jade`, `aurora`                                                   | Chosen by the seed                  |
| `backdrop` | `dawn`, `day`, `dusk`, `night`                                                                                 | Chosen by the seed                  |
| `site`     | `plaza`, `water`, `garden`                                                                                     | Chosen by the seed                  |
| `palette`  | `vivid`, `gray`, `muted`, `bold`                                                                               | `vivid`: the style's own colours    |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                         | `squircle`. `none` removes the tile |

`scheme` sets the building's edge and glass colours, and `backdrop` sets the sky. `palette` recolours the finished drawing. Presets: `vivid`, `gray`, `muted`, `bold`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Massing page](https://opaline.inlaylab.dev/styles/massing/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=massing).
