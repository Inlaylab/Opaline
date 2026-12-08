# Moji

Bright cartoon people with big hair, bold outfits and a face for every mood.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { moji } from '@inlaylab/opaline/moji'

createAvatar(moji, { seed: 'ada@inlay.dev', hair: 'curls', outfit: 'hoodie', expression: 'grin' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={moji}`), and as attributes on `<opaline-avatar look="moji">`.

## Options

| Option       | Values                                                                                                                                                                                                                                 | When unset                              |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `hair`       | `crop`, `quiff`, `part`, `curls`, `afro`, `bob`, `bangs`, `long`, `waves`, `bun`, `buns`, `pony`, `braids`, `buzz`, `bald`, `pixie`, `mullet`, `undercut`, `shag`, `headband`, `cap`, `bucket`, `beanie`                               | Chosen by the seed                      |
| `outfit`     | `crew`, `turtle`, `hoodie`, `collar`, `stripe`, `vee`, `dungaree`, `polka`, `block`, `check`, `varsity`, `zip`, `tiedye`, `puffer`, `heart`                                                                                            | Chosen by the seed                      |
| `expression` | `calm`, `happy`, `content`, `grin`, `beam`, `laugh`, `giggle`, `love`, `starry`, `proud`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `moody`, `dreamy`, `sleepy`, `yawn`, `shy`, `thinking`, `curious`, `wow`, `oops` | Chosen by the seed                      |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                 | `circle`. `none` draws the person alone |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Moji colours hair, skin and clothes on its own and ignores `palette`. Skin tone depends only on the seed.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Moji page](https://inlaylab.github.io/Opaline/styles/moji/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=moji).
