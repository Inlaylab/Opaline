# Automata

Bots for AI agents, friendly or pro, with a state that shows what the agent is doing.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { automata } from '@inlaylab/opaline/automata'

createAvatar(automata, { seed: agent.id, state: 'thinking', tone: 'pro' })
```

Every wrapper takes the same options: as props in React, Vue, Svelte and Angular (`look={automata}`), and as attributes on `<opaline-avatar look="automata">`.

## Options

| Option     | Values                                                                                                                 | When unset                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `head`     | `capsule`, `round`, `square`, `dome`, `tv`, `pebble`, `hex`, `bubble`, `helmet`, `catear`, `tall`, `trapezoid`, `drum` | Chosen by the seed                                                    |
| `antenna`  | `rod`, `twin`, `coil`, `fin`, `loop`, `bulb`, `dish`, `none`                                                           | Chosen by the seed                                                    |
| `ears`     | `disc`, `cup`, `bolt`, `fin`, `headset`, `bar`, `none`                                                                 | Chosen by the seed                                                    |
| `body`     | `none`, `bust`, `arms`                                                                                                 | Chosen by the seed                                                    |
| `tone`     | `friendly`, `pro`                                                                                                      | Chosen by the seed. Each tone has its own eyes, mouths and materials  |
| `material` | `gloss`, `metal`, `matte`                                                                                              | Chosen by the seed, from the tone                                     |
| `state`    | `idle`, `thinking`, `working`, `done`, `alert`, `offline`                                                              | `idle`. Changes only the face, so a bot keeps its look while it works |
| `shape`    | `circle`, `squircle`, `square`, `none`                                                                                 | `squircle`. `none` removes the tile                                   |

Any option you set fixes that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.

The bot's colour follows the seed's hue, so an agent keeps its colour across styles. Automata ignores `palette`.

Every style also takes `seed`, `size`, `status`, `title` and `alt`: see [Customize](../../README.md#customize).

See every value drawn on the [Automata page](https://inlaylab.github.io/Opaline/styles/automata/), or try it in the [playground](https://inlaylab.github.io/Opaline/playground/?style=automata).
