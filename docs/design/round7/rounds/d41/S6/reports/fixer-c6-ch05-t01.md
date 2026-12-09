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

## Second pass (reread e2b41cdb: 1 A, 6 B)
Walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/fixer-c6-ch05-t01/w3/`. The second reader's 15 drives were run again at `…/fixer-c6-ch05-t01/drv/o/`.

| # | fixed (old → new), by card | heard |
|---|---|---|
| A1 | s1 c3 `simpler`: "Is number ke factors…" → "Jis number ke factor aur multiple poochhe hain, usi ke factors ki list aur pahade ki list likho; teeno options mein se jo dono liston mein mile, wahi chuno." `whyAlt` → "Woh number pahade mein toh hai, par jis number ke factor dhoondh rahe hain usse bada hai…", now with `whyAltAsHelp: true` (it names no option). The "16" child goes to rem[0] first (misconception), drv s1c3-pic 62. | drv s1c3-pic 56-74 |
| B1 | s1 c2 `hindi` → "{friendM} kehta hai 27 laddoo 9-9 ke dabbon mein poore bhar jaayenge: uski baat sahi hai ya galat?" (gives no remainder). Its replies: "sahi"/"sahi hai" are correct; `wrongIfMis` is now ["No", "nahi", "galat", "galat hai"], so "galat" reads as the misconception. | steady 110 |
| B2 | s2 rem[0] then picture: the 6/9 "cheezein" table → another pair's full factor lists, "4 ke factors 1, 2, 4 / 10 ke factors 1, 2, 5, 10". The caption says that. | drv s2rem0-pic 101 |
| B3 | s2 rem[0] then `simpler` → the laddoos shared into heaps of one size ("…jitne tareeke hain, woh socho; phir dekho {friendF} ki list mein sab hain ya nahi") | stuck 195 |
| B4 | s3 e2 `whyAlt`: the stairs → two bells every 6 and 8 minutes, "6 × 8 minute ka intezaar nahi karna padta" | — |
| B5 | s2 steps[0] `told` → "20 ki jodiyan 1 × 20, 2 × 10 aur 4 × 5 hain, toh factors 1, 2, 4, 5, 10, 20." s3 steps[0] `told` → "Din aage badhte hi jaate hain, isliye yeh pahade ka kaam hai: …common multiple se milega." | — |
| B6 | s3 c1 boards: compare "Bus: Pehli: har 6 minute / Doosri: har 10 minute" and "Saath aayi: ?" → answer "30, 60: 2 baar". The count now sits under neither bus. | steady 241 |

**C fixed:**
- C2: the rem[1] then prompt → "Kuch tiles 3 rows mein, har row mein 7, lagi hain."; its caption → "guna wali jodi".
- C5: the worked `why` → "factors ki list chhoti aur band hai, par multiples ki list kabhi khatam nahi hoti" (no longer repeats the own step's help). It is still said in all four children (steady 80, stuck 113, steering 116, offtopic 62).
- C6: the s1 c2 picture → "21 ÷ 7: 3, shesh 0 / 20 ÷ 7: 2, shesh 6", with a caption on the remainder test.

**C left:**
- C1 (s1 c3 is on the M8 list).
- C3 is gone with B4.
- C4: R10 keeps the numbers in the e3 card.

**Re-solved:** s1 c2 Yes; s1 c3 8; s2 rem[0] then nahi; s3 c1 2 (30 and 60, minute 60 counted). Keys are unchanged. Every changed option was run through `classifyFast` with the names filled in.

**Checks:**
- Checker: the five `--standard` modes 0; plain and `--d36` show only the 8 M1 rows; `--all` 0.
- Walk: rc 0/0, gated 0, 12 pending (unchanged).
- G4 wall (`g4.sh`): ok, 0 breaches.
- Tests: 57/58. The failure is `r8-learning-d32-lists` (M14 list growth), not this script.

**Rows a third reader should hear first:**
- steady 80, 92, 110, 241
- stuck 195
- drives s1c3-pic 56-74, s2rem0-pic 101-119, s1c2-hindi 50

## Third pass (reply forms), after the third read 2a88482f ("Ready: yes")
- **s1 c2 `accept` added (M16):** "haan, bhar jaayenge", "haan, poore bhar jaayenge", "haan, bharenge", "uski baat sahi hai". `classifyFast` grades each correct. The wrong side ("galat", "nahi", "nahi bharenge") stays wrong or goes to the model.
- **`hindi`:** "uski baat sahi hai ya galat?" → "uski yeh baat sahi hai ya galat?", so that the accepted "uski baat sahi hai" is not read as the hindi naming its answer (Learning 019 A.1).
- **Not added:** the bare "poore bhar jaayenge" and "bhar jaayenge". The hindi says those exact words, and 019 A.1 refuses an accept form the hindi states that the card does not. Code grades them incorrect. This is a clash between M16 and 019 A.1, left to main.
- **C1:** s3 steps[0] `told` → "Yeh pahade ka kaam hai: dono ka saath aana common multiple se milega."
- **C6:** the worked `why` → "factors gine-chune hote hain, par multiples ki list kabhi khatam nahi hoti". It is still said in all four children (steady 80, stuck 113, steering 116, offtopic 62).
- **No other change.**

**Checks:**
- Checker: the five `--standard` modes 0; plain and `--d36` show only the 8 M1 rows; `--all` 0.
- G4 wall: ok, 0 breaches.
- Walk: rc 0/0, gated 0, 12 pending.
- Tests: 57/58. The failure is `r8-learning-d32-lists` (M14).
