# @inlaylab/opaline-element

`<opaline-avatar>` is a custom element that draws seeded avatars, with or without a framework.

```sh
npm i @inlaylab/opaline-element
```

```html
<script type="module">
  import '@inlaylab/opaline-element'
</script>

<opaline-avatar
  seed="ada@inlay.dev"
  look="clay"
  finish="gloss"
  size="64"
  alt="Ada"
></opaline-avatar>
```

The attributes are `seed`, `look` (`morph`, `gradient`, `aura`, `clay`, `plush`, `pip`, `initials`, `critters`, `cosmos`, `folk`, `doodle`, `moji`, `inkwell`, `isometric`, `contour`, `faces`, `automata`, `beasties` or `glass`), `size`, `src`, `alt`, `palette`, `finish`, `expression`, `mood`, `face`, `family`, `backdrop`, `shape`, `body`, `ears`, `text`, `accessory`, `form`, and from 1.3 `status`, `material`, `animal`, `coat`, `object`, `tone`, `scheme`, and from 1.4 `hair`, `outfit`, `glasses`, `mouth`, `prop`, `topper`, `pattern` and `terrain`, and from 1.5 `eyes`, `brows`, `moustache`, `extra`, `head`, `antenna`, `state`, `top` and `limbs`. An attribute value the style does not know falls back to the default.

With `status` and `alt`, the avatar is read out as `Ada (away)`.

With `src`, the photo shows once it loads, and a failed photo leaves the generated avatar. With `alt`, the avatar has `role="img"`; without it, it is hidden from assistive tech.

For a group, wrap avatars in `<opaline-avatar-group>`. It overlaps them and shows a `+N` chip past `max`. Its `look`, `size`, `palette`, `shape` and `finish` are defaults for every child that does not set its own.

```html
<opaline-avatar-group look="clay" size="40" max="4" alt="Project members">
  <opaline-avatar seed="ada@inlay.dev" src="/ada.jpg" alt="Ada"></opaline-avatar>
  <opaline-avatar seed="grace@inlay.dev"></opaline-avatar>
</opaline-avatar-group>
```

From 1.0, the same seed and options give a byte-identical SVG in every 1.x release.

[Playground and docs](https://inlaylab.github.io/Opaline/) · [GitHub](https://github.com/Inlaylab/Opaline) · [Changelog](https://github.com/Inlaylab/Opaline/blob/main/CHANGELOG.md) · MIT for code and art.
