# Glass

Monograms on glass textures for teams, orgs and workspaces: cut crystal, low-poly facets, stained and hammered glass, paper waves and liquid.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { glass } from '@inlaylab/opaline/glass'

createAvatar(glass, { seed: team.id, text: 'Northwind Labs' }) // NL
createAvatar(glass, { seed: team.id, text: 'Platform', form: 'stained' }) // P
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={glass}`), and as attributes on `<opaline-avatar look="glass">`.

## Options

| Option    | Values                                                                | When unset                                                                                      |
| --------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `text`    | A team or company name                                                | The Initials rule on the seed. One word shows its first letter, several show the first and last |
| `form`    | `crystal`, `facets`, `stained`, `hammered`, `waves`, `liquid`         | Chosen by the seed. Every texture fills the whole tile                                          |
| `palette` | `vivid`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth` | `vivid`: the style's own colours                                                                |
| `shape`   | `circle`, `squircle`, `square`, `none`                                | `squircle`. `none` removes the glass and draws the mark in its colour                           |

`palette` recolours the finished drawing. Presets: `vivid`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

The glass colour follows the seed's hue.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Glass page](https://opaline.inlaylab.dev/styles/glass/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=glass).
