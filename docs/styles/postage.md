# Postage

Perforated stamps with a small picture, a face value and sometimes a postmark. On a tile they lie on an envelope.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { postage } from '@inlaylab/opaline/postage'

createAvatar(postage, { seed: 'ada@inlay.dev', subject: 'whale', mark: 'ring', value: '25' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={postage}`), and as attributes on `<opaline-avatar look="postage">`.

## Options

| Option    | Values                                                                                                                                                                         | When unset                                                             |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| `subject` | `hills`, `coast`, `pines`, `bird`, `fish`, `butterfly`, `lemon`, `tulip`, `balloon`, `snail`, `pear`, `dunes`, `lighthouse`, `whale`, `cherries`, `mushroom`, `kite`, `cactus` | Chosen by the seed                                                     |
| `mark`    | `none`, `waves`, `ring`                                                                                                                                                        | Chosen by the seed, `waves` most often                                 |
| `scheme`  | `citrus`, `marine`, `blush`, `meadow`, `violet`, `brick`, `mint`, `ink`, `sunset`, `glacier`                                                                                   | Chosen by the seed                                                     |
| `value`   | Up to four characters                                                                                                                                                          | A face value chosen by the seed                                        |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                                                                             | `vivid`: the style's own colours                                       |
| `shape`   | `circle`, `squircle`, `square`                                                                                                                                                 | No tile: the stamp alone. A shape lays it, turned, on an envelope tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Postage page](https://opaline.inlaylab.dev/styles/postage/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=postage).
