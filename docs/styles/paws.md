# Paws

Cats, dogs and rabbits with real coats, ears and fur, in a collar, bandana or bow. Set `text` to stamp a letter on the collar tag.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { paws } from '@inlaylab/opaline/paws'

createAvatar(paws, {
  seed: 'ada@inlay.dev',
  species: 'cat',
  coat: 'ginger',
  wear: 'collar',
  text: 'Ada',
})
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={paws}`), and as attributes on `<opaline-avatar look="paws">`.

## Options

| Option    | Values                                                                                                                                                                                                                    | When unset                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `species` | `cat`, `dog`, `rabbit`                                                                                                                                                                                                    | Chosen by the seed                                                                                       |
| `coat`    | `ginger`, `silver`, `brown`, `tuxedo`, `black`, `white`, `calico`, `point`, `blue`, `tortie`, `golden`, `chocolate`, `cream`, `tan`, `bicolour`, `husky`, `spotted`, `fawn`, `merle`, `agouti`, `grey`, `saddle`, `tawny` | Chosen by the seed from the animal's own coats. Set, any coat draws on any animal in its closest pattern |
| `ears`    | `upright`, `folded`, `tufted`, `floppy`, `button`, `long`, `curly`, `up`, `lop`                                                                                                                                           | Chosen by the seed. Ears from another animal become this animal's closest ears                           |
| `fur`     | `short`, `long`                                                                                                                                                                                                           | Chosen by the seed                                                                                       |
| `wear`    | `collar`, `bandana`, `bow`, `none`                                                                                                                                                                                        | Chosen by the seed                                                                                       |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                                                                                                                        | `vivid`: the style's own colours                                                                         |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                                                                                                    | `circle`. `none` removes the tile                                                                        |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Paws page](https://opaline.inlaylab.dev/styles/paws/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=paws).
