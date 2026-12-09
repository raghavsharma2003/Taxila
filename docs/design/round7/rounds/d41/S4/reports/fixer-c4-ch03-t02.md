# Fixer report: c4-maths-ch03-t02 (round d41, S4, first pass)

This pass works from the reader's report `reports/reader-c4-ch03-t02.md` (at 16fc8d43b). My walk is in
`/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch03-t02/w1/`. Row numbers are the walk's.

| # | Fixed or left | What changed (old → new), and where it is now heard |
|---|---|---|
| A1 | fixed | s2 `remediation[1].say` "1, 3, 7, 13 ke kadam ek-ek karke dekho: 2, phir 4, phir 6…" → "Sirf pehla kadam dekh kar agla number mat bolo. Aage ka har kadam bhi naapo: kadam badal sakta hai, ya number dugna ho sakta hai." It no longer names a list of its own. Its `simpler` had become the same as the new say, so it is now "Board ke saare kadam ek-ek karke dekho; agar woh barabar nahi, toh pehle kadam jitna jodna niyam nahi hai." Heard: steady (after e3's "12", over 1, 3, 6, 10), stuck (after e2's "18", over 2, 4, 8, 16), offtopic, steering. |
| A2 | fixed | s2 `remediation[0].say`: cut ", utna hi kam jitna har kadam pe hua". It now ends "Agla number aakhri number se bhi chhota hoga." This is true for −7 and for halving. Its `simpler` was reworded so it is not the same sentence: "Pattern neeche ja raha hai; jo number agla aayega, woh pichhle se upar nahi ho sakta." Heard: offtopic and steering, after "31". |
| B1 | fixed | The s1 e2 card is now posed on its own `number-line-scale@1` (0 to 20, marks 7, 12, 18). Its answer board marks 7, 12, 17. Its why is "7 se 12 ki tarah, har baar 5 jodne par 12 + 5 = 17 aata hai", heard over the 17 in all four walks. The reader's hop board with a ringed 17 is refused by the checker: a hop answer board must draw the same figure as the posing board. |
| B2 | fixed | The s3 c1, c2 and `remediation[0].then` boards were a scale with one mark each. They are now a two-cell `compare@1`: "Friday 8 / Theek neeche ?", "Ek hafta pehle ? / Sunday 14", "Thursday 20 / Theek neeche ?". There is no "next along the line" any more. Their answer boards were dropped: a compare answer board must draw the same figure. `table@1` is outside the checker's range. Captions were rewritten to match. |
| B3 | fixed (in words; board kept) | `compare@1` and `table@1` cannot draw squares (board check W15), and `area-grid@1` writes a perimeter sum. So the board stays the 1×3 grid and the sentences stop claiming what it does not show. The point is now "Board par 3 jude squares hain. Inhe teeliyon se banao, toh pehle square mein 4 teeli…". The card is "Ek line mein 5 jude squares…". The help "gin lo" was replaced with "3 squares ki 10 teeliyon se aage chalo…". Heard: steady s3 opening. |
| B4 | fixed | s2 c2 `viewCaption` "har level ke coins" → "pichhle teen level ke coins". |
| B5 | fixed | s3 `remediation[0].say` gains ", aur theek upar wali 7 din pehle". Heard: steady, after c2's "13". |
| B6 | fixed | The s3 worked `why` is now "37 tareekh is mahine mein nahi aati". It is said in the close: steady "Bilkul sahi. 37 tareekh is mahine mein nahi aati. Toh poora jawab…". |

**C fixed:**
- the s3 worked caption;
- s1 c2's why now reads "pehla, doosra aur chautha kadam 6 ke hain, jaise 23 se 29; …" (29 is kept because the answer board draws it);
- the roti `pointAlt` now has three cuts;
- the teach-back `reask` was reworded.

**C left:** the s3 cricket hook, and s1 c2's paired board labels.

**Main's addition (M2): each worked example's first step is now asked.** Each asked step has a prompt, hindi, reask, key, accept and right; the help does not state the key.
- s1 asks "Is pattern mein har kadam pe kitna judta hai?" (key 5).
- s2 asks "Har number pichhle number ka kitna hissa hai?" (key aadha).
- s3 asks "Ek Tuesday se agla Tuesday kitne din baad aata hai?" (key 7). Its `right` carries 2, 9, 16, 23.

Each step's told line is said on a miss. In the walk, the right answer, the miss and the own step that follows are all heard. `afterKeyReturn` and `tiredBye` are back.

**Keys re-solved:**
- the asked steps: 12 − 7 = 5; 48 is half of 96; one Tuesday to the next is 7 days;
- s1 e2: 17;
- s3 e1: 4 + 3 × 4 = 16;
- c1 15, c2 7, then-card 27 (the cards' words are unchanged).

The session's blind solve should also cover the three asked steps.

**Checks:**
- The checker exits 0 in plain, `--standard` and `--d36`, and `--all` exits 0.
- `dry.sh`: matrix rc 0. The only gated hits are steering 16 (`noPictureThenBoard`, `pictureDrawn`), which are the walk's and left alone. Pending: 13.
- The four tests of the brief: 58 pass, 0 fail.

**Rows a second reader should hear first:**
1. s2's remediation[1] over both routing boards (stuck after "18", steady after "12").
2. The three asked worked steps and the turns after them.
3. The s3 calendar cards over their new boards, with remediation[0] heard after c2's "13".
4. The s3 opening over the grid.
5. The s3 worked close.

## Second pass (after `reports/reread-c4-ch03-t02.md`)

Script at 925269a35. Walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch03-t02/w2/`. Rows are named by child; numbers are approximate.

| # | Fixed or left | What changed (old → new), and where it is now heard |
|---|---|---|
| A1 | fixed (R7) | The s1 worked example moves from 7, 12, 17, 22 (+5) to **9, 13, 17, 21 (+4)**. The step key 5 → **4**, own step 27 → **25**. Every changed field follows the new numbers: problem, problemAlt, givens, find, simpler, step do/result/why/told/simpler/reask/accept/right, own step prompt/reask/hindi/simpler/why/whyAlt/accept, answer, why. The board was a `number-line-hop@1` that wrote "+5" and the sum; it is now `compare@1` "Pattern 9, 13, 17, 21 \| Agla number ?". The answer board is "9, 13, 17, 21, 25 \| Har baar: 4 juda". The verdict before is about 2, 7, 12, 17 and +5, and 4 is neither said nor drawn before the question. Heard: steady "chaar judta hai" → "Haan, 4: teeno kadam 4 ke hain…"; stuck and steering "5" → the told step for 9, 13, 17, 21; offtopic help "13 mein se 9 ghatao…". |
| A2, B1 | fixed (another first step) | The s3 step is now "2 tareekh ke baad agla Tuesday kis tareekh ko aayega?" (key **9**; wrongIfMis 3, the +1 misconception). The board no longer lists the Tuesdays: "Tuesday: 2 tareekh \| Mahine mein: 31 din". The help leads to the date, not a count: "Agla Tuesday poore ek hafte baad aata hai, agle din nahi; 2 tareekh se ek hafta aage chalo." The reask asks for a date. Right: "Haan, 9 tareekh; aise hi 7-7 jodkar Tuesday hain 2, 9, 16, 23." Heard: steady, "9th" → right → own step. |
| B2 | fixed | The s3 close why "37 tareekh is mahine mein nahi aati" → "30 + 7 = 37 hota, aur 37 tareekh is mahine mein nahi aati". Heard: steady, "Bilkul sahi. 30 + 7 = 37 hota, aur 37 tareekh…". |
| B3 | fixed | s2 `remediation[1].simpler` → "Board par nishaanon ke beech ki doori badal rahi hai; jab kadam badle, toh pehle kadam jitna jodna niyam nahi hai." This is true of the 10, 13, 17 marks (gaps 3, 4). A version that named the numbers is refused (numbers outside its givens). Not reached in the four walks: it is the third help rung. |

**C fixed:** the teach-back reask drops "81 se".
**C left:**
- The calendar answer boards: `compare@1` has no mark that writes a value, and the figure must stay the same.
- s1 e2's scale shows three marks, the template's limit.

**Keys re-solved:** 13 − 9 = 4; 21 + 4 = 25; 2 + 7 = 9; 23 + 7 = 30 (30 + 7 = 37 > 31). Everything else is unchanged. The session's blind solve should take the s1 and s3 worked examples again.

**Checks:**
- **Checker:** 0 in plain, `--standard` and `--d36`, under SK's merged rules (c0fc703a6); `--all` 0.
- **`dry.sh`:** matrix rc 0. The only gated hits are steering 16. Pending: 13.
- **The four tests of the brief:** 58 pass, 0 fail.

### Gated rows that are the walk's (M4)
- **steering 16 `noPictureThenBoard`:** "a page change to number-line-hop@1 at char 78 on a no-picture turn".
- **steering 16 `pictureDrawn`:** "the picture drew compare@1, the plan named number-line-scale@1".

After e1's picture, "ek aur picture dikhao" gets the noPicture form, and the walk goes on to e2's point with e2's board up at the point. No script cure: the author's walk w1 without e1's picture moved the fault to row 14.

**Rows a second reader should hear first:**
1. The s1 worked turn after e2's "17" (new numbers).
2. The s3 worked turn after e2's "19", and its close.

## Third pass (after `reports/third-c4-ch03-t02.md`)

Script at b40fb662b. Matrix walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch03-t02/w3/`. The third reader's drives (`drive.json`, `drive2.json`) were re-run on it: `.../f-c4-ch03-t02/d/`.

| # | Fixed or left | What changed (old → new), and where it is now heard |
|---|---|---|
| A1 | fixed | s3 `problemAlt` "…Socho, mahine ka aakhri Tuesday kab aayega." → "Board par pehla Tuesday, 2 tareekh, aur mahine ke 31 din likhe hain; Wednesday, Thursday se hote hue agla Tuesday dhoondhna hai." It now leads to the 9th. Heard: drive `s3-pn-pic` ("pata nahi", then "drawing karke samjhao") → "9" → right → own step. |
| B1 | fixed (R7) | s1 worked 9, 13, 17, 21 (+4) → **6, 14, 22, 30 (+8)**. No s1 card has a step of 8 or shares a run with this (s1's steps are 3, 4, 5, 6, 7). Step key 4 → **8**, own step 25 → **38**. Every number field was re-solved: problem, help, givens, find, step do/result/why/told/simpler/reask/accept/right, own step prompt/reask/hindi/simpler/why/whyAlt/accept/answerBoard, answer, why. 8 is not said in the turn: the verdict before speaks of 5 and 17. The held board is "6, 14, 22, 30 \| Agla number ?". Heard: steady, drive `s1-five` (told step after "samajh nahi aaya"), drive `s1-pn-pic`. |
| B2 | fixed | s1 `problemAlt` now points at the steps: "Board par pattern 6, 14, 22, 30 likha hai; dekhna hai ki har do numbers ke beech kitna badha." Heard: drive `s1-pn-pic` → "8" → right. |

**C fixed:**
- The s1 close no longer says the number twice. It is now "agla number 38 hai, kyunki 30 mein bhi wahi 8 judta hai", which also drops the "har kadam N ka hai" frame that c1's reason uses.
- The s3 step `simpler` drops "agle din nahi".

**C left:** the asked step's `wrongIfMis` "3" is not read by the walk (an asked step's miss is told). This is for the walk order.

**Keys re-solved:** 14 − 6 = 22 − 14 = 30 − 22 = 8; 30 + 8 = 38; 2 + 7 = 9. Everything else is unchanged. The blind solve should take the s1 worked example again.

**Checks:**
- **Checker:** 0 in plain, `--standard` and `--d36`, with the merged d41 rules; `--all` 0.
- **`dry.sh`:** matrix rc 0. The only gated hits are steering 16 (`noPictureThenBoard`, `pictureDrawn`), the walk's under M4. Pending: 13.
- **The four tests of the brief:** 58 pass, 0 fail.

**Rows a second reader should hear first:**
1. steady s1 worked turn → c1.
2. Drives `s1-pn-pic` and `s3-pn-pic`.

## Fourth pass (M9)

Script at the commit below. Walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch03-t02/w5/`.

**Error lines per mode (each run with `--standard`), before → after:**
- plain 0 → 0; `--standard` 0 → 0; `--d36` 0 → 0;
- `--d32` 34 → **1** (the listed picture row below);
- `--d33` 0 → 0;
- `--d34` 6 → **0**;
- `--d35` 10 → **0**.

`--all` exits 0.

| Kind | Rows | What was done |
|---|---|---|
| 020 r1: hindi forms overlapping the card | 14 cards (s1 rem then, c1, c2, own step; s2 c1, c2, own step; s3 e2, rem then, c1, c2, c3, step, own step) | Rewritten in other words with the same numbers and slots, e.g. "Agle hafte ka Shukravaar kaunsi tareekh ko aayega?". |
| 020 r6 / 052 A5: s3 e2 turn 64 > 62, 73 > 70 | s3 e2 | The point drops "Ek Monday se agla Monday" (46 → 41 words). The card's givens are kept. |
| 020 r7: cards with no second view | 18 | A `pictureBoard` of another example by the same method (S4-R6). The captions name no number and say "Ek aur … dekho". None of the drawn numbers or steps is the card's key, and none sits in the card's asked place. |
| 022 r1: steps over a "?" board | s1 and s2 asked steps | Each step gets a `resultBoard`: "Pattern \| Har kadam: 8", "Pattern \| Har baar: aadha". |
| 022 r1: calendar cards over "?" boards | s3 c1, c2, rem then | The posing boards no longer draw "?": "Friday 8 tareekh \| Theek neeche: agla Friday" (and the same for Sunday and Thursday). Reasons now say "theek neeche agle hafte ka Friday hai, 15 tareekh". |
| 023 r1: numbers said over boards that do not draw them | s1, s3 told/right; three worked answers | s3 gets a resultBoard drawing 2, 9, 16, 23, "hafta: 7", "mahina: 31". Each own step gets its own `number-line-scale@1` board (Learning 024 rule 1), and its answer board marks the key on the same scale (38; 6; 30 with 31). Own-step whys and closes say only drawn numbers, and the s3 close ties to her 30: "30 ke baad agla Tuesday mahine ke 31 din se aage padta". s3's answer is now "aakhri Tuesday 30 tareekh ko hai". |

**Listed (M8a), not drawn: s2 `workedExample.steps[0].ask`.** Every honest picture of the method (a halving pattern, or "48 + 48 = 96") draws the halving relation, which is the step's key "aadha". A reader would solve the step from the picture.

**Heard:**
- All four children's worked turns (right, miss, help, Hindi request, picture request).
- The calendar closes, the s3 e2 turn and the picture at s1 rem then.

**Keys:** unchanged; boards and wordings only. The session's blind solve should take the changed cards and steps.

**Checks:**
- **`dry.sh`:** matrix rc 0. The only gated hits are steering 16 (`noPictureThenBoard`, `pictureDrawn`), the walk's under M4. Pending: 13.
- **The four tests of the brief:** 58 pass, 0 fail.

### Questions for main
1. **A compare answer board that fills the posing board's "?" is refused** by director10 cause #2 (same figure, `figureOf` compares items). Tested on s3 c1: posing "Theek neeche ?", answer "Theek neeche 15 tareekh". Learning 022/023's messages suggest exactly that board.
   - I took the calendar cards off "?" (a named cell instead), and moved own steps to scales, where marks are free.
   - **What I would do:** let `figureOf` treat a "?" item filled by the answer board as the same figure. Then the calendar cards could draw 15, 7 and 27.
2. **s2's asked step picture** (M8a line above).

## Fifth pass (after `reports/fifth-c4-ch03-t02.md`)

**Checker:** all seven modes exit 0 (plain, `--standard`, `--d36`, `--d32`, `--d33`, `--d34`, `--d35`, each with `--standard`). `--d32` was 1 before. No picture row is listed now. `--all` exits 0.

**Walk:** `.../f-c4-ch03-t02/w6/`, matrix rc 0. The only gated hits are steering 16 (M4). Pending: 13.

**Drives:** the reader's `drive-pic.json` and `drive-hi.json` were re-run in `.../f-c4-ch03-t02/d5pic/` and `d5hi/`, plus `d5h0/` for the s1 step Hindi form.

| # | Fixed | Old → new; where heard |
|---|---|---|
| A1 | yes | s3 own step picture "Friday 1, 8, 15, 22, 29" → "Sunday 3, 17, 31 \| Har baar 14 din". Copying the drawn relation gives 37. No later key is drawn. Heard: `card14`. |
| B1 | yes, all 11 (order 2: another example whose copying gets it wrong) | Calendar: two weeks (+14) instead of one. s3 step "Saturday 4 → do hafte baad 18" (copies to 16); c1 "Monday 3 → do khaane neeche 17" (22); c2 "Wednesday 25 → do hafte pehle 11" (0); rem then "Tuesday 5 → 19" (34); own step as A1. "Dugna" → "teen guna": s2 c2 "2, 6, 18" (96); s3 rem then "2, 6, 18, 54" (120). "Each step one bigger" → "each step 2 bigger": s2 c3 "1, 3, 7, 13" (30); s2 rem then "2, 4, 8, 14" (23). s2 own step "aadha" → "chautha hissa": "32, 8, 2" (3). s1 rem then: a pattern whose rule holds, "31, 35, 39, 43 \| +4" (copies to Yes; key No). Order 1 (the card's own numbers) was not used: on every one of these cards, drawing its own numbers draws the step that gives the key. Heard: `step2`, `card15`, `card16`, `r-s3a-pic`, `card10`, `r-s3b-pic`, `card11`, `r-s2b-pic`, `card08`, `r-s1-pic`. |
| B2 | yes, all 18 | Every caption names its example: "Ek aur misaal: …". Pictures whose numbers were a later key were renumbered: s1 c2 → 1, 5, 10, 14; s1 step and own step → 31, 34, 37, 40; s2 rem0 then → 91, 87, 83, 79; s2 c1 → 73, 68, 63, 58. |
| B3 | yes, drawn; the M8a line withdrawn | s2 step picture: "48, 12, 3 \| Har baar: chautha hissa". Copying gives "chautha", which is wrong. Heard: `step1`. |
| B4 | yes | s1 c2 Hindi: "4, 10, 16, 23, 29 likhe hain. Ginti badhne ka kaunsa kadam doosron se mel nahi khata: pehla, doosra, teesra, chautha, ya ek bhi nahi?". The accept list adds "teesri jagah", "16 aur 23 ke beech", "16 se 23 wala", "16 se 23 tak". Heard: `hi-c2-jagah` ("teesri jagah" taken). |

**C fixed:**
- s2 c3's picture no longer draws 16.
- The s1 c1 Hindi form says "pattern" (not "kataar"); so does the s1 step's.
- The s2 c1 Hindi form keeps "ulti ginti".
- The s3 e2 Hindi form says "neeche".

**C left:** s3 c3's picture "5, 10, 15 \| +5, +5" leans to Yes, which is the wrong answer (key No). Condition 1 holds.

**M12:** the calendar cards stay off "?".

**Keys:** unchanged. The blind solve should hold the 18 pictures to condition 1.

**Tests:** the four tests of the brief: 58 pass, 0 fail.

## Sixth pass (after `reports/sixth-c4-ch03-t02.md`)

**Checks:**
- **Seven modes:** six exit 0. `--d32` gives 2, the two M8a rows below. `--all` exits 0.
- **Walk** (`.../f-c4-ch03-t02/w7/`): rc 0. The only gated rows are steering 16 (M4). 13 pending.
- **Drives:** the sixth reader's `drive-opt`, `drive-k` and `drive-pic` were re-run, together with four new drives (Hindi, then an option) in `.../f-c4-ch03-t02/d6/`.
- **The four tests:** 58 pass, 0 fail.

| # | Fixed | Old → new; where heard |
|---|---|---|
| A1 | yes | The calendar remediation's picture "Tuesday 5 → 19" → "Sunday 4 → do khaane neeche 18". It no longer draws 19, and copying it gives 34. Heard in the picture drive. |
| A2 | yes | s3 own-step picture → "Sunday 4, 18 \| Beech mein: 14 din". Its caption is now "…dono ke Beech mein 14 din, yaani do hafte." (no "agla"). Heard in `card14`. |
| B1 | listed (M8a, S4-R8) | Pictures removed from two yes/no cards (one line each below). |
| B2 | yes | s1 c1 names B with "B mein 9 se 14 tak 5 juda, par 14 se 20 tak 6; uske kadam barabar nahi." For s1 c2, Learning 023 rule 2 allows three named wrong answers, `wrongIfMis` included, so the card now offers "doosra, teesra, chautha, ya koi nahi". Doosra and chautha are named, each with a reason. `wrongIfMis` is "koi nahi" / "ek bhi nahi" / "koi bhi nahi", which go to the remediation. The board, Hindi form and accept list were updated to match. Heard on `o3B`, `o4b`, `o4d`, `o4n`, `ekbhi`, `ekbhi0`, and after Hindi on `h3B`, `h4b`, `h4d`, `k-c2`. Each wrong pick hears a verdict and its reason; the right pick is taken. |
| B3 | yes, as far as S4-R8 makes it a fault, and the far-off ones at no cost | These pictures no longer draw any key of the lesson: s1 c1 → 21, 26, 31, 36; s2 step → 144, 36, 9 (also the C: no card numbers); s2 own step → 160, 40, 10; s2 c2 → 4, 12, 36; s2 c3 → 31, 33, 37, 43; s2 rem then 2 → 21, 23, 27, 33; s3 rem then 2 → 4, 12, 36, 108; s3 c1 → Monday 10 → 24. Each still copies to a wrong answer. |

**M8a lines:**
- **s3 c3** ("6, 12, 24: is the rule 'har baar 6 jodo'?"): any other example either keeps a constant step, which leans to "haan", or doubles, which copies to the key "nahi".
- **s1 `remediation[0].then`** ("33, 39, 45, 52: is the rule 'har baar 6 jodo'?"): the same holds. A constant-step picture leans to "haan"; a picture with one odd step copies to "nahi".

**C fixed:** "tak aayi" → "tak pahunchi" in two Hindi forms; s1 c2's Hindi form names "Pattern".

**C left:** the s1 step's Hindi form says no numbers, because its card's prompt names none (the numbers must match the prompt). The problem said in the same turn carries them.

**For the walk order:**
- "pehla" (no longer offered) is read as no evidence and gets a bare reask (`o4a`).
- After a Hindi form, a wrong option's turn ends "Ab tum batao" with the question unsaid (`h3B`, `h4b`, `h4d`; R4).

## Seventh pass (after `reports/seventh-c4-ch03-t02.md`)

**Checks:**
- **Seven modes:** six exit 0. `--d32` gives 2, the two M8a rows. `--all` exits 0.
- **Walk** (`.../f-c4-ch03-t02/w8/`): rc 0. The only gated rows are steering 16 (M4). 13 pending.
- **The four tests:** 58 pass, 0 fail.

| # | Fixed | What |
|---|---|---|
| B1 | yes | s1 c2's board and answer board draw the three options alike: "doosra", "teesra", "chautha", one per box. |
| B2 | yes | The s3 pictures have dates of their own, and no pair repeats: step "Saturday 6 → do hafte baad 20"; own step "Sunday 11, 25 \| Beech mein 14 din"; calendar remediation "Monday 3 → do khaane neeche 17" (the same weekday run as c1's Monday 10 → 24); c1 "Monday 10 → 24"; c2 "Wednesday 25 → 11". Each caption says what its own picture draws. |
| B3 | yes | Below. |

**B3, worked as a list:**
- **s1 c1, right (accepted):** A, "A mein", "sirf A mein", "A wale mein", "A pattern", "A hai", "A wala pattern", "pattern A mein", "A mein judta hai", "haan A", and the old forms.
- **s1 c1, wrong:** B (named) with "B mein", "sirf B mein", "B hai"; and `wrongIfMis` Dono / donon / "donon mein" / "dono mein" / both / "A aur B" / "A aur B dono" / "dono hi", which go to the remediation.
- **s1 c1 Hindi form:** now invites "A, B, ya donon". Its "A ke number…" no longer reads out "A hai" or "A mein".
- **s1 c2, right:** adds "teesra kadam mel nahi khata", "teesra alag hai", "teesra kadam alag hai", "teesra hai", "teesre wala", "teesra wala kadam", "16 se 23 wala kadam", "teesra kadam hai".
- **s1 c2, wrong:** doosra and chautha (named) add "… wala", "… hai", "… alag hai". `wrongIfMis` adds "koi kadam nahi", "sab barabar hain", "koi alag nahi".
- **The two yes/no cards, right (key No):** nahi / no / "nahi hai", "(nahi,) theek nahi hai", "(nahi,) sahi nahi hai", galat / "galat hai" / "nahi, galat hai", "nahi chalta", "(nahi,) yeh niyam nahi hai".
- **The two yes/no cards, wrong (`wrongIfMis`):** Yes / haan / "haan hai" / "haan, sahi hai" / "sahi hai" / "theek hai" / "haan, theek hai" / "haan ji".

No wrong form holds every content word of a right one. Each card still has three named wrong answers or fewer.

**Drive:** `.../f-c4-ch03-t02/d7/`, 242 runs (each of the four cards, every form, plain and after its Hindi form). Every right form is taken (correct). Every wrong form hears a verdict: the named ones with their reason, `wrongIfMis` with the remediation or, at a then-card, its help. **No form fails.**

**C fixed:**
- s1 c2's picture → "1, 6, 10, 14 \| +5, +4, +4". Its odd step is the first, which the card does not offer.
- The B reason → "B ke kadam 4, phir 5, phir 6 hain; ek jaise nahi.".
- The chautha reason → "Aakhri kadam bhi 6 ka hai, pehle do kadam jaisa.". Neither repeats the next confirmation's clause.

**C left:** far-off keys drawn in another relation (26, 9, 27, "+6"), per S4-R8.

**For the walk order:**
- After Hindi, a wrong pick ends "Ab tum batao" with the question unsaid (R4).
- The "lautte hain" after a then-card (the walk's).

## Eighth pass (after `reports/eighth-c4-ch03-t02.md`; S4-R9 confirmed as M16)

**Checks:**
- **Seven modes:** six exit 0. `--d32` gives 2, the two M8a rows. `--all` exits 0.
- **Walk** (`.../f-c4-ch03-t02/w9/`): rc 0. The only gated rows are steering 16 (M4). 13 pending.
- **The four tests:** 58 pass, 0 fail.
- **Drives:** the reader's 960 drives were re-run in `.../f-c4-ch03-t02/d8all/` and `d8steps/`. 912 behave. Every form inside S4-R9 (a) and (b) is taken. The 24 forms that still fail, each plain and after Hindi, are below.

| # | Fixed | What |
|---|---|---|
| B1 | yes | Invited forms are taken:<br>- s1 c2: "teesra mel nahi khata", "teesra kadam doosron se mel nahi khata".<br>- The two yes/no cards: "nahi, hamesha nahi", "nahi, hamesha 6 nahi juda / judta / judta raha", "nahi, har baar 6 nahi judta", "(nahi,) aisa nahi hai", "nahi, 6 nahi", "(yeh) galat niyam hai", "sach nahi hai", and each card's own reason after "nahi".<br>- s1 step: "har baar 8 badhti/badhta hai", "6 se 14 tak 8".<br>- s2 step: "har number (pichhle ka) aadha hai". |
| B2 | yes | Bare corrections are taken:<br>- s1 e2: "18 ki jagah 17", "18 nahi, 17", "nahi, 17 (aayega)", "17 hai/hoga".<br>- s1 e1: "doosra 19 hoga", "pehle 16 phir 19".<br>- s1 c1: "A mein hi", "B nahi, A", "A, B nahi".<br>- "N ka dugna/aadha M" and "M hai" at s2 e2, s2 c2, s2 own step and s3's then-card. |
| B3 | yes | The c2 picture "Wednesday 25 → 11" repeated the own step's dates. It is now "Wednesday 26 → teen hafte pehle 5", dates no other picture or card gives another weekday. Copying it gives a wrong answer (14 − 21). |
| A1 | not chased (M16) | Listed below. |

**M16 cautions:** no form added is one a wrong answer could also be said with. No bare given is accepted; a given only appears beside the key ("18 nahi, 17"). Bare "haan" stays a wrong form on the yes/no cards. No card asks two questions.

### Replies the grader marks wrong
| Card | Reply | Read |
|---|---|---|
| s2 e2 | dugna karke 32 | incorrect |
| s2 e3 | 5 jodke 15 | incorrect |
| s2 c3 | 7 jodke 29 | incorrect |
| s2 own step | aadha karke 6 | incorrect |
| s2 step | do se bhaag | incorrect |
| s2 then-card 2 | 5 jodke 22 | incorrect |
| s3 then-card 2 | dugna karke 80 | incorrect |
| teach-back | 54 mein se 9 ghatao toh 45 | incorrect |
| s1 c1 / c2 | "A, kyunki har baar 4 judta hai"; "teesra, kyunki usme 7 juda" | no_evidence (model) |
| s1 e2, s1 own, s2 e1, s2 e3, s2 c1, s2 then-card 1, teach-back | "12 mein 5 jodo toh 17", "30 mein 8 jodke 38", "24 mein se 7 ghatao toh 17", "24 se 7 kam, 17", "7 kam karke 17", "10 mein 5 jodo toh 15", "32 se 6 kam 26", "6 kam karke 26", "49 se 7 kam 42", "7 kam karke 42", "9 kam karke 45", "45 aayega, har baar 9 ghatta hai" | no_evidence (model) |

**For the walk order:**
- "pehla" at s1 c2 is not offered, and is read as no evidence.
- At the s2 asked step, "aadha nahi, dugna" holds the key word, so it cannot be named under M16. An asked step's miss is told; the walk does not read the form.
- The M13 predicates (skillRemediation, whyAltNoMiss) and the "lautte hain" after Hindi, as the reader lists them.

## Closing pass (M17)

**Removed (A1):** "B nahi, A" and "A, B nahi" from s1 c1's accept. "B, A nahi" (wrong) is no longer read correct: it goes to the model, with no false credit. The two removed forms are now the grader's (table below).

**Added, named wrong (B1):**
- s1 c1 B: "B mein hi", "haan B", "B mein har baar 4 judta hai".
- s1 c2 chautha: "chautha kadam alag hai", "chautha (kadam) mel nahi khata".
- s1 c2 doosra: "doosra kadam alag hai", "doosra (kadam) mel nahi khata".
- Both yes/no cards: "haan, aisa hi hai".

Each named form is a spelling of an existing named answer, so the cap holds. None holds every content word of a right form.

**Not named (unsafe):**
- "B, A nahi" and "A nahi, B" use the same words as the right replies "A, B nahi" and "B nahi, A".
- "teesra nahi, chautha" and "17 nahi, 18" hold the right forms "teesra" and "17".

Each gets a bare reask: no verdict, but no false credit (S4-R10).

**Accept forms added over passes 7 to 9:** 101 (none removed before this pass; 2 removed now).

**G4 wall (M18):** run on a scratch copy with c4-maths-ch03-t02 added to `STAGED`, and its count assert set to 4 (scratch only). 24/24 pass: 286 cards, 5914 right forms (5906 correct, 4 to the model), 10628 wrong forms, none read correct.

**Drives:** the ninth reader's drives on s1 c1, s1 c2, the then-card and s3 c3, plus the nine frames, each plain and after Hindi: 314 runs, 172 right and 142 wrong. Every right form inside M16 is taken, and every named frame hears a verdict. The exceptions: "pehla" (not offered); "B, A nahi", "A nahi, B" and "teesra nahi, chautha" (unsafe, above); "A, kyunki…" and "teesra, kyunki…" (grader).

**The ninth read's sample (M17):** 361 right forms, 0 missed. 1 G4 breach ("B, A nahi" read correct), cured here.

**Checks:**
- **Seven modes:** six exit 0; `--d32` gives only the two M8a rows.
- **`--all`:** 0.
- **`dry.sh`:** only steering 16 (M4).
- **The four tests:** 58 pass.

### Replies the grader marks wrong (added this pass)
| Card | Reply | Read |
|---|---|---|
| s1 c1 | B nahi, A | no_evidence (model) |
| s1 c1 | A, B nahi | no_evidence (model) |
