# Offset

Flat colour blocks on a two-ink printed ground, with the ink drawing printed a little off them, always the same way within one avatar.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { offset } from '@inlaylab/opaline/offset'

createAvatar(offset, { seed: user.id })
createAvatar(offset, { seed: user.id, hair: 'curls', print: 'stripes' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={offset}`), and as attributes on `<opaline-avatar look="offset">`.

## Options

| Option      | Values                                                                                                                                                                                                    | When unset                                                                                  |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `hair`      | `quiff`, `curls`, `fringe`, `part`, `swirl`, `bald`, `long`, `bob`, `ponytail`, `waves`, `curly`, `pixie`                                                                                                 | Chosen by the seed                                                                          |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                                                         | Chosen by the seed                                                                          |
| `haircolor` | `bright`, `natural`, `lemon`, `green`, `coral`, `violet`, `sky`, `pink`, `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack` | Chosen by the seed. `bright` picks one of the six named inks. A beard takes the hair colour |
| `eyes`      | `easy`, `dots`, `lids`, `wink`                                                                                                                                                                            | Chosen by the seed                                                                          |
| `beard`     | `none`, `moustache`, `beard`                                                                                                                                                                              | Chosen by the seed                                                                          |
| `mouth`     | `smile`, `grin`, `smirk`, `calm`                                                                                                                                                                          | Chosen by the seed                                                                          |
| `print`     | `disc`, `stripes`, `split`, `dots`, `waves`, `blocks`                                                                                                                                                     | Chosen by the seed                                                                          |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                                                       | `vivid`: the style's own colours                                                            |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                                                    | `squircle`. `none` removes the tile                                                         |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Offset page](https://opaline.inlaylab.dev/styles/offset/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=offset).
