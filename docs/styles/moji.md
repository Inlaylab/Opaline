# Moji

Bright cartoon people with big hair, bold outfits and a face for every mood.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { moji } from '@inlaylab/opaline/moji'

createAvatar(moji, { seed: 'ada@inlay.dev', hair: 'curls', outfit: 'hoodie', expression: 'grin' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={moji}`), and as attributes on `<opaline-avatar look="moji">`.

## Options

| Option       | Values                                                                                                                                                                                                                                                                                                                                                                 | When unset                              |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `hair`       | `crop`, `quiff`, `part`, `curls`, `afro`, `bob`, `bangs`, `long`, `waves`, `bun`, `buns`, `pony`, `braids`, `buzz`, `bald`, `pixie`, `mullet`, `undercut`, `shag`, `headband`, `cap`, `bucket`, `beanie`, `spiky`, `curtains`, `slick`, `flattop`, `locs`, `pigtails`, `halfup`, `lob`, `tousled`, `puffs`                                                             | Chosen by the seed                      |
| `skin`       | `ivory`, `cream`, `sand`, `almond`, `caramel`, `cocoa`, `wheat`, `peach`, `honey`, `umber`                                                                                                                                                                                                                                                                             | Chosen by the seed                      |
| `haircolor`  | `black`, `espresso`, `brown`, `copper`, `blond`, `grey`, `pink`                                                                                                                                                                                                                                                                                                        | Chosen by the seed                      |
| `outfit`     | `crew`, `turtle`, `hoodie`, `collar`, `stripe`, `vee`, `dungaree`, `polka`, `block`, `check`, `varsity`, `zip`, `tiedye`, `puffer`, `heart`, `blazer`, `muffler`, `pocket`, `raglan`, `cardigan`, `bowtie`, `chevron`, `star`, `pinstripe`                                                                                                                             | Chosen by the seed                      |
| `beard`      | `none`, `beard`, `moustache`, `stubble`, `goatee`, `handlebar`                                                                                                                                                                                                                                                                                                         | Chosen by the seed                      |
| `expression` | `calm`, `happy`, `content`, `grin`, `beam`, `laugh`, `giggle`, `love`, `starry`, `proud`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `moody`, `dreamy`, `sleepy`, `yawn`, `shy`, `thinking`, `curious`, `wow`, `oops`, `chuffed`, `gleeful`, `smitten`, `thrilled`, `silly`, `goofy`, `humming`, `sly`, `sassy`, `chill`, `sulky`, `bored`, `awkward` | Chosen by the seed                      |
| `palette`    | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`                                                                                                                                                                                                                                                                                                    | `vivid`: the style's own colours        |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                                                                                                                                                 | `circle`. `none` draws the person alone |

`palette` recolours the finished drawing. Skin and natural hair keep their colours, except in `gray`, which recolours everything. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `gray`.

Skin tone depends only on the seed.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Moji page](https://opaline.inlaylab.dev/styles/moji/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=moji).
