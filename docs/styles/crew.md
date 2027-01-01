# Crew

Small people in very big kit: eighteen jobs, each with a tool or a wave.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { crew } from '@inlaylab/opaline/crew'

createAvatar(crew, { seed: 'ada@inlay.dev', outfit: 'pilot', prop: 'wave' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={crew}`), and as attributes on `<opaline-avatar look="crew">`.

## Options

| Option      | Values                                                                                                                                                                                             | When unset                                                                                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `outfit`    | `chef`, `pilot`, `diver`, `astronaut`, `gardener`, `builder`, `medic`, `barista`, `painter`, `sailor`, `firefighter`, `cyclist`, `dj`, `beekeeper`, `detective`, `scientist`, `postie`, `explorer` | Chosen by the seed. The job                                                                               |
| `scheme`    | `crew`, `classic`, `mate`                                                                                                                                                                          | Chosen by the seed                                                                                        |
| `prop`      | `tool`, `wave`, `none`                                                                                                                                                                             | Chosen by the seed. The tool of the job, a wave, or neither                                               |
| `eyes`      | `peer`, `ahead`, `side`, `tool`, `happy`, `wink`, `shy`, `keen`                                                                                                                                    | Chosen by the seed                                                                                        |
| `mouth`     | `smile`, `grin`, `whistle`, `calm`, `smirk`, `cheer`, `hum`, `tongue`                                                                                                                              | Chosen by the seed                                                                                        |
| `nose`      | `bulb`, `long`, `dot`, `bean`                                                                                                                                                                      | Chosen by the seed                                                                                        |
| `hair`      | `short`, `bob`, `long`, `curls`, `bun`, `shaved`, `plaits`, `wavy`, `puffs`, `mullet`, `flicks`, `pony`, `locs`, `tufts`, `spikes`, `bell`                                                         | Chosen by the seed                                                                                        |
| `beard`     | `none`, `moustache`, `full`, `chin`, `mutton`                                                                                                                                                      | Chosen by the seed, mostly `none`                                                                         |
| `glasses`   | `none`, `round`, `half`                                                                                                                                                                            | Chosen by the seed, mostly `none`                                                                         |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                                                  | Chosen by the seed                                                                                        |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `own`, `mate`                                                    | Chosen by the seed: mostly a natural colour. `own` and `mate` dye it in the avatar's hue or its companion |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                                                                          | Chosen by the seed: the avatar's main hue                                                                 |
| `tone`      | `pale`, `mid`, `deep`                                                                                                                                                                              | Chosen by the seed: a pale, mid or deep background                                                        |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                                                | `vivid`: the style's own colours                                                                          |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                                             | `circle`. `none` removes the tile                                                                         |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Crew page](https://opaline.inlaylab.dev/styles/crew/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=crew).
