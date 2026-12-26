# Reef

Sea creatures in lit water: angelfish, lionfish, puffers, boxfish, seahorses, jellyfish, octopuses, rays, turtles, nautiluses, cuttlefish and eels, among corals and kelp. The creature takes the seed's own colour, the one it keeps in every style.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { reef } from '@inlaylab/opaline/reef'

createAvatar(reef, {
  seed: 'ada@inlay.dev',
  creature: 'octopus',
  markings: 'spots',
  setting: 'kelp',
})
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={reef}`), and as attributes on `<opaline-avatar look="reef">`.

## Options

| Option     | Values                                                                                                                             | When unset                                       |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `creature` | `angelfish`, `lionfish`, `puffer`, `boxfish`, `seahorse`, `jellyfish`, `octopus`, `ray`, `turtle`, `nautilus`, `cuttlefish`, `eel` | Chosen by the seed                               |
| `markings` | `plain`, `spots`, `bands`, `maze`, `dapple`                                                                                        | Chosen by the seed                               |
| `setting`  | `corals`, `kelp`, `open`, `arch`                                                                                                   | Chosen by the seed                               |
| `scheme`   | `lagoon`, `deep`, `sunlit`, `violet`, `emerald`, `coral`, `night`                                                                  | Chosen by the seed, never the creature's hue     |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                                 | `vivid`: the style's own colours                 |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                             | `circle`. `none` drops the tile; the water stays |

`scheme` sets the water and reef colours; the creature keeps the seed's colour. `palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Reef page](https://opaline.inlaylab.dev/styles/reef/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=reef).
