# Patches

Embroidered patches with a stitched edge: peaks, a rocket, a whale or your own letters, in six cuts.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { patches } from '@inlaylab/opaline/patches'

createAvatar(patches, {
  seed: 'ada@inlay.dev',
  motif: 'letters',
  text: 'Ada Lovelace',
  form: 'shield',
})
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={patches}`), and as attributes on `<opaline-avatar look="patches">`.

## Options

| Option    | Values                                                                                                                                                                                            | When unset                                                                 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `motif`   | `peaks`, `tent`, `wave`, `rocket`, `mushroom`, `book`, `camera`, `rainbow`, `cactus`, `boat`, `bulb`, `fern`, `cup`, `bike`, `campfire`, `compass`, `planet`, `whale`, `kite`, `acorn`, `letters` | Chosen by the seed. The seed never picks `letters`                         |
| `form`    | `round`, `shield`, `arch`, `square`, `oval`, `pennant`                                                                                                                                            | Chosen by the seed                                                         |
| `scheme`  | `trail`, `lake`, `dusk`, `brick`, `sand`, `night`, `rose`, `moss`, `citrus`, `glacier`, `berry`                                                                                                   | Chosen by the seed                                                         |
| `text`    | Any text                                                                                                                                                                                          | For `letters`: the initials of `text`, or of the seed                      |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                                                                                                | `vivid`: the style's own colours                                           |
| `shape`   | `circle`, `squircle`, `square`                                                                                                                                                                    | No tile: the patch alone, slightly turned. A shape lays it on a cloth tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Patches page](https://opaline.inlaylab.dev/styles/patches/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=patches).
