/**
 * The readable layer of the changelog: a title, a plain summary and short notes per release.
 * Every line restates `packages/core/CHANGELOG.md`, which stays the source of truth and is shown
 * in full under each entry. Dates match the root `CHANGELOG.md`.
 */
export type Notes = { New?: string[]; Improved?: string[]; Changed?: string[]; Fixed?: string[] }
export type Human = { title: string; summary: string; date?: string; notes: Notes }

export const RELEASES: Record<string, Human> = {
  '3.0.0': {
    title: '25 styles redrawn and five new ones',
    summary:
      'New art for 25 styles, five new styles and four retired, for 62 in all. Existing seeds draw new avatars in the redrawn styles; stay on 2.x to keep the old ones.',
    notes: {
      New: [
        'Pockets, Softies, Minis, Skies and Orbits: animals in pockets, hand-sewn toys, tiny people on stands, skies in a shape, and space with a visitor.',
        'Critters, Plush, Gradient and Cosmos take `eyes`, for eyes only that style has.',
        '`--avatar-bg` colours the background of the redrawn and new styles.',
      ],
      Improved: [
        'People: Studio, Crew, Faces, Vapor, Halftone, Offset and Sketch each have a look and eyes of their own.',
        'Paws mixes five pets and four birds with any coat and marking. Beaks draws twelve birds side-on, and Mascots eighteen fans with a sticker edge.',
        'Clay is stop-motion puppets, Automata has lit screens and still takes `state`, and Rovers look through camera lenses.',
        'Morph, Beam, Grain, Mugs and Socks have new shapes, eyes and colours.',
        'Pip keeps its shapes and pill eyes, and gains a background, eye moods and two-colour patterns.',
        'Glass sets a monogram into leaded panes. Blueprint and Massing are worked out in 3D, with a `view`.',
        'The npm package is 309 KB, down from 368 KB, and most redrawn styles are smaller.',
      ],
      Changed: [
        'Every redrawn style takes `color` and `tone`. Many of their other options changed: the migration guide lists them.',
        'Beasties, Blocks, Mood and Visor are retired. Try Clay, Shapelings, Doodle and Automata.',
        'Reel, Moji, Chibi and Botanical get a small touch-up. The other 28 styles draw exactly the same bytes.',
      ],
    },
  },
  '2.0.0': {
    title: '42 new styles and colour presets',
    date: '2026-12-26',
    summary:
      '42 new styles, for 61 in all, and twelve colour presets. Existing seeds draw new avatars; stay on 1.5 to keep the old ones.',
    notes: {
      New: [
        'People: Studio, Vapor, Lids, Chibi and Crew. Crafted people: Pixel, Monoline, Halftone, Offset and Sketch.',
        'Animals, creatures and robots: Origami, Pals, Mascots, Peekers, Botanical, Snacks, Visor and Rovers. Shapes with faces: Shapelings, Blocks, Beam, Mood, Grain and Reel.',
        'Patterns and line art: Tiles, Blueprint and Millefiori.',
        'Massing draws futuristic buildings as fine 3D models. Guild draws friendly fantasy heroes with an optional rank frame.',
        'Paws and Beaks draw real pets and pet birds; Socks draws sock puppets and Mugs smiling mugs.',
        'Sleeves draws record covers, Patio sunlit architecture and Impasto tiny paintings in thick strokes.',
        'Postage draws perforated stamps with a postmark. Patches draws embroidered patches, your own letters among the motifs.',
        'Dinos draws friendly dinosaurs, Reef sea creatures, Wings butterflies and beetles, and Rides small vans, trams and boats.',
        '`palette` takes twelve presets, adding `gray`, `bold`, `inverted`, `earth` and `duo`. People styles keep skin and hair colours.',
        '`toJpeg` exports a JPEG, and `style.options` lists every value a style takes.',
      ],
      Changed: [
        'The 19 existing styles seed from wider pools, and Gradient draws its own forms by default.',
        'Folk, Moji and Inkwell take a `beard` option; `toJSON()` calls the pick `beard` instead of `facial`.',
        'Beasties drops `body`, `top` and `limbs`, Glass `form` names glass textures, and Clay always has a face, set with `expression`.',
        'The core is 3.0 KB gzipped, up from 1.6 KB.',
      ],
    },
  },
  '1.5.0': {
    title: 'Faces, Automata, Beasties and Glass',
    date: '2026-12-14',
    summary:
      'Four new styles: human faces, bots for AI agents, little monsters and glass monograms for teams. Every 1.4 seed and option set renders the same bytes.',
    notes: {
      New: [
        '`faces`: a face that fills the whole tile, with `eyes`, `brows`, `mouth`, `moustache`, `extra` and `hair`. A squircle by default.',
        '`automata`: bots for AI agents, with `head`, `antenna`, `ears`, `body`, `tone` and `material`. `state` (`thinking`, `working`, `done` and more) changes only the face.',
        '`beasties`: little monsters, with `body`, `top`, `eyes`, `mouth`, `pattern` and `limbs`. A circle by default.',
        '`glass`: liquid-glass monograms for teams and workspaces. `text` takes a whole name and shows 1 or 2 letters; `form` sets the glass piece.',
      ],
      Improved: [
        'The site groups styles by kind on the home page, the styles page and the playground, and the product demos add a meeting and an agents screen.',
        'The element and Angular wrappers take `tone` as a number (Cosmos) or a word (Automata).',
      ],
    },
  },
  '1.4.0': {
    title: 'Moji, Inkwell, Isometric and Contour',
    date: '2026-12-03',
    summary:
      'Four new styles and Angular group options. Every 1.3 seed and option set renders the same bytes.',
    notes: {
      New: [
        '`moji`: bright cartoon people, with `hair`, `outfit` and `expression`. A circle by default.',
        '`inkwell`: ink-line people, with `hair`, `glasses`, `mouth`, `prop` and `expression`. A square tile by default.',
        '`isometric`: little block characters, with `body`, `topper`, `prop`, `pattern`, `expression` and `palette`.',
        '`contour`: a contour map in the seed hue, with `terrain`: `layers`, `island`, `lakes` or `thermal`.',
        'Moji, Inkwell and Isometric share 26 expressions. Skin tone never depends on hair, clothes or props.',
      ],
      Improved: [
        "The Angular group takes `shape: 'none'` and passes every per-style option to its members.",
        'Bundles are slightly smaller with the same output: core + Morph is 6.56 KB gzipped, down from 6.61 KB. Optional shared parts move to 2.0.',
      ],
    },
  },
  '1.3.0': {
    title: 'Critters, Cosmos, Folk and Doodle',
    date: '2026-11-30',
    summary:
      'Four new styles, a status badge and a gummy finish. Every 1.2 seed and option set still renders the same bytes.',
    notes: {
      New: [
        '`critters`: 19 soft vinyl-toy animals, with `animal` and `coat` options.',
        '`cosmos`: 15 glowing space objects, with `object`, `tone` and a night-sky tile through `shape`.',
        '`folk` and `doodle`: people and face-only line drawings. Both have 18 expressions, 11 color looks (`scheme`) and a square tile by default. Folk defaults to `duotone`, in the seed palette color.',
        '`status`: an `online`, `away`, `busy` or `offline` badge on every style. With `title` or `alt` the label reads "Ada (away)".',
        "`finish: 'gummy'` on Morph, Gradient, Pip, Clay and Critters. Plush takes `material`: `gummy`, `flat` or `soft`, and still ignores `finish`.",
      ],
      Improved: [
        'Eight more expressions: `starry`, `love`, `laugh`, `cool`, `nice`, `smug`, `yawn` and `wow`.',
        'More shapes, by name only: Gradient `form`, Morph families `star`, `drop` and `bloom`, five Pip forms, a Clay `ghost` body with `fox` and `mouse` ears, four Plush accessories. Seeds never land on them unless you set them.',
        'Every wrapper takes every new style and option.',
      ],
      Changed: [
        'Bundles are larger: shared faces, the gummy finish, Gradient forms and the status badge ship with every style. Core + Morph is 6.6 KB gzipped, up from 4.9 KB. Making them optional is planned for 1.4.',
      ],
    },
  },
  '1.2.0': {
    title: 'Plush and Pip',
    date: '2026-11-12',
    summary:
      "Two new styles that keep the seed's color, so a user stays one color across looks. Existing output is unchanged.",
    notes: {
      New: [
        '`plush`: gummy critters with a face and a seeded accessory (`accessory`).',
        '`pip`: bold geometric forms with two pill eyes (`form`).',
        'Every wrapper accepts `accessory` and `form`.',
      ],
    },
  },
  '1.1.2': {
    title: 'Wider framework support',
    date: '2026-11-06',
    summary:
      'The wrappers now work with React 18 and Angular 20 to 22. The core package has no changes.',
    notes: { Improved: ['React 18 and Angular 20 to 22 supported by the wrappers.'] },
  },
  '1.1.1': {
    title: 'Readable initials, PNG export and groups',
    date: '2026-11-06',
    summary: 'Initials now clear WCAG AA contrast, and avatars can leave the browser as PNG.',
    notes: {
      New: [
        '`@inlaylab/opaline/png`: `toPng(avatar, { size, vars })` renders a PNG `Blob` in the browser with no dependencies. `forRaster` prepares the SVG for a server rasterizer such as resvg.',
        "`avatarGroup(members, { max, size, shape })`: the shared layout behind every wrapper's avatar group.",
        '`contrast(a, b)` gives the WCAG contrast ratio of two hex colors.',
      ],
      Improved: [
        "Initials letters are a deep shade of the tile's own hue, at least 4.5:1 on every palette. White letters were as low as 1.9:1. `--avatar-fg` still overrides.",
      ],
      Fixed: [
        'The `ellipse` shape is removed. `shape` takes `circle`, `squircle` or `square`; anything else falls back like an unknown value. 1.0 output is unchanged.',
      ],
    },
  },
  '1.1.0': {
    title: 'Initials and shapes',
    date: '2026-11-04',
    summary: 'Letters on a seeded tile, and a `shape` option on every style.',
    notes: {
      New: [
        "`initials` (`@inlaylab/opaline/initials`): the person's initials from the seed, or from `text`.",
        '`shape` on every style. Leaving it unset gives exactly the 1.0 output.',
      ],
    },
  },
  '1.0.0': {
    title: 'Stable output',
    date: '2026-11-04',
    summary:
      'The same seed and options give a byte-identical SVG for every 1.x release, guarded by a checksum file in CI.',
    notes: {
      Improved: [
        'An option set to its default gives exactly the unset output, gradient IDs included, in every style.',
        'Every package ships a README, the MIT license and full npm metadata.',
      ],
    },
  },
  '0.4.0': {
    title: 'Clay',
    date: '2026-11-04',
    summary: 'Little characters, and two new finishes.',
    notes: {
      New: [
        '`clay` with `jelly` and `hood` bodies, in every wrapper.',
        '`soft` and `gloss` finishes for Morph, Gradient and Clay. Morph and Gradient output is unchanged from 0.2.',
      ],
    },
  },
  '0.3.0': {
    title: 'Vue and Svelte',
    date: '2026-11-03',
    summary: 'Two more frameworks, and sample apps for server rendering.',
    notes: {
      New: [
        'Vue and Svelte wrappers that pass the shared contract suite.',
        'SSR sample apps for Next, Angular SSR, Nuxt and SvelteKit.',
      ],
    },
  },
  '0.2.0': {
    title: 'The blob family',
    date: '2026-11-03',
    summary: 'The first three styles and the first wrappers, all on one contract.',
    notes: {
      New: [
        'Aura, Morph and Gradient (`@inlaylab/opaline/aura`, `/morph`, `/gradient`), a seeded shape genome, 12 expressions and OKLCH palettes.',
        'Wrappers: the `<opaline-avatar>` custom element, React `Avatar` and Angular `op-avatar`. All share image fallback, an accessible name from `alt` and unique gradient IDs.',
      ],
    },
  },
  '0.1.0': {
    title: 'Foundation',
    date: '2026-11-03',
    summary: 'The seeded core, an SVG builder, OKLCH color and golden tests.',
    notes: {},
  },
}
