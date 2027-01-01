# Avatar design rules

How Opaline styles are drawn from 3.0 on. The 30 styles drawn or redrawn for 3.0 follow all of them, and a new style should too. The older ones keep the look people know them by. `packages/core/test/family.test.ts` checks the ones a machine can check.

The short version: **same family, different character.** Put any eight styles side by side and they should look like one set. Cover everything but the eyes and you should still know which style is which.

## What every style shares

1. **One name, one hue.** The main hue is the first colour the seed picks, and it is the same in every style. A second hue is a fixed turn away from it (0, 35, 180 or 120 degrees, either way).
2. **One light.** It comes from the top left. Each large form gets one flat, darker plane on its right side. No gradients, glows, blurs or drop shadows.
3. **One frame.** A circle by default, with a pale, mid or deep background. `shape: 'none'` removes it.
4. **Few, large shapes.** Three to five read at 24px. Detail that disappears at 24px must not be the only thing that sets two avatars apart.
5. **Calm colour.** Pale cyans are held back, because at full strength they turn neon beside every other hue.

## What every style owns

1. **Its eyes, if it has any.** Not every style needs a face. Places, machines, prints and patterns (Blueprint, Massing, Postage, Impasto, Patio) stand out by colour, angle, light and effect, and never get eyes or a mouth added; an animal in one of them keeps its plain natural eye. Where there is a face, its eyes come from what the thing is made of: buttons on a sock, lenses on a rover, pixels on a screen, brushwork on a mug. No two styles share an eye drawing. Within Paws, each animal has its own.
2. **Its moods.** At least six eyes or moods and five mouths where there is a mouth, or six painted faces.
3. **Its subjects.** An object or shape that is the subject of one style is not redrawn as the subject of another. A style that grew out of another may keep its cast if it adds an idea of its own: Pockets has the animals of Critters, and the pocket.
4. **Its range.** At least eight values for the part you notice first, and a seed reaches every one.
5. **Its surprises.** Glasses, beards, hats and badges are rare: 5 to 40% of seeds. An extra that everyone has is not an extra.

## Every combination has to work

- Any two options can be set together, and each value still changes the drawing. In Paws, every animal takes every coat, marking, mood, neckwear and ears.
- A marking always contrasts with the coat under it. White markings turn dark on a pale coat.
- Lines on a face reach 3:1 against what they sit on, on all ten skin tones, and on a patch as well as beside it.
- If two parts cannot share a space, the seed avoids the pair, and a value you set still wins.

## What we never draw

- Religious, national or community symbols, or clothing that marks a faith.
- Caricature. Skin tone, hair, features and clothes are picked independently.
- Cream or white facial lines, pale bars for eyes, or bright red lips on deep skin. Lines there are a warm tan from the skin's own family, and a dark pupil sits in a white eye. Check the two deepest tones in every people style.
- A crescent with a star beside it.
- Clenched or sharp teeth, angry brows, tears, or five-, six- or eight-pointed stars.
- Seeded beards on long hair, or on grey or white hair.
- Another set's characters. All art is original.

## Changing a style

- Within a major version, a seed and its options draw the same SVG, byte for byte. `frozen-3.json` holds the proof. Adding cases is fine; changing one is not.
- So a redraw waits for the next major version, and takes the style's name there. If it says something new, give it a name of its own instead: Pockets grew out of Critters that way.
- Before retiring a style, ask whether a redraw would save it. Retire it only if another style already does its job better.
- A redraw offers at least as many choices as the style it replaces.

## Checklist for a new style

1. Draw a sheet of 20 seeds, every option value and a row at 24px, and look at it.
2. Name its body colour (`main`) if the body is one colour, so `--avatar-c1` can theme it.
3. Run the tests, then `pnpm --filter @inlaylab/opaline uniqueness <id>`.
4. Only when the art is settled, run `pnpm --filter @inlaylab/opaline freeze` and check that no existing checksum changed.
5. Add its page in `docs/styles`, its catalog entry, its loader and its size budget.
