# Migrating to Opaline 3.0

3.0 keeps the API you already use. `createAvatar`, the wrapper components, `look`, `seed`, `palette`, `shape` and `status` work as before. What changes is the art: 25 styles are redrawn, four are retired and five are new, for 62 in all.

## Will your users' avatars change?

That depends on the style you use. A seed draws the same avatar in every 2.x release, and 3.0 is allowed to change that.

| What happens     | Styles                                                                                                                                                                                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nothing changes  | Aura, Contour, Cosmos, Critters, Dinos, Doodle, Folk, Gradient, Guild, Initials, Inkwell, Isometric, Lids, Millefiori, Monoline, Origami, Pals, Patches, Patio, Peekers, Pixel, Plush, Reef, Rides, Shapelings, Snacks, Tiles and Wings draw the same bytes                    |
| A small touch-up | Reel (the same face on the same seed, in more background colours: about six avatars in ten change colour), Moji (the plaster, and the blush on deep skin), Chibi (curly hair), Botanical (the strawberry is gone, because Snacks has one; seeds that had it get another plant) |
| New art          | Automata, Beaks, Beam, Blueprint, Clay, Crew, Faces, Glass, Grain, Halftone, Impasto, Mascots, Massing, Morph, Mugs, Offset, Paws, Pip, Postage, Rovers, Sketch, Sleeves, Socks, Studio and Vapor                                                                              |
| Retired          | Beasties, Blocks, Mood and Visor                                                                                                                                                                                                                                               |

Within 3.x the new output is frozen again, byte for byte, by `frozen-3.json`.

If you store rendered SVGs or PNGs (in a database, a CDN or sent emails), those copies keep the old look until you render them again. Avatars drawn on the fly change as soon as you upgrade. If some users would notice, tell them, or upgrade along with a visible redesign.

### If you need the old avatars

Stay on 2.x. It keeps working and keeps its promise:

```sh
npm i @inlaylab/opaline@^2 @inlaylab/opaline-react@^2
```

## Retired styles

Their imports are gone, so a build that uses one fails with a clear error. In `<opaline-avatar>`, an unknown `look` falls back to Morph.

| You use    | Try                                                                  |
| ---------- | -------------------------------------------------------------------- |
| `visor`    | `automata`: its faces are lit screens, and it takes the same `state` |
| `mood`     | `doodle` or `reel`, which draw only a face                           |
| `beasties` | `clay` or `peekers`                                                  |
| `blocks`   | `shapelings`, or `tiles` for a mark without a face                   |

## Options that changed

An option or value a style no longer knows is ignored, and the seed picks instead. TypeScript points out most of them. The full lists are on each style's page in [docs/styles](../styles).

| Style             | Gone                                                                                                    | Use instead                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Morph             | `family`, `face`, `expression`, `backdrop`, `finish`                                                    | `body`, `eyes`, `mouth`, `pattern`. Gradient still takes `face`, `expression` and `finish` |
| Clay              | `family`, `expression`, `backdrop`, `finish`, and the bodies `jelly`, `hood`, `mochi`                   | Eight new bodies, `eyes`, `mouth`, `pattern`                                               |
| Pip               | `face`, `backdrop`, `finish`                                                                            | Names keep their shape. Use `eyes`, `pattern`, `scheme`                                    |
| Automata          | `body`, `material`, and `tone` as `friendly` or `pro`                                                   | `scheme` for the shell. `tone` is now the background. `state` and `motion` stay            |
| Crew              | `backdrop`, and office clothes in `outfit`                                                              | `outfit` names a job, such as `pilot` or `chef`, and `prop` its tool                       |
| Studio            | `backdrop`, `pattern`, `jewel`                                                                          | `color` and `tone` for the background                                                      |
| Halftone          | `scheme`                                                                                                | `color` and `tone`                                                                         |
| Vapor             | `jewel`, and `glasses: 'none'`                                                                          | The eyes are always behind shades                                                          |
| Sketch            | `glasses`                                                                                               | `extra: 'glasses'`                                                                         |
| Rovers            | `top`, `mouth`, `backdrop`                                                                              | `antenna`, `color`, `tone`                                                                 |
| Massing           | `scheme`, `site`, and the times of day in `backdrop`                                                    | `setting` for the time of day, `material`, and `variant` for what lies beside the building |
| Mascots           | `backdrop`, and `finish` as `flat`, `soft`, `gloss` or `gummy`                                          | `finish` is now the kit: `team`, `natural`, `away` or `hue`                                |
| Grain             | `backdrop`                                                                                              | `color` and `tone`                                                                         |
| Paws              | `fur`, and some coats and ears                                                                          | `mark` adds a marking to any coat, and `mood` sets the face                                |
| Beaks             | `setting`, and the pet birds other than the macaw                                                       | Twelve birds in profile. For a parrot, cockatoo or finch face-on, use Paws                 |
| Glass             | `form` as `crystal`, `hammered` or `liquid`                                                             | `form` names how the panes are cut; `texture`, `card` and `variant` are new                |
| Blueprint         | Every old `object`                                                                                      | Near-future machines. `view` turns them and `finish` sets how they are drawn               |
| The other redraws | Many old values of `scheme`, `eyes`, `mouth` and `hair`                                                 | `color` and `tone` replace the named colour schemes                                        |
| Palettes          | `inverted` and `duo` in Postage, Paws, Beaks, Socks and Impasto, `duo` in Mugs, `inverted` in Blueprint | The other presets                                                                          |

Every redrawn style now takes `color` (ten hues) and `tone` (`pale`, `mid` or `deep`).

### Theming

- `--avatar-bg` is new: it colours the background of the redrawn and new styles.
- `--avatar-c1` is still the body, in every style whose body is one colour. Studio, Crew and the other people never had it.
- Clay no longer reads `--avatar-c2` and `--avatar-c3`.

### Types

The types that listed the values of a redrawn style are gone, such as `CrewHair` or `PawsCoat`. Read them from the options type instead:

```ts
import type { CrewOptions } from '@inlaylab/opaline'

type CrewHair = CrewOptions['hair']
```

`style.options` still lists every value at run time. In Angular, the inputs `jewel`, `site`, `value` and `fur` are gone with the options they set. `NEW_IN_2` in `@inlaylab/opaline/all` is now `NEW_IN_3`.

## New in 3.0

- **Pockets**: 28 round animals, each in somebody's pocket.
- **Softies**: toys sewn by hand from two different cloths.
- **Minis**: tiny whole people on a stand that says what they love.
- **Skies**: soft shapes that hold a whole sky, from sunrise to aurora.
- **Orbits**: suns, planets and craft with moons for eyes, and a traveller going round.
- Critters, Plush, Gradient and Cosmos take `eyes`, for a kind of eye only that style has. The seed never picks them, so nothing changes unless you ask.
- The npm package is about 15% smaller than 2.0.
