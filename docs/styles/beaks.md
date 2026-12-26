# Beaks

Portraits of pet birds: budgies, cockatiels, lovebirds, macaws, cockatoos, canaries, finches and greys.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { beaks } from '@inlaylab/opaline/beaks'

createAvatar(beaks, { seed: 'ada@inlay.dev', species: 'cockatiel', crest: 'up', setting: 'leaves' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={beaks}`), and as attributes on `<opaline-avatar look="beaks">`.

## Options

| Option    | Values                                                                                                                                                                 | When unset                                                                                  |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `species` | `budgie`, `cockatiel`, `lovebird`, `macaw`, `cockatoo`, `canary`, `finch`, `grey`                                                                                      | Chosen by the seed                                                                          |
| `plumage` | `green`, `sky`, `violet`, `yellow`, `silver`, `lutino`, `peach`, `masked`, `lime`, `scarlet`, `bluegold`, `snow`, `galah`, `lemon`, `orange`, `zebra`, `fawn`, `congo` | Chosen by the seed from the bird's own plumages. Set, any plumage colours any bird          |
| `crest`   | `up`, `down`                                                                                                                                                           | Chosen by the seed for cockatiels and cockatoos. Set to `up`, other birds grow a small tuft |
| `wear`    | `bandana`, `bow`, `muffler`, `none`                                                                                                                                    | Chosen by the seed                                                                          |
| `setting` | `plain`, `leaves`, `ring`                                                                                                                                              | Chosen by the seed                                                                          |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                                                                     | `vivid`: the style's own colours                                                            |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                                 | `circle`. `none` removes the tile                                                           |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Beaks page](https://opaline.inlaylab.dev/styles/beaks/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=beaks).
