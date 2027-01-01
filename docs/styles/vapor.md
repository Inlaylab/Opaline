# Vapor

A summer evening in 1986, with the eyes always behind shades.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { vapor } from '@inlaylab/opaline/vapor'

createAvatar(vapor, { seed: 'ada@inlay.dev', glasses: 'shutter', pattern: 'palms' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={vapor}`), and as attributes on `<opaline-avatar look="vapor">`.

## Options

| Option      | Values                                                                                                                                          | When unset                                                                                                |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `scheme`    | `dusk`, `midnight`, `peach`, `lagoon`, `own`                                                                                                    | Chosen by the seed                                                                                        |
| `hair`      | `flick`, `mullet`, `bigwave`, `crop`, `afro`, `long`, `sidepony`, `flat`, `bob`, `curls`, `slick`, `bald`, `spiked`                             | Chosen by the seed                                                                                        |
| `glasses`   | `shutter`, `wrap`, `round`, `aviator`, `bar`, `heart`, `square`                                                                                 | Chosen by the seed                                                                                        |
| `pattern`   | `sunset`, `palms`, `grid`, `waves`, `city`, `dunes`, `shine`                                                                                    | Chosen by the seed. What the lenses reflect                                                               |
| `mouth`     | `smirk`, `grin`, `lips`, `calm`, `gum`                                                                                                          | Chosen by the seed                                                                                        |
| `beard`     | `none`, `moustache`, `chin`                                                                                                                     | Chosen by the seed, mostly `none`                                                                         |
| `outfit`    | `blazer`, `track`, `shirt`, `tee`, `jacket`                                                                                                     | Chosen by the seed                                                                                        |
| `backdrop`  | `sun`, `grid`, `palms`, `bands`, `triangle`                                                                                                     | Chosen by the seed                                                                                        |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                               | Chosen by the seed                                                                                        |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `own`, `mate` | Chosen by the seed: mostly a natural colour. `own` and `mate` dye it in the avatar's hue or its companion |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                       | Chosen by the seed: the avatar's main hue                                                                 |
| `tone`      | `pale`, `mid`, `deep`                                                                                                                           | Chosen by the seed: a pale, mid or deep background                                                        |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                             | `vivid`: the style's own colours                                                                          |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                          | `circle`. `none` removes the tile                                                                         |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Vapor page](https://opaline.inlaylab.dev/styles/vapor/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=vapor).
