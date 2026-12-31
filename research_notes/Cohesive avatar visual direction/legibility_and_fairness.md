# Legibility, distinguishability and fairness of small illustrated avatars across skin tones (as of 31 December 2026)

Evidence tags used on every finding:
- **[M]** measured in a study. **[S]** standard or specification text. **[P]** practitioner advice or first-person account. **[A]** computed for these notes from published artwork files (method below); not a published result.
- **(read)** the source file was opened directly. **(excerpt)** the host was blocked, so only search-engine excerpts were seen. Treat excerpt-only numbers as needing a check against the paper before being quoted publicly.

Method for [A]: the SVGs of four open emoji sets were taken from npm (`@iconify-json/noto` 1.2.10, `twemoji` 1.2.5, `fluent-emoji-flat` 1.2.6, `openmoji` 1.2.36). The "boy" face was used at light and dark tone. WCAG ratios and APCA Lc (0.1.9 constants, feature as foreground, skin as background) were computed from fill colours. Eye regions were also rasterised with resvg at 20 to 96 px. The Lc values come from a re-implementation of the APCA formula, because the official package would not load, so re-check them with `apca-w3` before hard-coding them. Positive Lc = feature darker than skin; negative = lighter.

## 1. What carries recognition of faces, icons and expressions at small sizes?

### Takeaway
Photographs of familiar faces survive extreme shrinking, and brows, eyes and the direction of contrast (features darker or lighter than skin) matter most. Expression is less robust, though smiles and surprise hold up best. No study was found that tests illustrated avatars at 20 to 48 px, so the photo results only suggest where to look.

### Cited Findings
**Faces**
- [M] Observers recognised about half of an unprimed set of familiar faces at only 7×10 pixels (excerpt) — [Sinha et al., "Nineteen Results", Proc. IEEE 2006](https://web.mit.edu/sinhalab/Papers/19results_sinha_etal.pdf)
- [M] Recognition reaches its ceiling at about 19×27 px in one account; a later chapter from the same lab says 25×30 px (excerpt). The sources disagree — [Nineteen Results](https://inc.ucsd.edu/mplab/~marni/Igert/19results_sinha_06.pdf); [Face Perception chapter](https://web.mit.edu/sinhalab/Papers/Face_Perception_SAGE.pdf)
- [M] Removing the eyebrows from 50 celebrity face images hurt recognition significantly more than removing the eyes (excerpt; number of observers not seen) — [Sadr, Jarudi & Sinha 2003](https://web.mit.edu/sinhalab/Papers/sinha_eyebrows.pdf)
- [M] Reversing contrast polarity (making a negative) dramatically impairs face recognition, possibly because pigmentation cues are lost (excerpt) — [Nineteen Results](https://web.mit.edu/sinhalab/Papers/19results_sinha_etal.pdf)
- [M] Observers judged faces with higher contrast between eyes, lips or brows and skin as younger, whatever the ethnicity of face or observer. Women aged 20 to 80 in Chinese, Latin American and black South African groups were measured and compared with earlier Caucasian data (excerpt) — [Porcheron et al. 2017](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5524771/)

**Expressions**
- [M] Still photographs: recognition is impaired in practice only below about 20×30 px. Happiness and surprise stay easy; fear and disgust are poorly recognised at every resolution (excerpt) — ["The resolution of facial expressions of emotion", Journal of Vision](https://jov.arvojournals.org/article.aspx?articleid=2121237)
- [M] Moving conversational expressions: accuracy was flat from 512×384 down to 64×48 px, then dropped suddenly. The face covered about 2° of visual angle at 64×48. The authors say it is unclear whether this holds for non-photorealistic faces (excerpt) — [2004 study of image size](https://www.bohrium.com/paper-details/the-role-of-image-size-in-the-recognition-of-conversational-facial-expressions/812346684758556675-2883)
- [M] In face emoji, small visual differences changed meaning in all pairs tested, whether or not they matched human facial features (excerpt) — [Language and Cognition 2024](https://doaj.org/article/2e8e3601ce124e9aa7b2d4ffe5736492)

**Icons**
- [M] Search for app icons was efficient when the target's colour differed clearly from its neighbours and slowed as colour similarity rose (N = 18, then N = 36 in a realistic follow-up) (excerpt) — [App icon similarity study](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6191407/)
- [M, second-hand] A review of older work ranks colour as the most effective cue for cutting display search time, then shape, then letters or digits (excerpt) — [Virginia Tech dissertation](https://vtechworks.lib.vt.edu/server/api/core/bitstreams/b9c7ccd9-7d12-44dc-bd1d-95e33935f5bc/content)

**What happens to published faces when they shrink**
- [A] Strongest eye-to-skin contrast left after rasterising the "boy" face:

| Set (stroke or eye style) | Tone | 20 px | 24 px | 32 px | 48 px |
|---|---|---|---|---|---|
| [Noto](https://github.com/googlefonts/noto-emoji) (large solid eyes) | light | 10.4 | 10.4 | 10.4 | 10.4 |
| Noto | dark | 2.57 | 2.57 | 2.57 | 2.57 |
| [Twemoji](https://github.com/jdecked/twemoji) (narrow bar eyes) | light | 7.9 | 4.9 | 9.1 | 9.1 |
| Twemoji | dark | 3.06 | 2.70 | 3.16 | 3.16 |
| [OpenMoji](https://github.com/hfg-gmuend/openmoji) (small dots, whole bust in frame) | light | 2.57 | 3.76 | 16.0 | 16.0 |
| OpenMoji | dark | 1.57 | 1.80 | 2.53 | 2.53 |
| [Fluent flat](https://github.com/microsoft/fluentui-emoji) (white sclera) | light | 12.4 | 12.2 | 12.5 | 15.8 |
| Fluent flat | dark | 4.56 | 6.96 | 8.43 | 10.4 |

### Inferences
- **Feature size protects contrast.** Noto's large solid eyes lose nothing at 20 px. OpenMoji's small dots lose most of their contrast below 32 px. Eye area as a share of the frame is therefore a testable property.
- **Minimum stroke arithmetic.** OpenMoji uses a 2-unit line in a 72-unit frame, which is 0.67 px at 24 px. To get at least 1 px at the smallest supported size, stroke must be ≥ viewBox ÷ 24 for 24 px, or viewBox ÷ 20 for 20 px. A 1 px line that straddles two pixels is still blended, so test the rendered pixels, not only the hex values.
- **Crop to the head at small sizes.** A 24 px avatar with the face filling 60 to 80% of the frame gives a face about 14 to 19 px wide, at or below the photo ceiling figures. A bust in the same frame drops well under them.
- **Brows are a high-value feature.** The evidence supports keeping them visible on every skin tone, not treating them as optional detail.
- **Polarity caution.** Drawing features lighter than skin reverses the usual polarity. The negative-image result is about whole photographs, not a few light lines. It still suggests keeping pupils dark inside a light sclera rather than turning the entire face into a negative.
- **Expression vocabulary.** At 20 to 24 px, rely on smile and surprise-like shapes; do not use subtle negative expressions as the main difference between people.

### Gaps
- No controlled study found of illustrated or line-drawn avatars at 20 to 48 px, or of silhouette versus colour versus eyes at that size.
- No visual-angle or physical-size calibration for UI avatars. Pixel counts from the photo studies describe image resolution, not CSS size on a high-density screen.

## 2. How are features, lines, highlights and hair rendered on deep skin tones?

### Takeaway
The problem is documented: researchers report that the darkest emoji tone hides fine detail, and users with the darkest skin most often pick a tone one step lighter. Black linework cannot reach 3:1 on Monk tones 8 to 10. The workable answers are lighter lines, eye whites, lit planes in a different hue and hair separation. Simply lightening the deepest skin is common but costs representation.

### Cited Findings
**Evidence that the problem is real**
- [M + authors' explanation] The darkest emoji tone hides fine detail in the rendered emoji and sits far from its nearest neighbour in the sequence. Users with the darkest skin most often choose the slightly lighter tone 4 (excerpt) — [Robertson, Magdy & Goldwater 2020, ACM Trans. Social Computing](https://dl.acm.org/doi/fullHtml/10.1145/3377479)
- The same paper was excerpted in one search as saying hair and skin are difficult to separate and that lips and nose become much less perceptible. Two follow-up searches did not reproduce the hair detail, so verify that wording before quoting it — [same paper](https://dl.acm.org/doi/fullHtml/10.1145/3377479)

**What shipped emoji actually do (all [A], colours read directly from the files)**

| Set, darkest tone | Skin | Black on that skin | Eyes | Brow | Mouth | Nose |
|---|---|---|---|---|---|---|
| Noto | #70534a | 3.03:1 | 2.57 (Lc 19) | 2.57 | 2.57 | 2.12 (Lc 16) |
| Twemoji | #7c533e | 3.16:1 | 3.16 (Lc 21) | none | 1.96 (Lc 15) | 1.96 |
| OpenMoji | #6a462f | 2.53:1 | 2.53 (Lc 16) | none | 2.53 | none |
| Fluent flat | #573739 | 2.01:1 | white sclera 10.4 (Lc −98) | 2.01 (Lc 10) | 1.81 (Lc 9) | 1.40 (Lc 0) |

Sources: [Noto](https://github.com/googlefonts/noto-emoji), [Twemoji](https://github.com/jdecked/twemoji), [Fluent](https://github.com/microsoft/fluentui-emoji), [OpenMoji](https://github.com/hfg-gmuend/openmoji)
- [A] For comparison, the same features on the lightest tone: Noto eyes 10.4, Twemoji eyes 9.1, OpenMoji lines 16.0, Fluent mouth 6.4. Those features keep only about a third to a sixth of their contrast on the deepest tone (Twemoji's mouth is an exception: it is weak on both, 3.0 and 1.96) — same sources
- [A] Fluent's white sclera is the only device in the four sets that keeps the dark-tone eyes strong at 20 px (4.56:1). Its brows, nose and mouth on the same face nearly vanish — [Fluent](https://github.com/microsoft/fluentui-emoji)
- [A] Avatar libraries share the pattern. DiceBear's Avataaars draws its default eyes as black at 60% opacity: about 5.3:1 on its light tone #ffdbb4 but 1.9:1 on its darkest default #614335 (read) — [DiceBear Avataaars package](https://www.npmjs.com/package/@dicebear/avataaars)
- [A] DiceBear Open Peeps uses black line fills and its darkest default skin is #694d3d, where black reaches only 2.73:1 (read) — [DiceBear Open Peeps package](https://www.npmjs.com/package/@dicebear/open-peeps)

**First-party redesign work**
- [P] A Google emoji art director describes a 2024 redesign that added "accessibility hinting" to all five tones and the default yellow, so light tones stay visible on light surfaces and dark tones on dark ones (excerpt; self-reported) — [Richard Yurewitch portfolio](https://www.ricky.now/projects/skin-tone-emoji-redesign)
- [A] Noto's thumbs-up file changed in the October 2024 Unicode 16 commit. On the lightest tone the shading line went from #EDBD82 (1.32:1 against the skin) to #B26830 (3.28:1). On the darkest tone it went from #4A2F27 (1.75:1) to black (3.03:1). The lines got darker on both; the file contains no light line for dark tones (read) — [Noto Emoji repository](https://github.com/googlefonts/noto-emoji)

**Practitioner techniques**
- [P] Use a line lighter than the skin, or a dark line of a different hue (deep blue or purple) instead of black; or set a light line beside the dark one (excerpt; forum opinions) — [Lemma Soft thread](https://lemmasoft.renai.us/forums/viewtopic.php?t=25527)
- [P] Keep most lines dark but switch to light lines where dark ones do not stand out; or merge shadow and midtone and let only highlights define form (excerpt; forum opinions) — [Tapas thread](https://forums.tapas.io/t/whats-your-tips-on-drawing-mostly-dark-or-black-characters-lineart/61577)
- [P] Nilah Magruder, illustrator: in flat work use one flat skin colour plus two flat lighting colours. Strong contrast between local skin colour and bright light keeps the figure from sinking into a dark background, and a lighter backdrop makes dark skin stand out. She argues against simply lightening the skin (excerpt) — [Part Two: Lighting a Flat World](https://www.nilahmagruder.com/blog/2023/12/13/lighting-dark-skin-part-two-lighting-a-flat-world/); [Part One: Color and Identity](https://www.nilahmagruder.com/blog/2021/08/13/lighting-dark-skin/)
- [P] Pixar on *Soul*: diffuse light shapes lighter skin, but specular (shiny) highlights matter much more on darker skin (excerpt) — [SIGGRAPH 2021 coverage](https://www.laughingplace.com/w/articles/2021/08/12/siggraph-2021-pixar-talks-about-the-technical-side-of-lighting-skin-tones-in-soul/); [RenderMan story](https://renderman.pixar.com/stories/cinematography-with-soul)
- [P] Make highlights on dark skin concentrated rather than broad, and pay attention to bounce light (excerpt) — [Clip Studio tutorial](https://tips.clip-studio.com/en-us/articles/16821)
- [P] Shade with deep blue, dark purple or burnt umber rather than black, which looks muddy (excerpt) — [Draw Vancouver](https://drawvancouver.com/how-do-you-draw-different-skin-tones)
- [M/method] A hue shift in shading conveys shape without needing a large light-to-dark range (excerpt; technical illustration research) — [Gooch et al., SIGGRAPH 98](https://users.cs.northwestern.edu/~ago820/SIG98/paper/node1.html)
- [P] The Canadian Digital Service discussed giving all characters on a screen equal contrast and tone in line illustrations, and chose stroke weight for small screens. Two excerpts describe the pigment choice slightly differently, so read the post before citing details (excerpt) — [CDS blog 2020](https://digital.canada.ca/2020/11/26/illustrating-with-diversity-and-inclusion-for-the-covid-alert-app/)

### Inferences
**The hard limit.** A line darker than the skin can reach 3:1 only if the skin's relative luminance is at least 0.10 (black: 3 × 0.05 − 0.05). Below that, no darker line works, however black. [A] values for the Monk scale:

| Monk tone | Hex | Luminance | Black line | White line | Black line Lc |
|---|---|---|---|---|---|
| 1 | #f6ede4 | 0.858 | 18.2 | 1.16 | 96 |
| 2 | #f3e7db | 0.813 | 17.3 | 1.22 | 93 |
| 3 | #f7ead0 | 0.832 | 17.6 | 1.19 | 94 |
| 4 | #eadaba | 0.712 | 15.2 | 1.38 | 85 |
| 5 | #d7bd96 | 0.530 | 11.6 | 1.81 | 70 |
| 6 | #a07e56 | 0.231 | 5.61 | 3.74 | 39 |
| 7 | #825c43 | 0.128 | 3.56 | 5.90 | 25 |
| 8 | #604134 | 0.065 | 2.30 | 9.12 | 13 |
| 9 | #3a312a | 0.033 | 1.65 | 12.7 | 0 |
| 10 | #292420 | 0.018 | 1.37 | 15.4 | 0 |

(Hexes are from a [third-party list](https://hexpalettes.vercel.app/skin-color-rgb/); the official site was blocked.)

- **Where to flip.** By WCAG, black fails from tone 8 down. By APCA, black already falls below Lc 30 at tone 7 (it needs luminance ≥ about 0.165). A practical rule: dark lines at luminance ≥ 0.165 and light lines below 0.10. Between the two (tone 7), dark works only for large solid shapes; use a light line or eye white for thin features. Do not simply pick the pole with the higher |Lc|: white already beats black at tone 6 (70 versus 39), so that rule would flip mid-tones that read well with dark lines.
- **How light the lighter line must be.** Mixing the skin with white: about 40% white gives |Lc| 30 on tones 8, 9 and 10 (#a08d85, #89837f, #7f7c79), and about 55% gives |Lc| 45 (#b9aba6, #a4a09d, #9d9a98). A white mix is slightly grey, so shift hue warm or cool and re-measure.
- **WCAG is too lenient here.** On tone 10, 3:1 is met at 34% white but only reaches Lc −24. Test both measures on deep tones.
- **Capping is a hidden choice.** Noto and Twemoji keep their darkest skin just light enough for black to pass 3:1 (3.03 and 3.16). That solves linework by excluding Monk 8 to 10. A library covering the deepest tones needs a line-colour flip or light fills.
- **Eye whites are the strongest single device,** but must be paired with a fix for brows and mouth; Fluent shows eyes alone leave the rest of the face blank.
- **Hair needs its own test.** Black hair on tones 8 to 10 has the same 1.4 to 2.3:1 ceiling as black lines. Options: a lighter hairline edge, a highlight shape, or a hair colour with a visible hue shift.
- **Parity is a better fairness test than a pass mark.** Compare the weakest essential feature on the darkest tone with the same feature on the lightest. Noto's 2.57 versus 10.4 is a 4× gap even though both faces look finished at 96 px.

### Gaps
- No first-party article found from Noto, Twemoji, Fluent, Apple or an avatar product explaining line or feature colour on dark faces.
- No measured comparison found of light-line versus dark-line drawings on dark skin, for recognition or preference. All light-line advice is practitioner opinion.
- The OpenMoji style guide could not be opened, so its rule for lines on dark skin (if any) is unknown.

## 3. What do WCAG 2.2, APCA and the Monk Skin Tone Scale say, and where do they not apply?

### Takeaway
WCAG 1.4.11 asks for 3:1 only for graphics needed to understand content, so an avatar beside a visible name is generally outside it. APCA gives more useful graded levels for dark colours but is not a standard. The Monk scale defines a range of tones to cover; it is not a contrast tool.

### Cited Findings
**WCAG 2.2, 1.4.11 (Level AA)** — all (read) from the [W3C Understanding source](https://github.com/w3c/wcag/blob/main/understanding/21/non-text-contrast.html), published as [Understanding 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)
- [S] Requires at least 3:1 against adjacent colours for user interface components and for graphical objects.
- [S] "Not every graphical object needs to contrast with its surroundings - only those that are required for a user to understand what the graphic is conveying."
- [S] The testing steps cover graphics with information needed for understanding, "excluding graphics which have visible text for the same information, or are decorative".
- [S] 3:1 is a threshold; do not round (2.999:1 fails).
- [S] Contrast is judged on specified colours, not on anti-aliased pixels. The page warns that thin lines can render much fainter and advises, without requiring, avoiding very thin lines or exceeding 3:1.
- [S] The essential exception covers logos, flags and "pictures of real life scenes such as photos of people or scenery". Illustrated people are not mentioned.
- [S] If a graphic is an exempt type but its low contrast was the author's choice, it is not exempt.
- [S] When a graphic is the only visible content of a control, authors are encouraged to make sure some aspect of the control is identifiable. The focus indicator must still have sufficient contrast.
- [S] For an icon in a solid shape, only the parts needed for identification count, for example a phone glyph against its circle.

**APCA** — all (read) from [APCA Easy Intro](https://github.com/Myndex/SAPC-APCA/blob/master/documentation/APCAeasyIntro.md)
- [P, author guidance] Lc 45: minimum for "pictograms with fine details". Lc 30: minimum for "large/solid semantic & understandable non-text elements". Lc 15: absolute minimum for non-text that must be discernible, and only if no less than 5 px in its smallest dimension; below that, treat it as invisible for many users, especially thin lines.
- [P] The author says WCAG 2.x "far overstates contrast for dark colors".
- [S] APCA is not in any W3C standard. The WCAG 3 editor's source, last committed 9 December 2026, still says "The contrast algorithm used in WCAG 3 is yet to be determined" (read) — [w3c/wcag3](https://github.com/w3c/wcag3)

**Monk Skin Tone Scale**
- [P] Ten tones. Its primary stated use is evaluating computer-vision datasets (excerpt) — [Google AI blog](https://blog.google/innovation-and-ai/technology/research/ai-monk-scale-skin-tone-story/)
- [M] Participants felt better represented by it than by the Fitzpatrick scale, most of all in less represented groups (excerpt; sample size not seen) — [same post](https://blog.google/innovation-and-ai/technology/research/ai-monk-scale-skin-tone-story/)
- [P] Dr Monk: ten points are "pretty much the breaking point" for people to use a subjective scale consistently (excerpt) — [Harvard](https://current.fas.harvard.edu/stories/lives-saved-sociologists-fix-skin-tone-bias)
- [M] Tone labelling is subjective. Google recommends at least two annotators in each of five or more regions, or 10 ratings per image (excerpt) — [Google Research](https://research.google/blog/consensus-and-subjectivity-of-skin-tone-annotation-for-ml-fairness/)
- [P] An ISO imaging group reportedly found the Monk tones significantly more yellow than natural skin and unsuitable for some uses (excerpt; context not checked) — [ISO TC42 paper](https://library.imaging.org/admin/apis/public/api/ist/website/downloadArticle/ei/37/9/IQSP-254)
- [P] Emoji modifiers use the older Fitzpatrick scale instead (excerpt) — [Emojipedia](https://emojipedia.org/dark-skin-tone)

### Inferences
**When 1.4.11 applies to an avatar** (reading of the text above, not a W3C ruling):

| Situation | Likely status |
|---|---|
| Avatar next to a visible name | Not required; same information is in text |
| Avatar alone in a stack, or as the only way to know who acted | Meaningful graphic; identifying parts need 3:1 |
| Avatar as a button with no other cue | The control must be identifiable at 3:1 against the page; focus ring too |
| "It's an illustration of a person, so it's exempt" | Weak; the exception names photos, and colour here is the author's choice |

- 1.4.11 does not say which parts of a face are essential, does not compare tones with each other, and does not cover fairness. A set can comply and still serve dark tones much worse.
- **Suggested internal levels** (design targets, not compliance claims):
  - Essential features (eyes, brows, mouth) against skin: ≥ 3:1 **and** |Lc| ≥ 30. Aim for |Lc| ≥ 45 when the feature is thin.
  - Secondary features (nose, ear, shading): |Lc| ≥ 15 or treat as decoration.
  - Head-and-hair silhouette against the avatar background: ≥ 3:1 for at least one continuous boundary.
  - Parity: lowest essential-feature |Lc| on the darkest tone ≥ 50% of that on the lightest. The 50% figure is a proposal with no research source.
  - Run every check on all ten Monk tones, from hex and again from a 24 px render.
- Page background matters separately: Noto's darkest skin is 2.70:1 on #121212 [A], and Monk 8 to 10 fall to 2.05, 1.47 and 1.22:1 there. A light or coloured avatar tile solves this without altering skin.
- Use the Monk scale as coverage points for tests. It carries no undertone, so add warm and cool variants for appearance.

### Gaps
- skintone.google was blocked, so Google's Recommended Practices on illustration or avatars were not read and the hex values were not confirmed at source.
- No W3C statement found on avatars or illustrated faces specifically.

## 4. What is known about colour, shape and generated identicons for telling people apart?

### Takeaway
Colour speeds search but only a handful of colours can be told apart reliably, and fewer with colour-vision deficiency. Generated images are good for side-by-side comparison. No evidence was found that people remember which identicon belongs to whom.

### Cited Findings
- [M] Olembo et al. built a visual hash carrying 60 distinguishable bits from shape, colour, pattern and position. Participants averaged about 97% accuracy comparing two images placed one above the other (excerpt; sample size not seen) — [SCoP visual hash](https://www.emerald.com/ics/article/22/4/382/176026/Developing-and-testing-SCoP-a-visual-hash-scheme)
- [M] Hsiao et al. compared nine hash formats online with more than 400 participants. Random Art scored about 98% on easy pairs and 94% on hard ones; T-Flag 98% and 85%; Flag Extension 98% and 88%. Only a few schemes were quick and accurate for a wide range of people. Identicons do not appear in the list of schemes (excerpt; columns read from partial text) — [ACSAC 2009](https://www.csie.ntu.edu.tw/~hchsiao/pub/2009_acsac.pdf)
- [P] A 2014 cryptography mailing-list post calls identicons a catastrophe for security use (excerpt; opinion) — [moderncrypto](https://moderncrypto.org/mail-archive/messaging/2014/000217.html)
- [M] App icon search slows as icons become more similar in colour (N = 18 and N = 36) (excerpt) — [PMC6191407](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6191407/)
- [M] In perceptual-distance work, shapes fall into clusters while colour distances spread more evenly (excerpt) — [arXiv 2103.06084](https://arxiv.org/pdf/2103.06084)
- [P] Limits on category colours vary: five to seven, quoted as anecdotal, in [Healey 1996](https://www.cs.ubc.ca/sites/default/files/tr/1996/TR-96-10_0.pdf); seven in the [EU data visualisation guide](https://data.europa.eu/apps/data-visualisation-guide/colour-for-categories); ideally six or fewer and at most 12 in a [University at Buffalo guide](https://research.lib.buffalo.edu/dataviz/best-practices) (excerpts)
- [P] With ColorBrewer's colour-blind-safe option, qualitative palettes stop at four colours (excerpt) — [Netherlands Cancer Institute guidelines](https://www.nki.nl/about-us/responsible-research/guidelines-color-blind-friendly-figures)
- [S] WCAG treats hue-only signalling under a separate criterion, 1.4.1 Use of Color; a lightness difference of 3:1 counts as more than hue (read) — [Understanding 1.4.11](https://github.com/w3c/wcag/blob/main/understanding/21/non-text-contrast.html)
- [P] Design guidance says a face can speed recognition but should not be the only way to identify someone (excerpt; no data) — [SaaSFrame](https://www.saasframe.io/patterns/avatar)

### Inferences
**Collision arithmetic** (birthday formula, assuming every look is equally likely):

| Visually distinct looks | 10 people | 30 people | 50 people | 100 people |
|---|---|---|---|---|
| 12 (colour only) | 99.6% | 100% | 100% | 100% |
| 256 | 16% | 83% | 99.4% | 100% |
| 1,000 | 4.4% | 36% | 71% | 99.4% |
| 10,000 | 0.4% | 4.3% | 12% | 39% |

- Count only differences people can see at 24 px. Millions of seed combinations are irrelevant if most differ by a nose shape. The useful figure is hair silhouette × background × skin × large accessory.
- **Test idea:** render many seeds at 24 px, compute a perceptual difference for each pair, and report the share of near-duplicates in random groups of 30. Repeat after simulating protan, deutan and tritan vision and in greyscale.
- **Encode identity at least twice,** for example hair silhouette plus background colour with a lightness difference. Four safe hues is a sensible floor when colour stands alone.
- **Skin tone should not be the main differentiator.** It has few steps, adjacent Monk tones differ by only 1.02 to 2.07:1 [A], and it makes race the identifying mark.
- The 94 to 98% accuracies come from side-by-side comparison. They do not show that someone can recall whose avatar is whose.

### Gaps
- No study found on memory for identicons, on faces versus abstract icons for "who said what", or on seeded avatars in lists.
- No measured study found of avatar discrimination under colour-vision deficiency.

## 5. What do studies find about default avatars, representation and random assignment?

### Takeaway
"Neutral" defaults are not read as neutral, mismatched avatars weaken ownership more for Black and Asian users, and tools often lack darker skin and textured hair. The effect of a randomly assigned tone or gender on a product's users has been discussed through one game but not measured in anything found here.

### Cited Findings
**Defaults are not neutral**
- [M] Nearly 500 readers, half self-identifying as Black and half as White: 56% of Black and 63% of White participants saw yellow emoji as more likely to signal a White author (excerpt) — [University of Edinburgh summary](https://informatics.ed.ac.uk/news-events/news/news-archive/informatics-study-suggests-that-yellow-emojis); [Robertson et al. 2021](https://arxiv.org/pdf/2105.05887)
- [M] 42% of 13 million tone-modifiable emoji tweeted in 2017 carried a skin tone. Most matched the user's own tone, and darker-skinned users applied tones more (excerpt) — [Robertson et al. 2018](https://ojs.aaai.org/index.php/ICWSM/article/download/15055/14905/18574)

**Matching and mismatch**
- [M] VR study: Asian, Black and White participants all felt more ownership of an avatar of their own ethnicity. When mismatched, Black and Asian participants scored significantly lower than White and Hispanic participants (excerpt; sample size not seen) — [arXiv 2407.10412](https://arxiv.org/pdf/2407.10412)
- [M] 1,119 people chose among 8 avatars on an HIV information site. User ethnicity and avatar ethnicity had the strongest link. The paper also says the white female avatar was chosen most overall (excerpt; may reflect who used the site) — [Canidate & Hart 2017](https://www.jmir.org/2017/12/e365/)
- [M] In a Second Life study, low avatar diversity led Black users to make their avatars look whiter (excerpt; sample size not seen) — [Computers in Human Behavior 2014](https://www.sciencedirect.com/science/article/abs/pii/S0747563214001629)
- [M, second-hand] Later papers report that minority users shown mostly white avatars found the virtual world identity-threatening and disengaged (excerpt; original not seen) — [Lee & Park 2011](https://www.researchgate.net/publication/51044849_Whose_Second_Life_Is_This_How_Avatar-Based_Racial_Cues_Shape_Ethno-Racial_Minorities'_Perception_of_Virtual_Worlds)

**Missing options**
- [M, qualitative] 11 Black VRChat users were interviewed, followed by an experiment with 41 Black users. Reported: a default of whiteness, scarce skin-tone options, and technical faults on darker avatars not seen on lighter ones (excerpt) — [DeVeaux et al. 2025, Stanford VHIL](https://vhil.stanford.edu/publications/avatars-and-agents/black-immersive-virtuality-racialized-experiences-avatar-embodiment); [panel summary](https://uwaterloo.ca/games-institute/emerging-voices-black-game-studies)
- [M, qualitative] Several Black participants in a social VR study said tools lacked hair that matched their texture, and some could not get an accurate skin tone (excerpt; sample size not seen) — [The Alt-Self 2024](https://dl.acm.org/doi/fullHtml/10.1145/3665463.3678783)

**Random assignment**
- [Qualitative analysis] From 2015 the game Rust applied skin tones and other bodily traits randomly and retroactively, tied to the player's Steam ID so the look persisted. The paper describes players rejecting the assigned bodies and argues the objection was not about function, because all avatars play the same (excerpt) — [DiGRA 2022](https://dl.digra.org/index.php/dl/article/download/1418/1418/1415)
- [P] The developer's stated reason was that players would have consistently identifiable features. Female bodies were added in 2016 and later randomised too (excerpt; commentary) — [Prindle Institute](https://www.prindleinstitute.org/2015/06/are-you-your-avatar/); [Condis 2016](https://megancondis.wordpress.com/2016/01/21/the-web-is-not-a-post-racial-utopia/)
- [Framework, not data] A 2015 CHI PLAY paper argues avatar tools should be judged by which options are present or absent, how defaults are set and how users are invited to change them (excerpt) — [CHI PLAY 2015](https://www.csit.carleton.ca/~rteather/pdfs/CHI_Play2015_Framework.pdf)

### Inferences
- **A seeded library is random assignment.** It gives a real person a skin tone and gender presentation they did not choose. Rust is the nearest precedent, but there the body was the player's own character in a game, so a small list avatar may matter less or more. Nothing found settles it.
- **Safer default behaviours** (judgement, supported by the direction of the evidence):
  - let the caller or user set skin tone, hair and presentation, and keep the rest of the look stable when they do;
  - offer a non-human or plainly non-skin-coloured default for real people who have not chosen, rather than yellow, which readers do not treat as neutral;
  - never infer tone or gender from a name;
  - use random human faces mainly for placeholder data or demos.
- **Testable fairness checks:** uniform frequency of tones across many seeds; hair styles not locked to skin tones; the same number of textured as straight hair options; equal legibility per tone (section 2).
- Uniform sampling across ten tones is a design choice, not a population claim. Document the weights.

### Gaps
- No controlled study found on being randomly assigned a skin tone or gender presentation in a non-game product.
- No study found on non-skin colours (blue, purple, grey) as neutral avatar skin; the yellow result may or may not extend to them.
- Sample sizes are missing for several studies above because the papers could not be opened.

**Access note for all sections:** direct fetching was blocked for w3.org, skintone.google, apcacontrast.com, arxiv.org and PMC. No further sites were tried through the page fetcher after those failed. GitHub and npm were reachable, which is why WCAG, APCA, WCAG 3 and the emoji artwork are marked (read) and nearly everything else is (excerpt).
