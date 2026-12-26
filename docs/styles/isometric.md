# Isometric

Little isometric blocks with faces: houses, robots, sofas and more, each with at most one topper or ground prop beside a big face.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { isometric } from '@inlaylab/opaline/isometric'

createAvatar(isometric, {
  seed: 'ada@inlay.dev',
  body: 'house',
  topper: 'sprout',
  palette: 'pastel',
})
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={isometric}`), and as attributes on `<opaline-avatar look="isometric">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                                                                                                                                 | When unset                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `body`       | `cube`, `tall`, `slab`, `stack`, `tiers`, `layers`, `sofa`, `arch`, `tv`, `house`, `gift`, `robot`, `mushroom`, `tower`, `cart`, `step`, `fridge`, `wide`                                                                                                                                                                                                              | Chosen by the seed                |
| `topper`     | `none`, `block`, `ears`, `sprout`, `flower`, `antenna`, `cap`, `party`, `bow`, `bulb`, `cloud`, `candle`, `propeller`, `bird`, `tophat`, `cactus`, `cherry`, `nest`, `pinwheel`, `shroom`, `donut`                                                                                                                                                                     | Chosen by the seed                |
| `prop`       | `none`, `ball`, `mini`, `plant`, `mug`, `books`, `balloon`, `gem`, `gamepad`, `star`, `icecream`, `duck`, `clock`, `radio`, `lamp`, `cake`, `kite`                                                                                                                                                                                                                     | Chosen by the seed                |
| `pattern`    | `none`, `stripes`, `dots`, `check`, `heart`, `star`, `window`, `zigzag`, `pocket`, `waves`, `bolt`, `daisy`, `rings`, `vents`                                                                                                                                                                                                                                          | Chosen by the seed                |
| `expression` | `calm`, `happy`, `content`, `grin`, `beam`, `laugh`, `giggle`, `love`, `starry`, `proud`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `moody`, `dreamy`, `sleepy`, `yawn`, `shy`, `thinking`, `curious`, `wow`, `oops`, `chuffed`, `gleeful`, `smitten`, `thrilled`, `silly`, `goofy`, `humming`, `sly`, `sassy`, `chill`, `sulky`, `bored`, `awkward` | Chosen by the seed                |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                                                                                                                                                        | `vivid`                           |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                                                                                                                                                 | `square`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Isometric page](https://opaline.inlaylab.dev/styles/isometric/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=isometric).
