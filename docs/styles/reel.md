# Reel

A black-ink cartoon face with no head drawn, in a film-iris ring or on a bold tile.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { reel } from '@inlaylab/opaline/reel'

createAvatar(reel, { seed: user.id })
createAvatar(reel, { seed: user.id, eyes: 'tall' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={reel}`), and as attributes on `<opaline-avatar look="reel">`.

## Options

| Option     | Values                                                                                 | When unset                        |
| ---------- | -------------------------------------------------------------------------------------- | --------------------------------- |
| `eyes`     | `pie`, `tall`, `lashes`, `happy`, `side`, `sleepy`, `shades`, `spiral`, `wink`         | Chosen by the seed                |
| `mouth`    | `grin`, `smile`, `open`, `toothy`, `o`, `smirk`, `tongue`, `buck`, `kiss`, `raspberry` | Chosen by the seed                |
| `backdrop` | `iris`, `cream`, `mustard`, `tomato`, `pink`, `sky`                                    | Chosen by the seed                |
| `brows`    | `none`, `arch`, `high`                                                                 | Chosen by the seed                |
| `nose`     | `none`, `button`, `bean`                                                               | Chosen by the seed                |
| `extra`    | `none`, `cheeks`, `freckles`, `moustache`                                              | Chosen by the seed                |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`        | `vivid`: the style's own colours  |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                 | `circle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Reel page](https://opaline.inlaylab.dev/styles/reel/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=reel).
