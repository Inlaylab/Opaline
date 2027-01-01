# Minis

Tiny whole people with cut-gem eyes, each on a stand that says what they love.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { minis } from '@inlaylab/opaline/minis'

createAvatar(minis, { seed: 'ada@inlay.dev', setting: 'books', outfit: 'raincoat' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={minis}`), and as attributes on `<opaline-avatar look="minis">`.

## Options

| Option      | Values                                                                                                                                              | When unset                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `hair`      | `bob`, `twin`, `wild`, `long`, `messy`, `bell`, `side`, `drill`, `short`, `buns`, `tail`, `fluff`, `hime`, `swoop`, `puffs`, `locs`, `shag`, `bald` | Chosen by the seed                                                                                        |
| `eyes`      | `gem`, `soft`, `happy`, `wink`, `shine`, `calm`, `up`, `dot`                                                                                        | Chosen by the seed                                                                                        |
| `mouth`     | `smile`, `open`, `cat`, `tiny`, `pout`, `grin`                                                                                                      | Chosen by the seed                                                                                        |
| `outfit`    | `hoodie`, `sailor`, `overalls`, `cape`, `jacket`, `dress`, `muffler`, `tee`, `raincoat`                                                             | Chosen by the seed                                                                                        |
| `setting`   | `disc`, `cloud`, `meadow`, `board`, `books`, `moon`, `wave`, `cake`                                                                                 | Chosen by the seed. What they stand on                                                                    |
| `prop`      | `none`, `book`, `balloon`, `plant`, `wand`, `cup`, `bag`, `cat`                                                                                     | Chosen by the seed, mostly `none`. What they hold                                                         |
| `extra`     | `none`, `clip`, `bow`, `ears`, `freckles`, `glasses`, `crown`                                                                                       | Chosen by the seed, mostly `none`                                                                         |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                   | Chosen by the seed                                                                                        |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`, `own`, `mate`     | Chosen by the seed: mostly a natural colour. `own` and `mate` dye it in the avatar's hue or its companion |
| `color`     | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                           | Chosen by the seed: the avatar's main hue                                                                 |
| `tone`      | `pale`, `mid`, `deep`                                                                                                                               | Chosen by the seed: a pale, mid or deep background                                                        |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                 | `vivid`: the style's own colours                                                                          |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                              | `circle`. `none` removes the tile                                                                         |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Minis page](https://opaline.inlaylab.dev/styles/minis/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=minis).
