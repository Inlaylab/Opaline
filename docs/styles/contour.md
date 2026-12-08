# Contour

A contour map of a made-up land, in the seed's hue.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { contour } from '@inlaylab/opaline/contour'

createAvatar(contour, { seed: 'ada@inlay.dev', terrain: 'lakes', shape: 'circle' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={contour}`), and as attributes on `<opaline-avatar look="contour">`.

## Options

| Option    | Values                                                         | When unset                                                   |
| --------- | -------------------------------------------------------------- | ------------------------------------------------------------ |
| `terrain` | `layers`, `island`, `lakes`, `thermal`                         | Chosen by the seed                                           |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono` | `vivid`                                                      |
| `shape`   | `circle`, `squircle`, `square`                                 | `square`. Contour always fills its tile, so it has no `none` |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every browser draws the same contours.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Contour page](https://inlaylab.github.io/Opaline/styles/contour/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=contour).
