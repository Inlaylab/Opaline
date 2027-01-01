# Opaline for Angular: seeded avatars from end to end

<img src="../assets/cover.png" alt="One name, 62 ways to draw it: nine avatars drawn from the same name" width="100%">

Most users never upload a photo. This guide shows how to give each of them their own avatar in an Angular app, with standalone components, zoneless change detection and server-side rendering.

You will learn how to install Opaline, render your first avatar, pick a style, add photo fallback, build a team group, theme the colors and use it with Angular SSR.

**You need:** Angular 20 or later (`>=20.0.0 <23.0.0`). Node 22 or later for development.

## 1. Why avatars need a seed

<img src="../assets/why.png" alt="An activity feed with grey silhouettes, then the same feed with Opaline avatars" width="100%">

Most apps ship the same grey silhouette for everyone. One input, `seed`, gives each user a face instead.

- **Initials** collide. Two people are both "JS".
- **Random colors** change on every render unless you store them.
- **Generated avatars** that use `Math.random()` make the server render one face and the browser another.

Opaline has one input, the seed. The same seed and options always give the same SVG.

## 2. Install

```sh
npm i @inlaylab/opaline-angular
```

The package installs the core (`@inlaylab/opaline`) for you. Styles are separate imports from the core, so you only ship the ones you use.

## 3. Your first avatar

The component is standalone. Import `OpalineAvatar` straight into your component. No `NgModule` is needed.

```ts
import { Component, input } from '@angular/core'
import { OpalineAvatar } from '@inlaylab/opaline-angular'
import { clay } from '@inlaylab/opaline/clay'

@Component({
  selector: 'app-user-avatar',
  imports: [OpalineAvatar],
  template: `<op-avatar [seed]="email()" [look]="clay" [alt]="name()" />`,
})
export class UserAvatar {
  protected readonly clay = clay
  readonly email = input.required<string>()
  readonly name = input.required<string>()
}
```

<img src="../assets/code.png" alt="The install command and createAvatar code, next to the avatar they draw" width="100%">

Inputs:

| Input  | What it does                                                                                                                              |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `seed` | The string that decides the avatar. Use a stable ID or email.                                                                             |
| `look` | The style object, imported from `@inlaylab/opaline/<style>`: any of the 62 in the [style list](#4-choose-a-style).                        |
| `size` | Width and height in pixels.                                                                                                               |
| `src`  | A photo URL. See [photo fallback](#6-photo-fallback).                                                                                     |
| `alt`  | The accessible name. With `alt` the avatar is `role="img"`. Without it, the avatar is hidden from assistive tech.                         |
| others | `palette`, `shape`, `status`, `finish`, `expression` and every other core option. `OPTION_NAMES` from `@inlaylab/opaline` lists them all. |

Use the user ID rather than an email if people can change their email. Changing the seed changes the face.

## 4. Choose a style

<img src="../assets/styles.png" alt="All 62 styles, each with its name" width="100%">

Style objects are plain values. Expose them as class fields so the template can bind them:

```ts
import { studio } from '@inlaylab/opaline/studio'
import { morph } from '@inlaylab/opaline/morph'
import { gradient } from '@inlaylab/opaline/gradient'
import { clay } from '@inlaylab/opaline/clay'
import { initials } from '@inlaylab/opaline/initials'

export class Demo {
  protected readonly studio = studio
  protected readonly initials = initials
}
```

```html
<op-avatar [seed]="id" [look]="studio" /> <op-avatar [seed]="id" [look]="initials" />
```

| Group               | Styles                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| People              | [Folk](../styles/folk.md), [Moji](../styles/moji.md), [Faces](../styles/faces.md), [Lids](../styles/lids.md), [Chibi](../styles/chibi.md), [Crew](../styles/crew.md), [Studio](../styles/studio.md), [Vapor](../styles/vapor.md), [Minis](../styles/minis.md)                                                                                                              |
| Crafted people      | [Pixel](../styles/pixel.md), [Monoline](../styles/monoline.md), [Inkwell](../styles/inkwell.md), [Halftone](../styles/halftone.md), [Offset](../styles/offset.md), [Sketch](../styles/sketch.md)                                                                                                                                                                           |
| Animals             | [Critters](../styles/critters.md), [Plush](../styles/plush.md), [Origami](../styles/origami.md), [Pals](../styles/pals.md), [Mascots](../styles/mascots.md), [Paws](../styles/paws.md), [Beaks](../styles/beaks.md), [Dinos](../styles/dinos.md), [Reef](../styles/reef.md), [Wings](../styles/wings.md), [Pockets](../styles/pockets.md), [Softies](../styles/softies.md) |
| Creatures           | [Peekers](../styles/peekers.md), [Botanical](../styles/botanical.md), [Snacks](../styles/snacks.md), [Clay](../styles/clay.md), [Guild](../styles/guild.md), [Socks](../styles/socks.md)                                                                                                                                                                                   |
| Robots              | [Automata](../styles/automata.md), [Rovers](../styles/rovers.md), [Isometric](../styles/isometric.md)                                                                                                                                                                                                                                                                      |
| Shapes with faces   | [Morph](../styles/morph.md), [Gradient](../styles/gradient.md), [Pip](../styles/pip.md), [Shapelings](../styles/shapelings.md), [Beam](../styles/beam.md), [Doodle](../styles/doodle.md), [Grain](../styles/grain.md), [Reel](../styles/reel.md), [Mugs](../styles/mugs.md), [Skies](../styles/skies.md)                                                                   |
| Letters & marks     | [Initials](../styles/initials.md), [Glass](../styles/glass.md), [Patches](../styles/patches.md)                                                                                                                                                                                                                                                                            |
| Patterns & line art | [Aura](../styles/aura.md), [Tiles](../styles/tiles.md), [Blueprint](../styles/blueprint.md), [Millefiori](../styles/millefiori.md), [Sleeves](../styles/sleeves.md)                                                                                                                                                                                                        |
| Scenes              | [Cosmos](../styles/cosmos.md), [Contour](../styles/contour.md), [Massing](../styles/massing.md), [Postage](../styles/postage.md), [Patio](../styles/patio.md), [Impasto](../styles/impasto.md), [Rides](../styles/rides.md), [Orbits](../styles/orbits.md)                                                                                                                 |

**Best at small sizes**, such as lists, comments and chat: [Pip](../styles/pip.md), [Initials](../styles/initials.md), [Morph](../styles/morph.md), [Faces](../styles/faces.md), [Studio](../styles/studio.md), [Moji](../styles/moji.md) and [Folk](../styles/folk.md). All seven still read at 24px.

## 5. Customize Clay and Initials

### Clay bodies, ears and eyes

<img src="../assets/clay.png" alt="Four Clay puppets, each with a different body, ears and eyes" width="100%">

```html
<op-avatar [seed]="id" [look]="clay" body="twist" ears="bunny" eyes="sleepy" />
```

- `body`: `lump`, `pear`, `tall`, `wide`, `twist`, `boulder`, `cone` or `stack`
- `ears`: 11 kinds, such as `bunny`, `horns` or `curl`, or `none`
- `eyes`: 9 pairs that never quite match, such as `uneven`, `sleepy` or `wink`
- `color` and `tone`: the clay, and how deep the background is

Any option you set fixes that part. The seed fills in everything else.

### Initials and shapes

<img src="../assets/new-in-1-1.png" alt="What is built in: photo fallback, groups, status badges, initials, bot states, and PNG and JPEG export" width="100%">

```html
<op-avatar seed="ada.lovelace@inlay.dev" [look]="initials" shape="squircle" />
<op-avatar [seed]="user.id" [look]="initials" text="Op" palette="pastel" />
```

Letters come from the seed: `Zoë Nguyễn` gives ZN. Set `text` for your own, up to 3 characters. Every script works, and the letters clear WCAG AA (4.5:1) contrast.

Every style accepts `shape`: `circle`, `squircle` or `square`. Styles with a tile of their own, such as Folk, Moji and Glass, also take `none`, which drops it.

### Options in other styles

Each style has its own options, listed with every value on its page in the [style list](#4-choose-a-style). A few examples:

```html
<!-- critters, cosmos, folk and clay are class fields, like the styles above -->
<op-avatar [seed]="id" [look]="critters" animal="fox" coat="palette" />
<op-avatar [seed]="id" [look]="cosmos" object="ufo" shape="circle" />
<op-avatar [seed]="id" [look]="folk" expression="smug" scheme="sunrise" shape="circle" />
<op-avatar [seed]="id" [look]="critters" finish="gummy" status="online" alt="Ada" />
```

- **Moji**: `hair`, `beard`, `skin`, `haircolor`, `outfit` and `expression`. Most people styles take a similar set. Folk has no `skin`; its `scheme` picks one of 11 colour looks.
- **Automata**: `head`, `eyes`, `mouth`, `antenna`, `ears` and `scheme`. `state` (`idle`, `thinking`, `working`, `done`, `alert` or `offline`) changes only the colour of the face and lamp, so an AI agent keeps its look while it works. `motion: 'idle'` adds a gentle loop, here and in Socks.
- **Critters**: `animal` (28) and `coat` (`natural` or `palette`).
- **Cosmos**: `object` (24) and `tone`. A `shape` or `backdrop: 'night'` adds a night sky.
- **Glass**: `text`, a team or company name, shown as its first and last initials. `form` sets how the panes are cut, and `card` and `variant` the plate behind the letters.
- **Plush**: `material` (`gummy`, `flat` or `soft`). Plush ignores `finish`.

Every style also takes `status` (`online`, `away`, `busy` or `offline`). With `alt`, it is read out, e.g. `Ada (online)`. The badge is not drawn below 20px.

## 6. Photo fallback

```html
<op-avatar [seed]="user.email" [look]="clay" [src]="user.photo" [alt]="user.name" />
```

The generated avatar shows first. When the photo loads, it replaces the avatar. If the photo fails, the generated avatar stays. You never get a broken image icon.

## 7. Avatar groups

```ts
import { OpalineAvatarGroup } from '@inlaylab/opaline-angular'

@Component({
  selector: 'app-team',
  imports: [OpalineAvatarGroup],
  template: `<op-avatar-group [members]="people" [look]="clay" max="4" alt="Project members" />`,
})
export class Team {
  protected readonly clay = clay
  protected readonly people = [
    'ada@inlay.dev',
    { seed: 'grace@inlay.dev', src: '/grace.jpg', alt: 'Grace' },
    'linus@inlay.dev',
    'margaret@inlay.dev',
    'alan@inlay.dev',
  ]
}
```

Members are seeds, or `{ seed, src, alt, status }`. Past `max`, a `+N` chip shows the rest. Avatars default to 40px. The group takes `members`, `look`, `max`, `size`, `alt`, `palette`, `shape` and `finish`.

## 8. Theme with CSS variables

Colors are CSS variables, so a parent element can restyle every avatar below it.

```css
.team {
  --avatar-c1: #7c3aed; /* the body */
  --avatar-bg: #ece9ff; /* the background */
  --avatar-ring: #0b0b14; /* ring between grouped avatars: your background */
  --avatar-more-bg: #1f1f2e; /* the +N chip */
  --avatar-more-fg: #e5e5f0;
}
```

`--avatar-c1` colours the body in 19 styles whose body is one colour, such as Clay, Morph, Automata and Socks. `--avatar-bg` colours the background in every style with a `tone` option except Cosmos, and in Critters, Plush and Gradient. For Initials, `--avatar-fg` sets the letter colour; for Plush, `--avatar-c2` is the light gummy centre.

## 9. Zoneless and Angular SSR

<img src="../assets/ssr.png" alt="The server and the browser render the same bytes for the same seed" width="100%">

The components work zoneless and with SSR hydration. This is the configuration the repo's `apps/ssr-angular` sample uses:

```ts
// app.config.ts
import { provideZonelessChangeDetection, type ApplicationConfig } from '@angular/core'
import { provideClientHydration } from '@angular/platform-browser'

export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection(), provideClientHydration()],
}
```

```ts
// app.config.server.ts
import { mergeApplicationConfig } from '@angular/core'
import { provideServerRendering, withRoutes, RenderMode } from '@angular/ssr'
import { appConfig } from './app.config'

export const serverConfig = mergeApplicationConfig(appConfig, {
  providers: [provideServerRendering(withRoutes([{ path: '**', renderMode: RenderMode.Server }]))],
})
```

The sample renders two avatars on the server and checks in a browser that hydration changes nothing. The same seed gives the same bytes on the server, in every browser and in every 3.x release.

## 10. Export a PNG

For profile uploads, social cards or push notifications that refuse SVG:

```ts
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'
import { toPng } from '@inlaylab/opaline/raster'

const blob = await toPng(createAvatar(clay, { seed: user.email }), { size: 512 })
```

`toPng` runs in the browser with no dependencies, and `toJpeg` does the same for a JPEG on a solid background. On the server, bake the colors in with `forRaster` and use a rasterizer such as `@resvg/resvg-js`:

```ts
import { forRaster } from '@inlaylab/opaline/raster'

const png = new Resvg(forRaster(createAvatar(clay, { seed }), { size: 512 })).render().asPng()
```

An avatar with `motion: 'idle'` exports as a still frame: `forRaster`, `toPng` and `toJpeg` drop its animation.

## 11. Full example: a team list

```ts
import { Component, computed, input } from '@angular/core'
import { OpalineAvatar, OpalineAvatarGroup } from '@inlaylab/opaline-angular'
import { clay } from '@inlaylab/opaline/clay'

type Member = { id: string; name: string; photo?: string }

@Component({
  selector: 'app-team-list',
  imports: [OpalineAvatar, OpalineAvatarGroup],
  template: `
    <op-avatar-group [members]="group()" [look]="clay" max="4" alt="Team" />
    <ul>
      @for (m of members(); track m.id) {
        <li>
          <op-avatar [seed]="m.id" [look]="clay" [src]="m.photo" [alt]="m.name" [size]="32" />
          {{ m.name }}
        </li>
      }
    </ul>
  `,
})
export class TeamList {
  protected readonly clay = clay
  readonly members = input.required<Member[]>()
  protected readonly group = computed(() =>
    this.members().map((m) => ({ seed: m.id, src: m.photo, alt: m.name })),
  )
}
```

## Troubleshooting

| Problem                                        | Fix                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Peer dependency error on install               | The package supports Angular `>=20.0.0 <23.0.0`.                                            |
| `look` binding is undefined                    | Style objects must be class fields. Templates cannot read imports directly.                 |
| Avatar changed after a user edited their email | Seed with a stable user ID.                                                                 |
| Photo never shows                              | Check `src` loads in the network tab. A failed photo keeps the generated avatar on purpose. |

## Next steps

- Try every setting in the [playground](https://opaline.inlaylab.dev/playground/) and copy the Angular code.
- Read the [package README](../../packages/angular/README.md).
- Compare with other libraries on the [compare page](https://opaline.inlaylab.dev/compare/).

MIT for code and art.
