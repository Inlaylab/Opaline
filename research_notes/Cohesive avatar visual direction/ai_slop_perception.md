# Why illustration, icons, avatars and web design get judged "AI slop" or generic (as of 31 December 2026)

**How these sources were read.** Page fetching failed on all nine hosts tried (gigazine.net, hn.nuxt.dev, hn.svelte.dev, modernretail.co, kotaku.com, fastcompany.com, creativebloq.com, pmc.ncbi.nlm.nih.gov, link.springer.com: DNS not allowed). Everything below comes from search-result excerpts and search-tool summaries of the linked pages, **not from full-text reading**. Quoted wording should be checked against the page before publication.

**Evidence tags**
- [STUDY]: peer-reviewed or preprint study
- [COUNT]: automated or descriptive measurement
- [REPORT]: news reporting of an event
- [OPINION]: essay, forum comment or practitioner guide

## What cues do designers, developers and audiences cite?

### Takeaway
The best-documented cue is co-occurrence of default choices, not any single motif. For illustration, practitioners cite broken internal logic: stroke, light, counts and off-model repeats. The cue lists are mostly opinion, and each cue produces false positives. No study was found that isolates which visual features of illustration, icons or avatars cause a "slop" judgement.

### Cited Findings

**Measured or systematic evidence**
- [COUNT] Adrian Krebs loaded Show HN sites in a headless browser and scored them for AI design patterns. Of 1,590 sites, 22% were "high slop" (4+ patterns, 347 sites), 32% medium (2-3 patterns, 508) and 46% low (0-1 patterns, 735). Patterns include "VibeCode Purple", permanent dark mode with medium-grey body text, and heavy gradients. — [Krebs](https://www.adriankrebs.ch/blog/design-slop)
  - Conflict: a Hacker News commenter quoted a different version (5+ patterns, 105 sites, 21%), and a DEV article cites 500 pages. Pattern counts also vary: 12 in his repo, 15 or 16 in write-ups. — [HN thread](https://news.ycombinator.com/item?id=47864393); [design-slop-cop repo](https://github.com/AdrianKrebs/design-slop-cop); [Developers Digest](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)
  - Limit: the score measures pattern presence. It does not measure confirmed AI authorship or audience reaction. A secondary source gives 5-10% false positives; this was not confirmed in Krebs's own text.
- [STUDY] A thematic analysis of posts and comments from six slop-related subreddits defines AI slop as "audience-contested AI-generated content characterized by constitutional defects and enabled by platform logics". People agree fairly well on what slop is (defective, invasive content) but disagree on how to value it. (Preprint, Reddit only.) — [Li & Banks 2026, arXiv 2610.14231](https://arxiv.org/html/2610.14231v1)
- [STUDY, adjacent domain] For AI text, expert annotators' binary "slop" judgements were somewhat subjective but correlated with latent dimensions such as coherence and relevance. (Text, not images.) — [arXiv 2509.19163](https://arxiv.org/pdf/2509.19163)
- [STUDY, preprint] In fashion advertising from 2022 to 2026, average "AI-look" scores barely moved, but campaign imagery became more similar to itself and the spread of scores narrowed. — [Singh, SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7754161)
  - Counterweight: a study of AI anime character images says its data do not establish that AI is more homogeneous than human drawing. It had no hand-drawn comparison set. — [Applied Sciences 2026](https://doi.org/10.3390/app162010279)

**Cues for illustration, characters and icons (practitioner opinion)**

| Cue | What is said | Source |
|---|---|---|
| Off-model repeats, inconsistent stroke logic, wrong limb counts | A field guide says to attribute AI only on these errors, not on style alone | [signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design) |
| Default "tech blog" illustration style | The style is human in origin (late-2010s tech branding) but is dense in training data, so generators emit it as the default | [signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design) |
| Icons matched by keyword, not meaning | Flat line icons from a shared library at identical stroke weight, e.g. a lightbulb for any idea | [signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design) |
| Style not held within one piece | Merging details, wrong counts, odd text and inconsistent style listed as main tells | [ITSme guide](https://itsme.biz/resources/how-to-spot-ai-art/) |
| Light with no source | Models repeat errors in lighting, shadow and perspective | [welcome.ai](https://welcome.ai/content/why-ai-images-share-the-same-unrealistic-lighting-and-perspective) |
| Excess polish | "Excessively polished aesthetic", overall cleanliness, generally harmonious arrangement | [NSS Magazine](https://www.nssmag.com/en/lifestyle/47059/slop-ai-visual-design) |

- Consistency cuts both ways in this list. Inconsistent stroke within a figure is a tell, and so is uniform stock-library stroke with no idea behind it. — [signs-of-ai-design](https://github.com/febbhav/signs-of-ai-design)

**Cues for web design (opinion, with a plausible but untested cause)**
- [OPINION] Purple or indigo is widely blamed on the frequency of Tailwind's `bg-indigo-500` in training code. — [DEV, Alan West](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p)
- [OPINION] A designer quoted by Krebs calls coloured left borders "almost as reliable a sign of AI-generated design as em-dashes for text". — [Krebs](https://www.adriankrebs.ch/blog/design-slop)
- [OPINION, dissent] Brafton argues the sameness comes mainly from how people use the tools, and compares it to theme templates. — [Brafton](https://www.brafton.com/blog/graphics/weve-seen-this-website-before-ai-design-and-development/)
- [OPINION, dissent] An HN critique of the Krebs analysis says the real problem is vibe-coded substance, not visual style. — [HN thread](https://news.ycombinator.com/item?id=47864393)

**Developer reactions closest to hand-coded SVG art**
- [OPINION] Simon Willison argued (28 Nov 2026) that code-written images such as SVG are more useful than image-model output. HN commenters mostly agreed on editability but attacked the anatomy of the sample poster. — [HN thread](https://news.ycombinator.com/item?id=50724017); [The Terminal](https://theterminal.space/software/willison-code-driven-images-kakapo-poster-hn-pushback)
- [OPINION] One HN comment on code-generated illustration: "It's still all immediately recognizable, uncanny valley offputting slop." (The excerpt appears to come from the same thread.) — [HN thread](https://news.ycombinator.com/item?id=50724017)
- [OPINION] "AI slop" is now used as a general insult for work not shown to be AI-made. Aurich Lawson said Instagram's August 2026 wordmark "looks just like AI slop". — [Boing Boing](https://boingboing.net/2026/08/18/mixed-reviews-for-instagrams-new-logo.html)

**Human-made work that was misjudged, and the cue responsible**
- [REPORT] Fortnite spray by Sean Dove: he blamed "a clock in the background" that came from collaged image-search or stock clocks. One borrowed, unchecked element discredited the whole piece. — [Push Square](https://www.pushsquare.com/news/2025/12/fortnite-artist-fights-back-against-generative-ai-accusations-from-fans); [80.lv](https://80.lv/articles/fortnite-s-new-season-gets-accused-of-featuring-ai-generated-images)
- [REPORT] Quip's 2026 ad used a physical set, a human model and miniatures. Its hyper-stylised look led viewers to assume AI. — [Modern Retail](https://www.modernretail.co/marketing/quips-latest-ad-wasnt-ai-generated-people-were-convinced-it-was/)
- [REPORT] Dior's holiday film: viewers cited an apparent sixth finger, malformed hands, warped lettering and glitches between frames. — [Campaign](https://www.campaignlive.com/article/diors-holiday-film-sparks-debate-alleged-ai-use-hand-drawn-claims/1974984); [ShowBiz](https://showbiz.com/dior-holiday-films-animation-glitches-spark-ai-questions-despite-denials/)

### Inferences
- For a 42-style release, "inconsistent" and "AI slop" may be the same complaint. Visible drift in stroke, light and proportion across styles resembles the off-model and stroke-logic tells above. This is reasoning by analogy; no source tests it for avatar sets.
- The practical test is whether each choice looks decided. A shared line, light and proportion rule plus one clear idea per style addresses both failure modes (drift and stock uniformity).
- Avoid stacking defaults. One gradient or one purple is weak evidence of slop; several defaults together is what Krebs's scoring flags.
- The weakest element sets the verdict (the Dove clock, the Dior hand). Auditing extreme seeds and removing the worst outputs probably matters more than improving the average one.
- Being genuinely hand-coded gives little protection by itself, because SVG code is now a recognised AI output format.

### Gaps
- No evidence was found on "generic cuteness" as a slop cue. Treat it as unsupported opinion.
- No study was found that varies stroke, light or palette consistency and measures "slop" ratings.
- No HN or Reddit thread was found in which an avatar library specifically was called AI slop.
- It's Nice That, Eye on Design and Smashing Magazine articles on this question were not found or readable. Claims attributed to It's Nice That appeared only through secondary marketing blogs and are excluded.

## What do studies say about how people perceive art labelled or suspected as AI-made?

### Takeaway
Labelling identical work as AI-made reliably lowers ratings, most of all on meaning and worth. Perceived human effort is a leading mechanism, but results are mixed on how far it goes. Without a label, the penalty often disappears.

### Cited Findings

**The label effect**
- [STUDY] Bellaiche et al. 2023: 149 MTurk participants rated 30 AI-generated paintings randomly labelled human or AI. "Human" labels won on every measure, with larger gaps for Worth (d = 0.61) and Profundity (d = 0.47) than for Beauty (d = 0.22) and Liking (d = 0.17). — [Cognitive Research](https://link.springer.com/article/10.1186/s41235-023-00499-6)
- [STUDY] Six experiments (N = 2,965) found a bias against AI-labelled art even when it was largely indistinguishable from human work. Contrast with AI-labelled art raised perceptions of human creativity. — [Scientific Reports 2023](https://www.nature.com/articles/s41598-023-45202-3.pdf)
- [STUDY] Popescu 2026: disclosing full or partial AI involvement lowered perceived aesthetic value, even when revealed only after a first author-blind rating. — [Human Behavior and Emerging Technologies](https://onlinelibrary.wiley.com/doi/10.1155/hbe2/2380712)
- [REPORT, not a study] On 12 May 2026, @SHL0MS posted a real Monet *Water Lilies* labelled as AI. Critics listed confident flaws, including "incoherent muddle" and an 850-word breakdown. Reach was reported at about 6.7-7 million; that is views, not people fooled. — [Creative Bloq](https://www.creativebloq.com/design/how-an-ai-monet-painting-fooled-7m-people); [OfficeChai](https://officechai.com/ai/x-users-find-faults-in-real-monet-painting-after-being-misled-into-believing-it-was-ai-generated-in-social-experiment/); [Verity](https://verity.news/story/2026/monet-mistaken-for-ai-art-in-viral-x-experiment)

**Without a label**
- [STUDY, industry] Nielsen Norman Group: AI images shown without provenance scored slightly higher than real photos (0.2 points on Trust and Professionalism, 0.4 on Authenticity), with overlapping error bars. So there was no measured penalty. (Photographic imagery, not illustration.) — [NN/g](https://nngroup.com/articles/ai-generated-images)

**Effort and story as mechanisms**
- [STUDY] In Bellaiche et al., higher perceived effort raised Liking and Beauty more under the human label, while higher perceived story raised them more under the AI label. — [Cognitive Research](https://link.springer.com/article/10.1186/s41235-023-00499-6)
- [STUDY] A 2026 paper reports that low perceived effort, "not lack of soul", drives AI devaluation. In its Study 3, disclosing human effort such as iterative tuning and curation significantly reduced the willingness-to-pay discount. Sample sizes were not visible. — [ScienceDirect S0969698926001244](https://www.sciencedirect.com/science/article/abs/pii/S0969698926001244)
- [STUDY] A Korean study found that an AI label on identical works lowered perceived effort, which in turn lowered trust. — [KoreaScience](https://koreascience.kr/article/JAKO202618236081048.page)
- [STUDY, contradicting] Corradi et al. 2026: longer generation time raised effort attributed to the AI but did not improve ratings on any dimension. Effort by a machine did not count as a quality signal. — [Collabra](https://online.ucpress.edu/collabra/article/12/1/164122/218604/Can-Artificial-Intelligence-Exert-Effort-Effects)
- [STUDY, weak] "Struggle Premium" (preprint, 70 university students, self-report): process videos and documented time had the largest effect on authenticity and value. Visible imperfections had limited impact. 72.9% said they would pay more for human-made work. — [arXiv 2604.15324](https://arxiv.org/abs/2604.15324)

**Who holds the bias**
- [STUDY] Millet et al. 2023: the bias appeared only in participants with strong anthropocentric beliefs about creativity. This is a *Computers in Human Behavior* paper, read through a search summary with no direct article link available. The nearest located coverage is [PsyPost](https://www.psypost.org/artworks-are-perceived-as-less-creative-and-aesthetically-valuable-if-they-are-labeled-as-ai-made/), and the match to Millet et al. was not verified.

### Inferences
- Once "AI" is suspected, viewers look for faults and find them. Arguing over individual flaws is therefore unlikely to work; changing the authorship evidence is more promising.
- "It took a long time to render" or "the generator is complex" is a poor message. Evidence of human decisions (what was drawn, rejected and tuned) fits the findings better.
- Adding wobble or fake hand-made imperfection is weakly supported. Process evidence did better than imperfection in the one study that compared them, and that study is small.
- If AI tools were used, the studies predict a penalty for disclosing it. They do not justify concealment: the Dior case below shows the cost of a contested "hand-drawn" claim.

### Gaps
- No study was found on *suspected* (unlabelled, unconfirmed) AI authorship of vector illustration, icons or avatars. Most work uses paintings or advertising.
- Effect sizes and samples for the 2026 papers were not visible in excerpts.

## Does volume, speed of release or breadth lower perceived quality or authorship?

### Takeaway
No direct evidence was found that a large or fast release lowers perceived quality on its own. The strongest related finding is conditional: breadth raises perceived expertise and quality when options look compatible, and does not when they look unfocused. The problem to fix is therefore more likely incoherence than the number 42.

### Cited Findings

**Breadth and brand perception (foundational)**
- [STUDY, older: 2007] Across six studies, brands offering more *compatible* variety (focused, internally consistent options) were rated higher in quality, through perceived expertise and commitment. Variety raised perceived expertise only when it was compatible. — [Berger, Draganska & Simonson, Marketing Science](https://pubsonline.informs.org/doi/abs/10.1287/mksc.1060.0253); [PDF](https://faculty.wharton.upenn.edu/wp-content/uploads/2012/04/Product-Variety,-Brand-Perceptions,-and-Choice.pdf)
- [REPORT of researcher's view] Berger said variety can work against a brand if it is unfocused. — [Stanford GSB](https://www.gsb.stanford.edu/insights/when-customers-equate-choice-quality)
- [STUDY] Sela 2019: novices read variety-seeking as a sign of expertise, while category experts read lower variety-seeking as discernment. (About how a person's choices are judged, not a product line.) — [Journal of Consumer Psychology](https://myscp.onlinelibrary.wiley.com/doi/10.1002/jcpy.1110)

**Choice overload (foundational, disputed)**
- [STUDY, older: 2010] Meta-analysis of 63 conditions from 50 experiments: mean effect of assortment size near zero, with large variation between studies. — [Scheibehenne, Greifeneder & Todd](https://edoc-vmtest.ub.unibas.ch/48789/1/20130423160206_5176945e2bba6.pdf)
- [STUDY, older: 2015] Meta-analysis of 99 observations (N = 7,202): overload is significant once four moderators are modelled, namely choice-set complexity, task difficulty, preference uncertainty and decision goal. — [Chernev, Böckenholt & Goodman](https://www.kellogg.northwestern.edu/faculty/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual)

**Mass production and duplication**
- [STUDY, limited] In a 400-participant experiment, mass production reduced perceived rarity, uniqueness and originality, but did not change how "art-like" the object seemed (5.53 vs 5.49, p = 0.772). (Publication status not established.) — [AB Lab](https://www.ab-lab.org/art-commercialized.html)

**Volume as part of the slop complaint**
- [STUDY] "Algorithmic overreach", meaning content pushed at people at scale, is one of four themes in the Reddit analysis. The paper attributes it to platforms, not to one creator's output. — [arXiv 2610.14231](https://arxiv.org/html/2610.14231v1)
- [REPORT] The HN discussion of Show HN linked a rise in submissions with a shared vibe-coded look. — [HN: "Is Show HN dead? No, but it's drowning"](https://news.ycombinator.com/item?id=47045804)

**A comparable library with even more styles**
- [COUNT] DiceBear offers 63 avatar styles and states that 24 were not drawn by its own team. It runs a dedicated artists page and gives each style its artist's licence. Breadth there is explained by named authorship. — [DiceBear artists](https://www.dicebear.com/artists); [licences](https://www.dicebear.com/licenses/)

### Inferences
- "Too many styles" is not established as a cause. "Too many styles that do not look related, by one author, at once" fits the compatibility finding and the effort heuristic, but remains an untested hypothesis.
- Two coherent explanations for breadth appear available: many styles by many credited artists (the DiceBear model), or fewer styles under one visible system. Forty-two unrelated looks from one unnamed source offers neither.
- Designers are the audience most likely to read breadth as lack of discernment (extrapolated from Sela 2019), and they are also the likely critics.
- Choice-overload conditions (complex set, uncertain preferences) plausibly apply to someone choosing among 42 unfamiliar styles. A small default set with the rest filed in families or an archive reduces that without deleting work.

### Gaps
- No study was found on release speed, number of items per release, or prolific output as a cue to low quality or AI authorship.
- No experiment was found on illustration-style consistency and perceived quality. Percentages on branding blogs ("inconsistency cuts trust 30-40%") had no traceable primary source and are excluded.
- No before/after data was found from a library that cut its style count.

## What has worked for products or brands accused of AI slop?

### Takeaway
Early, specific process evidence from an identifiable maker has the best support, though mostly from anecdote and small studies. It does not reliably end an accusation. Withdrawal and human replacement are common, but none of the cases found reports measured recovery.

### Cited Findings

| Case | Response | Outcome reported |
|---|---|---|
| **Quip** (human-made ad, 2026) | Released planned behind-the-scenes footage a month early, captioned "No AI, just us" ([Modern Retail](https://www.modernretail.co/marketing/quips-latest-ad-wasnt-ai-generated-people-were-convinced-it-was/)) | Commentary treats it as effective. **No sentiment or sales figures found** |
| **Sean Dove / Fortnite** (human artist, Dec 2025) | Named artist shared a time-lapse and layers, and conceded the borrowed clocks may have been AI ([Push Square](https://www.pushsquare.com/news/2025/12/fortnite-artist-fights-back-against-generative-ai-accusations-from-fans); [80.lv](https://80.lv/articles/fortnite-s-new-season-gets-accused-of-featuring-ai-generated-images)) | 80.lv says he disproved the claim for that piece. Epic had not commented on other flagged assets. **Wider effect unknown** |
| **Loish** (human artist, 2026) | Pointed to existing process videos and a public archive going back to 2003 ([Kotaku](https://kotaku.com/artist-accused-using-genai-ai-loish-instagram-deviantart-creatives-2000739342); [Wisevoter](https://wisevoter.com/world/2026/10/02/loish-refutes-ai-allegations)) | Press reported the accusation as false. Documentation had not prevented it. **Whether TikTok removed its AI label is unknown** |
| **Dior holiday film** (disputed; appears to be the 2026 holiday season, date not stated in excerpts) | Claimed "all hand-drawn"; released a making-of. The producer later said about 20 artists worked seven months, with automated interpolation for a very small part. Dior did not answer press questions ([Campaign](https://www.campaignlive.com/article/diors-holiday-film-sparks-debate-alleged-ai-use-hand-drawn-claims/1974984); [Fast Company](https://www.fastcompany.com/91636722/dior-holiday-ad-is-triggering-yet-another-ai-debate); [Digg summary](https://digg.com/entertainment/qj18b7u2)) | Critics said the making-of showed only sketches. Cartoon Brew reportedly corrected and apologised for its AI claim. **Dispute unresolved in the sources found** |
| **Valentino** (AI ad, labelled as AI) | Up-front disclosure ([eWeek](https://www.eweek.com/news/valentino-ai-misfire/)) | Still criticised as cheap for a craft brand. **Commercial effect unknown** |
| **Revealed Recordings** (AI cover art) | Apologised, replaced the image, promised new approval steps ([EDMSource](https://edmsource.net/news/revealed-recordings-apologizes-for-ai-generated-artwork-backlash)) | Image replaced. **Audience recovery unknown** |
| **Wizards of the Coast** (MTG promo) | First denied AI use, then admitted it and apologised ([Wargamer](https://www.wargamer.com/magic-the-gathering/ai-art-ravnica-advert)) | The false denial became part of the story. **Long-term effect unknown** |
| **RetroDECK** (open source mascot) | After a contributor objected that AI prototypes deter volunteer artists, maintainers removed the images ([GitHub issue 858](https://github.com/RetroDECK/RetroDECK/issues/858)) | Images removed. **Effect on contributors unknown** |
| **JOSM** (open source splash screen) | Users objected to an AI-generated ferret ([OSM forum](https://community.openstreetmap.org/t/ai-ferrets-take-over-josm/125426)) | **No resolution found** |

**What communities accept as proof**
- [STUDY] In a Chinese art-commission community, disputes are settled by drawing live, followed by a community vote. Proof has moved from the finished work to the demonstrated process. (19 participants, all young women, one community.) — [arXiv 2611.29684](https://arxiv.org/abs/2611.29684)
- [STUDY, weak] Process videos and documented time were the strongest cues for authenticity in the 70-student survey. — [arXiv 2604.15324](https://arxiv.org/abs/2604.15324)
- [STUDY] Disclosing human tuning and curation reduced the willingness-to-pay penalty for AI-assisted design. — [ScienceDirect S0969698926001244](https://www.sciencedirect.com/science/article/abs/pii/S0969698926001244)

**What a bare AI disclosure does**
- [STUDY, via secondary summary] An analysis of eight studies found AI disclosure in digital ads cut click-through by 2.23 percentage points, more for handmade products. (Figures come from MediaCat, not the paper.) — [MediaCat](https://mediacat.uk/ai-disclosure-when-it-does-and-doesnt-hurt-brands/); paper: [ScienceDirect S0148296326003899](https://www.sciencedirect.com/science/article/abs/pii/S0148296326003899)

### Inferences
Ranked by strength of support for an open-source avatar library:
1. **Show process per style** (sketch, construction grid, rejected versions, commit history). Best supported. Publish it with the release, not after an accusation.
2. **Name the maker and the intent** for each style. Supported indirectly by the authorship findings and the DiceBear precedent; no outcome data.
3. **Say precisely how tools were used.** Dior and Wizards show that absolute claims are fragile. If AI assisted, say where, and state what a person decided.
4. **Narrow or regroup into a coherent core.** Supported by the compatible-variety finding, not by any slop case found.
5. **Remove the weakest outputs.** Supported by the Dove and Dior patterns, where one flaw carried the accusation.

An "AI-free" badge alone, or added roughness, has little support here.

### Gaps
- No case was found with measured before/after sentiment, adoption or revenue.
- No case was found in which an icon, avatar or illustration library recovered from the charge by cutting styles. This is the closest match to the commissioning question and remains unanswered.
- Selection bias: covered cases are the ones that became news. Quiet fixes are invisible.
