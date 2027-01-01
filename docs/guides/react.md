# Opaline for React: seeded avatars from end to end

<img src="../assets/cover.png" alt="One name, 62 ways to draw it: nine avatars drawn from the same name" width="100%">

Most users never upload a photo. This guide shows how to give each of them their own avatar in a React app, with no hydration warnings and no extra state.

You will learn how to install Opaline, render your first avatar, pick a style, add photo fallback, build a team group, theme the colors and use it in Next.js Server Components.

**You need:** React 18 or later. Node 22 or later for development.

## 1. Why avatars need a seed

<img src="../assets/why.png" alt="An activity feed with grey silhouettes, then the same feed with Opaline avatars" width="100%">

Most apps ship the same grey silhouette for everyone. One prop, `seed`, gives each user a face instead.

- **Initials** collide. Two people are both "JS".
- **Random colors** change on every render unless you store them.
- **Generated avatars** that use `Math.random()` make the server render one face and the browser another. React then logs a hydration warning.

Opaline has one input, the seed. The same seed and options always give the same SVG.

## 2. Install

```sh
npm i @inlaylab/opaline-react
```

The package installs the core (`@inlaylab/opaline`) for you. Styles are separate imports from the core, so you only ship the ones you use.

## 3. Your first avatar

```tsx
import { Avatar } from '@inlaylab/opaline-react'
import { clay } from '@inlaylab/opaline/clay'

export function UserAvatar({ user }: { user: { email: string; name: string } }) {
  return <Avatar seed={user.email} look={clay} alt={user.name} />
}
```

<img src="../assets/code.png" alt="The install command and createAvatar code, next to the avatar they draw" width="100%">

Props:

| Prop        | What it does                                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------------ |
| `seed`      | The string that decides the avatar. Use a stable ID or email.                                                      |
| `look`      | The style object, imported from `@inlaylab/opaline/<style>`: any of the 62 in the [style list](#4-choose-a-style). |
| `size`      | Width and height in pixels.                                                                                        |
| `src`       | A photo URL. See [photo fallback](#6-photo-fallback).                                                              |
| `alt`       | The accessible name. With `alt` the avatar is `role="img"`. Without it, the avatar is hidden from assistive tech.  |
| other props | `palette`, `shape`, `status`, `finish`, `expression` and every other core option. The type is `LookOptions`.       |

Use the user ID rather than an email if people can change their email. Changing the seed changes the face.

## 4. Choose a style

<img src="../assets/styles.png" alt="All 62 styles, each with its name" width="100%">

```tsx
import { studio } from '@inlaylab/opaline/studio'
import { morph } from '@inlaylab/opaline/morph'
import { gradient } from '@inlaylab/opaline/gradient'
import { clay } from '@inlaylab/opaline/clay'
import { initials } from '@inlaylab/opaline/initials'

<Avatar seed={id} look={studio} />
<Avatar seed={id} look={initials} />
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

```tsx
<Avatar seed={id} look={clay} body="twist" ears="bunny" eyes="sleepy" />
```

- `body`: `lump`, `pear`, `tall`, `wide`, `twist`, `boulder`, `cone` or `stack`
- `ears`: 11 kinds, such as `bunny`, `horns` or `curl`, or `none`
- `eyes`: 9 pairs that never quite match, such as `uneven`, `sleepy` or `wink`
- `color` and `tone`: the clay, and how deep the background is

Any option you set fixes that part. The seed fills in everything else.

### Initials and shapes

<img src="../assets/new-in-1-1.png" alt="What is built in: photo fallback, groups, status badges, initials, bot states, and PNG and JPEG export" width="100%">

```tsx
<Avatar seed="ada.lovelace@inlay.dev" look={initials} shape="squircle" /> {/* AL */}
<Avatar seed={user.id} look={initials} text="Op" palette="pastel" />
```

Letters come from the seed: `Zoë Nguyễn` gives ZN. Set `text` for your own, up to 3 characters. Every script works, and the letters clear WCAG AA (4.5:1) contrast.

Every style accepts `shape`: `circle`, `squircle` or `square`. Styles with a tile of their own, such as Folk, Moji and Glass, also take `none`, which drops it.

### Options in other styles

Each style has its own options, listed with every value on its page in the [style list](#4-choose-a-style). A few examples:

```tsx
import { critters } from '@inlaylab/opaline/critters'
import { cosmos } from '@inlaylab/opaline/cosmos'
import { folk } from '@inlaylab/opaline/folk'

<Avatar seed={id} look={critters} animal="fox" coat="palette" />
<Avatar seed={id} look={cosmos} object="ufo" shape="circle" />
<Avatar seed={id} look={folk} expression="smug" scheme="sunrise" shape="circle" />
<Avatar seed={id} look={critters} finish="gummy" status="online" alt="Ada" /> {/* reads "Ada (online)" */}
```

- **Moji**: `hair`, `beard`, `skin`, `haircolor`, `outfit` and `expression`. Most people styles take a similar set. Folk has no `skin`; its `scheme` picks one of 11 colour looks.
- **Automata**: `head`, `eyes`, `mouth`, `antenna`, `ears` and `scheme`. `state` (`idle`, `thinking`, `working`, `done`, `alert` or `offline`) changes only the colour of the face and lamp, so an AI agent keeps its look while it works. `motion: 'idle'` adds a gentle loop, here and in Socks.
- **Critters**: `animal` (28) and `coat` (`natural` or `palette`).
- **Cosmos**: `object` (24) and `tone`. A `shape` or `backdrop: 'night'` adds a night sky.
- **Glass**: `text`, a team or company name, shown as its first and last initials. `form` sets how the panes are cut, and `card` and `variant` the plate behind the letters.
- **Plush**: `material` (`gummy`, `flat` or `soft`). Plush ignores `finish`.

Every style also takes `status` (`online`, `away`, `busy` or `offline`). With `alt`, it is read out, e.g. `Ada (online)`. The badge is not drawn below 20px.

## 6. Photo fallback

```tsx
<Avatar seed={user.email} look={clay} src={user.photo} alt={user.name} />
```

The generated avatar shows first. When the photo loads, it replaces the avatar. If the photo fails, the generated avatar stays. You never get a broken image icon.

## 7. Avatar groups

```tsx
import { AvatarGroup } from '@inlaylab/opaline-react'

;<AvatarGroup
  look={clay}
  members={[
    'ada@inlay.dev',
    { seed: 'grace@inlay.dev', src: '/grace.jpg', alt: 'Grace' },
    'linus@inlay.dev',
    'margaret@inlay.dev',
    'alan@inlay.dev',
  ]}
  max={4}
  alt="Project members"
/>
```

Members are seeds, or `{ seed, src, alt, status }`. Past `max`, a `+N` chip shows the rest. Avatars default to 40px. `AvatarGroup` is server-safe too.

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

## 9. Server Components and Next.js

<img src="../assets/ssr.png" alt="The server and the browser render the same bytes for the same seed" width="100%">

`Avatar` is safe in a React Server Component. Only the optional photo part ships client code, so a page without `src` ships no avatar JavaScript at all.

```tsx
// app/page.tsx: a server component, no "use client" needed
import { gradient } from '@inlaylab/opaline/gradient'
import { Avatar } from '@inlaylab/opaline-react'

export default function Page() {
  return (
    <main>
      <Avatar seed="ada@inlay.dev" look={gradient} src="/ada.jpg" alt="Ada" />
      <Avatar seed="ada@inlay.dev" look={gradient} />
    </main>
  )
}
```

The repo's `apps/ssr-next` sample does exactly this and checks in a browser that hydration changes nothing. The same seed gives the same bytes on the server, in every browser and in every 3.x release.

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

```tsx
import { Avatar, AvatarGroup } from '@inlaylab/opaline-react'
import { clay } from '@inlaylab/opaline/clay'

type Member = { id: string; name: string; photo?: string }

export function Team({ members }: { members: Member[] }) {
  return (
    <section>
      <AvatarGroup
        look={clay}
        max={4}
        alt="Team"
        members={members.map((m) => ({ seed: m.id, src: m.photo, alt: m.name }))}
      />
      <ul>
        {members.map((m) => (
          <li key={m.id}>
            <Avatar seed={m.id} look={clay} src={m.photo} alt={m.name} size={32} />
            {m.name}
          </li>
        ))}
      </ul>
    </section>
  )
}
```

## Troubleshooting

| Problem                                          | Fix                                                                                                       |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Avatar changed after a user edited their email   | Seed with a stable user ID.                                                                               |
| Photo never shows                                | Check `src` loads in the network tab. A failed photo keeps the generated avatar on purpose.               |
| Avatar group ring looks wrong on a dark page     | Set `--avatar-ring` to your page background.                                                              |
| The avatar is announced twice by a screen reader | Pass `alt` only when the name is not already in the text next to it. Leave it out for decorative avatars. |

## Next steps

- Try every setting in the [playground](https://opaline.inlaylab.dev/playground/) and copy the React code.
- Read the [package README](../../packages/react/README.md).
- Compare with other libraries on the [compare page](https://opaline.inlaylab.dev/compare/).

MIT for code and art.
