# Postage

One big stamp, torn off the sheet and on its way. No faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { postage } from '@inlaylab/opaline/postage'

createAvatar(postage, { seed: 'ada@inlay.dev', mark: 'ring', card: 'arch' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={postage}`), and as attributes on `<opaline-avatar look="postage">`.

## Options

| Option    | Values                                                                                                                                                                                | When unset                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `subject` | `whale`, `cat`, `bird`, `moon`, `mountain`, `pear`, `snail`, `boat`, `flower`, `mushroom`, `teacup`, `fish`, `cactus`, `bear`, `sun`, `balloon`, `butterfly`, `fox`, `cloud`, `acorn` | Chosen by the seed                                 |
| `mark`    | `ring`, `waves`, `none`, `heart`, `date`, `air`                                                                                                                                       | Chosen by the seed                                 |
| `scheme`  | `own`, `mate`, `sky`, `sand`, `rose`, `forest`, `night`, `plum`, `lemon`, `teal`                                                                                                      | Chosen by the seed                                 |
| `card`    | `frame`, `band`, `corner`, `arch`, `oval`                                                                                                                                             | Chosen by the seed                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                             | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                                                                                                                 | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                       | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                                                | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Postage page](https://opaline.inlaylab.dev/styles/postage/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=postage).
