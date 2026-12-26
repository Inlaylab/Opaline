# Pals

Storybook animals in knitted jumpers, dungarees and raincoats, in front of painted woodland, meadow and pond scenes, with a small prop in the grass.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { pals } from '@inlaylab/opaline/pals'

createAvatar(pals, { seed: user.id })
createAvatar(pals, { seed: user.id, animal: 'hippo' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={pals}`), and as attributes on `<opaline-avatar look="pals">`.

## Options

| Option    | Values                                                                                                                                                                                  | When unset                                            |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `animal`  | `lion`, `hippo`, `hedgehog`, `deer`, `skunk`, `owl`, `meerkat`, `bear`, `fox`, `bunny`, `panda`, `raccoon`, `koala`, `cat`, `badger`, `otter`, `red panda`, `mole`, `goose`, `squirrel` | Chosen by the seed; the last six three times as often |
| `eyes`    | `round`, `happy`, `shine`, `wink`, `sleepy`                                                                                                                                             | Chosen by the seed                                    |
| `mouth`   | `smile`, `open`, `grin`, `o`                                                                                                                                                            | Chosen by the seed                                    |
| `outfit`  | `jumper`, `dungarees`, `raincoat`                                                                                                                                                       | Chosen by the seed                                    |
| `setting` | `woodland`, `meadow`, `pond`                                                                                                                                                            | Chosen by the seed                                    |
| `prop`    | `mushroom`, `tulip`, `acorn`, `none`                                                                                                                                                    | Chosen by the seed                                    |
| `finish`  | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                                        | `flat`                                                |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                         | `vivid`: the style's own colours                      |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                                                  | `circle`. `none` removes the tile and the scene       |

The owl and the goose have beaks: they show only `open` and `o` as a small gap, and their other mouths draw nothing.

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Pals page](https://opaline.inlaylab.dev/styles/pals/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=pals).
