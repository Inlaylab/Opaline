# Snacks

Food characters cut out as die-cut stickers, each with a big friendly face.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { snacks } from '@inlaylab/opaline/snacks'

createAvatar(snacks, { seed: user.id })
createAvatar(snacks, { seed: user.id, object: 'donut' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={snacks}`), and as attributes on `<opaline-avatar look="snacks">`.

## Options

| Option     | Values                                                                                                                                                                                                                            | When unset                          |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `object`   | `burger`, `donut`, `taco`, `maki`, `pizza`, `icecream`, `avocado`, `coffee`, `boba`, `dumpling`, `cupcake`, `onigiri`, `fries`, `pancakes`, `cookie`, `watermelon`, `ramen`, `strawberry`, `egg`, `macaron`, `popsicle`, `cheese` | Chosen by the seed                  |
| `eyes`     | `round`, `shine`, `happy`, `wink`, `sleepy`                                                                                                                                                                                       | Chosen by the seed                  |
| `mouth`    | `smile`, `open`, `grin`, `smirk`, `tongue`, `flat`                                                                                                                                                                                | Chosen by the seed                  |
| `backdrop` | `pastel`, `bright`, `cream`                                                                                                                                                                                                       | Chosen by the seed                  |
| `finish`   | `flat`, `soft`, `gloss`                                                                                                                                                                                                           | Chosen by the seed                  |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                   | `vivid`: the style's own colours    |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                            | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Snacks page](https://opaline.inlaylab.dev/styles/snacks/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=snacks).
