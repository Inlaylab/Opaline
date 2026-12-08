# Faces

A human face that fills the whole tile, with eyes, brows, a moustache, freckles and a fringe to choose from.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { faces } from '@inlaylab/opaline/faces'

createAvatar(faces, { seed: 'ada@inlay.dev', eyes: 'wink', moustache: 'brush', hair: 'curls' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={faces}`), and as attributes on `<opaline-avatar look="faces">`.

## Options

| Option      | Values                                                                                                               | When unset                                           |
| ----------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `eyes`      | `dot`, `oval`, `round`, `sleepy`, `wink`, `arc`, `star`, `heart`, `side`, `wide`, `half`, `closed`                   | Chosen by the seed                                   |
| `brows`     | `arch`, `flat`, `high`, `raised`, `thick`, `none`                                                                    | Chosen by the seed                                   |
| `mouth`     | `smile`, `soft`, `grin`, `laugh`, `bigd`, `o`, `smirk`, `tongue`, `flat`, `wavy`, `cat`, `bite`, `whistle`, `toothy` | Chosen by the seed                                   |
| `moustache` | `pencil`, `chevron`, `handlebar`, `brush`, `none`                                                                    | Chosen by the seed, mostly `none`                    |
| `extra`     | `freckles`, `blush`, `glasses`, `mole`, `dimples`, `none`                                                            | Chosen by the seed, often `none`                     |
| `hair`      | `fringe`, `side`, `spiky`, `wave`, `part`, `curls`, `bangs`, `buzz`, `none`                                          | Chosen by the seed                                   |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                               | `squircle`. `none` keeps the face and drops the clip |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Skin tone depends only on the seed, and every moustache is darker than the skin.

Faces takes its colours from skin and hair and ignores `palette`.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Faces page](https://inlaylab.github.io/Opaline/styles/faces/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=faces).
