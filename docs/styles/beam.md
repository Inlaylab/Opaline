# Beam

Everything that gives off light, from candles to traffic lights, switched on and pleased about it.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { beam } from '@inlaylab/opaline/beam'

createAvatar(beam, { seed: 'ada@inlay.dev', extra: 'moth', backdrop: 'rays' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={beam}`), and as attributes on `<opaline-avatar look="beam">`.

## Options

| Option     | Values                                                                                                                                            | When unset                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `body`     | `bulb`, `lighthouse`, `desk`, `lantern`, `torch`, `candle`, `street`, `disco`, `firefly`, `projector`, `moonlamp`, `traffic`, `neon`, `headlight` | Chosen by the seed                                 |
| `scheme`   | `warm`, `cool`, `own`, `mate`, `rose`, `mint`                                                                                                     | Chosen by the seed                                 |
| `eyes`     | `glow`, `wide`, `happy`, `dim`, `wink`, `side`, `up`, `spark`, `bars`, `sleepy`                                                                   | Chosen by the seed                                 |
| `mouth`    | `smile`, `open`, `filament`, `small`, `smirk`, `grin`, `hum`, `tongue`, `none`                                                                    | Chosen by the seed                                 |
| `backdrop` | `rays`, `ring`, `cone`, `sparks`, `steps`, `moths`                                                                                                | Chosen by the seed                                 |
| `extra`    | `none`, `moth`, `switch`, `bow`, `hat`, `plug`, `muffler`, `leaf`, `badge`                                                                        | Chosen by the seed, mostly `none`                  |
| `color`    | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                         | Chosen by the seed: the avatar's main hue          |
| `tone`     | `pale`, `mid`, `deep`                                                                                                                             | Chosen by the seed: a pale, mid or deep background |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                   | `vivid`: the style's own colours                   |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                            | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Beam page](https://opaline.inlaylab.dev/styles/beam/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=beam).
