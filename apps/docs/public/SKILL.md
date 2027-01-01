---
name: opaline
description: Add seeded SVG avatars to a web app with Opaline. Use when a user needs a default avatar, a placeholder profile picture, or an avatar group in React, Vue, Svelte, Angular, Web Components or plain JavaScript.
---

# Opaline avatars

Opaline turns a seed (any string or number) into an SVG avatar. The same seed and options always give the same avatar, on the server and in every browser. It runs in the app itself: there is no API to call, and nothing to store.

## Install

Install the core and the package for the project's framework, with the project's own package manager.

| Framework             | Packages                                        |
| --------------------- | ----------------------------------------------- |
| React 18+, Next.js    | `@inlaylab/opaline` `@inlaylab/opaline-react`   |
| Vue 3.5+, Nuxt        | `@inlaylab/opaline` `@inlaylab/opaline-vue`     |
| Svelte 5.20+          | `@inlaylab/opaline` `@inlaylab/opaline-svelte`  |
| Angular 20 to 22      | `@inlaylab/opaline` `@inlaylab/opaline-angular` |
| HTML, any framework   | `@inlaylab/opaline` `@inlaylab/opaline-element` |
| JavaScript, no markup | `@inlaylab/opaline`                             |

## Show an avatar

Import the component and one style. Pass the style itself as `look`.

React:

```jsx
import { Avatar } from '@inlaylab/opaline-react'
import { clay } from '@inlaylab/opaline/clay'

export function UserAvatar({ user }) {
  return <Avatar seed={user.id} look={clay} size={48} src={user.photoUrl} alt={user.name} />
}
```

Vue:

```vue
<script setup>
import { Avatar } from '@inlaylab/opaline-vue'
import { clay } from '@inlaylab/opaline/clay'

defineProps(['user'])
</script>

<template>
  <Avatar :seed="user.id" :look="clay" :size="48" :src="user.photoUrl" :alt="user.name" />
</template>
```

Svelte:

```svelte
<script>
  import { Avatar } from '@inlaylab/opaline-svelte'
  import { clay } from '@inlaylab/opaline/clay'

  let { user } = $props()
</script>

<Avatar seed={user.id} look={clay} size={48} src={user.photoUrl} alt={user.name} />
```

Angular:

```ts
import { Component, input } from '@angular/core'
import { OpalineAvatar } from '@inlaylab/opaline-angular'
import { clay } from '@inlaylab/opaline/clay'

@Component({
  selector: 'app-user-avatar',
  imports: [OpalineAvatar],
  template: `
    <op-avatar [seed]="userId()" [look]="clay" [size]="48" [src]="photoUrl()" [alt]="name()" />
  `,
})
export class UserAvatar {
  readonly userId = input.required<string>()
  readonly name = input.required<string>()
  readonly photoUrl = input<string>()
  protected readonly clay = clay
}
```

Web Component. Here `look` is the style's name, and only registered styles can draw:

```js
import { register } from '@inlaylab/opaline-element/core'
import { clay } from '@inlaylab/opaline/clay'

register(clay)
```

```html
<opaline-avatar seed="user-42" look="clay" size="48" alt="Ada Lovelace"></opaline-avatar>
```

Plain JavaScript. `svg` is a string:

```js
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'

const { svg } = createAvatar(clay, { seed: user.id, size: 48, title: user.name })
```

## Choose a seed

Use a stable user ID. An email or a name can change, and the avatar changes with it. Use the same seed for a person everywhere in the app.

## Choose a style

If the user has not picked a style, use one for the whole app and say which. Every style is at https://opaline.inlaylab.dev/styles/ and is imported from `@inlaylab/opaline/<style>`.

- Small sizes, such as lists, comments and chat: `pip`, `initials`, `morph`, `faces`, `studio`, `moji`, `folk` (all still clear at 24px)
- People and characters at 40px and up: `minis`, `pockets`, `critters`, `clay`
- Quiet, for business apps: `initials`, `gradient`, `glass`
- Bots and AI agents: `automata`, `rovers`

`initials` and `glass` draw letters taken from the seed. With a user ID as the seed, pass the letters too, or they come from the ID:

```jsx
<Avatar seed={user.id} look={initials} text={user.initials} alt={user.name} />
```

`initials` shows `text` as given, up to 3 characters. `glass` takes a full name in `text` and shows its first and last letter.

## Photos and names

- `src` shows a photo once it loads. If it fails, the generated avatar stays, so no extra fallback code is needed.
- Set `alt` to the person's name when the avatar stands alone. Leave it out when the name is written beside it; the avatar is then hidden from screen readers.
- Two people can get the same avatar. Never use an avatar as the only way to tell people apart.

## Groups

```jsx
import { AvatarGroup } from '@inlaylab/opaline-react'
import { clay } from '@inlaylab/opaline/clay'

export function Team({ team }) {
  const members = team.map((u) => u.id)
  return <AvatarGroup look={clay} members={members} max={4} alt="Project members" />
}
```

Members are seeds, or `{ seed, src, alt, status }`. Vue and Svelte export `AvatarGroup` too, Angular has `<op-avatar-group>`, and the Web Component is `<opaline-avatar-group>`.

## Mistakes to avoid

- Do not import `@inlaylab/opaline/all` in an app: it ships every style. Import each style from its own path.
- Do not use a random value, a list index or a timestamp as the seed: the face changes. Use the user ID.
- Do not pass a style name to a framework component, as in `look="clay"`. Pass the imported style, as in `look={clay}`. Only the Web Component takes a name.

## Look things up

- Every style and the values its options take: https://opaline.inlaylab.dev/llms-full.txt
- Shared options, export, theming and server rendering: https://opaline.inlaylab.dev/docs/reference/
