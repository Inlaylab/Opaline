# Crew

Outlined cartoon busts in office clothes, with big eyes, heavy brows and real haircuts.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { crew } from '@inlaylab/opaline/crew'

createAvatar(crew, { seed: user.id })
createAvatar(crew, { seed: user.id, outfit: 'blazer' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={crew}`), and as attributes on `<opaline-avatar look="crew">`.

## Options

| Option      | Values                                                                                                                                                                      | When unset                                      |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `outfit`    | `tie`, `blazer`, `cardigan`, `polo`, `bow`, `vneck`, `tee`, `hoodie`, `zip`, `varsity`, `denim`, `doublebreast`, `shawl`                                                    | Chosen by the seed                              |
| `eyes`      | `open`, `happy`, `wink`, `side`, `wide`, `half`                                                                                                                             | Chosen by the seed                              |
| `mouth`     | `smile`, `grin`, `laugh`, `o`, `smirk`, `buck`, `calm`                                                                                                                      | Chosen by the seed                              |
| `glasses`   | `none`, `square`, `round`, `big`                                                                                                                                            | Chosen by the seed                              |
| `hair`      | `bob`, `ponytail`, `halfbob`, `sidetail`, `pixieflip`, `bixie`, `wavebob`, `longcurl`, `swept`, `crop`, `surf`, `slickback`, `sidepart`, `cowlick`, `skater`, `taperfro`    | Chosen by the seed                              |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                           | Chosen by the seed                              |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `teal`, `violet`, `coral`, `rose`, `navy` | Chosen by the seed                              |
| `beard`     | `none`, `stubble`, `short`, `moustache`                                                                                                                                     | Chosen by the seed                              |
| `backdrop`  | `white`, `tint`, `pop`                                                                                                                                                      | Seeded `tint` or `pop`; `white` only when asked |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                         | `vivid`: the style's own colours                |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                      | `circle`. `none` removes the tile               |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Crew page](https://opaline.inlaylab.dev/styles/crew/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=crew).
