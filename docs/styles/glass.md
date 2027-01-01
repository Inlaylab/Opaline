# Glass

A monogram for teams and workspaces, on a plate set into a window of leaded glass.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { glass } from '@inlaylab/opaline/glass'

createAvatar(glass, { seed: team.id, text: 'Northwind Labs', form: 'petals' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={glass}`), and as attributes on `<opaline-avatar look="glass">`.

## Options

| Option    | Values                                                                                         | When unset                                                                                      |
| --------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `text`    | A team or company name                                                                         | The Initials rule on the seed. One word shows its first letter, several show the first and last |
| `form`    | `stained`, `facets`, `lattice`, `fan`, `petals`, `scales`, `slants`, `orbs`, `waves`, `ripple` | Chosen by the seed. How the panes are cut                                                       |
| `card`    | `round`, `gem`, `soft`, `band`                                                                 | Chosen by the seed. The plate behind the letters                                                |
| `variant` | `dark`, `light`, `own`                                                                         | Chosen by the seed. `dark` and `light` set the plate; `own` keeps it in the glass colour        |
| `scheme`  | `own`, `mate`, `jewel`, `frost`, `dusk`                                                        | Chosen by the seed. The colours of the panes                                                    |
| `texture` | `clear`, `ribbed`, `bubbles`, `frosted`                                                        | Chosen by the seed                                                                              |
| `color`   | `coral`, `orange`, `gold`, `green`, `teal`, `sky`, `blue`, `periwinkle`, `purple`, `pink`      | Chosen by the seed: the avatar's main hue                                                       |
| `tone`    | `pale`, `mid`, `deep`                                                                          | Chosen by the seed: a pale, mid or deep background                                              |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `duo`         | `vivid`: the style's own colours                                                                |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                         | `squircle`. `none` leaves the plate alone                                                       |

`palette` recolours the finished drawing. The letters reach 4.5:1 against their plate in every one. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Glass page](https://opaline.inlaylab.dev/styles/glass/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=glass).
