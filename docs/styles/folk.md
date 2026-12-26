# Folk

Head-and-shoulders people with funny, moody or cocky faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { folk } from '@inlaylab/opaline/folk'

createAvatar(folk, { seed: 'ada@inlay.dev', scheme: 'sepia', mood: 'attitude', shape: 'circle' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={folk}`), and as attributes on `<opaline-avatar look="folk">`.

## Options

| Option       | Values                                                                                                                                                                                                                                        | When unset                                      |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `expression` | `grin`, `beam`, `laugh`, `hearts`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `moody`, `dreamy`, `shook`, `starry`, `chill`, `thinking`, `oops`, `cat`, `blep`, `adore`, `proud`, `fierce`, `sulk`, `sleepy`, `eek`, `dizzy` | Chosen by the seed from its mood                |
| `mood`       | `happy`, `playful`, `attitude`, `moody`, `surprised`                                                                                                                                                                                          | Chosen by the seed                              |
| `scheme`     | `natural`, `bare`, `sepia`, `greyscale`, `duotone`, `muted`, `electric`, `inverted`, `pastel`, `bold`, `sunrise`                                                                                                                              | `duotone`, in the seed's palette hue            |
| `palette`    | `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `electric`, `mono`                                                                                                                                                               | `vivid`                                         |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                        | `square`. `none` gives a transparent background |
| `hair`       | `short`, `curly`, `bob`, `long`, `bun`, `spiky`, `puffs`, `buzz`, `bald`, `shag`, `afro`, `ponytail`, `braids`, `quiff`, `pixie`, `wavy`, `crest`, `locs`, `pigtails`, `mullet`, `bangs`, `sidepart`, `curtains`, `coils`                     | Chosen by the seed                              |
| `outfit`     | `crew`, `collar`, `hoodie`, `stripes`, `overalls`, `vneck`, `turtle`, `blazer`, `muffler`, `pocket`                                                                                                                                           | Chosen by the seed                              |
| `beard`      | `none`, `beard`, `moustache`, `stubble`, `goatee`, `handlebar`                                                                                                                                                                                | Chosen by the seed                              |
| `glasses`    | `none`, `round`, `square`, `cateye`                                                                                                                                                                                                           | Chosen by the seed                              |

`palette` recolours the finished drawing. Skin and natural hair keep their colours. Presets: `vivid`, `pastel`, `muted`, `warm`, `cool`, `bold`, `earth`, `electric`, `mono`.

The `inverted` and `electric` schemes draw light lines meant for a dark page.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Folk page](https://opaline.inlaylab.dev/styles/folk/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=folk).
