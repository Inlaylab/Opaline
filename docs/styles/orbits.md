# Orbits

Things from space with moons for eyes, and a traveller going round each one.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { orbits } from '@inlaylab/opaline/orbits'

createAvatar(orbits, { seed: 'ada@inlay.dev', object: 'comet', prop: 'probe' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={orbits}`), and as attributes on `<opaline-avatar look="orbits">`.

## Options

| Option     | Values                                                                                                                                                                                                                                               | When unset                                                                 |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `object`   | `sun`, `galaxy`, `black hole`, `nebula`, `comet`, `moon`, `crescent`, `star`, `quasar`, `pulsar`, `ufo`, `rocket`, `asteroid`, `supernova`, `satellite`, `planet`, `giant`, `eclipse`, `station`, `alien`, `meteor`, `wormhole`, `crystal`, `binary` | Chosen by the seed                                                         |
| `eyes`     | `full`, `waxing`, `half`, `orbit`, `setting`, `rising`, `wink`, `eclipse`                                                                                                                                                                            | Chosen by the seed                                                         |
| `mouth`    | `smile`, `crater`, `grin`, `flat`, `smirk`, `tiny`                                                                                                                                                                                                   | Chosen by the seed                                                         |
| `prop`     | `moon`, `probe`, `rocket`, `comet`, `capsule`, `ringed`, `pair`, `none`                                                                                                                                                                              | Chosen by the seed. The traveller going round; `none` leaves the orbit out |
| `backdrop` | `dust`, `moons`, `trails`                                                                                                                                                                                                                            | Chosen by the seed                                                         |
| `color`    | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                                                                                            | Chosen by the seed: the avatar's main hue                                  |
| `tone`     | `pale`, `mid`, `deep`                                                                                                                                                                                                                                | Chosen by the seed: a pale, mid or deep background                         |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                                      | `vivid`: the style's own colours                                           |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                               | `circle`. `none` removes the tile                                          |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Orbits page](https://opaline.inlaylab.dev/styles/orbits/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=orbits).
