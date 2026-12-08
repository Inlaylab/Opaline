# Glass

Liquid-glass monograms for teams, orgs and workspaces.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { glass } from '@inlaylab/opaline/glass'

createAvatar(glass, { seed: team.id, text: 'Northwind Labs' }) // NL
createAvatar(glass, { seed: team.id, text: 'Platform', form: 'disc' }) // P
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={glass}`), and as attributes on `<opaline-avatar look="glass">`.

## Options

| Option  | Values                                 | When unset                                                                                      |
| ------- | -------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `text`  | A team or company name                 | The Initials rule on the seed. One word shows its first letter, several show the first and last |
| `form`  | `panel`, `disc`, `drop`, `full`        | Chosen by the seed. `full` fills the whole tile                                                 |
| `shape` | `circle`, `squircle`, `square`, `none` | `squircle`. `none` removes the tile                                                             |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

The glass colour follows the seed's hue. Glass ignores `palette`.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Glass page](https://inlaylab.github.io/Opaline/styles/glass/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=glass).
