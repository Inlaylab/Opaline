# @inlaylab/opaline

Seeded SVG avatars with zero dependencies. The same seed always gives the same avatar.

```sh
npm i @inlaylab/opaline
```

```ts
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'

const avatar = createAvatar(clay, { seed: 'ada@inlay.dev', ears: 'bunny' })
avatar.svg // '<svg …>'
avatar.toJSON() // { style: 'clay', seed: 'ada@inlay.dev', ears: 'bunny', … }
```

There are 62 styles, each its own import such as `@inlaylab/opaline/clay` or `/moji`, so you ship only what you use. `@inlaylab/opaline/all` exports them all by name as `STYLES`, for pickers and playgrounds. The [style list](https://github.com/Inlaylab/Opaline#styles) links to a page for each one.

Every style takes `seed`, `size`, `palette`, `shape`, `status`, `title` and `alt`. Its other options, such as Clay's `body` or Moji's `hair`, are on its page and in `style.options`, which lists every value they take. Any option you set fixes that part; the seed fills in the rest. `LookOptions` is the type with all of them, and `OPTION_NAMES` has their names.

`status: 'online' | 'away' | 'busy' | 'offline'` draws a presence badge, except below 20px. With `title`, the label reads `Ada (away)`.

The main colors come out as CSS variables, such as `var(--avatar-c1, #hex)`, so you can theme avatars. `--avatar-c1` is the body, in the 19 styles whose body is one color, and `--avatar-bg` is the background.

Initials letters are a deep shade of the tile's hue that clears WCAG AA (4.5:1) on every palette. Set `--avatar-fg` to change them.

`toPng` and `toJpeg` from `@inlaylab/opaline/raster` render a PNG or a JPEG in the browser. On the server, `forRaster` bakes in the colors for a rasterizer such as resvg.

```ts
import { forRaster, toJpeg, toPng } from '@inlaylab/opaline/raster'

const blob = await toPng(avatar, { size: 512 }) // browser
const jpeg = await toJpeg(avatar, { size: 512, background: '#fff' }) // browser, no transparency
const png = new Resvg(forRaster(avatar, { size: 512 })).render().asPng() // server, @resvg/resvg-js
```

`avatarGroup(members, { max, size, shape })` is the layout every wrapper's group component shares. It returns which avatars to show, the `+N` count and the inline CSS.

The same seed and options give a byte-identical SVG in every 3.x release. 3.0 redrew 25 styles; staying on 2.x keeps the old avatars. See [Migrating to 3.0](https://github.com/Inlaylab/Opaline/blob/main/docs/guides/migrating-to-3.md).

[Playground and docs](https://opaline.inlaylab.dev/) · [GitHub](https://github.com/Inlaylab/Opaline) · [Changelog](https://github.com/Inlaylab/Opaline/blob/main/CHANGELOG.md) · MIT for code and art.
