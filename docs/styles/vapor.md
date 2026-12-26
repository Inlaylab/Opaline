# Vapor

Big flowing hair and bold earrings in a violet and mint world. Skin stays true.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { vapor } from '@inlaylab/opaline/vapor'

createAvatar(vapor, { seed: user.id })
createAvatar(vapor, { seed: user.id, scheme: 'lagoon' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={vapor}`), and as attributes on `<opaline-avatar look="vapor">`.

## Options

| Option      | Values                                                                                                                                                                               | When unset                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| `scheme`    | `dusk`, `lagoon`, `berry`, `sunset`, `jade`                                                                                                                                          | Chosen by the seed                  |
| `pattern`   | `waves`, `rays`, `grid`                                                                                                                                                              | Chosen by the seed                  |
| `hair`      | `crop`, `pompadour`, `wavytop`, `undercut`, `mane`, `curls`, `cloud`, `sleek`, `puff`, `wave`, `curtains`, `braids`                                                                  | Chosen by the seed                  |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                                    | Chosen by the seed                  |
| `haircolor` | `icy`, `lilac`, `cream`, `deep`, `aqua`, `natural`, `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack` | Chosen by the seed                  |
| `beard`     | `none`, `stubble`, `short`                                                                                                                                                           | Chosen by the seed                  |
| `jewel`     | `bar`, `hoop`, `triangle`, `stud`, `none`                                                                                                                                            | Chosen by the seed                  |
| `outfit`    | `pleats`, `choker`, `turtle`, `jacket`                                                                                                                                               | Chosen by the seed                  |
| `glasses`   | `visor`, `none`                                                                                                                                                                      | Chosen by the seed                  |
| `mouth`     | `smile`, `grin`, `smirk`, `calm`                                                                                                                                                     | Chosen by the seed                  |
| `palette`   | `vivid`, `gray`, `muted`, `bold`                                                                                                                                                     | `vivid`: the style's own colours    |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                               | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `gray`, `muted`, `bold`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Vapor page](https://opaline.inlaylab.dev/styles/vapor/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=vapor).
