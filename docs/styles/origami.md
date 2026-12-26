# Origami

Whole animals folded from printed paper, each with its own outline: crisp creases, light from the top left, and the plain reverse of the paper showing where it turns over.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { origami } from '@inlaylab/opaline/origami'

createAvatar(origami, { seed: user.id })
createAvatar(origami, { seed: user.id, animal: 'bunny' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={origami}`), and as attributes on `<opaline-avatar look="origami">`.

## Options

| Option    | Values                                                                                                                                                                                                                                                     | When unset                                                                                                    |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `animal`  | `fox`, `bunny`, `cat`, `bear`, `panda`, `owl`, `penguin`, `frog`, `mouse`, `koala`, `dog`, `lion`, `tiger`, `leopard`, `elephant`, `wolf`, `snake`, `rhino`, `giraffe`, `zebra`, `monkey`, `deer`, `crane`, `whale`, `turtle`, `swan`, `butterfly`, `fish` | Chosen by the seed; crane, whale, fox, deer, bunny, elephant, turtle, swan, butterfly and fish twice as often |
| `mouth`   | `happy`, `smile`, `o`, `smirk`, `calm`                                                                                                                                                                                                                     | Chosen by the seed                                                                                            |
| `eyes`    | `dot`, `arc`, `wink`                                                                                                                                                                                                                                       | Chosen by the seed                                                                                            |
| `scheme`  | `natural`, `bright`                                                                                                                                                                                                                                        | Chosen by the seed                                                                                            |
| `pattern` | `dots`, `stripes`, `checks`, `waves`, `plain`                                                                                                                                                                                                              | Chosen by the seed                                                                                            |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                                            | `vivid`: the style's own colours                                                                              |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                                     | `squircle`. `none` removes the tile                                                                           |

`bright` folds every animal from the seed's own colour.

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Origami page](https://opaline.inlaylab.dev/styles/origami/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=origami).
