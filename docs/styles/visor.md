# Visor

A toy helmet bot: a colour-blocked head whose visor, dark, tinted, light or clear, shows a simple expression.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { visor } from '@inlaylab/opaline/visor'

createAvatar(visor, { seed: user.id })
createAvatar(visor, { seed: user.id, head: 'round' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={visor}`), and as attributes on `<opaline-avatar look="visor">`.

## Options

| Option    | Values                                                                                   | When unset                                                                                                                                                                 |
| --------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `head`    | `box`, `round`, `octa`, `tv`, `pod`, `helm`                                              | Chosen by the seed                                                                                                                                                         |
| `top`     | `ears`, `antennae`, `antenna`, `headphones`, `horns`, `crest`, `bolts`, `sprout`, `none` | Chosen by the seed                                                                                                                                                         |
| `eyes`    | `dots`, `arcs`, `squint`, `hearts`, `pills`, `wink`, `lines`, `uwu`                      | Chosen by the seed                                                                                                                                                         |
| `mouth`   | `smile`, `grille`, `o`, `grin`, `flat`, `smirk`                                          | Chosen by the seed                                                                                                                                                         |
| `scheme`  | `cyan`, `pink`, `lime`, `amber`, `white`                                                 | Chosen by the seed. The colour of the face, and of a `tinted` visor                                                                                                        |
| `body`    | `dome`, `box`, `pads`, `collar`, `puffy`                                                 | Chosen by the seed                                                                                                                                                         |
| `tone`    | `dark`, `tinted`, `light`, `clear`                                                       | Chosen by the seed                                                                                                                                                         |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`          | `vivid`: the style's own colours                                                                                                                                           |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                   | `squircle`. `none` removes the tile                                                                                                                                        |
| `motion`  | `none`, `idle`                                                                           | `none`: still. `idle` adds a slow blink and a gentle bob of the head. CSS inside the SVG, scoped to the instance, off under reduced motion. PNG and JPEG are a still frame |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Visor page](https://opaline.inlaylab.dev/styles/visor/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=visor).
