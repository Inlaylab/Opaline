# Inkwell

Ink-line people with a splash of colour, glasses, and something in hand.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { inkwell } from '@inlaylab/opaline/inkwell'

createAvatar(inkwell, { seed: 'ada@inlay.dev', glasses: 'round', prop: 'mug' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={inkwell}`), and as attributes on `<opaline-avatar look="inkwell">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                     | When unset                                                           |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `hair`       | `crop`, `sweep`, `curls`, `afro`, `bob`, `fringe`, `long`, `waves`, `topknot`, `ponytail`, `spiky`, `buzz`, `bald`, `pixie`, `mullet`, `undercut`, `slick`, `shag`, `flip`, `spacebuns`, `puff`, `sidebraid`, `headband`, `cap`, `bucket`, `beanie`, `bun` | Chosen by the seed                                                   |
| `glasses`    | `none`, `round`, `square`, `cateye`, `aviator`, `half`, `tiny`, `shield`                                                                                                                                                                                   | Chosen by the seed. No glasses over the shades some expressions wear |
| `mouth`      | `smile`, `dimple`, `wide`, `soft`, `small`, `bubble`, `flat`, `wiggle`, `grin`, `bigteeth`, `open`, `laugh`, `laughtongue`, `o`, `gum`, `smirk`, `smirk2`, `cat`, `kitten`, `tongue`, `whistle`, `side`, `pout`, `yawn`, `teeth`                           | Chosen by the seed                                                   |
| `prop`       | `none`, `mug`, `boba`, `book`, `laptop`, `phone`, `camera`, `plant`, `flower`, `cat`, `bird`, `brush`, `ball`, `balloon`, `gamepad`, `phones`, `pencil`                                                                                                    | Chosen by the seed                                                   |
| `expression` | `calm`, `happy`, `content`, `grin`, `beam`, `laugh`, `giggle`, `love`, `starry`, `proud`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `moody`, `dreamy`, `sleepy`, `yawn`, `shy`, `thinking`, `curious`, `wow`, `oops`                     | Chosen by the seed                                                   |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                                     | `square`. `none` removes the tile                                    |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Inkwell colours each part on its own and ignores `palette`. Skin tone depends only on the seed.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Inkwell page](https://inlaylab.github.io/Opaline/styles/inkwell/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=inkwell).
