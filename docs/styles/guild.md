# Guild

Friendly fantasy heroes, bust-length, who break out of their tile. Some wear a rank frame. No weapons and no human skin tones.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { guild } from '@inlaylab/opaline/guild'

createAvatar(guild, { seed: user.id })
createAvatar(guild, { seed: user.id, hero: 'dragon', rank: 'gold' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={guild}`), and as attributes on `<opaline-avatar look="guild">`.

## Options

| Option    | Values                                                                                                                                                                     | When unset                                             |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `hero`    | `elf`, `orc`, `goblin`, `mage`, `knight`, `dwarf`, `fae`, `siren`, `dragon`, `wolf`, `golem`, `slime`, `owl`, `treant`, `lynx`, `frog`, `flame`, `alien`, `cub`, `cyclops` | Chosen by the seed                                     |
| `scheme`  | `arcade`, `forest`, `candy`, `tide`, `ember`, `frost`                                                                                                                      | Chosen by the seed                                     |
| `eyes`    | `keen`, `merry`, `calm`, `wink`, `wide`                                                                                                                                    | Chosen by the seed                                     |
| `mouth`   | `grin`, `smile`, `smirk`, `flat`                                                                                                                                           | Chosen by the seed                                     |
| `rank`    | `none`, `bronze`, `silver`, `gold`, `mythic`                                                                                                                               | Chosen by the seed; about three in seven have no frame |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                            | `vivid`: the style's own colours                       |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                                     | `circle`. `none` removes the tile                      |

`rank` draws a frame around the tile that grows richer from `bronze` to `mythic`. `palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Guild page](https://opaline.inlaylab.dev/styles/guild/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=guild).
