# Grain

A wobbly shape with a face, stippled in coarse two-colour grain like a risograph print.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { grain } from '@inlaylab/opaline/grain'

createAvatar(grain, { seed: user.id })
createAvatar(grain, { seed: user.id, body: 'clover' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={grain}`), and as attributes on `<opaline-avatar look="grain">`.

## Options

| Option     | Values                                                                                                   | When unset                          |
| ---------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `body`     | `plus`, `clover`, `scallop`, `sun`, `flower`, `cloud`, `square`, `hex`, `wavy`, `stack`, `arch`, `ghost` | Chosen by the seed                  |
| `scheme`   | `violet`, `yellow`, `blue`, `pink`, `coral`, `mint`, `orange`                                            | Chosen by the seed                  |
| `eyes`     | `look`, `side`, `up`, `glance`, `lid`, `wink`, `spiral`, `squint`, `heart`                               | Chosen by the seed                  |
| `mouth`    | `smile`, `grin`, `o`, `flat`, `smirk`, `wavy`, `tongue`, `kiss`, `buck`, `raspberry`                     | Chosen by the seed                  |
| `texture`  | `soft`, `heavy`, `none`                                                                                  | `soft` or `heavy`, by the seed      |
| `backdrop` | `white`, `cream`, `tint`                                                                                 | Chosen by the seed                  |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                          | `vivid`: the style's own colours    |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                   | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Grain page](https://opaline.inlaylab.dev/styles/grain/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=grain).
