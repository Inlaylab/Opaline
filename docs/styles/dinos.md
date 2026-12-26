# Dinos

Chunky, friendly dinosaur portraits with frills, plates, sails and crests, each in a small prehistoric scene.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { dinos } from '@inlaylab/opaline/dinos'

createAvatar(dinos, { seed: 'ada@inlay.dev', kind: 'frill', wear: 'bow', setting: 'volcano' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={dinos}`), and as attributes on `<opaline-avatar look="dinos">`.

## Options

| Option     | Values                                                                                                 | When unset                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| `kind`     | `jaws`, `frill`, `spikes`, `plates`, `longneck`, `crest`, `sail`, `armour`, `dome`, `raptor`, `helmet` | Chosen by the seed                                                            |
| `markings` | `plain`, `spots`, `stripes`, `patches`, `rings`                                                        | Chosen by the seed                                                            |
| `eyes`     | `round`, `sleepy`, `wink`, `bright`                                                                    | Chosen by the seed                                                            |
| `wear`     | `none`, `bandana`, `bow`, `glasses`, `flower`                                                          | Chosen by the seed                                                            |
| `setting`  | `volcano`, `ferns`, `palms`, `lake`, `moon`                                                            | Chosen by the seed                                                            |
| `scheme`   | `fern`, `lagoon`, `sunset`, `plum`, `clay`, `candy`, `dusk`, `noon`                                    | Chosen by the seed. The scene's colours; the dinosaur keeps the seed's colour |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`     | `vivid`: the style's own colours                                              |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                 | `circle`. `none` drops the crop: the scene fills the square                   |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

The dinosaur's body is the seed's own colour, the same one it gets in every style, and is themeable as `--avatar-c1`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Dinos page](https://opaline.inlaylab.dev/styles/dinos/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=dinos).
