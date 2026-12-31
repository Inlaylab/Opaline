# Avatar library landscape: identity, curation and reception

Read on 31 December 2026 unless a date is given. GitHub star counts are rounded as GitHub shows them.

Evidence labels used below:
- **[read]**: I opened the page, or read the file in the repository or npm package.
- **[search excerpt]**: the page could not be opened; the text comes from a search engine's excerpt or summary. Check wording against the original before quoting it in print.
- **[opinion]**: a person's view, not a fact.

Hosts I could not open: blobz.lirena.in, dicebear.com, boringavatars.com, news.ycombinator.com, producthunt.com, peerlist.io, cossistant.com, github.blog, and api.npmjs.org (npm download counts). DiceBear and Blobz site content was read from the site source in their GitHub repositories. I looked at no rendered artwork from any library, so descriptions of looks come from docs and code.

## Which libraries exist, and what is constant, credited, licensed, distributed and adopted?

### Takeaway
DiceBear is the breadth leader (69 styles, 10.4k stars). The recognisable ones are narrow: Boring Avatars (six patterns, one palette mechanism), Facehash (one face construction), Blobatar (one body-and-eyes construction) and Multiavatar (one character system). Blobz moved from one style to four on 27 December 2026 and now markets itself as the "curated" option against DiceBear.

### Cited Findings

**Comparison table**

| Library | Styles | What stays constant | Brand colour | Artist credit | Licence | Distribution | Adoption and activity |
|---|---|---|---|---|---|---|---|
| Blobz | 4: Blobz, Concentrix, Yarnz, Orbes | One `variant` + `options` API and one frame system. The four artworks differ in construction. Orbes is always circular and has no face | Top-level two-colour `palette`; otherwise name-seeded native palettes | None beyond the repo owner | MIT | npm core + React, shadcn registry, free image URL, playground with SVG/PNG export | 100 stars, 4 forks; first npm release 11 Oct 2026; v2.0.0 27 Dec 2026 |
| Boring Avatars | 6: marble (default), beam, pixel, sunset, ring, bauhaus | One `colors` array drives every variant; round by default; only beam has a face | Any array of colours; default is 5 colours | None per variant | MIT | npm (React); paid hosted API | ~6.5k stars, 220 forks; latest npm 2.0.4, 28 Sep 2025 |
| DiceBear | 69 | Seed and options schema only; no shared look | Per-style colour groups and backgrounds | Per style, in metadata, with an artists page and a licences page | Code MIT; styles vary | Native libraries in 7 languages, HTTP API, CLI, editor, Figma plugin | 10.4k stars, 459 forks; 11.2.1, 17 Dec 2026 |
| Facehash | 1 | Face with the name's initial as the mouth, 3D tilt, gradient or solid tile | `colors` array or Tailwind classes | None | MIT | npm (React), Next.js image route | First npm release 29 Jan 2026; latest 0.1.0, 14 Feb 2026 |
| Blobatar | 1, with 10 silhouettes and 14 expressions | "A soft body and two capsule eyes" | `hue` and `tone` settings | None | MIT | npm for React, Vue, Svelte, Solid, Preact, React Native; shadcn registry; image URL | ~1.7k stars, 90 forks; first release 16 Aug 2026, 2.7.0 on 29 Aug 2026 |
| Multiavatar | 1 system: 16 characters × 3 themes = 48 bases | Six stacked parts: environment, clothes, head, mouth, eyes, top | Fixed themes | None seen | Custom licence, free use on conditions | npm, script tag, web API | ~2.0k stars, 184 forks; last npm release 9 Oct 2021 |
| Avataaars (React port) | 1 | Half-body cartoon person | Per-feature colours | Pablo Stanley, named in README | Code MIT | npm | 847 stars, 199 forks; last npm release 15 Aug 2021 |
| Open Peeps | 1 | Hand-drawn figures | Ink, skin and clothing colours in the DiceBear version | Pablo Stanley | CC0 | openpeeps.com; `react-peeps` on npm; DiceBear style | `react-peeps` last release 3 Feb 2021 |
| Notion-style (notion-avatar) | 1 | Notion-style drawn portrait | Background | Felix Wong; Noto avatar pack | Code MIT, assets CC0 | Web tool | ~3.2k stars, 262 forks |

Sources for the table:
- Blobz: [README](https://github.com/lirena00/blobz), [@blobz/react on the npm registry](https://registry.npmjs.org/@blobz%2freact) [read]
- Boring Avatars: [README](https://github.com/boringdesigners/boring-avatars), [npm registry](https://registry.npmjs.org/boring-avatars), [variant source](https://github.com/boringdesigners/boring-avatars/blob/HEAD/src/lib/index.tsx) [read]
- DiceBear: [README](https://github.com/dicebear/dicebear), [npm registry](https://registry.npmjs.org/@dicebear%2fcore) [read]
- Facehash: [README in the npm package](https://registry.npmjs.org/facehash) [read]. It lives in the [cossistant repository](https://github.com/cossistantcom/cossistant) (751 stars, AGPL-3.0 for the parent project); those stars are for the support widget, not for Facehash
- Blobatar: [repository](https://github.com/alain00/blobatar), [npm registry](https://registry.npmjs.org/blobatar) [read]
- Multiavatar: [repository](https://github.com/multiavatar/Multiavatar), [npm registry](https://registry.npmjs.org/@multiavatar%2fmultiavatar) [read]
- Avataaars: [React port](https://github.com/fangpenlin/avataaars), [npm registry](https://registry.npmjs.org/avataaars) [read]
- Open Peeps: [react-peeps on the npm registry](https://registry.npmjs.org/react-peeps) [read]; licence and artist from the [DiceBear styles package](https://github.com/dicebear/styles) [read]
- Notion-style: [Mayandev/notion-avatar](https://github.com/Mayandev/notion-avatar) [read]

**DiceBear in more detail**
- Who draws the styles: 45 of 69 are credited to DiceBear itself. The other 24 come from 14 outside creators, led by Pablo Stanley (5 entries) and Lisa Wischofsky (4) (my count from style metadata in `@dicebear/styles` 11.2.1) — [dicebear/styles](https://github.com/dicebear/styles)
- Style licences: 50 CC0, 14 CC BY 4.0, 4 "Free for personal and commercial use", 1 MIT (same count) — [dicebear/styles](https://github.com/dicebear/styles)
- Growth was fast in 2026: 50 styles by 1 August, 52 on 9 August, 55 on 16 August, 61 on 26 August, 63 on 25 November, 69 on 1 December — [CHANGELOG](https://github.com/dicebear/dicebear/blob/HEAD/CHANGELOG.md)
- The hosted API became free for commercial projects within fair use; terms dated 30 December 2026. Older pages describing it as non-commercial are out of date — [commit 55ec498, #628](https://github.com/dicebear/dicebear/commit/55ec498e5b23e1df6df45351530f39a0456732f8)

**Blobz in more detail**
- Tagline "A face worth keeping"; pitch: "Digital identities should feel like people, not generic silhouettes or boring initials" — [README](https://github.com/lirena00/blobz)
- The README and API docs say the hosted API is free with no account. `PRODUCT.md` in the same repository still calls it paid, and so does a search summary of an older README. The README and API doc look current — [hosted API doc](https://github.com/lirena00/blobz/blob/HEAD/docs/hosted-api.md), [PRODUCT.md](https://github.com/lirena00/blobz/blob/HEAD/apps/web/PRODUCT.md)

**Download counts (weak evidence, undated, sources conflict)** [search excerpt]
- boring-avatars, weekly: 92,914 on [Snyk](https://snyk.io/advisor/npm-package/boring-avatars), 38,883 on [npm](https://npmjs.com/package/boring-avatars), 57K on [Socket](https://socket.dev/npm/package/boring-avatars)
- facehash, weekly: about 11,844 on one aggregator — [Socket](https://socket.dev/npm/package/facehash) or [pkgstats](https://www.pkgstats.com/pkg:facehash); the excerpt did not say which

### Inferences
- Recognisability tracks one repeated construction, not style count: Facehash's initial-as-mouth, Blobatar's two capsule eyes, Boring Avatars' flat palette patterns. DiceBear is known as a catalogue, and its individual styles carry their own names (Avataaars, Open Peeps, Notionists).
- Blobatar has far more stars than Blobz (~1.7k against 100) with one construction and a broad framework list. Launch exposure could explain this as well as the look does.
- "Faces on simple shapes" is now crowded: Blobz, Blobatar, Facehash, and DiceBear's Gaze, Clay, Critters, Moods, Thumbs, Marbles and Shape Face.

### Gaps
- npm download API blocked, so there are no dated, comparable download figures.
- Stars for Open Peeps (no canonical repository found) and for Facehash alone.
- DiceBear publishes a monthly ranking of styles by number of websites using them. The code is in the repository but the data loads live from a blocked host. It would be the best public evidence of which looks people choose — [ranking source](https://github.com/dicebear/dicebear/blob/HEAD/apps/docs/.vitepress/theme/composables/useStyleRankings.ts)

## How do libraries present and curate their styles?

### Takeaway
DiceBear replaced three broad categories with collections answering three questions: what is on it, what it is for, how it looks. It leads with one cover style per release and hand-picks four per purpose. Blobz sells curation itself, with four named styles and a "consistent cast" argument.

### Cited Findings

**DiceBear** (all from the [collections source](https://github.com/dicebear/dicebear/blob/HEAD/apps/docs/.vitepress/theme/config/styleCollections.ts) [read])
- Collection groups are "What is on it", "What it is for" and "How it looks". The old categories (Characters, Minimalist, Scenes) are kept only as redirects on the overview.
- Subject collections: People, Just faces, Animals, Creatures, Robots, Abstract, Initials and icons, Scenes. Every style must be in at least one or the build fails.
- Blurbs state a benefit. Just faces: "Eyes and a mouth that fill the whole tile, still readable at 24 pixels." Creatures: "Friendly beings that are no one in particular." Abstract: "Nobody can read anything into them." Initials and icons: "for when a picture should not say more than a name."
- "For business" is described as "Calm looks for workplaces, SaaS dashboards and B2B tools. They sit well next to real photos." The four hand-picked styles are Jonna, Notionists, Initials and Skyline.
- "For kids" picks: Jonna Kids, Bears, Sprouts, Big Smile. "Games" picks: Pixel Art, Bottts, Voxel Art, Adventurer.
- The current cover story is "Meet Jonna": "People in three-quarter view, drawn with flat colors and an ink line that follows only part of the edge. 47 hairstyles and head coverings, 29 outfits, hearing aids and eight skin tones."

**Blobz**
- On DiceBear: "Style range or a consistent cast?" It recommends DiceBear "for a range of illustration styles" and Blobz "for a curated set of four styles". Advice: "Pick one style for a consistent team directory, or use several for people, workspaces, and agents" (vendor positioning) — [comparison page](https://github.com/lirena00/blobz/blob/HEAD/apps/web/content/docs/compare/dicebear.mdx)
- On Boring Avatars: recommends it "for abstract patterns or a simple face drawn from several brand colors" — [comparison page](https://github.com/lirena00/blobz/blob/HEAD/apps/web/content/docs/compare/boring-avatars.mdx)
- On initials: Janaki Ammal and Jaya Anand both become "JA" — [comparison page](https://github.com/lirena00/blobz/blob/HEAD/apps/web/content/docs/compare/shadcn.mdx)
- The site ties itself together with presentation: avatars shown as stickers with a light edge that follows each silhouette, on warm charcoal, in Inter and Geist Mono — [DESIGN.md](https://github.com/lirena00/blobz/blob/HEAD/apps/web/DESIGN.md)

**Others**
- Boring Avatars shows its variants as one flat list, with marble as default; no artists or use cases in the README — [README](https://github.com/boringdesigners/boring-avatars)
- Blobatar weights its shapes "so rounds and pebbles are everyday and the louder shapes remain a find" — README in the [npm package](https://registry.npmjs.org/blobatar)

### Inferences
- Among multi-style libraries, a shared frame, palette rule and facial grammar across styles looks like open ground. DiceBear has no shared look, and Blobz unifies mainly by API and sticker presentation.
- Organising by use (people, workspaces, agents) appears in both DiceBear and Blobz, so it is a convention, not a differentiator.

### Gaps
- Live gallery pages were not viewable, so layout, order and first impression are unverified.

## What do users and developers praise or criticise?

### Takeaway
The best-attested complaint is sameness: Boring Avatars outputs looking too alike, with beam (the variant with a face) named as the most distinguishable. Evidence on bias, childishness or brand fit for named libraries is thin. I found no solid thread on it.

### Cited Findings

**Sameness and distinguishability** (all [opinion])
- [Boring Avatars thread on Hacker News, item 27311964](https://news.ycombinator.com/item?id=27311964) [search excerpt; id suggests 2021, date not confirmed]:
  - One commenter says a lot of them look too similar, and suggests a random solid colour with initials instead.
  - User shagie reports that too many were the same, and that ring and sunset had many identical ones.
  - A reply says that if the goal is to be distinguishable, "only Beam (and maybe Bauhaus)" meet it.
  - User awb argues against initials at scale: only 676 two-letter pairs exist.
  - Others liked the palettes and used the library as a fallback.
- quantizor, 31 July 2023, evaluating it for a design system: "First, love the library!" but "there probably could be a bit more randomness injected." Closed as stale with no maintainer reply — [issue #70](https://github.com/boringdesigners/boring-avatars/issues/70) [read]
- A product team made the same point about plain initials on 15 September 2026: "Initials placeholders were all the same grey, so people could only be told apart by reading the letters" — [usenorn/norn PR #137](https://github.com/usenorn/norn/pull/137) [read]

**Personality**
- The deliberately ugly hand-drawn "Ugly Avatar" generator spread widely in March 2024. A V2EX commenter called the results "ugly but useful" [opinion] [search excerpt] — [V2EX](https://v2ex.com/t/1027006), [HN item 39813560](https://news.ycombinator.com/item?id=39813560)

**Counter-view: defaults should be dull**
- Manjaro forum: "I think default avatars should be boring to encourage users to add a personal avatar" [opinion] [search excerpt] — [Manjaro forum](https://forum.manjaro.org/t/better-default-avatars/21270)

**Representation and bias**
- DiceBear has no gender option: "What reads as masculine or feminine differs between cultures and people, so one switch could not fit everyone." It still offers Masculine and Feminine presets — [gender page source](https://github.com/dicebear/dicebear/blob/HEAD/apps/docs/pages/customize/gender/index.md) [read]
- DiceBear launched Jonna on 1 December 2026 with hearing aids, head coverings and eight skin tones, plus an "Avatars for everyone" page. Fixes to hearing aids, earrings and the headscarf followed on 2 December, and a turban redraw is in the unreleased notes — [CHANGELOG](https://github.com/dicebear/dicebear/blob/HEAD/CHANGELOG.md) [read]
- A UX article argues that even a grey silhouette default still reads as male in Western contexts [opinion] [search excerpt] — [UX Collective](https://uxdesign.cc/design-avatars-that-make-sense-and-be-more-inclusive-in-the-process-d4dd6a486ea6)

**Reliability of hosted avatars**
- The Boring Avatars service went down in December 2022 after exceeding Vercel limits. Users reported production impact and some self-hosted — [issue #57](https://github.com/boringdesigners/boring-avatars/issues/57) [read]
- A further report titled "Your website is down" was closed on 5 September 2026 — [issue list](https://github.com/boringdesigners/boring-avatars/issues?q=is%3Aissue) [read]
- The hosted API is now a subscription, listed at $4.99 a month [search excerpt] — [Gumroad](https://boringdesigners.gumroad.com/l/boring-avatars-service)
- A Glide community member says they moved to Multiavatar after Boring Avatars became a subscription [opinion] [search excerpt] — [Glide community](https://community.glideapps.com/t/boring-avatars-my-new-favorite-avatar-generator/39009)

**Competitors on each other** (vendor opinion; DiceBear's [comparison page](https://github.com/dicebear/dicebear/blob/HEAD/apps/docs/pages/understand/dicebear-vs-alternatives/index.md) [read])
- Boring Avatars: "the gradients look great". Multiavatar: "real charm: one illustrated, multicultural character style".

### Inferences
- A face plus a varied silhouette or colour is the safest basis for telling people apart. Abstract patterns with a fixed small palette draw the sameness complaint.
- Creature or object faces avoid assigning skin tone, gender or hair at random. This is reasoning from how DiceBear words its collections, not a tested finding.

### Gaps
- No Reddit or Product Hunt opinions could be read. Searches surfaced no complaints that Avataaars, Open Peeps, Notion-style or DiceBear avatars look overused, childish or biased. That reflects limited access, so it is not evidence that such views don't exist.
- No reception found for Blobz v2 (four days old) beyond a "Show HN: Blobz" listing on [Trendshift](https://trendshift.io/repositories/302503) with no readable comments.
- No user study of avatar style preference was found.

## Which libraries narrowed, curated or retired styles, and what happened?

### Takeaway
Retiring whole styles is rare. Libraries trim traits, rename variants or drop dependencies, and the recurring cost is that existing users' avatars change. I found no case where narrowing the style list was shown to help or hurt adoption.

### Cited Findings
- **Blobz v2 (27 Dec 2026)** removed the oval eyes and the flat, frown, wobbly and oh mouths, while adding three styles. Retired seed slots map to fixed replacements (oval to dots, frown to angry), and users needing exact old artwork are told to pin the old version. No reason is given — [CHANGELOG](https://github.com/lirena00/blobz/blob/HEAD/CHANGELOG.md)
- **DiceBear 5.0 (9 Jan 2023)** removed Gridy and Jdenticon — [release notes](https://github.com/dicebear/dicebear/discussions/255). The reason was dependencies, not looks: "I want to keep version 5.0 completely dependency free" (25 Dec 2021). One user replied "very sad" — [discussion #187](https://github.com/dicebear/dicebear/discussions/187)
- **DiceBear's old Male, Female and Human sprite packages** are deprecated on npm in favour of Pixel Art, so three gendered or generic sets became one — [male](https://registry.npmjs.org/@dicebear%2favatars-male-sprites), [female](https://registry.npmjs.org/@dicebear%2favatars-female-sprites), [human](https://registry.npmjs.org/@dicebear%2favatars-human-sprites)
- **DiceBear 11 (25 Nov 2026)** dropped four duplicate variants. The maintainers say about a third of Icons and Slice avatars and a quarter of Pixel Art avatars change as a result — [upgrade guide](https://github.com/dicebear/dicebear/blob/HEAD/apps/docs/pages/understand/upgrading/index.md)
- **DiceBear's 2026 direction is expansion.** The changelog from 10.0.0 (27 May 2026) onward lists no style removals — [CHANGELOG](https://github.com/dicebear/dicebear/blob/HEAD/CHANGELOG.md)
- **Boring Avatars** kept six variants and renamed two: `geometric` is now `beam` and `abstract` is now `bauhaus`. The old names still work as deprecated aliases — [source](https://github.com/boringdesigners/boring-avatars/blob/HEAD/src/lib/index.tsx)
- **Blobatar** avoids the problem with "generations": new shapes ship in a new generation (6 shapes in gen 1, 4 more in gen 2), and older generations keep working so pinned URLs don't change — [repository](https://github.com/alain00/blobatar)
- **Freemius** (a product, not a library) retired its mascot default avatar in favour of user initials [search excerpt; reason not read] — [Freemius changelog](https://freemius.com/blog/?p=24162)

### Inferences
- A library choosing a lead look can demote styles in the gallery without deleting them. Deleting changes or breaks stored identities; hiding does not.
- Versioned generations are the cleanest published pattern for changing artwork without changing existing users' avatars.

### Gaps
- No before-and-after adoption data for any of these changes.
- When Boring Avatars made the renames was not checked.

## What do product teams use as default avatars, and why?

### Takeaway
Published reasons are scarce. Twitter (2017) gave the fullest one, and GitHub (2013) documented its method. For Google, Slack, Discord, Linear and Vercel I found behaviour, or nothing, but no official design rationale.

### Cited Findings

| Product | Default | Published reason | Source and quality |
|---|---|---|---|
| GitHub | Identicon: 5×5 "pixel" sprite from a hash of the user's ID (14 Aug 2013) | For anyone without a Gravatar; no fuller rationale seen | [GitHub blog](https://github.blog/2013-08-14-identicons/) [search excerpt] |
| Google | Coloured circle with an initial; plain colour if no initials (Sept 2015, Feb 2016) | None found | [2015 post](https://workspaceupdates.googleblog.com/2015/09/change-to-default-avatar-for-google.html), [2016 post](https://workspaceupdates.googleblog.com/2016/02/change-to-default-avatar-for-google.html) [search excerpt] |
| Google Illustrations (opt-in, 2021) | Curated illustrations with editable palettes | For people whose "social context or privacy concerns might prevent them from using an actual photo" | [9to5Google](https://9to5google.com/2021/09/27/new-google-illustrations-tool-lets-you-build-a-custom-profile-picture-for-gmail/) or [Engadget](https://www.engadget.com/google-illustrations-profile-pictures-174036373.html); the excerpt did not say which [search excerpt] |
| Slack | Person silhouette in one of several colours, per one third-party site; other sites disagree | None found | [slack.green](https://slack.green/en/blog/slack-default-profile-picture-color) [search excerpt, not official] |
| Linear | User initials (2022 changelog mentions a bug fix for them) | None found | [Linear changelog](https://linear.app/changelog/2022-01-20-linear-preview-new-sidebar-and-team-icons) [search excerpt] |
| Vercel (projects) | Favicon from the production deployment | None found; user avatar default not found | [Vercel changelog](https://vercel.com/changelog/project-avatars) [search excerpt] |
| Discord | Not established | None found; users have asked for Discord-style art defaults | [Discord feedback post](https://support.discord.com/hc/en-us/community/posts/360051974314-Default-Discord-Art-Styled-Avatars) [search excerpt] |
| Twitter | Egg replaced by a grey gender-neutral figure (31 Mar 2017) | See below | [NPR](https://www.npr.org/sections/thetwo-way/2017/03/31/522229420/twitter-drops-its-egg-the-unintended-avatar-of-harassment), [TechCrunch](https://techcrunch.com/2017/03/31/twitter-is-getting-rid-of-the-egg-avatar-because-that-will-totally-fix-the-abuse-problem/) [search excerpt] |

- Twitter's reported reasons: match the 2016 brand refresh; some people kept the egg because it was fun and cute, and a plainer default should prompt uploads; the egg had become associated with abusive accounts. It varied head and shoulders to feel inclusive of all genders — same press sources
- AI agents are a newer default-avatar case. Novu gave its agents their own image on 31 October 2026 because "An agent with no picture showed up as a generic bot on Telegram and Slack" — [Novu PR #13133](https://github.com/novuhq/novu/pull/13133) [read]

### Inferences
- Established products favour neutral defaults (initials, identicons, silhouettes). Character avatars are more a library and startup choice than a big-platform one, on this evidence.
- Twitter's reasoning cuts against charming defaults where the goal is photo uploads. It does not apply where the generated avatar is meant to be the lasting identity, as with agents, workspaces or anonymous users.

### Gaps
- No official source for Slack, Discord, Linear or Vercel reasoning. The original Twitter post was not read, only press coverage.
