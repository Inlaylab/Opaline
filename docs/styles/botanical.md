# Botanical

Sprouts, mushrooms, cacti, potted plants and other greenery with calm faces, set in a fan of leaves on a coloured backdrop.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { botanical } from '@inlaylab/opaline/botanical'

createAvatar(botanical, { seed: user.id })
createAvatar(botanical, { seed: user.id, object: 'mushroom' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={botanical}`), and as attributes on `<opaline-avatar look="botanical">`.

## Options

| Option     | Values                                                                                                                                                                        | When unset                                     |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `object`   | `sprout`, `mushroom`, `cactus`, `succulent`, `bud`, `acorn`, `leafling`, `radish`, `berry`, `monstera`, `tulip`, `aloe`, `bonsai`, `sunflower`, `fern`, `lavender`, `pumpkin` | Chosen by the seed                             |
| `eyes`     | `shut`, `soft`, `wink`, `happy`, `sleepy`, `shine`, `look`, `wide`, `heart`, `star`                                                                                           | Chosen by the seed                             |
| `mouth`    | `calm`, `smile`, `open`, `tiny`, `o`, `grin`, `tongue`, `smirk`, `wobble`                                                                                                     | Chosen by the seed                             |
| `backdrop` | `cream`, `sage`, `sky`, `blush`, `lilac`, `dusk`                                                                                                                              | Chosen by the seed                             |
| `pot`      | `terracotta`, `glaze`, `stripes`, `dots`                                                                                                                                      | Chosen by the seed. Only potted plants show it |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                               | `vivid`: the style's own colours               |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                        | `circle`. `none` removes the tile              |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Botanical page](https://opaline.inlaylab.dev/styles/botanical/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=botanical).
