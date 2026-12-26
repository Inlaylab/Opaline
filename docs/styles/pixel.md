# Pixel

A 16×16 sprite with hard edges, one colour per cell. The 8-bit variant drops to four tones.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { pixel } from '@inlaylab/opaline/pixel'

createAvatar(pixel, { seed: user.id })
createAvatar(pixel, { seed: user.id, hair: 'side' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={pixel}`), and as attributes on `<opaline-avatar look="pixel">`.

## Options

| Option      | Values                                                                                                                                                                     | When unset                          |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `hair`      | `spiky`, `crest`, `buzz`, `afro`, `bob`, `pigtails`, `flattop`, `curltop`, `undercut`, `cap`, `bald`, `ponytail`, `pixie`, `bangs`, `sweep`, `sidepony`, `longcurl`, `lob` | Chosen by the seed                  |
| `outfit`    | `tee`, `collar`, `hoodie`, `stripe`, `zip`, `jersey`                                                                                                                       | Chosen by the seed                  |
| `mouth`     | `smile`, `grin`, `smirk`, `laugh`, `flat`                                                                                                                                  | Chosen by the seed                  |
| `glasses`   | `shades`, `specs`, `visor`, `none`                                                                                                                                         | Chosen by the seed                  |
| `beard`     | `full`, `moustache`, `goatee`, `stubble`, `none`                                                                                                                           | Chosen by the seed                  |
| `extra`     | `headphones`, `none`                                                                                                                                                       | Chosen by the seed                  |
| `variant`   | `16bit`, `8bit`                                                                                                                                                            | Chosen by the seed                  |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                          | Chosen by the seed                  |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`                                           | Chosen by the seed                  |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                        | `vivid`: the style's own colours    |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                     | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Pixel page](https://opaline.inlaylab.dev/styles/pixel/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=pixel).
