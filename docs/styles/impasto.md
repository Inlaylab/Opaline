# Impasto

Tiny paintings in thick strokes: bouquets, seascapes, orchards and moonlight.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { impasto } from '@inlaylab/opaline/impasto'

createAvatar(impasto, { seed: 'ada@inlay.dev', subject: 'seascape' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={impasto}`), and as attributes on `<opaline-avatar look="impasto">`.

## Options

| Option    | Values                                                                                                                                                               | When unset                          |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `subject` | `bouquet`, `seascape`, `meadow`, `fruit`, `hills`, `boat`, `orchard`, `moonlight`, `sunflower`, `mountains`, `cottage`, `lilies`, `teapot`, `city`, `koi`, `birches` | Chosen by the seed                  |
| `scheme`  | `noon`, `rose`, `dusk`, `sea`, `olive`, `violet`, `clay`                                                                                                             | Chosen by the seed                  |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                                                                   | `vivid`: the style's own colours    |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                               | `squircle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Impasto page](https://opaline.inlaylab.dev/styles/impasto/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=impasto).
