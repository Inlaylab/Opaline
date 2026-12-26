# Doodle

Face-only line drawings with big, expressive features, a few brush marks (a hair flick, an ear, cheek hatching) and a colour look.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { doodle } from '@inlaylab/opaline/doodle'

createAvatar(doodle, { seed: 'ada@inlay.dev', scheme: 'duotone', expression: 'smug' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={doodle}`), and as attributes on `<opaline-avatar look="doodle">`.

## Options

| Option       | Values                                                                                                                                                                                                                                        | When unset                                      |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `expression` | `grin`, `beam`, `laugh`, `hearts`, `wink`, `cheeky`, `whistle`, `smug`, `cool`, `boss`, `meh`, `moody`, `dreamy`, `shook`, `starry`, `chill`, `thinking`, `oops`, `cat`, `blep`, `adore`, `proud`, `fierce`, `sulk`, `sleepy`, `eek`, `dizzy` | Chosen by the seed from its mood                |
| `mood`       | `happy`, `playful`, `attitude`, `moody`, `surprised`                                                                                                                                                                                          | Chosen by the seed                              |
| `scheme`     | `natural`, `bare`, `sepia`, `greyscale`, `duotone`, `muted`, `electric`, `inverted`, `pastel`, `bold`, `sunrise`                                                                                                                              | `natural`                                       |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                                                                               | `vivid`, for `duotone`                          |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                                        | `square`. `none` gives a transparent background |
| `nose`       | `hook`, `button`, `line`, `dot`, `round`, `curve`, `wide`                                                                                                                                                                                     | Chosen by the seed                              |
| `extra`      | `none`, `glasses`, `square`, `freckles`, `cheeks`, `bandaid`, `mole`, `sweat`, `sparkle`, `monocle`                                                                                                                                           | Chosen by the seed                              |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

The `inverted` and `electric` schemes draw light lines meant for a dark page.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Doodle page](https://opaline.inlaylab.dev/styles/doodle/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=doodle).
