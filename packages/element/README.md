# @inlaylab/opaline-element

`<opaline-avatar>` is a custom element that draws seeded avatars, with or without a framework.

```sh
npm i @inlaylab/opaline-element
```

```html
<script type="module">
  import '@inlaylab/opaline-element'
</script>

<opaline-avatar seed="ada@inlay.dev" look="clay" ears="bunny" size="64" alt="Ada"></opaline-avatar>
```

The attributes are `seed`, `look` (the name of any of the [62 styles](https://github.com/Inlaylab/Opaline#styles)), `size`, `src`, `alt`, and every core option, such as `palette`, `shape`, `finish`, `expression` and `status`. A style's own options are on its page. A value the style does not know falls back to the default or the seeded one.

The import above registers all 62 styles. To ship only the ones you use, register them yourself:

```js
import { register } from '@inlaylab/opaline-element/core'
import { clay } from '@inlaylab/opaline/clay'

register(clay)
```

With `status` and `alt`, the avatar is read out as `Ada (away)`.

With `src`, the photo shows once it loads, and a failed photo leaves the generated avatar. With `alt`, the avatar has `role="img"`; without it, it is hidden from assistive tech.

For a group, wrap avatars in `<opaline-avatar-group>`. It overlaps them and shows a `+N` chip past `max`. Its `look`, `size`, `palette`, `shape` and `finish` are defaults for every child that does not set its own.

```html
<opaline-avatar-group look="clay" size="40" max="4" alt="Project members">
  <opaline-avatar seed="ada@inlay.dev" src="/ada.jpg" alt="Ada"></opaline-avatar>
  <opaline-avatar seed="grace@inlay.dev"></opaline-avatar>
</opaline-avatar-group>
```

The same seed and options give a byte-identical SVG in every 3.x release. 3.0 redrew 25 styles; staying on 2.x keeps the old avatars. See [Migrating to 3.0](https://github.com/Inlaylab/Opaline/blob/main/docs/guides/migrating-to-3.md).

[Playground and docs](https://opaline.inlaylab.dev/) · [GitHub](https://github.com/Inlaylab/Opaline) · [Changelog](https://github.com/Inlaylab/Opaline/blob/main/CHANGELOG.md) · MIT for code and art.
