# Cosmos

Glowing pastel space objects. On a tile they sit on a night sky.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { cosmos } from '@inlaylab/opaline/cosmos'

createAvatar(cosmos, { seed: 'ada@inlay.dev', object: 'rocket', tone: 1, shape: 'squircle' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={cosmos}`), and as attributes on `<opaline-avatar look="cosmos">`.

## Options

| Option   | Values                                                                                                                                                  | When unset                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `object` | `sun`, `galaxy`, `black hole`, `nebula`, `comet`, `moon`, `crescent`, `star`, `quasar`, `pulsar`, `ufo`, `rocket`, `asteroid`, `supernova`, `satellite` | Chosen by the seed                     |
| `tone`   | A number: one of the object's colour themes                                                                                                             | Chosen by the seed                     |
| `shape`  | `circle`, `squircle`, `square`                                                                                                                          | No tile. A shape adds a night-sky tile |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Cosmos objects keep their own colours; the face never recolours.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Cosmos page](https://inlaylab.github.io/Opaline/styles/cosmos/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=cosmos).
