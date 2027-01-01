# Roadmap

The next release is 3.0.0: 25 styles redrawn, five new and four retired, for 62 in all. Shipped work is in the [CHANGELOG](CHANGELOG.md). Updated 2027-01-01.

Within 3.x, a seed you already use keeps drawing the same avatar, checked by `frozen-3.json`. Anything that changes an existing seed waits for 4.0.

## 3.x

- New styles and option values, each one opt-in: a seed draws it only when you ask for it, so existing avatars never change.
- Playwright visual regression tests for every style. Exact-byte golden files already run in Chromium, Firefox and WebKit, but they cannot show how a change looks.

## Moved to 4.0

- A smaller core. The preset pass, the colour maths and the status badge ship with every style: the core is 3.0 KB gzipped. Splitting them so an app pays only for what it draws would change what existing calls load.

## Not planned

- Doodle backgrounds (`fill`) were mocked on the 1.3 gate, then dropped on 2026-11-25. Doodle keeps its colour looks.
- Jelly, Duet and Bauhaus styles, and Isometric cubes, cities and stairs, were sketched for 1.4, then dropped on 2026-11-30. Persona was dropped with them, planned again for 1.5 on 2026-12-02, and did not ship.
- The 1.3 plan for Moji (studio-lit busts with a headscarf among its hair styles) was replaced by the 1.4 Moji, which gives no one religious clothing.
- Mesh, Abstract, Softlit, Silk, Pastel, Strata, Emblem, Whirl and Linework were drawn for 2.0 and cut in review.
- `palette` presets on Inkwell were cut in the 2.0 art review: the ink stays black and only the paper tinted, so the presets barely showed.
- An `age` option and a `vitiligo` skin option were drafted for 2.0 and dropped in review: skin patches read as illness. A Hobbies style was sketched with Dinos, Reef, Wings and Rides and not chosen.
