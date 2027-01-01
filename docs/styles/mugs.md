# Mugs

Mugs, teacups, glasses and tumblers with a painted face, and steam that shows the mood.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { mugs } from '@inlaylab/opaline/mugs'

createAvatar(mugs, { seed: 'ada@inlay.dev', form: 'teacup', drink: 'matcha' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={mugs}`), and as attributes on `<opaline-avatar look="mugs">`.

## Options

| Option    | Values                                                                                       | When unset                                         |
| --------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `form`    | `classic`, `bowl`, `latte`, `camp`, `teacup`, `espresso`, `glass`, `tumbler`                 | Chosen by the seed                                 |
| `glaze`   | `plain`, `dip`, `stripes`, `dots`, `terrazzo`, `drip`, `waves`, `checks`, `daisies`, `hills` | Chosen by the seed                                 |
| `drink`   | `coffee`, `latte`, `matcha`, `tea`, `cocoa`, `berry`, `golden`, `milk`                       | Chosen by the seed                                 |
| `face`    | `smile`, `grin`, `asleep`, `wide`, `wink`, `bars`, `wow`, `none`                             | Chosen by the seed                                 |
| `extra`   | `none`, `steam`, `heart`, `zzz`, `spark`                                                     | Chosen by the seed                                 |
| `scheme`  | `cream`, `own`, `mate`, `deep`, `pale`, `terracotta`                                         | Chosen by the seed                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`    | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                        | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`              | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                       | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Mugs page](https://opaline.inlaylab.dev/styles/mugs/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=mugs).
