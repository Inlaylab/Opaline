# Tiles

Patterns of quarter circles, half discs, leaves, rings and stripes. No faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { tiles } from '@inlaylab/opaline/tiles'

createAvatar(tiles, { seed: user.id })
createAvatar(tiles, { seed: user.id, scheme: 'primary' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={tiles}`), and as attributes on `<opaline-avatar look="tiles">`.

## Options

| Option    | Values                                                                                             | When unset                        |
| --------- | -------------------------------------------------------------------------------------------------- | --------------------------------- |
| `scheme`  | `terracotta`, `primary`, `pastel`, `forest`, `night`                                               | Chosen by the seed                |
| `count`   | `2`, `3`, `4`                                                                                      | Chosen by the seed                |
| `pattern` | `circle`, `quarter`, `half`, `triangle`, `stripes`, `leaf`, `ring`, `dot`, `blank`                 | Chosen by the seed                |
| `weight`  | `clean`, `bold`                                                                                    | Chosen by the seed                |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo` | `vivid`: the style's own colours  |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                             | `square`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Tiles page](https://opaline.inlaylab.dev/styles/tiles/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=tiles).
