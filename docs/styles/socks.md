# Socks

Silly sock puppets with googly eyes, knitted patterns and yarn hair.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { socks } from '@inlaylab/opaline/socks'

createAvatar(socks, { seed: 'ada@inlay.dev', knit: 'argyle', eyes: 'googly' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={socks}`), and as attributes on `<opaline-avatar look="socks">`.

## Options

| Option    | Values                                                                                                                           | When unset                                                                                                                                                     |
| --------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eyes`    | `googly`, `buttons`, `pompom`, `sleepy`, `mismatch`, `dizzy`, `glasses`, `cyclops`, `lashes`, `stalks`                           | Chosen by the seed                                                                                                                                             |
| `top`     | `yarn`, `crest`, `pigtails`, `bow`, `party`, `bobble`, `none`, `propeller`, `flower`, `curls`, `antennae`, `crown`, `headphones` | Chosen by the seed                                                                                                                                             |
| `knit`    | `stripes`, `dots`, `argyle`, `ribbed`, `plain`, `hearts`, `zigzag`, `patchwork`, `diamonds`                                      | Chosen by the seed                                                                                                                                             |
| `mouth`   | `grin`, `tongue`, `gasp`, `tooth`, `zip`, `bubble`, `moustache`                                                                  | Chosen by the seed                                                                                                                                             |
| `nose`    | `none`, `pompom`, `button`, `felt`                                                                                               | Chosen by the seed                                                                                                                                             |
| `wear`    | `none`, `bowtie`, `muffler`, `badge`                                                                                             | Chosen by the seed                                                                                                                                             |
| `scheme`  | `mustard`, `teal`, `red`, `lilac`, `oat`, `pink`, `green`, `navy`, `grey`, `mint`, `plum`, `lime`, `coral`, `cream`              | Chosen by the seed                                                                                                                                             |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                               | `vivid`: the style's own colours                                                                                                                               |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                           | `circle`. `none` removes the tile                                                                                                                              |
| `motion`  | `none`, `idle`                                                                                                                   | `none`: still. `idle` adds a slow blink and a small sway. CSS inside the SVG, scoped to the instance, off under reduced motion. PNG and JPEG are a still frame |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Socks page](https://opaline.inlaylab.dev/styles/socks/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=socks).
