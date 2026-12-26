# Aura

A glowing orb of blended colour. No face, just light.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { aura } from '@inlaylab/opaline/aura'

createAvatar(aura, { seed: 'ada@inlay.dev', palette: 'electric' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={aura}`), and as attributes on `<opaline-avatar look="aura">`.

## Options

| Option    | Values                                                                                 | When unset         |
| --------- | -------------------------------------------------------------------------------------- | ------------------ |
| `form`    | `orb`, `horizon`, `twin`, `aurora`, `foil`                                             | Chosen by the seed |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `duo` | `vivid`            |
| `shape`   | `circle`, `squircle`, `square`                                                         | `circle`           |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Aura page](https://opaline.inlaylab.dev/styles/aura/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=aura).
