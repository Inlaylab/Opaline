# Doodle

Face-only line drawings with big, expressive features and a colour look.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { doodle } from '@inlaylab/opaline/doodle'

createAvatar(doodle, { seed: 'ada@inlay.dev', scheme: 'duotone', expression: 'smug' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={doodle}`), and as attributes on `<opaline-avatar look="doodle">`.

## Options

| Option       | Values                                                                                                                                                           | When unset                                      |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `expression` | `grin`, `beam`, `laugh`, `hearts`, `starry`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `chill`, `thinking`, `moody`, `dreamy`, `shook`, `oops` | Chosen by the seed from its mood                |
| `mood`       | `happy`, `playful`, `attitude`, `moody`, `surprised`                                                                                                             | Chosen by the seed                              |
| `scheme`     | `natural`, `bare`, `sepia`, `greyscale`, `duotone`, `muted`, `electric`, `inverted`, `pastel`, `bold`, `sunrise`                                                 | `natural`                                       |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`                                                                                                   | `vivid`, for `duotone`                          |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                           | `square`. `none` gives a transparent background |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

`inverted` and `electric` draw light lines meant for a dark page.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Doodle page](https://inlaylab.github.io/Opaline/styles/doodle/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=doodle).
