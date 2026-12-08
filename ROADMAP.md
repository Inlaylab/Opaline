# Roadmap

The latest release is 1.5.0 (2026-12-14), with Faces, Automata, Beasties and Glass. Shipped work is in the [CHANGELOG](CHANGELOG.md). Updated 2026-12-14.

The next version is 2.0.0. Within 1.x, a seed you already use keeps drawing the same avatar. Anything that changes an existing seed waits for 2.0, the way DiceBear, Boring Avatars and Jdenticon freeze output within a major version.

## 2.0.0

### New

- 30+ new styles.
- New expressions.
- Fine-tuning of the existing styles and expressions.

### Breaking changes

These change how existing seeds look or what an import loads, so they need a major version.

- Bundles get smaller. Since 1.3 the shared faces, the gummy finish, Gradient forms and the status badge ship with every style, so core + morph is 6.56 KB gzipped, up from 4.91 KB in 1.2. Split them so a style pays only for what it draws. In 1.x the split would break calls such as `finish: 'gummy'`, which reach these parts by name.
- Gradient draws its own forms by default (pebble, bean, cloud, leaf, shell, wave, bun, kite, cushion). Without `form`, 1.x keeps the 1.2 outline.
- Seeds draw the full pools that are opt-in in 1.3: 9 Morph families, 14 Pip forms, 3 Clay bodies and 5 ears, and 14 Plush accessories.
- The eight 1.3 expressions join the seeded mood pools.
- A new `frozen-2.json` locks the 2.x output.

### Maintenance

- Update `next` to 16.4.5 or later in `apps/ssr-next`, the private SSR test app. Version 16.4.4 has seven moderate security advisories. No published package depends on it.
- Playwright visual regression tests for every style.

## Not planned

- Doodle backgrounds (`fill`) were mocked on the 1.3 gate, then dropped on 2026-11-25. Doodle keeps its colour looks.
- Jelly, Duet and Bauhaus styles, and Isometric cubes, cities and stairs, were sketched for 1.4, then dropped on 2026-11-30. Persona was dropped with them, planned again for 1.5 on 2026-12-02, and did not ship.
- The 1.3 plan for Moji (studio-lit busts with a headscarf among its hair styles) was replaced by the 1.4 Moji, which gives no one religious clothing.
