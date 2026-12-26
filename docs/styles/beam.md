# Beam

Flat emoji in two tones, lit on the left and shaded on the right, on twelve shapes.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { beam } from '@inlaylab/opaline/beam'

createAvatar(beam, { seed: user.id })
createAvatar(beam, { seed: user.id, body: 'bubble' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={beam}`), and as attributes on `<opaline-avatar look="beam">`.

## Options

| Option    | Values                                                                                                            | When unset                          |
| --------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `body`    | `circle`, `bubble`, `sun`, `striped`, `squircle`, `drop`, `heart`, `cloud`, `flower`, `capsule`, `hex`, `scallop` | Chosen by the seed                  |
| `scheme`  | `yellow`, `orange`, `green`, `pink`, `sky`, `lilac`, `mint`                                                       | Chosen by the seed                  |
| `eyes`    | `dots`, `arcs`, `wink`, `closed`, `wide`, `hearts`, `sparkle`, `spiral`, `side`, `shades`                         | Chosen by the seed                  |
| `mouth`   | `smile`, `laugh`, `grin`, `o`, `flat`, `smirk`, `tongue`, `kiss`, `wavy`                                          | Chosen by the seed                  |
| `extra`   | `none`, `blush`, `hearts`, `zzz`, `crown`, `sparkle`, `sweat`, `party`, `notes`                                   | Chosen by the seed                  |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                   | `vivid`: the style's own colours    |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                            | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Beam page](https://opaline.inlaylab.dev/styles/beam/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=beam).
