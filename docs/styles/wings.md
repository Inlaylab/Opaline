# Wings

Butterflies, moths, beetles, ladybirds and dragonflies pinned on a collector's card.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { wings } from '@inlaylab/opaline/wings'

createAvatar(wings, { seed: 'ada@inlay.dev', insect: 'butterfly', wing: 'hooked', card: 'leaves' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={wings}`), and as attributes on `<opaline-avatar look="wings">`.

## Options

| Option    | Values                                                                                             | When unset                                                                                                                |
| --------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `insect`  | `butterfly`, `moth`, `beetle`, `stag`, `longhorn`, `ladybird`, `dragonfly`                         | Chosen by the seed; a butterfly when `wing` or `hind` is set                                                              |
| `wing`    | `broad`, `pointed`, `round`, `long`, `hooked`                                                      | Chosen by the seed for butterflies. Set, it shapes every insect: moth and dragonfly wings, or a beetle's wing case        |
| `hind`    | `round`, `tailed`, `scalloped`, `fan`                                                              | Chosen by the seed for butterflies. Set, moths and dragonflies take it, and beetles and ladybirds open their flight wings |
| `pattern` | `veins`, `bands`, `eyes`, `dots`, `tiger`, `windows`, `splash`                                     | Chosen by the seed                                                                                                        |
| `card`    | `plain`, `leaves`, `grid`, `sun`                                                                   | Chosen by the seed                                                                                                        |
| `scheme`  | `monarch`, `morpho`, `rose`, `moss`, `plum`, `gilt`, `dusk`, `brick`                               | Chosen by the seed for the card; the insect wears the seed's own colour                                                   |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo` | `vivid`: the style's own colours                                                                                          |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                             | `circle`. `none` removes the card                                                                                         |

`scheme` set fixes both the card and the insect's colours. `palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Wings page](https://opaline.inlaylab.dev/styles/wings/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=wings).
