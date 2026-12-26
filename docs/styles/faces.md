# Faces

A human face that fills the whole tile, with eyes, brows, a moustache, freckles and a fringe to choose from.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { faces } from '@inlaylab/opaline/faces'

createAvatar(faces, { seed: 'ada@inlay.dev', eyes: 'wink', moustache: 'brush', hair: 'curls' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={faces}`), and as attributes on `<opaline-avatar look="faces">`.

## Options

| Option      | Values                                                                                                                                                                                  | When unset                                           |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `eyes`      | `dot`, `oval`, `round`, `sleepy`, `wink`, `arc`, `star`, `heart`, `side`, `wide`, `half`, `closed`, `shine`, `lash`, `tired`, `swirl`, `button`                                         | Chosen by the seed                                   |
| `brows`     | `arch`, `flat`, `high`, `raised`, `thick`, `none`                                                                                                                                       | Chosen by the seed                                   |
| `mouth`     | `smile`, `soft`, `grin`, `laugh`, `bigd`, `o`, `smirk`, `tongue`, `flat`, `wavy`, `cat`, `bite`, `whistle`, `toothy`, `open`, `blep`, `pout`, `kiss`, `lopsided`, `gap`, `tiny`, `beam` | Chosen by the seed                                   |
| `moustache` | `pencil`, `chevron`, `handlebar`, `brush`, `walrus`, `curly`, `thin`, `horseshoe`, `none`                                                                                               | Chosen by the seed, mostly `none`                    |
| `extra`     | `freckles`, `blush`, `glasses`, `mole`, `dimples`, `bandaid`, `sweat`, `sparkle`, `heart`, `none`                                                                                       | Chosen by the seed, often `none`                     |
| `hair`      | `fringe`, `side`, `spiky`, `wave`, `part`, `curls`, `bangs`, `buzz`, `peak`, `tuft`, `center`, `messy`, `swoop`, `flat`, `zigzag`, `none`                                               | Chosen by the seed                                   |
| `skin`      | `porcelain`, `ivory`, `cream`, `sand`, `honey`, `almond`, `caramel`, `chestnut`, `cocoa`, `mocha`                                                                                       | Chosen by the seed                                   |
| `haircolor` | `black`, `darkbrown`, `brown`, `auburn`, `blond`, `grey`, `white`, `copper`, `lightbrown`, `strawberry`, `platinum`, `blueblack`                                                        | Chosen by the seed                                   |
| `palette`   | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                                     | `vivid`: the style's own colours                     |
| `shape`     | `circle`, `squircle`, `square`, `none`                                                                                                                                                  | `squircle`. `none` keeps the face and drops the clip |

`palette` recolours the finished drawing. Skin keeps its colour, except in `gray`, which recolours everything. The other presets dye seeded hair in the seed's hue; a set `haircolor` stays natural. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Unset, skin tone depends only on the seed. A moustache and the brows are a shade of the hair, kept clear of the skin. Seeded hair is never grey or white.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Faces page](https://opaline.inlaylab.dev/styles/faces/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=faces).
