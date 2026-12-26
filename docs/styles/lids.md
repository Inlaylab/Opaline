# Lids

A round-headed character with big, heavy-lidded eyes, in ten candy colours. Each face comes only on the tiles chosen to suit it.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { lids } from '@inlaylab/opaline/lids'

createAvatar(lids, { seed: user.id })
createAvatar(lids, { seed: user.id, color: 'mint' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={lids}`), and as attributes on `<opaline-avatar look="lids">`.

## Options

| Option    | Values                                                                                                     | When unset                        |
| --------- | ---------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `color`   | `pink`, `mint`, `butter`, `sky`, `lilac`, `peach`, `green`, `coral`, `aqua`, `periwinkle`                  | Chosen by the seed                |
| `eyes`    | `wide`, `half`, `side`, `smile`, `lashes`, `googly`, `hearts`, `stars`, `swirl`, `wink`, `squint`, `shine` | Chosen by the seed                |
| `mouth`   | `smile`, `small`, `o`, `smirk`, `tongue`, `teeth`, `wavy`, `cat`, `kiss`, `buck`, `raspberry`, `lick`      | Chosen by the seed                |
| `hair`    | `spiral`, `zigzag`, `loops`, `tuft`, `swoop`, `wave`, `none`                                               | Chosen by the seed                |
| `extra`   | `none`, `moustache`, `glasses`, `bandaid`, `sweat`, `monocle`                                              | Chosen by the seed                |
| `finish`  | `flat`, `soft`, `gloss`, `gummy`                                                                           | `flat`                            |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `gray`                    | `vivid`: the style's own colours  |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                     | `square`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `gray`.

A moustache is never seeded with grey hair or with `lashes`, `googly`, `hearts`, `stars` or `swirl` eyes; set `extra: 'moustache'` to have one anyway.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Lids page](https://opaline.inlaylab.dev/styles/lids/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=lids).
