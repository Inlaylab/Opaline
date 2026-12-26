# Mascots

Chubby animal team mascots in a team shirt, with one piece of team gear: a cap, a sweatband, a whistle, a medal and more.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { mascots } from '@inlaylab/opaline/mascots'

createAvatar(mascots, { seed: user.id })
createAvatar(mascots, { seed: user.id, animal: 'owl' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={mascots}`), and as attributes on `<opaline-avatar look="mascots">`.

## Options

| Option     | Values                                                                                                                                                                | When unset                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `animal`   | `penguin`, `owl`, `dragon`, `bear`, `bunny`, `frog`, `fox`, `cat`, `tiger`, `elephant`, `unicorn`, `raccoon`, `monkey`, `bee`, `sheep`, `hedgehog`, `turtle`, `hippo` | Chosen by the seed                                                                   |
| `prop`     | `none`, `muffler`, `glasses`, `cap`, `headset`, `bowtie`, `beanie`, `whistle`, `sweatband`, `medal`                                                                   | Chosen by the seed. Frogs and unicorns swap a cap, beanie or sweatband for a muffler |
| `outfit`   | `jersey`, `hoops`, `stripes`, `none`                                                                                                                                  | Chosen by the seed, in the prop's team colour                                        |
| `eyes`     | `round`, `shine`, `happy`, `wink`, `sleepy`                                                                                                                           | Chosen by the seed                                                                   |
| `mouth`    | `smile`, `open`, `grin`, `smirk`, `tongue`, `flat`                                                                                                                    | Chosen by the seed                                                                   |
| `backdrop` | `pastel`, `bright`, `cream`                                                                                                                                           | Chosen by the seed                                                                   |
| `finish`   | `flat`, `soft`, `gloss`, `gummy`                                                                                                                                      | `flat`                                                                               |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                       | `vivid`: the style's own colours                                                     |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                | `circle`. `none` removes the tile                                                    |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Mascots page](https://opaline.inlaylab.dev/styles/mascots/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=mascots).
