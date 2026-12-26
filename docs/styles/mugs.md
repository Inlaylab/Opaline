# Mugs

Warm mugs with a smile, a glaze and a drink: cocoa, latte, tea or matcha.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { mugs } from '@inlaylab/opaline/mugs'

createAvatar(mugs, { seed: 'ada@inlay.dev', face: 'wink', drink: 'cocoa' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={mugs}`), and as attributes on `<opaline-avatar look="mugs">`.

## Options

| Option    | Values                                                                                 | When unset                        |
| --------- | -------------------------------------------------------------------------------------- | --------------------------------- |
| `form`    | `classic`, `round`, `tall`, `camp`                                                     | Chosen by the seed                |
| `glaze`   | `plain`, `stripes`, `dots`, `dip`, `speckle`, `checks`, `daisies`, `hills`             | Chosen by the seed                |
| `drink`   | `cocoa`, `latte`, `tea`, `matcha`                                                      | Chosen by the seed                |
| `face`    | `smile`, `grin`, `wink`, `content`, `wow`                                              | Chosen by the seed                |
| `scheme`  | `butter`, `sky`, `berry`, `sage`, `lilac`, `clay`, `mint`, `night`                     | Chosen by the seed                |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `duo` | `vivid`: the style's own colours  |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                 | `circle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Mugs page](https://opaline.inlaylab.dev/styles/mugs/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=mugs).
