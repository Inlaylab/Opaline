# Clay

Stop-motion puppets, pressed by hand, with eyes that never quite match.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'

createAvatar(clay, { seed: 'ada@inlay.dev', body: 'twist', ears: 'bunny' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={clay}`), and as attributes on `<opaline-avatar look="clay">`.

## Options

| Option    | Values                                                                                            | When unset                                         |
| --------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `body`    | `lump`, `pear`, `tall`, `wide`, `twist`, `boulder`, `cone`, `stack`                               | Chosen by the seed                                 |
| `ears`    | `none`, `horns`, `cat`, `bunny`, `crest`, `curl`, `stalks`, `leaf`, `bear`, `bun`, `knobs`, `hat` | Chosen by the seed                                 |
| `eyes`    | `uneven`, `pair`, `one`, `sleepy`, `happy`, `three`, `inward`, `wink`, `shock`                    | Chosen by the seed                                 |
| `mouth`   | `grin`, `gap`, `smirk`, `ooh`, `smile`, `tongue`, `wobble`, `under`                               | Chosen by the seed                                 |
| `pattern` | `plain`, `dots`, `belly`, `swirl`, `stripes`                                                      | Chosen by the seed                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`         | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                             | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                   | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                            | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Clay page](https://opaline.inlaylab.dev/styles/clay/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=clay).
