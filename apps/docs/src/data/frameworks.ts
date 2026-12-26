// One snippet set per framework, shared by the docs page and the home page's code section.
export type Framework = {
  id: string
  label: string
  pkg: string
  imports: string
  render: string
  renderNote: string
  photo: string
  group: string
}
export const FRAMEWORKS: Framework[] = [
  {
    id: 'react',
    label: 'React',
    pkg: '@inlaylab/opaline @inlaylab/opaline-react',
    imports: `import { Avatar } from '@inlaylab/opaline-react'\nimport { gradient } from '@inlaylab/opaline/gradient'`,
    render: `export function UserAvatar({ user }) {\n  return <Avatar seed={user.email} look={gradient} size={48} />\n}`,
    renderNote: 'Works in Server Components. Without a photo it ships no client code at all.',
    photo: `<Avatar seed={user.email} look={gradient} src={user.photoUrl} alt={user.name} />`,
    group: `import { AvatarGroup } from '@inlaylab/opaline-react'\n\n<AvatarGroup\n  look={gradient}\n  members={team.map((u) => ({ seed: u.email, src: u.photoUrl, alt: u.name }))}\n  max={4}\n  alt="Project members"\n/>`,
  },
  {
    id: 'vue',
    label: 'Vue',
    pkg: '@inlaylab/opaline @inlaylab/opaline-vue',
    imports: `import { Avatar } from '@inlaylab/opaline-vue'\nimport { gradient } from '@inlaylab/opaline/gradient'`,
    render: `<script setup>\nimport { Avatar } from '@inlaylab/opaline-vue'\nimport { gradient } from '@inlaylab/opaline/gradient'\n\ndefineProps(['user'])\n</script>\n\n<template>\n  <Avatar :seed="user.email" :look="gradient" :size="48" />\n</template>`,
    renderNote:
      "SSR safe with Nuxt. Mounting several Vue apps on one page? Give each its own prefix: app.config.idPrefix = 'sidebar'.",
    photo: `<Avatar :seed="user.email" :look="gradient" :src="user.photoUrl" :alt="user.name" />`,
    group: `<script setup>\nimport { AvatarGroup } from '@inlaylab/opaline-vue'\n</script>\n\n<template>\n  <AvatarGroup :look="gradient" :members="team.map((u) => u.email)" :max="4" alt="Project members" />\n</template>`,
  },
  {
    id: 'svelte',
    label: 'Svelte',
    pkg: '@inlaylab/opaline @inlaylab/opaline-svelte',
    imports: `import { Avatar } from '@inlaylab/opaline-svelte'\nimport { gradient } from '@inlaylab/opaline/gradient'`,
    render: `<script>\n  import { Avatar } from '@inlaylab/opaline-svelte'\n  import { gradient } from '@inlaylab/opaline/gradient'\n\n  let { user } = $props()\n</script>\n\n<Avatar seed={user.email} look={gradient} size={48} />`,
    renderNote: 'Svelte 5 with runes. SSR safe with SvelteKit.',
    photo: `<Avatar seed={user.email} look={gradient} src={user.photoUrl} alt={user.name} />`,
    group: `<script>\n  import { AvatarGroup } from '@inlaylab/opaline-svelte'\n</script>\n\n<AvatarGroup look={gradient} members={team.map((u) => u.email)} max={4} alt="Project members" />`,
  },
  {
    id: 'angular',
    label: 'Angular',
    pkg: '@inlaylab/opaline @inlaylab/opaline-angular',
    imports: `import { OpalineAvatar } from '@inlaylab/opaline-angular'\nimport { gradient } from '@inlaylab/opaline/gradient'`,
    render: `import { Component, input } from '@angular/core'\nimport { OpalineAvatar } from '@inlaylab/opaline-angular'\nimport { gradient } from '@inlaylab/opaline/gradient'\n\n@Component({\n  selector: 'app-user-avatar',\n  imports: [OpalineAvatar],\n  template: \`<op-avatar [seed]="email()" [look]="gradient" [size]="48" />\`,\n})\nexport class UserAvatar {\n  readonly email = input.required<string>()\n  protected readonly gradient = gradient\n}`,
    renderNote: 'Standalone, zoneless and SSR safe, with signal inputs. Angular 20+.',
    photo: `<op-avatar [seed]="user.email" [look]="gradient" [src]="user.photoUrl" [alt]="user.name" />`,
    group: `import { OpalineAvatarGroup } from '@inlaylab/opaline-angular'\n\n// in the component's imports: [OpalineAvatarGroup]\n<op-avatar-group [members]="emails" [look]="gradient" max="4" alt="Project members" />`,
  },
  {
    id: 'element',
    label: 'HTML',
    pkg: '@inlaylab/opaline-element',
    imports: `// once, anywhere in your app's JavaScript\nimport '@inlaylab/opaline-element'`,
    render: `<opaline-avatar seed="ada@inlay.dev" look="gradient" size="48"></opaline-avatar>`,
    renderNote:
      'A plain custom element: works with any framework or none. Styles are picked by name with look.',
    photo: `<opaline-avatar seed="ada@inlay.dev" look="gradient" src="/photos/ada.jpg" alt="Ada Lovelace"></opaline-avatar>`,
    group: `<opaline-avatar-group look="gradient" size="40" max="4" alt="Project members">\n  <opaline-avatar seed="ada@inlay.dev"></opaline-avatar>\n  <opaline-avatar seed="grace@inlay.dev"></opaline-avatar>\n  <opaline-avatar seed="linus@inlay.dev"></opaline-avatar>\n</opaline-avatar-group>`,
  },
  {
    id: 'core',
    label: 'JavaScript',
    pkg: '@inlaylab/opaline',
    imports: `import { createAvatar } from '@inlaylab/opaline'\nimport { gradient } from '@inlaylab/opaline/gradient'`,
    render: `const { svg } = createAvatar(gradient, { seed: user.email, size: 48 })\n\n// svg is a plain string: put it in HTML, an email, or a response\nres.type('image/svg+xml').send(svg)`,
    renderNote: 'Zero dependencies. Runs in Node, Deno, Bun, workers and browsers.',
    photo: `// The core draws the avatar only. Show a photo on top of it in your own markup,\n// or use one of the components, which do this for you.`,
    group: `import { avatarGroup } from '@inlaylab/opaline'\n\nconst { shown, rest, css } = avatarGroup(team, { max: 4, size: 40 })\n// shown: the avatars to draw, rest: the +N count, css: inline styles for each part`,
  },
]
export const LANG: Record<string, 'tsx' | 'vue' | 'svelte' | 'angular-ts' | 'html' | 'ts'> = {
  react: 'tsx',
  vue: 'vue',
  svelte: 'svelte',
  angular: 'angular-ts',
  element: 'html',
  core: 'ts',
}
