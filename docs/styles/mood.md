# Mood

A face and nothing else, on a chunky cut-paper card pressed into a pop-colour tile.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { mood } from '@inlaylab/opaline/mood'

createAvatar(mood, { seed: user.id })
createAvatar(mood, { seed: user.id, expression: 'joy' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={mood}`), and as attributes on `<opaline-avatar look="mood">`.

## Options

| Option       | Values                                                                                                                                                                     | When unset                          |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `expression` | `grin`, `joy`, `love`, `starry`, `shy`, `kiss`, `tongue`, `silly`, `dizzy`, `wow`, `buck`, `puff`, `yum`, `wink`, `smug`, `cool`, `side`, `bored`, `sulk`, `sleepy`, `meh` | Chosen by the seed                  |
| `variant`    | `cartoon`, `kawaii`, `line`                                                                                                                                                | Chosen by the seed                  |
| `scheme`     | `yellow`, `red`, `purple`, `green`, `pink`, `cyan`, `orange`, `teal`, `lime`, `blue`                                                                                       | Chosen by the seed                  |
| `palette`    | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                            | `vivid`: the style's own colours    |
| `shape`      | `circle`, `squircle`, `square`, `none`                                                                                                                                     | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Mood page](https://opaline.inlaylab.dev/styles/mood/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=mood).
