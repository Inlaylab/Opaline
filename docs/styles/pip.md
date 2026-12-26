# Pip

Bold geometric shapes with crisp corners and two pill eyes. Reads well at 24px.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { pip } from '@inlaylab/opaline/pip'

createAvatar(pip, { seed: 'ada@inlay.dev', form: 'heart', finish: 'gloss' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={pip}`), and as attributes on `<opaline-avatar look="pip">`.

## Options

| Option     | Values                                                                                                                                            | When unset                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `form`     | `circle`, `squircle`, `triangle`, `hexagon`, `diamond`, `pill`, `dome`, `heart`, `drop`, `star`, `shield`, `octagon`, `ghost`, `pentagon`, `bean` | Chosen by the seed                                  |
| `finish`   | `flat`, `soft`, `gloss`, `gummy`                                                                                                                  | `flat`                                              |
| `color`    | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                         | Chosen by the seed. The palette keeps its lightness |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                   | `vivid`                                             |
| `shape`    | `circle`, `squircle`, `square`                                                                                                                    | No tile. A shape adds a soft tinted tile            |
| `face`     | `true`, `false`                                                                                                                                   | `true`                                              |
| `backdrop` | `none`, `tint`                                                                                                                                    | `none`                                              |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Pip has pill eyes instead of expressions.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Pip page](https://opaline.inlaylab.dev/styles/pip/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=pip).
