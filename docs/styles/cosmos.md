# Cosmos

Glowing space objects with deep, lit surfaces: rings, storms, craters and a clear shadow side. The background is clear unless you ask for the night sky.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { cosmos } from '@inlaylab/opaline/cosmos'

createAvatar(cosmos, { seed: 'ada@inlay.dev', object: 'rocket', tone: 1, shape: 'squircle' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={cosmos}`), and as attributes on `<opaline-avatar look="cosmos">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                                                    | When unset                                                    |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `object`     | `sun`, `galaxy`, `black hole`, `nebula`, `comet`, `moon`, `crescent`, `star`, `quasar`, `pulsar`, `ufo`, `rocket`, `asteroid`, `supernova`, `satellite`, `planet`, `giant`, `eclipse`, `station`, `alien`, `meteor`, `wormhole`, `crystal`, `binary`                                      | Chosen by the seed                                            |
| `tone`       | `0`, `1`, `2`, `3`, `4`, `5`                                                                                                                                                                                                                                                              | Chosen by the seed                                            |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                                                                                                                                            | No tile. A shape adds a night-sky tile                        |
| `backdrop`   | `none`, `night`                                                                                                                                                                                                                                                                           | `none`: clear. Never seeded                                   |
| `face`       | `true`, `false`                                                                                                                                                                                                                                                                           | `true`                                                        |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow`, `kiss`, `dizzy`, `toothy`, `buck`, `blep`, `yum`, `skeptic`, `whistle`, `pout`, `gasp`, `flustered`, `adore` | Chosen by the seed                                            |
| `eyes`       | `classic`, `moons`                                                                                                                                                                                                                                                                        | `classic`. `moons` makes each eye a moon in one of its phases |
| `palette`    | `vivid`, `muted`, `bold`                                                                                                                                                                                                                                                                  | `vivid`: the style's own colours                              |

`palette` recolours the finished drawing. Presets: `vivid`, `muted`, `bold`.

The face never recolours.

`backdrop: 'night'` puts a night sky behind the object: the full square, or the `shape` outline when one is set.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Cosmos page](https://opaline.inlaylab.dev/styles/cosmos/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=cosmos).
