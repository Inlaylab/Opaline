# Rovers

Little rovers that look through camera lenses, on wheels, tracks, legs, a ball, a spring or a jet.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { rovers } from '@inlaylab/opaline/rovers'

createAvatar(rovers, { seed: 'ada@inlay.dev', move: 'jet', limbs: 'wave' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={rovers}`), and as attributes on `<opaline-avatar look="rovers">`.

## Options

| Option    | Values                                                                                    | When unset                                         |
| --------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `eyes`    | `one`, `two`, `three`, `scope`, `wink`, `sleepy`, `wide`                                  | Chosen by the seed                                 |
| `head`    | `pod`, `wide`, `can`, `lens`, `box`, `dome`, `egg`, `drum`                                | Chosen by the seed                                 |
| `body`    | `lamp`, `lights`, `heart`, `dial`, `vent`                                                 | Chosen by the seed                                 |
| `move`    | `wheels`, `tracks`, `jet`, `legs`, `ball`, `spring`                                       | Chosen by the seed. How it gets around             |
| `limbs`   | `up`, `claws`, `down`, `wave`                                                             | Chosen by the seed. What the arms do               |
| `antenna` | `rod`, `twin`, `dish`, `none`                                                             | Chosen by the seed                                 |
| `scheme`  | `own`, `mate`, `light`, `deep`                                                            | Chosen by the seed                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink` | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                     | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`           | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                    | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Rovers page](https://opaline.inlaylab.dev/styles/rovers/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=rovers).
