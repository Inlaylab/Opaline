# Rovers

Whole robots on legs, one wheel or two, tracks, a hover jet or spider legs.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { rovers } from '@inlaylab/opaline/rovers'

createAvatar(rovers, { seed: user.id })
createAvatar(rovers, { seed: user.id, head: 'dome' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={rovers}`), and as attributes on `<opaline-avatar look="rovers">`.

## Options

| Option     | Values                                                                          | When unset                                                                                |
| ---------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `head`     | `box`, `dome`, `round`, `wide`, `cyclops`                                       | Chosen by the seed                                                                        |
| `body`     | `box`, `barrel`, `egg`, `trapeze`                                               | Chosen by the seed                                                                        |
| `limbs`    | `claws`, `raised`, `stubs`                                                      | Chosen by the seed                                                                        |
| `move`     | `legs`, `wheel`, `tracks`, `hover`, `spider`, `wheels`                          | Chosen by the seed                                                                        |
| `top`      | `none`, `antenna`, `twin`, `ears`                                               | Chosen by the seed                                                                        |
| `eyes`     | `visor`, `round`, `happy`, `wink`, `sleepy`, `wide`                             | Chosen by the seed                                                                        |
| `mouth`    | `grille`, `smile`, `flat`, `o`, `smirk`                                         | Chosen by the seed                                                                        |
| `backdrop` | `soft`, `white`, `deep`                                                         | Chosen by the seed. `deep` is a mid tone with a pale floor, so wheels and feet still read |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth` | `vivid`: the style's own colours                                                          |
| `shape`    | `circle`, `squircle`, `square`, `none`                                          | `circle`. `none` removes the tile                                                         |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Rovers page](https://opaline.inlaylab.dev/styles/rovers/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=rovers).
