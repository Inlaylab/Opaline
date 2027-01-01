# Sketch

A sketchbook page: loose pencil and a wash of colour that misses.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { sketch } from '@inlaylab/opaline/sketch'

createAvatar(sketch, { seed: 'ada@inlay.dev', extra: 'pencil', backdrop: 'tape' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={sketch}`), and as attributes on `<opaline-avatar look="sketch">`.

## Options

| Option      | Values                                                                                                                                          | When unset                                                                                                |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `hair`      | `scribble`, `bob`, `long`, `bun`, `curls`, `crop`, `side`, `waves`, `pony`, `fringe`, `bald`, `quiff`, `plaits`, `cloud`, `spikes`, `bucket`    | Chosen by the seed                                                                                        |
| `eyes`      | `dots`, `rings`, `closed`, `happy`, `side`, `lash`, `wink`, `big`                                                                               | Chosen by the seed                                                                                        |
| `mouth`     | `curve`, `grin`, `small`, `open`, `wonky`, `lips`, `smirk`, `tongue`, `hum`                                                                     | Chosen by the seed                                                                                        |
| `nose`      | `ell`, `you`, `button`, `long`, `hook`                                                                                                          | Chosen by the seed                                                                                        |
| `beard`     | `none`, `stubble`, `scribble`, `moustache`, `chin`                                                                                              | Chosen by the seed, mostly `none`                                                                         |
| `extra`     | `none`, `glasses`, `pencil`, `freckles`, `earring`, `muffler`, `heart`                                                                          | Chosen by the seed                                                                                        |
| `backdrop`  | `plain`, `grid`, `lines`, `dots`, `guides`, `tape`                                                                                              | Chosen by the seed                                                                                        |
| `outfit`    | `stripes`, `collar`, `plain`, `hatch`, `dots`, `zip`, `turtle`, `dungarees`, `vee`, `pocket`                                                    | Chosen by the seed                                                                                        |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                               | Chosen by the seed                                                                                        |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `own`, `mate` | Chosen by the seed: mostly a natural colour. `own` and `mate` dye it in the avatar's hue or its companion |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                       | Chosen by the seed: the avatar's main hue                                                                 |
| `tone`      | `pale`, `mid`, `deep`                                                                                                                           | Chosen by the seed: a pale, mid or deep background                                                        |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                             | `vivid`: the style's own colours                                                                          |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                          | `circle`. `none` removes the tile                                                                         |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Sketch page](https://opaline.inlaylab.dev/styles/sketch/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=sketch).
