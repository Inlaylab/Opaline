# Sleeves

Record covers with the vinyl sliding out. Set `text` for a cover title.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { sleeves } from '@inlaylab/opaline/sleeves'

createAvatar(sleeves, { seed: 'ada@inlay.dev', art: 'sunset', vinyl: 'marble' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={sleeves}`), and as attributes on `<opaline-avatar look="sleeves">`.

## Options

| Option    | Values                                                                                             | When unset                       |
| --------- | -------------------------------------------------------------------------------------------------- | -------------------------------- |
| `art`     | `sunset`, `arcs`, `bloom`, `stairs`, `waves`, `grid`, `peaks`, `halves`, `rays`, `pebbles`         | Chosen by the seed               |
| `vinyl`   | `black`, `colour`, `split`, `splatter`, `marble`                                                   | Chosen by the seed               |
| `view`    | `sleeve`, `disc`                                                                                   | Chosen by the seed               |
| `scheme`  | `tangerine`, `aqua`, `plum`, `cobalt`, `moss`, `rose`, `mono`, `night`                             | Chosen by the seed               |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo` | `vivid`: the style's own colours |
| `shape`   | `circle`, `squircle`, `square`                                                                     | No tile. A shape adds one        |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Sleeves page](https://opaline.inlaylab.dev/styles/sleeves/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=sleeves).
