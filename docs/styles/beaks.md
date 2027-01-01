# Beaks

Birds drawn side-on, because the beak is the best bit.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { beaks } from '@inlaylab/opaline/beaks'

createAvatar(beaks, { seed: 'ada@inlay.dev', species: 'pelican', prop: 'fish' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={beaks}`), and as attributes on `<opaline-avatar look="beaks">`.

## Options

| Option    | Values                                                                                                                            | When unset                                                                               |
| --------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `species` | `toucan`, `puffin`, `pelican`, `flamingo`, `kingfisher`, `hornbill`, `duck`, `hummingbird`, `heron`, `spoonbill`, `macaw`, `crow` | Chosen by the seed                                                                       |
| `eyes`    | `bright`, `happy`, `sleepy`, `look`, `wide`, `proud`, `lash`                                                                      | Chosen by the seed                                                                       |
| `plumage` | `natural`, `hue`, `mate`, `snow`                                                                                                  | Chosen by the seed, mostly `natural`                                                     |
| `crest`   | `own`, `curl`, `fan`, `tuft`, `sweep`, `none`                                                                                     | Chosen by the seed, mostly `own`. `own` is the crest the bird has in life, if it has one |
| `prop`    | `none`, `berry`, `flower`, `letter`, `fish`, `twig`, `note`                                                                       | Chosen by the seed, mostly `none`. What it carries                                       |
| `wear`    | `none`, `muffler`, `bow`, `medal`, `cap`, `beads`                                                                                 | Chosen by the seed, mostly `none`                                                        |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                         | Chosen by the seed: the avatar's main hue                                                |
| `tone`    | `pale`, `mid`, `deep`                                                                                                             | Chosen by the seed: a pale, mid or deep background                                       |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                   | `vivid`: the style's own colours                                                         |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                            | `circle`. `none` removes the tile                                                        |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Beaks page](https://opaline.inlaylab.dev/styles/beaks/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=beaks).
