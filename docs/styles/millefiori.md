# Millefiori

Slices of patterned glass cane packed like a paperweight, in twelve glass schemes.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { millefiori } from '@inlaylab/opaline/millefiori'

createAvatar(millefiori, { seed: 'ada@inlay.dev', scheme: 'rose', scale: 'fine' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={millefiori}`), and as attributes on `<opaline-avatar look="millefiori">`.

## Options

| Option    | Values                                                                                                       | When unset                        |
| --------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| `scheme`  | `lagoon`, `ruby`, `garden`, `amethyst`, `ink`, `honey`, `sea`, `citrus`, `rose`, `forest`, `dusk`, `glacier` | Chosen by the seed                |
| `scale`   | `bold`, `classic`, `fine`                                                                                    | Chosen by the seed                |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`           | `vivid`: the style's own colours  |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                       | `circle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Millefiori page](https://opaline.inlaylab.dev/styles/millefiori/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=millefiori).
