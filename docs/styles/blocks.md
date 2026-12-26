# Blocks

A block shape grown on a 4×4 grid, with two googly eyes seated inside it.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { blocks } from '@inlaylab/opaline/blocks'

createAvatar(blocks, { seed: user.id })
createAvatar(blocks, { seed: user.id, eyes: 'wide' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={blocks}`), and as attributes on `<opaline-avatar look="blocks">`.

## Options

| Option     | Values                                                                          | When unset                          |
| ---------- | ------------------------------------------------------------------------------- | ----------------------------------- |
| `eyes`     | `look`, `wide`, `sleepy`, `half`, `side`                                        | Chosen by the seed                  |
| `backdrop` | `paper`, `tint`, `dark`                                                         | Chosen by the seed                  |
| `color`    | `violet`, `pink`, `orange`, `blue`, `lime`, `green`, `coral`, `sky`             | Chosen by the seed                  |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth` | `vivid`: the style's own colours    |
| `shape`    | `circle`, `squircle`, `square`, `none`                                          | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Blocks page](https://opaline.inlaylab.dev/styles/blocks/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=blocks).
