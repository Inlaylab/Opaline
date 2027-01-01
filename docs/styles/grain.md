# Grain

Figures whittled from one block of wood, painted once, with the grain left showing.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { grain } from '@inlaylab/opaline/grain'

createAvatar(grain, { seed: 'ada@inlay.dev', scheme: 'walnut', texture: 'rings' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={grain}`), and as attributes on `<opaline-avatar look="grain">`.

## Options

| Option    | Values                                                                                                             | When unset                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| `body`    | `peg`, `bear`, `bird`, `cat`, `fox`, `owl`, `whale`, `tree`, `robot`, `bunny`, `block`, `top`, `mushroom`, `house` | Chosen by the seed                                 |
| `scheme`  | `oak`, `maple`, `walnut`, `cherry`, `ash`, `teal`, `ebony`                                                         | Chosen by the seed. The wood                       |
| `texture` | `long`, `rings`, `knots`, `flame`, `ply`                                                                           | Chosen by the seed                                 |
| `eyes`    | `knot`, `peg`, `carved`, `asleep`, `happy`, `wink`, `side`, `inlay`, `screw`                                       | Chosen by the seed                                 |
| `mouth`   | `groove`, `notch`, `smile`, `chip`, `dot`, `smirk`, `grin`, `wave`, `slot`, `none`                                 | Chosen by the seed                                 |
| `pattern` | `bare`, `dip`, `band`, `dots`, `muffler`, `half`                                                                   | Chosen by the seed. Where the paint goes           |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                          | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                                              | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                    | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                             | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Grain page](https://opaline.inlaylab.dev/styles/grain/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=grain).
