# Pip

Bold geometric shapes with two pill eyes. Reads well at 24px.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { pip } from '@inlaylab/opaline/pip'

createAvatar(pip, { seed: 'ada@inlay.dev', form: 'heart', finish: 'gloss' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={pip}`), and as attributes on `<opaline-avatar look="pip">`.

## Options

| Option    | Values                                                                                                                                  | When unset                                                                          |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `form`    | `circle`, `squircle`, `triangle`, `hexagon`, `diamond`, `heart`, `drop`, `pill`, `dome`, `star`, `clover`, `shield`, `octagon`, `ghost` | Chosen by the seed. `star`, `clover`, `shield`, `octagon` and `ghost` only when set |
| `finish`  | `flat`, `soft`, `gloss`, `gummy`                                                                                                        | `flat`                                                                              |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`                                                                          | `vivid`                                                                             |
| `shape`   | `circle`, `squircle`, `square`                                                                                                          | No tile. A shape adds a soft tinted tile                                            |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Pip has pill eyes instead of expressions.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Pip page](https://inlaylab.github.io/Opaline/styles/pip/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=pip).
