# Patio

Sunlit walls, stairs, arches and pools in hard shadow, with a plant or two.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { patio } from '@inlaylab/opaline/patio'

createAvatar(patio, { seed: 'ada@inlay.dev', view: 'stairs', plant: 'cactus' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={patio}`), and as attributes on `<opaline-avatar look="patio">`.

## Options

| Option    | Values                                                                                                                                     | When unset                        |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| `view`    | `stairs`, `arch`, `pool`, `tower`, `courtyard`, `arcade`, `balcony`, `door`, `rooftop`, `windows`, `zigzag`, `pergola`, `bridge`, `portal` | Chosen by the seed                |
| `plant`   | `cactus`, `palm`, `agave`, `olive`, `none`                                                                                                 | Chosen by the seed                |
| `scheme`  | `coral`, `white`, `ochre`, `pink`, `sage`, `cobalt`, `lilac`                                                                               | Chosen by the seed                |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                                         | `vivid`: the style's own colours  |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                     | `circle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Patio page](https://opaline.inlaylab.dev/styles/patio/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=patio).
