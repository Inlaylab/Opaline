# Paws

Pets and birds: cat, dog, rabbit, fox, bear, parrot, cockatoo, finch and owl. Any animal takes any coat, marking, mood and neckwear.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { paws } from '@inlaylab/opaline/paws'

createAvatar(paws, { seed: 'ada@inlay.dev', species: 'owl', coat: 'slate', mark: 'spots' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={paws}`), and as attributes on `<opaline-avatar look="paws">`.

## Options

| Option    | Values                                                                                                                                          | When unset                                         |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `species` | `cat`, `dog`, `rabbit`, `fox`, `bear`, `parrot`, `cockatoo`, `finch`, `owl`                                                                     | Chosen by the seed                                 |
| `mark`    | `plain`, `patch`, `mask`, `blaze`, `stripes`, `spots`, `tips`                                                                                   | Chosen by the seed                                 |
| `mood`    | `alert`, `happy`, `sleepy`, `side`, `tongue`, `wink`                                                                                            | Chosen by the seed                                 |
| `wear`    | `none`, `collar`, `bandana`, `bow`, `muffler`                                                                                                   | Chosen by the seed                                 |
| `ears`    | `up`, `fold`, `one`                                                                                                                             | Chosen by the seed                                 |
| `coat`    | `ginger`, `grey`, `black`, `white`, `cream`, `brown`, `golden`, `chestnut`, `slate`, `sand`, `green`, `blue`, `yellow`, `pink`, `red`, `violet` | Chosen by the seed                                 |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`                                                       | Chosen by the seed: the avatar's main hue          |
| `tone`    | `pale`, `mid`, `deep`                                                                                                                           | Chosen by the seed: a pale, mid or deep background |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                 | `vivid`: the style's own colours                   |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                          | `circle`. `none` removes the tile                  |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Paws page](https://opaline.inlaylab.dev/styles/paws/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=paws).
