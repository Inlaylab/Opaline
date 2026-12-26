# Peekers

Smooth, shy monsters that face you, lean in from one side or peek over a ledge.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { peekers } from '@inlaylab/opaline/peekers'

createAvatar(peekers, { seed: user.id })
createAvatar(peekers, { seed: user.id, body: 'tall' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={peekers}`), and as attributes on `<opaline-avatar look="peekers">`.

## Options

| Option    | Values                                                                                                                                    | When unset                                                                                          |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `body`    | `round`, `tall`, `blob`, `fuzzy`, `wide`                                                                                                  | Chosen by the seed                                                                                  |
| `top`     | `horns`, `antennae`, `cat`, `bear`, `unicorn`, `tuft`, `sprout`, `horn`, `leaf`, `fin`, `floppy`, `bunny`, `curl`, `flame`, `bow`, `none` | Chosen by the seed                                                                                  |
| `count`   | `2`, `1`, `3`                                                                                                                             | Chosen by the seed                                                                                  |
| `pattern` | `spots`, `belly`, `stripes`, `freckles`, `none`                                                                                           | Chosen by the seed                                                                                  |
| `eyes`    | `round`, `shine`, `happy`, `wink`, `sleepy`                                                                                               | Chosen by the seed                                                                                  |
| `mouth`   | `smile`, `open`, `grin`, `tooth`, `smirk`, `flat`                                                                                         | Chosen by the seed                                                                                  |
| `view`    | `front`, `side`, `ledge`                                                                                                                  | Chosen by the seed. `side` leans in from one edge; `ledge` shows only the eyes and top over a ledge |
| `finish`  | `flat`, `soft`, `gloss`, `gummy`                                                                                                          | `flat`                                                                                              |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                           | `vivid`: the style's own colours                                                                    |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                    | `circle`. `none` removes the tile                                                                   |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Peekers page](https://opaline.inlaylab.dev/styles/peekers/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=peekers).
