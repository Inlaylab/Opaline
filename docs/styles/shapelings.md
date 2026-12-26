# Shapelings

Geometric characters on stick legs with round mitten hands. They wave, cheer or stand with hands on hips.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { shapelings } from '@inlaylab/opaline/shapelings'

createAvatar(shapelings, { seed: user.id })
createAvatar(shapelings, { seed: user.id, body: 'triangle' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={shapelings}`), and as attributes on `<opaline-avatar look="shapelings">`.

## Options

| Option    | Values                                                                                         | When unset                          |
| --------- | ---------------------------------------------------------------------------------------------- | ----------------------------------- |
| `body`    | `square`, `triangle`, `arch`, `circle`, `sun`, `hexagon`, `flower`, `cloud`, `drop`, `diamond` | Chosen by the seed                  |
| `limbs`   | `wave`, `up`, `down`, `hips`                                                                   | Chosen by the seed                  |
| `eyes`    | `dots`, `big`, `happy`, `sleepy`, `side`, `wink`                                               | Chosen by the seed                  |
| `mouth`   | `none`, `smile`, `grin`, `o`                                                                   | Chosen by the seed                  |
| `texture` | `plain`, `scribble`, `dots`, `grid`                                                            | Chosen by the seed                  |
| `scheme`  | `sorbet`, `night`, `paper`, `candy`                                                            | Chosen by the seed                  |
| `finish`  | `flat`, `soft`, `gloss`, `gummy`                                                               | `flat`                              |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                | `vivid`: the style's own colours    |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                         | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Shapelings page](https://opaline.inlaylab.dev/styles/shapelings/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=shapelings).
