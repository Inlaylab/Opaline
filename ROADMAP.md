# Roadmap

The latest release is 1.3.0 (2026-11-30), and 1.4.0 is in release checks. Shipped work is in the [CHANGELOG](CHANGELOG.md). Updated 2026-12-02.

## Releases

| Release | What                                                                    | Status         |
| ------- | ----------------------------------------------------------------------- | -------------- |
| 1.3.0   | Critters, Cosmos, Folk, Doodle, status badge, gummy finish              | released       |
| 1.4.0   | Moji, Inkwell, Isometric, Contour, Angular group options                | release checks |
| 1.5.0   | Persona, Forma, Automata, Emblem                                        | design         |
| 2.0.0   | Seeds draw the full 1.3 pools; Gradient forms by default; split bundles | planned        |

Within 1.x, a seed you already use keeps drawing the same avatar. Anything that changes an existing seed waits for 2.0, the way DiceBear, Boring Avatars and Jdenticon freeze output within a major version.

## 1.4.0

Built, waiting on two things before release:

- A cultural review of the new styles and the Folk, Cosmos and Critters changes by people outside the project.
- The maintainer's go-ahead to publish.

## 1.5.0

Four new styles for business products, after 1.4.0 ships. No existing seed changes.

- `persona`: professional portraits, from the front or in side profile (`view`).
- `forma`: soft 3D-looking people, drawn with gradients only.
- `automata`: AI and bot identities, `friendly` or `pro`.
- `emblem`: organizations, system users and teams, through `kind`.

The art is in review. A cultural review by people outside the project comes before release, as for 1.4.

## 2.0.0

Every item here changes how existing seeds look or what an import loads, so it needs a major version.

- Bundles get smaller. Since 1.3 the shared faces, the gummy finish, Gradient forms and the status badge ship with every style, so core + morph is 6.56 KB gzipped, up from 4.91 KB in 1.2. Split them so a style pays only for what it draws. In 1.x the split would break calls such as `finish: 'gummy'`, which reach these parts by name.
- Gradient draws its own forms by default (pebble, bean, cloud, leaf, shell, wave, bun, kite, cushion). Without `form`, 1.x keeps the 1.2 outline.
- Seeds draw the full pools that are opt-in in 1.3: 9 Morph families, 14 Pip forms, 3 Clay bodies and 5 ears, and 14 Plush accessories.
- The eight 1.3 expressions join the seeded mood pools.
- A new `frozen-2.json` locks the 2.x output.

## Not planned

- Doodle backgrounds (`fill`) were mocked on the 1.3 gate, then dropped on 2026-11-25. Doodle keeps its colour looks.
- Jelly, Duet and Bauhaus styles, and Isometric cubes, cities and stairs, were sketched for 1.4, then dropped on 2026-11-30. Persona was dropped with them, then planned again for 1.5 on 2026-12-02, with an adult look and a profile view.
- The 1.3 plan for Moji (studio-lit busts with a headscarf among its hair styles) was replaced by the 1.4 Moji, which gives no one religious clothing.

## Not scheduled

- Playwright visual regression tests for every style.
