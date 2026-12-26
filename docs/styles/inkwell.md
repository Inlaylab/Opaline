# Inkwell

Ink-line people with a splash of colour, glasses, and something in hand.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { inkwell } from '@inlaylab/opaline/inkwell'

createAvatar(inkwell, { seed: 'ada@inlay.dev', glasses: 'round', prop: 'mug' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={inkwell}`), and as attributes on `<opaline-avatar look="inkwell">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                                                                                                                                                              | When unset                                                           |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `hair`       | `crop`, `sweep`, `curls`, `afro`, `bob`, `fringe`, `long`, `waves`, `topknot`, `ponytail`, `spiky`, `buzz`, `bald`, `pixie`, `mullet`, `undercut`, `slick`, `shag`, `flip`, `spacebuns`, `puff`, `sidebraid`, `headband`, `cap`, `bucket`, `beanie`, `bun`, `quiff`, `flattop`, `crest`, `tousled`, `curtains`, `sidepart`, `coils`, `locs`, `halfup`, `lob`, `chignon`, `highpony`, `wavy`, `bowl` | Chosen by the seed                                                   |
| `glasses`    | `none`, `round`, `square`, `cateye`, `aviator`, `half`, `tiny`, `shield`, `oval`, `chunky`, `wire`, `hex`                                                                                                                                                                                                                                                                                           | Chosen by the seed. No glasses over the shades some expressions wear |
| `mouth`      | `smile`, `dimple`, `wide`, `soft`, `small`, `bubble`, `flat`, `wiggle`, `grin`, `bigteeth`, `open`, `laugh`, `laughtongue`, `o`, `gum`, `smirk`, `smirk2`, `tongue`, `whistle`, `side`, `pout`, `yawn`, `teeth`                                                                                                                                                                                     | Chosen by the seed                                                   |
| `prop`       | `none`, `mug`, `boba`, `book`, `laptop`, `phone`, `camera`, `plant`, `flower`, `cat`, `bird`, `brush`, `ball`, `balloon`, `gamepad`, `phones`, `pencil`, `donut`, `icecream`, `cupcake`, `mic`, `trophy`, `plane`, `apple`, `dog`, `umbrella`                                                                                                                                                       | Chosen by the seed                                                   |
| `beard`      | `none`, `beard`, `moustache`, `stubble`, `goatee`, `handlebar`                                                                                                                                                                                                                                                                                                                                      | Chosen by the seed                                                   |
| `expression` | `calm`, `happy`, `content`, `grin`, `beam`, `laugh`, `giggle`, `love`, `starry`, `proud`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `moody`, `dreamy`, `sleepy`, `yawn`, `shy`, `thinking`, `curious`, `wow`, `oops`, `chuffed`, `gleeful`, `smitten`, `thrilled`, `silly`, `goofy`, `humming`, `sly`, `sassy`, `chill`, `sulky`, `bored`, `awkward`                              | Chosen by the seed                                                   |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                                                                                                                                                                              | `square`. `none` removes the tile                                    |

Inkwell colours each part on its own and takes no `palette` preset. Skin tone depends only on the seed.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Inkwell page](https://opaline.inlaylab.dev/styles/inkwell/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=inkwell).
