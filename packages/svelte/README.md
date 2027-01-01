# @inlaylab/opaline-svelte

Seeded avatars for Svelte 5 and SvelteKit. Built with runes, SSR-safe.

```sh
npm i @inlaylab/opaline-svelte
```

```svelte
<script>
  import { Avatar } from '@inlaylab/opaline-svelte'
  import { clay } from '@inlaylab/opaline/clay'
</script>

<Avatar seed={user.email} look={clay} src={user.photo} alt={user.name} />
```

The props are `seed`, `look`, `size`, `src`, `alt`, and every core option.

`AvatarGroup` overlaps avatars and adds a `+N` chip past `max`. A member's `status` (`{ seed, status }`) shows its badge; a `status` on the group goes to members without one.

```svelte
<AvatarGroup look={clay} members={[user.email, { seed: 'grace', src, alt: 'Grace' }]} max={4} />
```

The same seed and options give a byte-identical SVG in every 3.x release. 3.0 redrew 25 styles; staying on 2.x keeps the old avatars. See [Migrating to 3.0](https://github.com/Inlaylab/Opaline/blob/main/docs/guides/migrating-to-3.md).

[Playground and docs](https://opaline.inlaylab.dev/) · [GitHub](https://github.com/Inlaylab/Opaline) · [Changelog](https://github.com/Inlaylab/Opaline/blob/main/CHANGELOG.md) · MIT for code and art.
