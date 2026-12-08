# Folk

Head-and-shoulders people with funny, moody or cocky faces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { folk } from '@inlaylab/opaline/folk'

createAvatar(folk, { seed: 'ada@inlay.dev', scheme: 'sepia', mood: 'attitude', shape: 'circle' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={folk}`), and as attributes on `<opaline-avatar look="folk">`.

## Options

| Option       | Values                                                                                                                                                           | When unset                                      |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `expression` | `grin`, `beam`, `laugh`, `hearts`, `starry`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `chill`, `thinking`, `moody`, `dreamy`, `shook`, `oops` | Chosen by the seed from its mood                |
| `mood`       | `happy`, `playful`, `attitude`, `moody`, `surprised`                                                                                                             | Chosen by the seed                              |
| `scheme`     | `natural`, `bare`, `sepia`, `greyscale`, `duotone`, `muted`, `electric`, `inverted`, `pastel`, `bold`, `sunrise`                                                 | `duotone`, in the seed's palette hue            |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`                                                                                                   | `vivid`                                         |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                           | `square`. `none` gives a transparent background |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

`inverted` and `electric` draw light lines meant for a dark page.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Folk page](https://inlaylab.github.io/Opaline/styles/folk/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=folk).
