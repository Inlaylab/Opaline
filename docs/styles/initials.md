# Initials

Readable letters on a seeded tile. The letters clear WCAG AA (4.5:1) on every palette.

<img src="../assets/new-in-1-1.png" alt="What is built in: photo fallback, groups, status badges, initials, bot states, and PNG and JPEG export" width="100%">

```ts
import { createAvatar } from '@inlaylab/opaline'
import { initials } from '@inlaylab/opaline/initials'

createAvatar(initials, { seed: 'ada.lovelace@inlay.dev', shape: 'squircle' }) // AL
createAvatar(initials, { seed: user.id, text: 'Op', palette: 'pastel' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={initials}`), and as attributes on `<opaline-avatar look="initials">`.

## Options

| Option     | Values                                                                                 | When unset                                                                                                                     |
| ---------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `text`     | Any string                                                                             | The first letter of the first and last word of the seed (the part before `@` for an email). Up to 3 characters, shown as given |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `duo` | `vivid`                                                                                                                        |
| `shape`    | `circle`, `squircle`, `square`                                                         | `circle`                                                                                                                       |
| `backdrop` | `sheen`, `split`, `band`                                                               | Chosen by the seed                                                                                                             |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`, `duo`.

`Zoë Nguyễn` gives ZN. Letters are SVG text in the system font, so every script works.

The letter colour is the `--avatar-fg` CSS variable.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Options](../../README.md#options).

See every value drawn on the [Initials page](https://opaline.inlaylab.dev/styles/initials/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=initials).
