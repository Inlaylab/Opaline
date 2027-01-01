# Automata

Robots whose faces are lit screens, with a `state` for AI agents: thinking, working, done, alert or offline.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { automata } from '@inlaylab/opaline/automata'

createAvatar(automata, {
  seed: 'ada@inlay.dev',
  state: 'working',
  eyes: 'hearts',
  antenna: 'sprout',
})
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={automata}`), and as attributes on `<opaline-avatar look="automata">`.

## Options

| Option    | Values                                                                                                            | When unset                                                             |
| --------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `head`    | `dome`, `box`, `tv`, `capsule`, `hex`, `bean`, `round`, `bell`, `catear`, `wedge`, `cloud`, `drum`                | Chosen by the seed                                                     |
| `eyes`    | `blocks`, `bars`, `rings`, `arcs`, `visor`, `plus`, `dots`, `hearts`, `wink`, `lines`, `carets`, `pixels`, `scan` | Chosen by the seed                                                     |
| `mouth`   | `bars`, `wave`, `smile`, `none`, `grid`, `open`, `line`, `zigzag`, `cat`                                          | Chosen by the seed                                                     |
| `antenna` | `rod`, `twin`, `cap`, `dish`, `sprout`, `fin`, `coil`, `none`                                                     | Chosen by the seed                                                     |
| `ears`    | `block`, `round`, `bolt`, `headset`, `none`                                                                       | Chosen by the seed                                                     |
| `scheme`  | `light`, `dark`, `own`, `mate`                                                                                    | Chosen by the seed. The colour of the shell                            |
| `state`   | `idle`, `thinking`, `working`, `done`, `alert`, `offline`                                                         | `idle`. Changes only the colour of the face and lamp                   |
| `motion`  | `none`, `idle`                                                                                                    | `none`. `idle` is a gentle loop that respects `prefers-reduced-motion` |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                         | Chosen by the seed: the avatar's main hue                              |
| `tone`    | `pale`, `mid`, `deep`                                                                                             | Chosen by the seed: a pale, mid or deep background                     |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                   | `vivid`: the style's own colours                                       |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                            | `circle`. `none` removes the tile                                      |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Automata page](https://opaline.inlaylab.dev/styles/automata/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=automata).
