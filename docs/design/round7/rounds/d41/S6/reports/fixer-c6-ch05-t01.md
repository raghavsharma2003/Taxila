# Fixer: c6-maths-ch05-t01 (round d41, S6), on the cold read at c14e00a6

The walk is in `/tmp/claude-0/s/046805458998/scratchpad/S6/fixer-c6-ch05-t01/w2/`. Line numbers below are of `m/<child>-c6-ch05-t01.md`.

| # | fixed (old → new) | heard |
|---|---|---|
| A1 | s1 c3: the posing board is now compare "Factors ?" / "Multiples ?", and the answer board is "1, 2, 4, 8" / "8, 16, 24". why: "8 ke factors 1, 2, 4, 8 aur 8 ke multiples 8, 16, 24: 8 dono mein hai." The prompt drops the tiles; the tiles are now its picture. | steady 122 |
| A2 | s2 steps[1]: reask → "Kya 4 se 30 poora bant-ta hai, haan ya nahi?"; simpler → "…dekho ki saare dher poore bante hain ya nahi". accept adds "bachta hai", "2 bachte hain", "shesh bachta hai", "poora nahi" and others (all graded correct). | steady 154 |
| B1 | s1 rem[1] then: board is compare "Tiles 3 × 7, ?" / "Sabse bada factor ?"; answer is "1 × 21" / "21". why: "Tiles 3 × 7 = 21; pehli jodi 1 × 21 hai…". Prompt: "Kuch tiles 3 × 7 karke lagi hain." | steady 92–98 |
| B2 | "12 ke factors" → "12 ke do factors" (board and say) | steady 15 |
| B3, B5 | s3 c1: items "Saath: 30, 60" / "Baar: 2". Prompt, reask and hindi say "60 minute tak, 60 wala minute bhi". The hindi verb "takrayengi" → "ek saath aayengi". | steady 235 |
| B4 | s1 steps[0] hindi: "jod" → "28 ko do numbers ke guna mein todna hai; pehli jodi mein sabse chhota number kaunsa aayega?" | — |
| B6 | The worked answer was shortened and the c1 prompt cut. The worked why is in new words: "koi factor 28 se bada nahi, toh factors gine-chune hain; multiples ki koi aakhri ginti nahi". | said in all four: steady 80, stuck 113, steering 116, offtopic 62 |
| B7 | s1 yourStep: `whyAltAsHelp: true` | offtopic 56 |
| B8 | s1 c2: simpler ends on the card's test; accept adds "0", "shesh 0", "haan, bant jaata hai". The hindi asks "kya {friendM} theek keh raha hai?". s1 c1: accept adds "{friendF} ki ginti"; `wrongIfMis` becomes a list with {friendM} forms ("Kabir" now reads as the misconception). | steering 128 |
| B9 | s2 rem[0] then: simpler ends "…list poori hai ya nahi"; accept adds "1 aur 3", "1 bhi hai" | — |
| B10 | That picture's pairs of 6 and 9 → "6 cheezein: 2 rows mein 3-3 / 9 cheezein: 3 rows mein 3-3". It no longer draws 1. | — |
| B11 | s1 c2 caption now ends "dekhna yeh hai ki aakhri ghera poora bhara ya nahi" | offtopic 80 |
| B12 | s1 c3 simpler is now "the two lists" (the reask keeps the two tests). New `whyAlt`s: s3 e2 and c3 → the stairs; e3 → "beete second 4 se bhi aur 14 se bhi"; own step → feeding and cleaning days. The s3 e2 picture is now 4 and 10, so it no longer repeats rem[0]'s 6 and 9. | — |
| B13 | s3 e3: the prompt carries "har 4 aur har 14 second"; the hindi is "Ek light 4 ke pahade par…, doosri 14 ke pahade par…" ("battiyan" is gone) | steady 218 |

The author's Q2 offer is taken. s2 steps[0] `told` adds "pahada toh multiples deta hai"; s3 steps[0] `told` adds "kuch baanta nahi ja raha, isliye factor nahi".

**C fixed:** "jodiyan se" (reworded to "16 ki jodiyan dekho"), "jalin", "pehla", "barabar". s2 rem[1] "bada hota hai" → "dono se chhota nahi". **C left:** "ginti" used in two senses in s3; s2 c2 names "common multiple" (the kit's misconception card).

**M8 list:** s1 c3. Every honest drawing of the method shows the key: the 8 tiles write 8, and any other number's lists put that number in both lists. It keeps the 8-tile picture so the checker passes; there is no PICTURE_NONE entry.

**Re-solved:** s1 c2 Yes, c3 8, rem[1] then 21; s2 steps[1] nahi, rem[0] then nahi; s3 c1 2, e3 28; worked s1 unchanged. Every changed option was run through `classifyFast`, with names filled in: each reaches the key, an accepted form or the named wrong answer.

**Replies the grader marks wrong (M16):** s1 c2 bare "bant jaata hai" (the reask's own words). Rule 10 refuses an accepted form that the reask states, so the two rules clash here. Question for main.

**Checks:** all five `--standard` modes 0; plain and `--d36` show only the 8 M1 rows; `--all` 0; walk rc 0/0, gated 0. ownStepWorkedHelp 1 → 0. Tests: 57/58; the failure is `r8-learning-d32-lists` (the list growth M14 names), not this script.

**Rows a second reader should hear first:** steady 80, 92–98, 122, 154, 218, 235; steering 128; offtopic 56, 74–86.
