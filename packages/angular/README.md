# @inlaylab/opaline-angular

Seeded avatars for Angular: a standalone, zoneless, SSR-safe component with signal inputs.

```sh
npm i @inlaylab/opaline-angular
```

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

The inputs are `seed`, `look`, `size`, `src`, `alt`, and every core option, such as `palette`, `shape`, `finish`, `expression` and `status`. `OPTION_NAMES` from `@inlaylab/opaline` lists them all. `<op-avatar-group>` takes the same options and passes them to every member. Works with Angular 20 to 22.

With `status` and `alt`, the avatar is read out as `Ada (away)`.

`OpalineAvatarGroup` (`<op-avatar-group>`) overlaps avatars and adds a `+N` chip past `max`. Its inputs are `members` (seeds or `{ seed, src, alt, status }`), `look`, `max`, `size`, `alt`, `palette`, `shape` and `finish`.

```html
<op-avatar-group [members]="people" [look]="clay" max="4" alt="Project members" />
```

The same seed and options give a byte-identical SVG in every 3.x release. 3.0 redrew 25 styles; staying on 2.x keeps the old avatars. See [Migrating to 3.0](https://github.com/Inlaylab/Opaline/blob/main/docs/guides/migrating-to-3.md).

[Playground and docs](https://opaline.inlaylab.dev/) · [GitHub](https://github.com/Inlaylab/Opaline) · [Changelog](https://github.com/Inlaylab/Opaline/blob/main/CHANGELOG.md) · MIT for code and art.
