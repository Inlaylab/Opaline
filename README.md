<p align="center">
  <img src="docs/assets/cover.png" alt="Give every user a face: one person drawn in all nineteen Opaline styles" width="100%">
</p>

<p align="center">
  Seeded SVG avatars for React, Vue, Angular, Svelte and Web Components.<br>
  The same seed always gives the same avatar. MIT for code and art.
</p>

<p align="center">
  <a href="https://inlaylab.github.io/Opaline/"><b>Live demo</b></a> ·
  <a href="https://inlaylab.github.io/Opaline/playground/">Playground</a> ·
  <a href="https://inlaylab.github.io/Opaline/docs/">Docs</a> ·
  <a href="docs/guides/README.md">Guides</a> ·
  <a href="https://inlaylab.github.io/Opaline/compare/">Compare</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@inlaylab/opaline"><img src="https://img.shields.io/npm/v/@inlaylab/opaline?color=0b6bb0&label=npm" alt="npm version"></a>
  <a href="https://bundlephobia.com/package/@inlaylab/opaline"><img src="https://img.shields.io/bundlephobia/minzip/@inlaylab/opaline?color=0b6bb0&label=size" alt="bundle size"></a>
  <img src="https://img.shields.io/badge/dependencies-0-0b6bb0" alt="zero dependencies">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0b6bb0" alt="MIT license"></a>
</p>

Opaline turns any string (an email, a user ID, a username) into an SVG avatar. Pass the same string again and you get the same avatar, byte for byte, on the server and in every browser. Users who never upload a photo get their own face instead of a grey silhouette.

```ts
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'

const { svg } = createAvatar(clay, { seed: 'ada@inlay.dev' })
```

<img src="docs/assets/code.png" alt="createAvatar code next to the avatar it generates" width="100%">

## Install

Pick the package for your framework. Each one installs the core.

| Framework      | Install                           | Needs                       | Guide                                           |
| -------------- | --------------------------------- | --------------------------- | ----------------------------------------------- |
| React          | `npm i @inlaylab/opaline-react`   | React 18                    | [React](docs/guides/react.md)                   |
| Vue            | `npm i @inlaylab/opaline-vue`     | Vue 3.5                     | [Vue](docs/guides/vue.md)                       |
| Angular        | `npm i @inlaylab/opaline-angular` | Angular 20 (`>=20.0.0 <23`) | [Angular](docs/guides/angular.md)               |
| Svelte         | `npm i @inlaylab/opaline-svelte`  | Svelte 5.20                 | [Svelte](docs/guides/svelte.md)                 |
| Web Components | `npm i @inlaylab/opaline-element` | Any modern browser          | [Web Components](docs/guides/web-components.md) |
| No framework   | `npm i @inlaylab/opaline`         | Nothing                     | [Quick start](#quick-start)                     |

Every package is an ES module with zero dependencies.

## Quick start

Every component takes `seed`, `look` (the style), and optionally `src` (a photo, shown once it loads) and `alt`.

<details open>
<summary><b>React</b></summary>

```tsx
import { Avatar } from '@inlaylab/opaline-react'
import { clay } from '@inlaylab/opaline/clay'

;<Avatar seed={user.email} look={clay} src={user.photo} alt={user.name} />
```

</details>

<details>
<summary><b>Vue</b></summary>

```vue
<script setup>
import { Avatar } from '@inlaylab/opaline-vue'
import { clay } from '@inlaylab/opaline/clay'
</script>

<template>
  <Avatar :seed="user.email" :look="clay" :src="user.photo" :alt="user.name" />
</template>
```

If you mount several Vue apps on one page, give each one a prefix so their gradient IDs can't clash: `app.config.idPrefix = 'sidebar'`.

</details>

<details>
<summary><b>Svelte</b></summary>

```svelte
<script>
  import { Avatar } from '@inlaylab/opaline-svelte'
  import { clay } from '@inlaylab/opaline/clay'
</script>

<Avatar seed={user.email} look={clay} src={user.photo} alt={user.name} />
```

</details>

<details>
<summary><b>Angular</b></summary>

```ts
import { Component } from '@angular/core'
import { OpalineAvatar } from '@inlaylab/opaline-angular'
import { clay } from '@inlaylab/opaline/clay'

@Component({
  selector: 'app-user-avatar',
  imports: [OpalineAvatar],
  template: `<op-avatar [seed]="email" [look]="clay" [src]="photo" alt="Ada" />`,
})
export class UserAvatar {
  protected readonly clay = clay
  email = 'ada@inlay.dev'
  photo?: string
}
```

</details>

<details>
<summary><b>Web Component</b></summary>

```html
<script type="module">
  import '@inlaylab/opaline-element'
</script>

<opaline-avatar seed="ada@inlay.dev" look="clay" size="64" alt="Ada"></opaline-avatar>
```

</details>

<details>
<summary><b>Plain JavaScript</b></summary>

```ts
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'

const { svg } = createAvatar(clay, { seed: 'ada@inlay.dev' })
```

`svg` is a plain string: put it in HTML, save it as a file or send it in an email.

</details>

## Styles

<img src="docs/assets/styles.png" alt="All nineteen styles on colour tiles" width="100%">

Each style is its own import, `@inlaylab/opaline/<style>`, so you ship only the ones you use. Each name links to a page with its options and every value they take. You can also try them in the [playground](https://inlaylab.github.io/Opaline/playground/).

| Kind             | Styles                                                                                                                                                                                                           |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| People           | [Moji](docs/styles/moji.md), [Inkwell](docs/styles/inkwell.md), [Folk](docs/styles/folk.md), [Doodle](docs/styles/doodle.md), [Faces](docs/styles/faces.md)                                                      |
| Characters       | [Critters](docs/styles/critters.md), [Plush](docs/styles/plush.md), [Clay](docs/styles/clay.md), [Isometric](docs/styles/isometric.md), [Automata](docs/styles/automata.md), [Beasties](docs/styles/beasties.md) |
| Shapes           | [Gradient](docs/styles/gradient.md), [Morph](docs/styles/morph.md), [Pip](docs/styles/pip.md), [Cosmos](docs/styles/cosmos.md)                                                                                   |
| Colour & letters | [Aura](docs/styles/aura.md), [Contour](docs/styles/contour.md), [Initials](docs/styles/initials.md), [Glass](docs/styles/glass.md)                                                                               |

Use Automata for AI agents and bots (it takes a `state` such as `thinking`), and Initials or Glass for teams and workspaces.

## Options

Every style takes these. A style's own options, such as Clay's `body` or Moji's `hair`, are on its page.

```ts
createAvatar(clay, { seed: 'ada@inlay.dev', shape: 'squircle', status: 'online', alt: 'Ada' })
```

| Option               | Values                                                         | When unset                                                         |
| -------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------ |
| `seed`               | Any string or number                                           | Emails are lower-cased and whitespace trimmed                      |
| `size`               | Pixels                                                         | `64` (`40` in groups)                                              |
| `shape`              | `circle`, `squircle`, `square`, `none`                         | Each style's own default, on its page                              |
| `palette`            | `vivid`, `pastel`, `electric`, `muted`, `warm`, `cool`, `mono` | `vivid`. Styles that colour each part on their own ignore it       |
| `finish`             | `flat`, `soft`, `gloss`, `gummy`                               | Morph, Gradient, Pip, Clay and Critters only                       |
| `expression`, `mood` | Each style's own list                                          | Chosen by the seed                                                 |
| `status`             | `online`, `away`, `busy`, `offline`                            | No badge                                                           |
| `title`, `alt`       | Any string                                                     | With either, screen readers hear it, with the status: `Ada (away)` |

Any option you set fixes that part; the seed fills in the rest. A value a style does not know falls back to the seeded one, so a typo never throws.

A seed keeps its hue in every style that reads `palette`, so switching styles never recolours your users.

### Theming

Colours come out as CSS variables, so you can restyle avatars without rebuilding them.

| Variable                               | Colours                                            |
| -------------------------------------- | -------------------------------------------------- |
| `--avatar-c1`                          | The body                                           |
| `--avatar-c2`                          | The arms and ears (Clay), the gummy centre (Plush) |
| `--avatar-c3`                          | The hood opening (Clay)                            |
| `--avatar-fg`                          | The Initials letters                               |
| `--avatar-ring`                        | The ring between grouped avatars                   |
| `--avatar-more-bg`, `--avatar-more-fg` | The `+N` chip in a group                           |

## Avatar groups

Overlapping avatars with a `+N` chip for everyone past `max`. Members are seeds, or `{ seed, src, alt, status }`.

```tsx
import { AvatarGroup } from '@inlaylab/opaline-react' // also in -vue and -svelte

;<AvatarGroup look={clay} members={team.map((u) => u.email)} max={4} alt="Project members" />
```

```html
<opaline-avatar-group look="clay" max="4" alt="Project members">
  <opaline-avatar seed="ada@inlay.dev"></opaline-avatar>
  <opaline-avatar seed="grace@inlay.dev"></opaline-avatar>
</opaline-avatar-group>
```

Angular: `<op-avatar-group [members]="people" [look]="clay" max="4" />`.

## PNG export

For places that take no SVG, such as profile photo uploads, social cards and push notifications.

```ts
import { forRaster, toPng } from '@inlaylab/opaline/png'

// Browser: returns a Blob.
const png = await toPng(createAvatar(clay, { seed }), { size: 512 })

// Server: bake the colours in, then use a rasterizer such as @resvg/resvg-js.
const buffer = new Resvg(forRaster(createAvatar(clay, { seed }), { size: 512 })).render().asPng()
```

Pass `vars: { '--avatar-c1': '#7c3aed' }` to bake theme colours into the image.

## What Opaline promises

<img src="docs/assets/ssr.png" alt="The server and the browser render the same bytes for the same seed" width="100%">

- The same seed and options give byte-identical output in every 1.x release, on the server and in every browser. A checksum test in CI holds us to it; changing the output needs a new major version. The one exception: 1.1.1 darkened the Initials letters for contrast.
- Next, Nuxt, SvelteKit and Angular SSR render the same markup on both sides, and React components work in Server Components. The samples in `apps/ssr-*` check it in a real browser.
- Faces rarely repeat. The seed is hashed to 32 bits, about 4.3 billion faces per style, and `pnpm --filter @inlaylab/opaline uniqueness` checks that 100,000 seeds give 100,000 different SVGs.
- The core has zero dependencies and one import per style. Initials clear WCAG AA (4.5:1) on every palette, and avatars with `alt` get `role="img"`.

## Development

```sh
pnpm install
pnpm dev     # build the packages, then run the docs site with live reload
pnpm check   # build, test, lint, size, package checks, e2e and perf
```

Requires Node 22 or later and pnpm. Read [CONTRIBUTING.md](CONTRIBUTING.md) before you open a pull request: it covers the output promise, golden files, size budgets and changesets. The site, [inlaylab.github.io/Opaline](https://inlaylab.github.io/Opaline/), is built with Astro from `apps/docs`.

## Project

- [Changelog](CHANGELOG.md) and [roadmap](ROADMAP.md)
- [Contributing](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md): report a vulnerability privately, not in an issue
- Opaline is free. If it saves you time, you can [buy me a coffee](https://buymeacoffee.com/bhavikbhensajaliya).

The name comes from opaline glass, which glows softly when light passes through it. The avatars borrow that look.

## License

MIT, for both the code and the art.
