# Automata

Bots for AI agents, friendly or pro, with a state that shows what the agent is doing.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { automata } from '@inlaylab/opaline/automata'

createAvatar(automata, { seed: agent.id, state: 'thinking', tone: 'pro' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={automata}`), and as attributes on `<opaline-avatar look="automata">`.

## Options

| Option     | Values                                                                                                                                                                            | When unset                                                                                                                                                                                                                                                                 |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `head`     | `capsule`, `round`, `square`, `dome`, `tv`, `pebble`, `hex`, `bubble`, `helmet`, `catear`, `tall`, `trapezoid`, `drum`, `oval`, `bell`, `octagon`, `flat`, `tri`, `bulb`, `cloud` | Chosen by the seed                                                                                                                                                                                                                                                         |
| `antenna`  | `rod`, `twin`, `coil`, `fin`, `loop`, `bulb`, `dish`, `star`, `prong`, `sprout`, `horns`, `none`                                                                                  | Chosen by the seed                                                                                                                                                                                                                                                         |
| `ears`     | `disc`, `cup`, `bolt`, `fin`, `headset`, `bar`, `gear`, `lamp`, `wing`, `ring`, `none`                                                                                            | Chosen by the seed                                                                                                                                                                                                                                                         |
| `body`     | `none`, `bust`, `arms`                                                                                                                                                            | Chosen by the seed                                                                                                                                                                                                                                                         |
| `tone`     | `friendly`, `pro`                                                                                                                                                                 | Chosen by the seed. Each tone has its own eyes, mouths and materials                                                                                                                                                                                                       |
| `material` | `gloss`, `metal`, `matte`                                                                                                                                                         | Chosen by the seed, from the tone                                                                                                                                                                                                                                          |
| `state`    | `idle`, `thinking`, `working`, `done`, `alert`, `offline`                                                                                                                         | `idle`. Changes only the colour of the face and lamp; eyes and mouth stay                                                                                                                                                                                                  |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                                                                            | `squircle`. `none` removes the tile                                                                                                                                                                                                                                        |
| `eyes`     | `pill`, `dot`, `ring`, `arc`, `line`, `slit`, `square`, `visor`, `toy`, `heart`, `scanner`, `star`, `wide`, `half`, `diamond`, `pixel`, `plus`, `caret`                           | Chosen by the seed                                                                                                                                                                                                                                                         |
| `mouth`    | `smile`, `open`, `line`, `grin`, `wave`, `cat`, `grille`, `zigzag`, `ring`, `smirk`, `wide`, `none`                                                                               | Chosen by the seed                                                                                                                                                                                                                                                         |
| `palette`  | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`                                                                                                   | `vivid`: the style's own colours                                                                                                                                                                                                                                           |
| `motion`   | `none`, `idle`                                                                                                                                                                    | `none`: still. `idle` adds a slow blink and a small movement for the `state`: idle bobs, thinking pulses its mouth, working scans, done nods, alert and offline glow. CSS inside the SVG, scoped to the instance, off under reduced motion. PNG and JPEG are a still frame |

`palette` recolours the finished drawing. Presets: `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono`, `bold`, `earth`.

The bot's colour follows the seed's hue, so an agent keeps its colour across styles.

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Automata page](https://opaline.inlaylab.dev/styles/automata/), or try it in the [playground](https://opaline.inlaylab.dev/playground/?style=automata).
