# How illustration, icon and character systems stay one family

Researched 31 December 2026. Each finding carries one of two evidence levels:

- **[Read]**: I read the source text itself, usually the guideline's own file in its public repository. Wording and numbers are reliable.
- **[Excerpt]**: the live page was blocked to me. I saw only what a search tool quoted or summarised from it. Quote marks are as the tool returned them. Check against the live page before publishing a direct quote.

Blocked to direct reading: openmoji.org, ibm.com, atlassian.design, duolingo.com, brand.github.com and design.gitlab.com (confirmed failures or proxy refusals). The other sites cited as [Excerpt] (Slack, Microsoft Design, Medium and similar) were not tried directly. OpenMoji, IBM, GitLab, Wikimedia, Shopify, Lucide and Primer publish their guidelines from open repositories, so those were read in full there.

## What do published systems fix, and what do they let vary?

### Takeaway
The strictest systems fix a small set of numbers: canvas, safe zone, one stroke weight with its caps and joins, minimum gap, corner radii and a closed palette in light/shade pairs. They let subject, silhouette, expression and hair vary. They fix one viewpoint (flat, front-on) with named exceptions. Published numeric rules for faces are rare; OpenMoji is the best source because its artwork can be measured.

### Cited Findings

**OpenMoji** (style guide last edited 2022-05-12; the site repo was active to 2026-08 and the emoji repo to 2026-12; v17.0.0) — closest open-source analogue
- Contour: "2px weight, round corners and ends. Two overlapping contours should have a minimum gap of 2px." Open contours are for overlapping lines or perspective, and the fill continues "as if the contour was still there". [Read] — [OpenMoji style guide source](https://github.com/hfg-gmuend/openmoji-website/blob/master/src/pages/styleguide/index.md)
- Canvas is 72×72. The template has a 4px margin, plus four "basic forms" that cap extents: a 50px square, a 40×64 portrait rectangle, a 64×40 landscape rectangle and a 58px circle (r=29). [Read] — [OpenMoji template SVG](https://github.com/hfg-gmuend/openmoji/blob/master/guidelines/openmoji-template.svg)
- The four forms are there to "visually balance every icon" and need not be filled. Emoji faces sit in a smaller circle "to leave space for additions, such as tears or hands". A fixed set of circles from 46px to 4px is reused for shapes, rounded corners and waves to "give a consistent look to the entire set". [Read] — [OpenMoji style guide source](https://github.com/hfg-gmuend/openmoji-website/blob/master/src/pages/styleguide/index.md)
- Viewpoint: "All objects should be displayed 2-dimensionally from the front. In exceptional cases use an isometric projection." Large animals and vehicles are drawn from the side. [Read] — [same](https://github.com/hfg-gmuend/openmoji-website/blob/master/src/pages/styleguide/index.md)
- Shading: lighter colour for the fill, its darker partner for the shadow. Four "secondary" colours (two shades each) are for special cases only. [Read] — [same](https://github.com/hfg-gmuend/openmoji-website/blob/master/src/pages/styleguide/index.md)
- The palette is closed: 24 hexes plus 5 skin tones, each skin tone with its own shadow and a paired hair colour. Example fill/shadow pairs: #92d3f5/#61b2e4, #ea5a47/#d22f27, #b1cc33/#5c9e31, #fcea2b/#f1b31c. [Read] — [OpenMoji color-palette.json](https://github.com/hfg-gmuend/openmoji/blob/master/data/color-palette.json)
- People: "The face is elliptical. There is no neck, but there is a gap between head and shoulders. The eyes are in the middle of the head. For a neutral look, the mouth should align to the center point of the eyes." Full-body arms are a single line. Fingers are 7px wide. [Read] — [OpenMoji style guide source](https://github.com/hfg-gmuend/openmoji-website/blob/master/src/pages/styleguide/index.md)
- Measured from artwork, not stated in the guide. Two different emoji faces share an identical chassis: head circle r=23 centred at (36,36); eyes are solid black circles r=3 at (27,31) and (45,31). Only the mouth differs. [Read] — [1F600 grinning](https://github.com/hfg-gmuend/openmoji/blob/master/src/smileys-emotion/face-smiling/1F600.svg), [1F610 neutral](https://github.com/hfg-gmuend/openmoji/blob/master/src/smileys-emotion/face-neutral-skeptical/1F610.svg)
- The person bust uses the same eye idea at a smaller size: solid dots r=2 at about (32,30) and (40,30), a 2px round-capped mouth line, and hair and skin on separate layers. [Read] — [1F9D1 person](https://github.com/hfg-gmuend/openmoji/blob/master/src/people-body/person/1F9D1.svg)

**Lucide** (current docs, read Dec 2026) — clearest rule format
- Rules are graded "must" and "should". Must: 24×24 canvas, 1px clear edge, 2px centred strokes, round joins and caps, at least 2px between distinct elements. Should: 2px radius on elements 8px or larger and 1px on smaller ones. [Read] — [Lucide icon specification](https://github.com/lucide-icons/lucide/blob/main/docs/contribute/icons/specification.md)
- Visual weight has a practical test: put the new icon beside the reference `circle` or `square`, blur both, and it should not look much lighter or darker. Areas that turn dark have too much detail. [Read] — [Lucide design language](https://github.com/lucide-icons/lucide/blob/main/docs/contribute/icons/design-principles.md)
- Shared geometry: variants "should preserve the geometry, placement, and orientation of the base icon"; elements that already exist "should reuse established geometry". Conflicts resolve to clarity and consistency. [Read] — [Lucide icon specification](https://github.com/lucide-icons/lucide/blob/main/docs/contribute/icons/specification.md)

**IBM Design Language** (repo active Dec 2026; page dates vary, see each item)
- Line style (edited 2024-02): 4px grid at every canvas size; no more than four line weights in one illustration, and not weights that are "too similar"; preferred angles 15/30/45/60/75/90°; quarter, half and full circles where possible; opaque lines rather than transparency. [Read] — [IBM line style](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/line-style/design.mdx)
- Flat style (edited 2024-02): 8px grid; no object thinner than 8px, because thinner "will be seen as a line and will change the character"; at least 8px between shapes and 8px overlap where shapes layer; same preferred angles. [Read] — [IBM flat style](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/flat-style/design.mdx)
- Light (edited 2024-02): "Keep the direction, or source, of light consistent within your illustration or set of illustrations." Hard and gradient shadows are both allowed, but one type per set. No specific angle is given. [Read] — [IBM isometric style](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/isometric-style/design.mdx)
- People (edited 2022-06, possibly dated): figures are eight heads high; "Never cross the line to caricature"; keep expressions neutral; a separate skin/hair palette must not be used as general colour. [Read] — [IBM people](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/people/index.mdx)
- Colour schemes (edited 2020-07, likely dated): "Two to three hues work best" for analogous schemes. [Read] — [IBM tips and techniques](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/tips-and-techniques.mdx)

**GitLab Pajamas** (creation guide edited 2026-10-14)
- 2px strokes, square caps, miter joins. No corner radius by default, 4–16px for softer objects. Signature detail: "When possible, apply a border radius to the bottom right corner of a shape to create an upward sweep and add a bit of personality." [Read] — [GitLab creation guide](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/contents/product-foundations/illustration-creation-guide.md)
- Every shape has a solid fill, or overlaps one, so it survives light and dark backgrounds. White, charcoal and purple dominate; other colours only accent. Colours are design tokens with dark-mode values. [Read] — [same](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/contents/product-foundations/illustration-creation-guide.md)

**Wikimedia Codex** (illustration page last edited 2025-01-09)
- 200×200 frame; 2dp stroke; 2dp corner radius; no more than 3 accent colours; no pure black; every element at 0 or 100% opacity. The outline is dropped on coloured backgrounds and required on white. [Read] — [Codex illustrations](https://github.com/wikimedia/design-codex/blob/main/packages/codex-docs/docs/style-guide/illustrations.md)

**Shopify Polaris** (page last edited 2025-12-02; repo now archived and unmaintained — treat as historical)
- "Individual illustrations use whites, grays, and two or three colors each." Flat 2D perspective. Fine details "rarely smaller than 4px". Objects are geometric with rounded corners; people use "more organic shapes". One principle is titled "Keep it in the family". [Read] — [Polaris illustrations](https://github.com/Shopify/polaris/blob/main/polaris.shopify.com/content/design/illustrations.mdx); [archive notice](https://github.com/Shopify/polaris/blob/main/README.md)

**Duolingo** (undated guideline site)
- "All of our illustrations are made from three basic shapes: the rounded rectangle, the circle and the rounded triangle." Pointy shapes are "off brand". [Excerpt] — [Duolingo illustration](https://design.duolingo.com/illustration)
- Head and body are each "composed of 1–2 basic shapes". Flat perspective. Shadows are pills, not ovals, because ovals imply perspective. Eye types are a fixed menu: round, glasses, almond, linear, dot. Noses are one or two rounded rectangles; hair is one or two large shapes; mouths are the least geometric part and usually lean to one side. [Excerpt] — [Duolingo characters](https://design.duolingo.com/illustration/characters)
- Detail budget: 6 shapes too abstract, 30 too many, 15 about right. One search attributed this to the official page; another could confirm only 6 and 30 there and found 15 in a personal blog. [Excerpt] — [Duolingo illustration](https://design.duolingo.com/illustration); [Cindy deRosier blog, 2022](https://www.cindyderosier.com/2022/09/drawing-myself-as-duolingo-character.html)
- Unresolved: search excerpts disagree on whether eyes must be a "fully-rounded pill" or must avoid it. The likeliest reading is a "Don't" item ("use shapes other than a fully-rounded pill"), so pills would be required. Not confirmed. — [Duolingo characters](https://design.duolingo.com/illustration/characters)

**Others**
- Atlassian Teamoji (undated): shapes come from the same library as spot illustrations; squared-off terminals and sharp corners; gradients limited to one primary colour and its own tint or shade; shadows are soft, close to the shape and orange rather than black; shadows define features "without resorting to heavy outlines". [Excerpt] — [Atlassian, Meet Teamoji](https://www.atlassian.com/blog/how-we-build/meet-teamoji-atlassians-custom-emoji-system-built-for-the-future-of-work)
- Microsoft Fluent emoji: "simple geometric forms as the basis for each emoji" across about 1,888 emoji; expression carried by eyes and "pronounced eyebrow expressions". [Excerpt] — [Microsoft Design](https://microsoft.design/articles/an-emoji-for-your-thoughts-2/)
- Headspace: a smile plus closed eyes, "The Face", can be applied to any shape. It is not treated as a mascot. [Excerpt, third-party interview] — [Popicon](https://popicon.life/headspace-brand-character/)
- Mailchimp (2018): variety across illustrators is anchored by one colour, Cavendish Yellow, "used with purpose, to drive consistency". [Excerpt] — [Mailchimp design blog](https://mailchimp.com/en/resources/new-brand-announcement-2018/)

### Inferences
- Nobody fixes everything. A workable split for a seeded avatar library is: **fix** canvas, head frame, eye line, stroke, palette pairs, light and detail budget; **vary by style** the fill treatment and shape language; **vary by seed** hair, expression, accessories and colour choice within the palette.
- Headspace and OpenMoji suggest the face is the cheapest recognisability device: one constant eye and mouth construction carried over many bodies.
- OpenMoji's numbers convert to ratios. Emoji-face head diameter is 64% of the canvas. Eye line sits at 43% from the top. Eye diameter is 13% of head width. Eye centres are 39% of head width apart. Stroke is 2.8% of the canvas.
- Large and small rule sets disagree on caps (Lucide and OpenMoji round, GitLab square). The choice matters less than making only one.

### Gaps
- No system read publishes a numeric light angle. IBM requires consistency only. A house rule such as "top-left, 45°" would be our own choice, not a borrowed standard.
- IBM's corner-radius and line-spacing values are in images I could not read.
- No published style or drawing spec was found for Noto, Twemoji or Fluent artwork.
- Dropbox, Headspace, Slack and GitHub construction values were not found publicly.

## How do systems with several styles or tiers keep them related?

### Takeaway
They derive tiers from one source: the same base grid, shapes and palette, with only one or two properties changing per tier. The larger tiers add people, scenes and depth; the smallest tier strips to one concept. The best-documented examples change stroke weight or fidelity while keeping the drawing itself unchanged.

### Cited Findings
- **IBM pictograms** (edited 2025-12): "productive" and "expressive" types share the 32px grid, 1px padding, 2px radius, 45°/15° angles and straight-on view. They differ only in stroke (0.72px against 1.44px) and gradient, which is locked at 45° for the whole set. [Read] — [IBM pictogram design](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/iconography/pictograms/design.mdx)
- **IBM's illustration styles** are line, flat and isometric. All three share the 2x Grid, simple geometric construction and a preference for circular curves; line and flat list identical preferred angles, while isometric uses its own predefined set. Line style is "a continuation of pictogram logic", so icons and illustrations are explicitly linked. Overview edited 2024-10. [Read] — [IBM illustration overview](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/overview.mdx)
- IBM's grid unit scales with visual mass: 4px for line, 8px for flat. [Read] — [IBM flat style](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/flat-style/design.mdx)
- IBM's newer fourth style, hybrid UI (edited 2026-12), defines high, mid and low fidelity versions, and allows shadows on UI containers but never on pictograms or illustrations. [Read] — [IBM hybrid UI](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/hybrid-ui-style/design.mdx)
- **GitLab** defines four frames: 288, 144, 72 and 36px. Each is half the one above. The 36px tier holds parts that are combined into larger pieces. Isometric is allowed only at 288px. [Read] — [GitLab illustration](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/contents/product-foundations/illustration.md); [creation guide](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/contents/product-foundations/illustration-creation-guide.md)
- **Atlassian**: heroes show full-bodied "Meeples" (its characters) in large settings. Spot heroes are "slightly simplified versions of heroes, visually and metaphorically", for use at 600px. Spots show a single concept. In the older character article, spot Meeples are the simplest form, "like a headshot or an avatar". [Excerpt] — [spot heroes](https://atlassian.design/resources/illustration-library/spot-heroes/); [foundations](https://atlassian.design/foundations/illustrations); [Illustrating Balanced and Inclusive Teams](https://medium.com/designing-atlassian/illustrating-balanced-and-inclusive-teams-c548166c7540)
- **Fluent emoji** ships each emoji as one concept in parallel styles. The repo holds 3D, Color and Flat versions of each, and High Contrast (one per emoji, not per skin tone). File counts at August 2026: 3,145 each for 3D, Color and Flat, 1,595 High Contrast. [Read] — [fluentui-emoji repo](https://github.com/microsoft/fluentui-emoji)
- **Material Symbols** keeps three styles (outlined, rounded, sharp) that share one underlying design. Variation happens on named axes: fill, weight 100–700, grade −50 to 200, optical size. [Read] — [Material icons README](https://github.com/google/material-design-icons/blob/master/README.md)
- **Primer Octicons** (GitHub; repo last updated 2025-07) draws two versions of every icon, 16px and 24px, both at a 1.5px stroke, with shared reference shapes for "optical volume". The 12px size is exceptional only. [Read] — [Primer icon guidelines](https://github.com/primer/design/blob/main/content/foundations/icons/design-guidelines.mdx)
- **GitHub brand**: detailed "key illustrations" are "reserved for big brand moments", while quieter patterns use simple grid compositions from the contribution graph. Mona colour is assigned by context: original palette by default, brighter purple in dark mode, pearl for AI only. [Excerpt] — [illustration](https://brand.github.com/graphic-elements/illustration); [mascots](https://brand.github.com/graphic-elements/mascots)
- **Slack** (2019) settled on exactly two styles, one for people and one for dimensional objects, under shared principles including bold, elevated, dimensional and unexpected. Early people "looked a bit ambiguous", so facial features and clothing were added. [Excerpt] — [Slack Design](https://slack.design/articles/a-behind-the-scenes-look-at-building-the-slack-design-illustration-library/)

### Inferences
- The strongest model for an avatar library is IBM's pictograms or Fluent emoji: the same character geometry rendered in several treatments. If one seed gives the same head, eye line and hair in every style, the family resemblance is structural.
- Each style should be describable as "the base plus one or two changed properties". A style that needs a third change probably belongs outside the family.
- Assigning a use to each tier or variant (as GitLab, Atlassian and GitHub do) also gives a reason to reject redundant ones.

### Gaps
- No source measures whether users perceive tiers as related. All claims are design intent.
- Dropbox's "three types of product visuals" page exists, but I could not get the rules: [Dropbox Visual Imagery](https://designstandards.dropbox.com/foundation/visual-imagery).

## How do multi-artist or multi-style families handle review, governance and new work?

### Takeaway
There are two working models. Closed: a central team draws everything and accepts ideas, not files (Noto, Material). Open: outsiders contribute, but templates and automated tests enforce the grammar before a person looks (OpenMoji). Brand teams sit between, with templates, named reviewers and batch releases.

### Cited Findings

**Open contribution**
- OpenMoji's data file lists 4,572 entries credited to 127 distinct author strings, so it is a genuine multi-artist set. [Read, my count] — [openmoji.csv](https://github.com/hfg-gmuend/openmoji/blob/master/data/openmoji.csv)
- OpenMoji enforces style in CI:
  - Every fill and stroke must be in the palette, and strokes in the line layer must be black. — [test/color.js](https://github.com/hfg-gmuend/openmoji/blob/master/test/color.js)
  - Only approved layer names are allowed: grid, line, color, hair, skin, skin-shadow, color-foreground, line-supplement. — [test/layer.js](https://github.com/hfg-gmuend/openmoji/blob/master/test/layer.js)
  - The viewBox must be `0 0 72 72`, with no masks, no style elements and no inline styles. — [test/file-format.js](https://github.com/hfg-gmuend/openmoji/blob/master/test/file-format.js) [all Read]
- Contributors propose in an issue, "wait for the green light", then draw, normalise the SVG and pass all tests. There is also an AI rule: "There must be a human in the loop"; fully generated submissions are rejected. [Read] — [OpenMoji CONTRIBUTING](https://github.com/hfg-gmuend/openmoji/blob/master/CONTRIBUTING.md)
- OpenMoji publishes scope lists headed Yes, No and With Discussion for non-standard emoji, citing "a limited amount of energy for moderation". [Read] — [OpenMoji code of conduct](https://github.com/hfg-gmuend/openmoji/blob/master/CODE_OF_CONDUCT.md)
- The maintained Twemoji fork's contribution guide covers code process only, asks for enquiries before large pull requests, and gives no drawing rules. [Read] — [jdecked/twemoji CONTRIBUTING](https://github.com/jdecked/twemoji/blob/main/CONTRIBUTING.md)

**Closed or central**
- Noto Emoji: "We don't accept pull requests, or design requests in general." "The Google Emoji team leads this project internally." [Read] — [Noto CONTRIBUTING](https://github.com/googlefonts/noto-emoji/blob/main/CONTRIBUTING.md)
- Material: "Concepts are appreciated—just don't design SVGs and submit them via pull request." [Read] — [Material icons README](https://github.com/google/material-design-icons/blob/master/README.md)
- Fluent emoji names two design contacts for questions and has no contribution guide at the repo root. [Read] — [Fluent README](https://github.com/microsoft/fluentui-emoji/blob/main/README.md)

**Brand teams**
- IBM (edited 2026-11): submissions must not duplicate an existing pictogram, must use the starter file and keep live strokes. Non-designers may send a sketch. Review takes "up to 30 days"; approved work ships in sprints. [Read] — [IBM pictogram contribution](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/iconography/pictograms/contribute.mdx)
- GitHub: characters are "drawn utilizing existing model and expression sheets to ensure consistency" (2021), through thumbnails, concepts, line art, colour and final asset. Public mascot use must be approved by the brand design team. [Excerpt] — [How we illustrate at GitHub](https://github.blog/engineering/user-experience/how-we-illustrate-at-github/); [mascots](https://brand.github.com/graphic-elements/mascots)
- Slack: requests run through an in-Slack workflow, with a quarterly "[ill]ustration Digest" of changes. Article is around 2023. [Excerpt] — [Slack Design](https://slack.design/articles/a-behind-the-scenes-look-at-building-the-slack-design-illustration-library/)
- Dropbox (older, undated in my sources): illustration had depended on one person at a time and demand outran them. The aim became "a system with constraints so we could scale with consistency", including guidance on how to give feedback. Trade-off reported: "Through the process of systemization, the style had lost a key component. It lost its whimsical, conceptual nature." [Excerpt] — [Dropbox part 1](https://medium.com/dropbox-design/illustrating-a-more-human-brand-part-1-e1cfe3c28d9); [part 2](https://medium.com/dropbox-design/illustrating-a-more-human-brand-part-2-d2e9494cc8a3)
- Duolingo rebuilt one character, Vikram, from a sphere torso to a straight-sided pill to remove a stereotype while staying in the shape language. [Excerpt] — [Duolingo blog](https://blog.duolingo.com/vikram-redesign/)

**When governance goes wrong**
- GitLab issue, 26 October 2026, still open when read: contributing one illustration takes a 14-step template across three stages; "in practice one person does most reviews"; one designer said the difficulty is part of why many empty states have no illustration. AI drafts needed correcting "for rules we don't write down, such as not overlapping elements". The proposal is one entry point, one combined review, automated token replacement, and writing down the unwritten rules. [Read] — [GitLab issue 3728](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/issues/3728)

### Inferences
- OpenMoji is the governance model to copy. A code-generated SVG library can test far more than hand-drawn files can: stroke, palette, head box, eye line, shape count and light side can all be asserted over thousands of seeds.
- OpenMoji does not test its 2px stroke rule (no `stroke-width` match was found in the test files I read), so even a good system leaves gaps. Test every "must" rule.
- Split rules into "must" (tested) and "should" (reviewed), as Lucide does. Write down any correction a reviewer makes twice.

### Gaps
- Review criteria inside Google, Microsoft, Duolingo and Headspace are not public.
- No published rejection rates or review-time data were found beyond IBM's 30 days.

## Are there documented cases of cutting or consolidating a library, and what happened?

### Takeaway
Yes, mostly for icons. The best-documented cuts merged near-duplicate sizes and styles, shipped a migration tool or name map, and removed whole categories that could not follow the house rules. Hard before-and-after outcome data is almost absent; reported benefits are mostly the teams' own claims.

### Cited Findings
- **Shopify Polaris icons v8.0.0 (15 January 2024)**: "Removed Major and Minor icon sizing. All icons are the same size." The published rename table maps 1,025 old names to 478 new ones (my count), about 53% fewer names. It shipped with an automatic migrator. Later releases grew it again: 535 SVGs in the repo now. [Read] — [polaris-icons changelog](https://github.com/Shopify/polaris/blob/main/polaris-icons/CHANGELOG.md); [release date, npm](https://registry.npmjs.org/@shopify/polaris-icons)
- **Lucide v1 (23 March 2026)** removed all brand icons. The release note cites legal pressure. The policy also gives design reasons: they "break our own design rules" and always "look out of place". It gives maintenance reasons too: having any invites more requests. Users are pointed to Simple Icons. [Read] — [Lucide v1](https://github.com/lucide-icons/lucide/blob/main/docs/guide/version-1.md); [brand logos statement](https://github.com/lucide-icons/lucide/blob/main/BRAND_LOGOS_STATEMENT.md); [release date, npm](https://registry.npmjs.org/lucide-react)
- Lucide's statement says Material Design Icons and Feather reached the same decision earlier, because brand logos "didn't fit the style" and "forcing them into another inevitably leads to aesthetic compromises". [Read, reported by Lucide] — [brand logos statement](https://github.com/lucide-icons/lucide/blob/main/BRAND_LOGOS_STATEMENT.md)
- **Atlassian icons (about 2024–25)**: a 2px stroke on 24px became 1.5px on 16px, with size variants merged into one core set plus a limited 12px set. Duplicates were consolidated. Migration touched "more than 16,000 callsites". Legacy icons were sorted as updated, migrated or removed, and some removed ones had no automatic path. At least one outside developer objected to the migration cost. [Excerpt] — [Atlassian blog](https://www.atlassian.com/blog/how-we-build/behind-the-screens-building-atlassians-new-icon-system); [Atlassian Design](https://atlassian.design/whats-new/building-atlassians-new-icon-system/); [RFC-81](https://community.developer.atlassian.com/t/rfc-81-upcoming-changes-to-iconography/87753)
- **Yelp illustrations (reported as about 56 days old at time of search, so late 2026)**: a company-wide audit of every illustration, across "hundreds", scored each on impact, revenue sensitivity and uniqueness to its area. The palette was cut from 14 hues to 7. Characters became lower fidelity. A component library lets non-illustrators assemble pieces. [Excerpt] — [Yelp Design](https://medium.com/yelp-design/meet-our-new-illustration-system-bolder-warmer-more-yelp-a59f791800e2)
- **Microsoft Fluent illustrations (September 2024)**: muted per-product palettes were replaced by one shared brighter palette, generic people gave way to metaphor and objects, and general-purpose pieces shared across apps reduced bespoke work. [Excerpt] — [Microsoft Design](https://microsoft.design/articles/embracing-vibrant-universality-in-fluent-illustrations/)
- **GitLab illustrations (2020–22)**: 152 illustrations were counted in 2020. A 2021 audit looked for repeating themes, sizes and elements. The proposed state was a common grid, a consistent focal point and palette, and one reusable generic picture for common states. [Read] — [issue 722](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/issues/722); [issue 1086](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/issues/1086)
- The current GitLab guide now says reuse should reduce both design time and "the resulting number of illustrations". No result figure is published. [Read] — [GitLab illustration](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/blob/main/contents/product-foundations/illustration.md)
- **HP icons (undated)**: an audit of hundreds of icons found mixed stroke weights, radii and fills. HP chose a default (lined, rounded corners) and kept sharper variants for some product families: "one style would not fit all". [Excerpt] — [HP Design](https://medium.com/hp-design/how-to-make-a-cohesive-icon-library-c5aea7cb1243)
- **Google blobs (2017, then 2022)**: Android 8 replaced the blob emoji with round faces after about 18 months' work, aiming at cross-platform emotional consistency. The change drew public criticism. Blob forms returned in the 2022 monochrome Noto Emoji font, partly because they sidestep gender detail. [Excerpt] — [Emojipedia 2017](https://blog.emojipedia.org/rip-blobs-google-redesigns-emojis/); [Fortune 2017](https://fortune.com/2017/05/18/google-android-emoji-blobs/); [Emojipedia on the 2022 font](https://blog.emojipedia.org/exploring-googles-new-black-and-blobby-emoji-font/)
- **GitHub (2025–26)**: the Copilot mascot head was "retired in early 2026", with instructions not to use new or existing images of it. The page gives no reason. Mona's old flat style is kept only as a deliberate throwback. [Excerpt] — [Copilot brand page](https://brand.github.com/brand-identity/copilot); [mascots](https://brand.github.com/graphic-elements/mascots)
- **Google Material Icons** (from April 2022): the classic set is "no longer updated" and Material Symbols is the current one, but the old set stays available. Two-tone was not carried over. [Read] — [Material icons README](https://github.com/google/material-design-icons/blob/master/README.md)

### Inferences
- For a public library with seeded output, the Material route (freeze the old set, keep it available, stop promoting it) is safer than deletion, because users' stored seeds would otherwise change appearance. A Polaris-style name map helps only where a near-equivalent style exists.
- A sensible triage for each existing style, from Atlassian and HP: keep as core, redraw to the grammar, or freeze as legacy. Lucide's test is useful for the last group: would this always look out of place beside the others?
- The Google case warns against flattening everything. The most distinctive style may be the one people are attached to.

### Gaps
- No case gives measured effects on users, such as recognition, satisfaction or adoption. No controlled evidence was found that consolidation improves perceived quality.
- Atlassian's before-and-after icon counts and HP's merged total were not found.
- Automattic's Woo case ([Illustrations That Scale, September 2025](https://automattic.design/2025/09/22/illustrations-that-scale-building-a-cohesive-style-for-woo/)) looks relevant but I could see only its introduction.
- No documented case was found of an avatar library with many styles being consolidated.
