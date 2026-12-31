# Shared rules, not fewer styles, build cohesion

A many-style avatar system reads as one authored brand when a few visible things never change and each style changes only one or two things on top. Opaline has rules for safety, skin, naming and output, but none for how the drawings relate, and its contributor guide asks each new style to look clearly different. That gap, not the number 61, is the likeliest cause of a generic impression. This is a judgement: **no source found tests avatar sets for "AI slop", none shows that cutting styles improved perception, and none shows that a large or fast release lowers perceived quality.** The recommended direction is to lead with the flat Morph face, write a short visual grammar, show about 12 lead styles in clear groups, and demote the rest without deleting anything yet. Studio needs a much tighter crop and far fewer thin lines, because its face is only about 8 pixels wide in a 24-pixel avatar. The fading on deep skin is real and needs different fixes for different tones: black lines cannot work on cocoa or mocha, and only just work on chestnut. Changes to what existing seeds draw must wait for 3.0, but they can be offered as opt-in choices in 2.x.

**How to read the evidence.** "Research" means a study. "Practice" means a published guideline or a designer's view. "Inference" is this report's reasoning. "Opaline's own audit" is the project's first-hand measurement of 31 December 2026. "Report check" is an extra measurement or render made from the current code while writing this report. A dagger (†) marks a source seen only as a search excerpt or summary; those are paraphrased, and need checking before anyone quotes them.

| Decision for the owner | Recommendation | Confidence |
|---|---|---|
| Lead look | Morph, flat finish | Moderate; judgement, no user test |
| House rules | Adopt a short tested "must" list and a reviewed "should" list | High on method, moderate on exact numbers |
| Lead 12 | Accept as a gallery front; hold Moji back until its deep tones are fixed | Moderate |
| Other styles | Demote now, decide on cuts later with usage data | Moderate |
| Studio | Redraw as a tight head crop, opt-in first | High that it fails at 24px; moderate on the design |
| Deep-tone faces | Approve the lighter-line idea with changes, after review by people with deep skin | High on the arithmetic; no evidence on preference |

## Cohesion comes from repeated decisions that viewers can see

**What the research supports.** The closest evidence on breadth is a 2007 set of six studies: brands offering more variety were rated higher in quality when the options looked compatible, and variety did not help when they did not ([Berger, Draganska and Simonson](https://pubsonline.informs.org/doi/abs/10.1287/mksc.1060.0253)†). Research on having too many choices is mixed. One review of 50 experiments found an average effect near zero ([Scheibehenne and colleagues](https://edoc-vmtest.ub.unibas.ch/48789/1/20130423160206_5176945e2bba6.pdf)†), while a later one found overload when the set is complex or people are unsure what they want ([Chernev and colleagues](https://www.kellogg.northwestern.edu/faculty/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual)†). None of these studies tested illustration. The fair reading is that 61 related styles could be a strength, while 61 unrelated ones are a risk.

**What practitioners say looks like slop.** The cues are mostly opinion. One field guide names uneven line logic and characters that drift off-model, but also identical stock line icons with no idea behind them ([signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design)†). So both drift and blandness count against a set. The best measured example concerns websites: an automated count of 1,590 Show HN sites treated a page as suspect when several default patterns appeared together, including purple and heavy gradients ([Krebs](https://www.adriankrebs.ch/blog/design-slop)†). It measured patterns, not authorship or viewers' reactions. For Opaline, the inference is that one gradient is harmless, but purple, gradient, gloss, sparkle and a blushing smile together look like a pile of defaults.

**What published systems do.** They fix a small set of numbers and vary the rest. OpenMoji, which credits [127 distinct author names](https://github.com/hfg-gmuend/openmoji/blob/master/data/openmoji.csv), fixes a 72-unit canvas, a 2px round line, a closed palette and a few basic shapes ([style guide](https://github.com/hfg-gmuend/openmoji-website/blob/master/src/pages/styleguide/index.md)). Two of its faces measured from the artwork share the same head and eyes, and only the mouth differs ([grinning](https://github.com/hfg-gmuend/openmoji/blob/master/src/smileys-emotion/face-smiling/1F600.svg), [neutral](https://github.com/hfg-gmuend/openmoji/blob/master/src/smileys-emotion/face-neutral-skeptical/1F610.svg)). IBM's two pictogram types share grid, corner radius, angles and viewpoint, and differ only in line weight and gradient ([IBM](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/iconography/pictograms/design.mdx)). These are design intentions. No source measured whether viewers notice the relationship.

**Authorship matters as well as appearance.** Labelling identical paintings as AI-made lowered ratings, mostly on worth and depth rather than beauty ([Bellaiche and colleagues, 149 participants](https://link.springer.com/article/10.1186/s41235-023-00499-6)†). In one 2026 study, describing the human tuning and selection behind AI-assisted design reduced the price penalty ([study](https://www.sciencedirect.com/science/article/abs/pii/S0969698926001244)†). A small student survey found process videos more persuasive than visible imperfections ([Struggle Premium, 70 participants](https://arxiv.org/abs/2604.15324)†). The practical advice is to publish each lead style's sketch, construction grid and rejected versions, and to name who made the decisions. Adding fake wobble has little support. If AI tools helped, say where: Wizards of the Coast denied using AI and then had to admit it ([Wargamer](https://www.wargamer.com/magic-the-gathering/ai-art-ravnica-advert)†). Process evidence helps but does not reliably end an accusation, and no case found reported measured recovery.

## Lead with Morph's face, then write down what never changes

**Why Morph.** Morph is a simple body with a face and no assigned race, gender or hair. The best-known narrow libraries each repeat one construction: Blobatar uses [a soft body and two capsule eyes](https://github.com/alain00/blobatar), and Facehash uses [the name's initial as a mouth](https://registry.npmjs.org/facehash). Headspace reportedly puts one simple face on any shape ([interview](https://popicon.life/headspace-brand-character/)†). Morph gives Opaline the same device. The flat finish is the safer lead because gloss and gradients add the default cues described above.

The case against Morph is real. Faces on simple shapes are now a crowded field, including Blobz, Blobatar, Facehash and several DiceBear styles. Folk or Inkwell would look more hand-drawn, but drawn people have their own well-known precedents in Open Peeps and the Notion-style sets. Morph wins only if its face becomes recognisably Opaline's, so the exact eye shape, spacing and mouth deserve more design time than another body shape.

**Opaline already has one strong signature.** Its Morph guide says a seed keeps its hue in every style that reads the palette. In the report check, one seed gave matching colour across Morph, Pip, Plush, Folk, Automata, Initials and Aura. That is a visible family link, and it should be promoted from a technical detail to a brand rule. Inkwell, Moji, Tiles and natural-coat Critters did not follow it in that render.

**Where the family breaks.** By default, 23 styles use a circle, 18 a squircle, 8 a square, and 12 an inset or their own outline (Opaline's own audit). Even the proposed 12 use all four approaches. The set also splits into two looks: glossy toys and light effects on one side, flat line and shape on the other (report check, four seeds per style).

The rules below follow the format of Lucide, which separates "must" from "should" ([specification](https://github.com/lucide-icons/lucide/blob/main/docs/contribute/icons/specification.md)). **The numbers are proposals for Opaline, not published standards.** Where a source informed one, it is named.

| Proposed rule | Level | Starting point | Basis |
|---|---|---|---|
| One face construction | Must, for styles with a face | Fix eye line, eye spacing and eye size as shares of head width; name exceptions such as Pip | OpenMoji artwork: eyes 39% of head width apart, each 13% wide |
| One light direction | Must | Upper left | IBM asks for [consistent light](https://github.com/carbon-design-system/design-language-website/blob/master/src/pages/illustration/isometric-style/design.mdx) but gives no angle; the side is Opaline's choice |
| Seed hue carries across styles | Must, with named exceptions | Body, clothing or background uses it | Existing Opaline behaviour |
| Line discipline | Must | Round ends; at most two weights per style; essential marks at least 1px at the smallest promised size | OpenMoji and Lucide use one round-ended weight |
| One frame | Must | Pick circle or squircle for framed styles; bodies may keep their own outline | Inference |
| Deep-tone parity | Must | See the skin section | Inference from contrast measurements |
| Style identity | Should | Shared base plus one or two changed properties | Inference from IBM |
| Detail budget | Should | Remove detail that disappears at 24px | [Duolingo](https://design.duolingo.com/illustration)† reportedly treats 6 shapes as too few and 30 as too many |

**One written rule should change.** "A new style must look clearly different from the existing ones" should become: "A new style changes one or two named things and keeps the house rules." The musts should then be tests, not advice. OpenMoji automatically checks [colours](https://github.com/hfg-gmuend/openmoji/blob/master/test/color.js), [layers](https://github.com/hfg-gmuend/openmoji/blob/master/test/layer.js) and [file format](https://github.com/hfg-gmuend/openmoji/blob/master/test/file-format.js). Opaline can go further and check thousands of seeds.

## Twelve is a workable front row, not a proven number

**No source supports 12 specifically.** Slack reportedly settled on [two illustration styles](https://slack.design/articles/a-behind-the-scenes-look-at-building-the-slack-design-illustration-library/)†, Blobz sells [a curated set of four](https://github.com/lirena00/blobz/blob/HEAD/apps/web/content/docs/compare/dicebear.mdx), and DiceBear offers 69 while hand-picking about four per purpose in its [collections](https://github.com/dicebear/dicebear/blob/HEAD/apps/docs/.vitepress/theme/config/styleCollections.ts). Twelve can work if visitors meet one lead and four groups, not 12 equal choices.

| Group | Proposed lead styles | Assessment |
|---|---|---|
| The Opaline face | Morph (lead), Pip, Gradient, Plush | Strongest family. Keep Gradient and Plush as finishes of the same idea, not the first impression |
| Characters and agents | Critters, Automata | Clear jobs. Align eye spacing and light with Morph |
| People | Folk, Inkwell, Moji | Folk and Inkwell share a flat, inked feel. Moji is the outlier and has the skin problem |
| No face | Initials, Aura, Tiles | Useful for teams and workspaces. Aura needs the seed hue to avoid looking like a stock gradient |

**Moji should be conditional.** In the report check it was the only one of the 12 that gives people realistic skin tones by default. Folk's default is two-tone and Inkwell leaves faces uncoloured. Moji's near-black line reaches only 2.20:1 on its cocoa and 1.59:1 on its darkest tone, umber, so promoting it now would put the fading problem in the shop window. A redrawn Studio could later compete for the same place.

That default matters because a seeded library assigns looks at random. The nearest precedent is the game Rust, where players objected to randomly assigned bodies ([DiGRA 2022](https://dl.digra.org/index.php/dl/article/download/1418/1418/1415)†). No study was found for ordinary products. The cautious choice is to use non-human or uncoloured defaults for real people and let them choose a realistic skin tone.

**What to do with the other styles is still open.** The proposal to go from 61 to 44 in 3.0 has not been approved, and the evidence does not settle it.

| Option | Gain | Cost or risk | Precedent |
|---|---|---|---|
| Regroup only | Fastest; nothing breaks | Weak styles stay visible | DiceBear collections |
| **Demote (recommended now)** | Clear front row; every stored avatar survives | Maintenance continues | Inference |
| Freeze as legacy | Old art stays available with no new work | Users may ask how long it lasts | [Google's older Material Icons](https://github.com/google/material-design-icons/blob/master/README.md) are kept but no longer updated |
| Merge near-duplicates | Fewer names without losing all the art | Needs a name map; some avatars change | [Shopify's icon rename](https://github.com/Shopify/polaris/blob/main/polaris-icons/CHANGELOG.md), with an automatic migrator |
| Cut to 44 in 3.0 | Smallest catalogue to maintain | Cut styles disappear for anyone who upgrades | No avatar library found with measured results |

Demotion should deliver most of the first-impression benefit (inference), and it can be reversed. The best merge candidate is already visible: Studio, Sketch, Vapor, Crew, Halftone and Offset share one bust (Opaline's own audit). They could become one portrait with several treatments, which is how IBM and [Microsoft's Fluent emoji](https://github.com/microsoft/fluentui-emoji) keep parallel styles related. Any later cut should be judged by actual use, overlap and whether a style can meet the house rules, not by reaching 44.

## Faces fade because dark lines run out of room

**The arithmetic is firm.** A line darker than the skin can reach 3:1 only when the skin is light enough for black to do so. On cocoa and mocha it is not. The 3:1 figure is WCAG's minimum for graphics needed to understand content ([W3C](https://github.com/w3c/wcag/blob/main/understanding/21/non-text-contrast.html)). An avatar beside a visible name probably falls outside that requirement, so treat it as a quality target here, not a legal finding. APCA, a newer contrast measure that is not a standard, adds a useful check because its author says WCAG [overstates contrast for dark colours](https://github.com/Myndex/SAPC-APCA/blob/master/documentation/APCAeasyIntro.md). He suggests a score of 30 for large solid marks and 45 for fine detail.

| Skin tone | Best with black (audit) | Best with white (audit) | Studio's nose and mouth line today (check) | Suggested treatment (check, base skin) |
|---|---|---|---|---|
| Caramel | 4.55:1 | 4.61:1 | 2.35:1 | Near-black, bolder marks |
| Chestnut | 3.54:1 | 5.94:1 | 2.28:1 | Test both: pure black passes WCAG narrowly but scores only 25 on APCA; `#e5ac8d` gives 3.00:1, APCA 41 |
| Cocoa | 2.13:1 | 9.85:1 | 1.91:1 | Lighter warm line: `#b38470` for bold marks (3.03:1, APCA 31), `#d0a08b` for thin ones (4.26:1, APCA 45) |
| Mocha | 1.62:1 | 12.93:1 | 1.58:1 | Lighter warm line: `#a27a6b` for bold marks (3.41:1, APCA 31), `#c09787` for thin ones (4.94:1, APCA 45) |

**The proposed change is sound but incomplete.** It would let eye, brow, nose and mouth lines be a lighter, warm shade of the skin on cocoa and mocha, while lips, beards and stubble stay darker. It has not been approved. Three findings from the report check should shape the decision.

First, **Opaline already does this in two styles.** Chibi and Monoline switch to paler lines on cocoa and mocha, reaching about 3.7:1. The proposal would therefore make an existing exception consistent.

Second, **caramel and chestnut need attention too.** Their current Studio lines also miss 3:1. On chestnut's shaded cheek even black falls to 2.54:1, so checking the base skin colour alone is not enough.

Third, **the "beards are always darker" rule is already broken.** In 20,000 Studio seeds, 1,520 people with chestnut, cocoa or mocha skin had facial hair, and **526 of them (35%) had facial hair in a colour lighter than their skin.** On renders these can look like a pale mask. The cause is Studio's own beard-colour helper: the existing test covers a different one. This deserves a separate fix, whatever is decided about lines.

**What research adds.** Researchers report that the darkest emoji tone hides fine detail and that people with the darkest skin often pick one step lighter ([Robertson and colleagues](https://dl.acm.org/doi/fullHtml/10.1145/3377479)†). In photographs, removing eyebrows hurt recognition more than removing eyes ([Sadr and colleagues](https://web.mit.edu/sinhalab/Papers/sinha_eyebrows.pdf)†), so brows should not be left to fade. Reversing a whole photo from light to dark also hurts recognition ([Sinha and colleagues](https://web.mit.edu/sinhalab/Papers/19results_sinha_etal.pdf)†). That argues for a few lighter lines, with dark pupils kept inside light eyes. **No study was found comparing light and dark lines on illustrated dark skin**, and the advice to use lighter lines comes from [artists' forums](https://lemmasoft.renai.us/forums/viewtopic.php?t=25527)†.

Two shortcuts should be rejected. Lightening the deepest skin makes black lines work but removes the people the tones are for. Adding white to the eyes alone is not enough either: Microsoft's flat emoji keeps strong eyes on its darkest tone while brows, nose and mouth nearly vanish (measured from [its artwork](https://github.com/microsoft/fluentui-emoji)).

**Suggested rule wording:** "Lips, beards and stubble are never lighter than the skin. Eye, brow, nose and mouth lines use whichever direction stays readable, in a warm shade of the skin. On each tone, every essential mark reaches 3:1 and APCA 30, and the darkest tone keeps at least half the APCA score of the lightest." The one-half figure is a proposal with no research behind it, and a style with very strong lines on light skin may need them softened there to meet it. Because a pale mouth line beside darker lips could look wrong, people with deep skin tones should review rendered faces before approval. Passing the numbers does not settle that question.

**Studio's redraw should start from size, not decoration.** Its head spans 34 of 100 units. At 24px the head is about 8px wide, the iris 0.7px, the brow line 0.3px and the nose line 0.2px. In 24px renders the expression was unreadable on light and dark skin alike (report check). Contrast fixes alone cannot rescue marks that small.

| Studio element | Today (check) | Proposed redraw |
|---|---|---|
| Crop | Head, neck, shoulders and printed clothes | Head fills 60 to 70% of the width, with only a hint of collar |
| Eyes | White, coloured iris, pupil, highlight and lid | One larger dark pupil in a light eye shape, on the shared eye line |
| Brows and mouth | 1.3 and 0.8 units | Bold shapes. A mark must be about 4.2 units thick to fill 1px at 24px |
| Nose | 0.8-unit line | A soft shadow shape, or nothing at small sizes |
| Light | Lit left side, shaded right | Keep it, and use a warm lit plane to shape deep skin |
| Hair | Black hair can merge with deep skin | Add a lighter edge or highlight so the outline survives |
| Prints, jewellery and hats | Many small details | Keep one bold detail per person; drop fine prints |

If the owner values Studio's editorial detail, the alternative is to keep the bust, thicken its lines to about 2 units and state a 48px minimum. Atlassian reportedly uses this kind of tiering, with [simpler versions for smaller sizes](https://atlassian.design/resources/illustration-library/spot-heroes/)†. The tight crop is the better choice for an avatar library, since small sizes are the normal use.

**Release path.** The byte-for-byte promise means neither the redraw nor the contrast fixes can change existing seeds in 2.x. Opaline can offer both under a new name or option, gather feedback, and make them the default in 3.0. Blobatar's versioned [generations](https://github.com/alain00/blobatar) show the same idea: new art arrives without changing old avatars.

## How far to trust the sources

**Strongest:** the open repositories read directly, including OpenMoji, IBM, Lucide, DiceBear, Blobz and the W3C text, plus Opaline's own code. **Weakest:** everything marked †. Page access was blocked for much of the research, including every source on AI slop, so those summaries could miss sample sizes, conditions or corrections. Most perception studies used paintings, photographs, advertising or emoji, not avatars. The company guidelines describe what teams intended, not what users noticed.

The report check has limits too. It used today's source code, a small set of renders and one person's visual reading. The APCA figures come from a reimplementation and should be confirmed with the official tool before they are written into tests. No user has yet been asked whether these styles look related, authored or generic.

## Conclusion

The style count is the most visible question but not the most urgent one. A cut on its own would leave the surviving styles just as unrelated, while a shared face, light, line and seed colour would make the catalogue easier to judge and show which styles do not belong. That makes the grammar the right first step, and any cut a result of it.

A cheap test can replace much of the remaining guesswork. Show a dozen designers and developers three mixed grids: today's gallery, the 12 leads as they are, and the 12 with the house rules applied. Ask which look like one maker's work, and what gives it away. Run a separate review of deep-tone faces at 24, 48 and 96 pixels with people who have those skin tones. Those answers would be better evidence for Opaline than anything found in this research.
