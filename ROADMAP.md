# Roadmap

The latest release is 1.3.0 (2026-11-30), and 1.4.0 is next. Shipped work is in the [CHANGELOG](CHANGELOG.md). Updated 2026-11-30.

## Releases

| Release | What                                                       | Status   |
| ------- | ---------------------------------------------------------- | -------- |
| 1.3.0   | Critters, Cosmos, Folk, Doodle, status badge, gummy finish | released |
| 1.4.0   | Moji, smaller bundles, Angular group options               | planned  |
| 2.0.0   | Seeds draw the full 1.3 pools; Gradient forms by default   | planned  |

Within 1.x, a seed you already use keeps drawing the same avatar. Anything that changes an existing seed waits for 2.0, the way DiceBear, Boring Avatars and Jdenticon freeze output within a major version.

## 1.4.0

This is an outline. Expand it into tasks and agree on them before building.

1. Moji is a style of profile-photo busts in soft studio light, on a soft gradient circle. It has thirteen hair styles (one is a headscarf), four necklines, glasses and earrings, and uses the 18 Folk and Doodle expressions. Moji keeps its light, so it takes only the `natural` and `bare` colour looks and the wall looks (`pastel`, `bold`, `sunrise`), plus the tile shapes. It was mocked on the 1.3 design gate and moved out of 1.3 on 2026-11-25.
2. Bundles get smaller. 1.3 ships the new faces, the gummy finish, Gradient forms and the status badge with every style, so core + morph grew from 4.91 to 6.61 KB gzipped. Split them so a style pays only for what it draws, and bring the `.size-limit.json` budgets back down.
3. The Angular group accepts `shape: 'none'` and passes the per-style options (`material`, `scheme`, `animal` and the rest) to its members, as the React, Vue and Svelte groups do.

1.4.0 ships when `pnpm check` is green, `test/frozen-1.json` is unchanged, the size budgets are lower than in 1.3, and Moji is approved on a design gate sheet at 24px.

## 2.0.0

Every item here changes how existing seeds look, so it needs a major version.

- Gradient draws its own forms by default (pebble, bean, cloud, leaf, shell, wave, bun, kite, cushion). Without `form`, 1.x keeps the 1.2 outline.
- Seeds draw the full pools that are opt-in in 1.3: 9 Morph families, 14 Pip forms, 3 Clay bodies and 5 ears, and 14 Plush accessories.
- The eight 1.3 expressions join the seeded mood pools.
- A new `frozen-2.json` locks the 2.x output.

## Not planned

- Doodle backgrounds (`fill`) were mocked on the 1.3 gate, then dropped on 2026-11-25. Doodle keeps its colour looks.

## Not scheduled

- Playwright visual regression tests for every style.
