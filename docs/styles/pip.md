# Pip

One bold, simple shape with two pill eyes, made for lists and other small sizes.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { pip } from '@inlaylab/opaline/pip'

createAvatar(pip, { seed: 'ada@inlay.dev', form: 'heart', pattern: 'dip' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={pip}`), and as attributes on `<opaline-avatar look="pip">`.

## Options

| Option    | Values                                                                                                                                            | When unset                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `form`    | `circle`, `squircle`, `triangle`, `hexagon`, `diamond`, `pill`, `dome`, `heart`, `drop`, `star`, `shield`, `octagon`, `ghost`, `pentagon`, `bean` | Chosen by the seed                                                            |
| `eyes`    | `pills`, `tall`, `round`, `wide`, `close`, `aside`, `lean`, `odd`, `happy`, `wink`, `sleepy`, `hopeful`                                           | Chosen by the seed                                                            |
| `pattern` | `plain`, `dip`, `cap`, `side`, `patch`, `band`, `spots`                                                                                           | Chosen by the seed. The second colour                                         |
| `scheme`  | `own`, `mate`, `ink`, `cream`                                                                                                                     | Chosen by the seed, mostly `own`. `own` is the main hue, `mate` its companion |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                         | Chosen by the seed: the avatar's main hue                                     |
| `tone`    | `pale`, `mid`, `deep`                                                                                                                             | Chosen by the seed: a pale, mid or deep background                            |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                   | `vivid`: the style's own colours                                              |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                            | `circle`. `none` removes the tile                                             |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Pip page](https://opaline.inlaylab.dev/styles/pip/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=pip).
