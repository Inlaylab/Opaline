# Clay

Little characters: a jelly body, or a hood with cat, bear or bunny ears.

<img src="../assets/finishes.png" alt="Clay avatars in flat, soft, gloss and gummy finishes" width="100%">

```ts
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'

createAvatar(clay, { seed: 'ada@inlay.dev', body: 'hood', ears: 'bunny', finish: 'gloss' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={clay}`), and as attributes on `<opaline-avatar look="clay">`.

## Options

| Option       | Values                                                                                                                                                                      | When unset                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `body`       | `jelly`, `hood`, `ghost`                                                                                                                                                    | Chosen by the seed. `ghost` only when set                                          |
| `ears`       | `cat`, `bear`, `bunny`, `fox`, `mouse`                                                                                                                                      | Chosen by the seed, hood only. `fox` and `mouse` only when set                     |
| `expression` | `beam`, `content`, `proud`, `dreamy`, `hmm`, `shy`, `sleepy`, `curious`, `oh`, `cheeky`, `wink`, `giggle`, `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn`, `wow` | Chosen by the seed from its mood. The last eight (`starry` to `wow`) only when set |
| `mood`       | `happy`, `calm`, `surprised`, `playful`                                                                                                                                     | Chosen by the seed                                                                 |
| `finish`     | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                            | `soft`                                                                             |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`                                                                                                              | `vivid`                                                                            |
| `shape`      | `circle`, `squircle`, `square`                                                                                                                                              | No tile. A shape adds a soft tinted tile                                           |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Clay page](https://inlaylab.github.io/Opaline/styles/clay/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=clay).
