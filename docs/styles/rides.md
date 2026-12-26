# Rides

Small vehicles in a little scene: vans, campers, scooters, trams, boats and a balloon, each with a fleet number on a plate. The body takes the seed's colour; the scheme sets the sky, the ground and the livery.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { rides } from '@inlaylab/opaline/rides'

createAvatar(rides, {
  seed: 'ada@inlay.dev',
  ride: 'tram',
  paint: 'stripe',
  setting: 'town',
})
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={rides}`), and as attributes on `<opaline-avatar look="rides">`.

## Options

| Option    | Values                                                                                                                                             | When unset                        |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `ride`    | `van`, `camper`, `truck`, `treats`, `scooter`, `cargobike`, `car`, `bus`, `tram`, `gondola`, `sailboat`, `tugboat`, `ferry`, `balloon`, `seaplane` | Chosen by the seed                |
| `paint`   | `plain`, `stripe`, `twotone`, `dots`, `waves`                                                                                                      | Chosen by the seed                |
| `setting` | `town`, `hills`, `coast`, `desert`, `snow`                                                                                                         | Chosen by the seed                |
| `scheme`  | `morning`, `sunset`, `mint`, `cobalt`, `sand`, `night`, `blossom`                                                                                  | Chosen by the seed                |
| `palette` | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`                                                 | `vivid`: the style's own colours  |
| `shape`   | `circle`, `squircle`, `square`, `none`                                                                                                             | `circle`. `none` removes the tile |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `inverted`, `earth`, `duo`.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Rides page](https://opaline.inlaylab.dev/styles/rides/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=rides).
