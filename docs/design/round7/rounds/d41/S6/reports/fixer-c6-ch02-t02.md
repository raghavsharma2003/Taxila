# Fixer report: c6-maths-ch02-t02 (c6-ch02-t02), round d41 S6, pass 1

This pass works from the reader's report (87cfc29c, at e8a09a1b). The walk is in
`/tmp/claude-0/s/046805458998/scratchpad/S6/fixer-c6-ch02-t02/walk2/`, and the script source is in
`/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch02-t02/edit.py` (the "fixer pass 1" block). Row numbers refer to walk2.

| finding | done |
|---|---|
| A1 arcs drawn alike | **Fixed.** Every arc difference is now a supposition. `s3.c2.prompt`: "K par chhota arc hai aur L par bada" → "Socho, K par chhota arc banaya aur L par bada. Ab kaunsa bada hai…" (steady 80). The same change is in its reask, hindi and whyAlt; in `rem1.then` (prompt "Socho, G par chhota arc aur H par bahut bada", reask, hindi, whyAlt); and in `e3.reask` and `e3.hindi` ("M par bada arc … banao"). |
| B1 undrawn points | **Fixed.** `s1.e1.ask`: "Socho, upar wali arm par point B hai." (steady 2). `e2.ask`: "Upar wali arm par A se aage ek point D aur socho." (steady 10). `steps[1].simpler`: "Socho, ek rassi Ravi ki taraf jaati hai…" (stuck 20). The first turn is now 59 words (hook 14 + point 23 + card 18); e1's point dropped "Woh point". |
| B2 s1 pictures about size | **Fixed.** All 11 s1 captions (e1, e2, worked, c1-c3, rem0.then; view and answerView) now say what is drawn at the vertex and the arms: "dono arms usi vertex se nikalti hain". None says how far the angle is open, and none uses a letter the tester view drops (C). Heard at steering 14, stuck 18, steady 18 and offtopic 26. |
| B3 "kona" for the vertex | **Fixed.** "vertex" is used in `worked.simpler`, `yourStep.whyAlt`, `worked.why`, `problemAlt`, `c2.whyAlt`, `c3.whyAlt`, `rem0.simpler` and `rem0.then.whyAlt`. "shirsh" is used in the hindi forms (e2, c1, c2, rem0.then). `c3.hindi` and `s3.e1.hindi` now say "vertex se vertex". The s3 roti hook says "har hissa ek quarter turn ka". "kona" is now used only for the picture's corner. |
| B4 rem0 hands c1 its addends | **Fixed** (R7). The follow-up card is now "Sui P 12 se 2 quarter turn ghoomkar 6 par ruki…", with its why, whyShort, whyAlt, reask and hindi rewritten to match (steady 50-52). Key: nahi. |
| B5 rem1 has no result; the card answers itself | **Fixed.** The say now ends "…bada arc banao: arms apni jagah se nahi hilti." The card no longer states which angle is wider; the child reads it off the board (G 100°, H 45°). The new hindi asks about the board. `simpler` and `sayAlt` are new ways in. No child reaches this card; I solved it by hand. |
| B6 c3 says its key | **Fixed.** "Angle S ek quarter turn khula hai" → "Angle S 3 baje ki suiyon jitna khula hai" (steady 82). The reask, hindi and why were rewritten to match. |
| B7 teach-back repeats e2's fact | **Fixed.** The new teach-back is "Angle W 3 quarter turn khula hai… Angle Z poore chakkar se ek quarter turn kam…", with why "Poora chakkar 4 quarter turn hai, ek kam toh 3…" (steady 84-86). Its board is two 270° angles (short arms and long arms). The names W and Z replace K (C). |
| B8 shared frame | **Fixed.** `s2.c2.whyAlt` → "X ne sirf ek quarter turn liya; Y ne pehle chaar liye, phir ek aur…". |
| B9 wordings | **Fixed.** `teachback.simpler` now says "…dono ghumaav ki tulna karo". `teachback.did` → "do alag tarah se kahe ghumaav ki tulna ki". `s3.c2.did` → "arc ka size chhod kar arms se angle pehchaana". |

**C findings.** Fixed: the vertex letters in the view captions, and "angle K" used twice. Left: "angle A/B" in both s2 e1 and s3 e2; the bridge's P and Q after the follow-up card's P and Q; the s1 own step naming its method; the s2 own step following the asked step; the labels on s2's worked answer board; and `e1.hindi` being near the answer.

**Hindi forms and the classifier.** I ran every option a touched hindi form offers through `classifyFast`. Each option reaches the key, an accepted form or a named wrong answer. To get there I added `wrongAnswers` for these unnamed options: P on s3 e1, M on s3 e3, K and L on s3 c2, and W and Z on the teach-back.

**Re-solved by hand:** ray OB, angle DBC, nahi (P 2 against Q 4), barabar (K = L), haan (G 100° against H 45°), 1 (3 o'clock), barabar (3 = 4 − 1).

**Checks:**
- All seven modes are 0. Plain and `--d36` show only the 8 M1 rows. `--all` is 0.
- The four tests pass, 58 of 58.
- Walk: matrix rc 0, check rc 1. The gated rows are steering 16, orderStays and partOnce (M4, which the reader agrees with). 12 pending.

## Changed fields by card id (for the blind re-solve)

| skill | card | fields |
|---|---|---|
| s1 | e1 | ask.prompt, answerViewCaption, viewCaption, point |
| s1 | e2 | ask.prompt, hindi, answerViewCaption, viewCaption |
| s1 | worked | steps[1].simpler, simpler, why, problemAlt, viewCaption, yourStep.whyAlt |
| s1 | c1 | hindi, captions |
| s1 | c2 | hindi, whyAlt, captions |
| s1 | c3 | hindi, whyAlt, captions |
| s1 | rem0 | simpler; then.hindi, whyAlt, captions |
| s2 | rem0.then | prompt, reask, hindi, why, whyShort, whyAlt |
| s2 | c2 | whyAlt |
| s3 | hook | slot0 |
| s3 | e1 | hindi, wrongAnswers |
| s3 | e3 | reask, hindi, wrongAnswers |
| s3 | c2 | prompt, reask, hindi, whyAlt, did, wrongAnswers |
| s3 | c3 | prompt, reask, hindi, why |
| s3 | rem1 | say, simpler, sayAlt; then.prompt, reask, hindi, whyAlt |
| — | teachback | all fields, new |

## Rows a second reader should hear first

- **Steady 2 and 10:** the "Socho" points.
- **Steady 50-52:** the new follow-up card.
- **Steady 80-86:** c2, c3 and the teach-back.
- **Stuck 18-20 and 32:** the captions and "vertex ka letter".
- **Steering 14-16:** the M4 rows.
- **s3 rem1:** not walked by any child; read it in the script.

# Second pass (reread-c6-ch02-t02, eb3c455f: 2 A, 4 B)

The walk is `/tmp/claude-0/s/046805458998/scratchpad/S6/fixer-c6-ch02-t02/walk3/`; the source is in `edit.py`, in the "fixer pass 2" block.

| finding | done |
|---|---|
| A1 the teach-back board shows the key | **Fixed.** The posing board is now `fraction-parts@1` {parts 4, shade 0, circle}, with the viewCaption "Board par ek gola chaar barabar hisson mein bata hai: har hissa ek quarter turn." It comes up at the question (steady 84, `held` page from char 161). The 270° pair stays as the answerBoard (steady 86). |
| A2 the added reasons say the arcs differ | **Fixed.** `s3.c2.wrongAnswers[0]` (K) → "Socho K par arc chhota bhi ho, toh bhi K ki arms L ki arms par hi padti hain; K, L se zyada khula nahi hai." This answers her own claim that K is bigger. The `e3` "M" entry is removed (see B1). |
| B1 bare forms of the card's own wrong answer | **Fixed.** `wrongIfMis` is now a list: e3 ["angle M", "M", "M ki", "M bada", "M bada hai"] and c2 ["angle L", "L", "L ki", "L bada", "L bada hai"]. In `classifyFast` every form gives misconception `m-arc-size`, the `targets` of s3 rem1, so each routes to rem1. K gives wrongNamed 1 and its own reason. |
| B2 c3's "3 baje" | **Fixed.** "Angle S aadhe chakkar ka aadha khula hai…", with the prompt, reask, hindi and why rewritten to match (steady 82-84). No 3 is left that could lead to "3". "2" is graded incorrect and gets help. |
| B3 teach-back hindi names "pehla/doosra" | **Fixed.** It now reads "W ki bhujayein 2 cm aur Z ki 10 cm; … Inmein bada kaun, W, Z, ya barabar?" W, Z, "W bada" and "Z bada" are all named answers, and barabar is the key. |
| B4 W's reason misses her mistake | **Fixed.** It now reads "Z ko phir se gino: poore chakkar ke 4 quarter turn mein se sirf ek kam, yaani 3, utne hi jitne W ke." Z's reason names both long arms and 4 − 1. |

**C findings.**
- C1 fixed: s1 c1 now has `wrongAnswers` N, and "N" and "point N" are named.
- C4 fixed: the hook's wicket-keeper now stands at O, the vertex the board names (steady 2).
- C5 fixed: "zara bhi nahi"; the teach-back simpler says "'poore chakkar se ek quarter turn kam'".
- C3 left: the checker refuses a question in a step's simpler ("a statement, never a question").
- C2 left.

**Re-solved by hand:** c3 is 1 (half of a half turn); the teach-back is barabar (Z is 4 − 1 = 3, W is 3).

**Checks.**
- All seven modes are 0; plain and `--d36` show only the 8 M1 rows. `--all` is 0.
- Tests: 58 of 58 pass.
- Walk gate: only steering 16, orderStays and partOnce (M4); 12 pending.

**Changed fields by card id:**
- s1 hook slot1
- s1 c1: wrongAnswers (new)
- s3 e3: wrongIfMis (list), wrongAnswers removed
- s3 c2: wrongIfMis (list), wrongAnswers[0].why
- s3 c3: prompt, reask, hindi, why
- s3 rem1: simpler
- teachback: board, viewCaption, hindi, simpler, wrongAnswers (new)

# Third pass (third-c6-ch02-t02, e1202dad: 1 A, 1 B)

The walk is in `/tmp/claude-0/s/046805458998/scratchpad/S6/fixer-c6-ch02-t02/walk4/`. The drives are in `.../fixer-c6-ch02-t02/drv3/`, built from the reader's `drives.json`/`drives2.json` entries s1c1-N, s3c3-2, s3c3-3, tb-W and tb-Z. The source is in `edit.py`, in the "fixer pass 3" block.

| finding | done |
|---|---|
| A1 W's reason told the key | **Fixed.** The reason now reads "Z ko quarter turn mein gin kar dekho: poora chakkar 4 quarter turn ka hai, aur Z usse ek quarter turn kam khula hai." It hears her undercount of Z and leaves the comparison to her. The re-ask comes next (drive tb-W). |
| B1 "2" at c3 got the longer-arms help | **Fixed.** I added `wrongAnswers` "2" (accepts do, 2 quarter turn, do quarter turn) with the reason "2 quarter turn toh poora aadha chakkar hai; S aadhe chakkar ka bhi aadha khula hai, toh usse kam." It is graded as wrongNamed 1 and said first (drive s3c3-2). "3" still goes to rem0 (drive s3c3-3, then back to c3, then 1). |

**C findings.**
- C1 fixed: the hook reads "Wicket-keeper jahan khada hai, wahan se…", with no point named over the blank board (steady 2).
- C2 fixed: N's reason is now "…vertex woh point hai jahan se dono arms shuru hoti hain" (drive s1c1-N, followed by the middle-letter simpler).
- C4 fixed: Z's reason now ends "…quarter turn mein gin kar W se tulna karo".
- C3 is the walk's: a picture request at the teach-back draws the same circle beside itself. This is listed for the walk order.

**Re-solved by hand:** c3 is 1 (half of a half turn) and the teach-back is barabar. Neither key changed.

**Checks.**
- All seven modes are 0; plain and `--d36` show only the 8 M1 rows. `--all` is 0.
- Walk gate: only steering 16, orderStays and partOnce (M4); 12 pending.
- Tests: 57 of 58. The failure is `r8-learning-d32-lists` "hold the same nine topics", which now finds c6-maths-ch07-t05 in the lists. That comes from the check.mjs list edit and not from this script, and I did not edit the test.

**Changed fields by card id:**
- s1 hook slot1
- s1 c1: wrongAnswers[0].why
- s3 c3: wrongAnswers (new, "2")
- teachback: wrongAnswers[0].why, wrongAnswers[1].why
