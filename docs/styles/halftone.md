# Halftone

Two inks printed slightly off register, with halftone dots and paper grain.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { halftone } from '@inlaylab/opaline/halftone'

createAvatar(halftone, { seed: user.id })
createAvatar(halftone, { seed: user.id, hair: 'buzz' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={halftone}`), and as attributes on `<opaline-avatar look="halftone">`.

## Options

| Option     | Values                                                                                                                                                                                          | When unset                        |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `hair`     | `long`, `afro`, `blunt`, `curtainbob`, `braids`, `asymbob`, `longlayers`, `coilcrop`, `halfup`, `quiff`, `hightop`, `locs`, `fauxhawk`, `bowl`, `caesar`, `slantfade`, `buzzline`, `curlfringe` | Chosen by the seed                |
| `skin`     | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                                               | Chosen by the seed                |
| `outfit`   | `colour`, `zip`, `scoop`, `boat`, `varsity`, `bibcollar`, `blazer`, `crew`, `turtle`, `shirt`                                                                                                   | Chosen by the seed                |
| `mouth`    | `beam`, `flat`, `laugh`, `smile`, `lopsided`, `grin`, `smirk`, `calm`                                                                                                                           | Chosen by the seed                |
| `glasses`  | `none`, `round`, `square`                                                                                                                                                                       | Chosen by the seed                |
| `beard`    | `none`, `stubble`, `boxed`, `long`, `goatee`, `moustache`, `circle`, `curled`, `short`                                                                                                          | Chosen by the seed                |
| `scheme`   | `blue+orange`, `teal+pink`, `purple+yellow`, `green+red`                                                                                                                                        | Chosen by the seed                |
| `backdrop` | `sun`, `arch`, `stripes`, `dots`                                                                                                                                                                | Chosen by the seed                |
| `palette`  | `vivid`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                                                       | `vivid`: the style's own colours  |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                                          | `square`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Halftone page](https://opaline.inlaylab.dev/styles/halftone/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=halftone).
