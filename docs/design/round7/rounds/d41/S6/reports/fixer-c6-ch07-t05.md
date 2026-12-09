# Fixer report: c6-maths-ch07-t05 (round d41, S6), on the cold read at c5c93a9b

Every A and B is fixed and none is left. Each caption was checked against `altCall` (`server/stagecraft/board-first.js`).
The final walk is `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/fix-walk4/`.

| # | fix (old → new, Hindi; English matches) | heard at |
|---|---|---|
| A1 | s1 worked caption "do number line par" → "ek number line par: … nishaan 2/11 aur 5/11 par" | stuck 18 |
| A2 | s1 e2, s2 e2, s2 own step "ek patti" → "do pattiyan … ek mein 7 hisse / 2/6 / 2/12 rangeen, doosri mein …". s1 e2 says "7 hisse" because 7/10 is s2 rem0's key | picture rows |
| A3 | s2 c3 captions → "likha hua jawab 2/7 ek patti par: 7 barabar hisse, aur 2 rangeen" (the view draws only 2/7) | picture rows |
| B1 | s3 rem0 caption → "0 se 1 ki ek line: 4 barabar gap, nishaan 1/4 aur 4/4 par" (M3) | unreached |
| B2 | s2 e3 has its own board, compare "3/5 − 1/4 \| Pahade: 5 aur 4: 20". s3 e1's board is "Poore 3, 2 \| Hisse 1/6, 4/6". The answer boards equal these posed boards. The captions name the strips the view draws. s3 e1's `pictureBoard` was dropped because it repeated the view | steady 34/38, 66/68: the close sits on the card's own page |
| B3 | s2 e1 `hindi` "Upar wali line … neeche wali line" → "Line ke upar 3/4 ka nishaan dekho; uske theek neeche aathve ka kaunsa nishaan hai?" The caption "dono lines" (C) → "line ke upar aur neeche ke nishaan do pattiyan …" | offtopic 36 |
| B4 | "table dekho" → "pahade socho". "Table" is now "pahade" in all 10 lines, and the LCM is "pehla common number" (C) | steady 34 |
| B5 | "Jug ke paanchve hisse" → "Ek litre ke paanchve hisse" | steady 8, steering 16 |
| B6 | Hook → "Cake ho ya patti, barabar hisson mein kaato toh har hissa ek size ka hota hai." | steady 2, stuck 4 |
| B7 | "2 6/4" dropped from s3 e2's accept list | — |
| B8 | "6 do baar jodne se 12 nahi banta" → "neeche 6 hi rehta hai, aur 6 aur 6 ko jodna galti hai" | — |
| B9 | s2 e2 `whyAlt` → "Line par 1/2 ka nishaan 3/6 par hai; 1/6 jodna wahan se ek gap aage jaana hai …". c3 → "2/7 mein neeche 3 aur 4 jod kar 7 bana; par tihai aur chauthai … baarah hisson mein bante hain" | stuck 66, steady 58 |
| B10 | s1 rem `sayAlt` → "Kuch aur milane se hisse chhote nahi hote: rang bharo ya doodh daalo …". `simpler` → "Hisse jodne par ginti badhti hai; hisse ka size aur neeche ka number wahi rehte hain." | steering 18, 22 |
| B11 | Each s3 why ends on the improper form: 35/6, 14/4, 32/7, 25/6, 8/3, 53/12, 21/8, 7/3, 15/4 | steady 82, 84 |
| B12 | `right` → "Haan, chhathe: do-tihai 4/6 bana, aur aadha 3/6." The next told step is "kul 7/6 km", so no reason is said twice | steady 78 (confirm says the conversions) |
| B13 | The close's why was dropped by `whyRepeated` (state.js) because it shared ≥60% of its words with the turn before. It now reads "dono raaston ke hisse milkar ek kilometre se zyada the, aur woh naya kilometre baaki poore mein juda". The answer is reworded so it does not share the why's words | steady 80: the close SAYS its reason |

**C findings:**
- **Fixed:** the s1 own-step caption ("nishaan 7/11 par"); the s3 rem0 say ("tab … banegi"); "milne ka number"; s2's close tail.
- **Left:** "bhaag" in the `hindi` lines (it keeps the overlap rule met); s3 e3's example, whose answer equals the number taken away.

**Re-solved cards (all agree):** s2 e3 = 7/20, s3 e1 = 5 5/6, s3 e2 = 3 2/4, s2 worked step = 12, s3 worked step = sixths, s3 own step = 4 1/6 km. Help wordings also changed on s1 rem then (4/5), s2 c1 (14/15) and c3 (7/12); their keys are unchanged.

**Checks:**
- `--standard` 0. Plain and `--d36`: only the 8 M1 `quick` rows. `--all` exits 0. SK's rules pass.
- Walk: both rc 0, every gated predicate 0. Pending rows are the author's set: pointNoFit 7, ownStepWorkedHelp 2, thenHelpOtherBoard 2. A `reasonTwiceAuthored` row that appeared mid-fix (steady 78) is cured.
- Brief's four tests: 58 pass, 0 fail.

**Commits:** see `git log --oneline`; the fixer commit's subject starts "d41 S6 fixer c6-ch07-t05:".

**Rows a second reader should hear first:** steady 34 and 38 (s2 e3's new board, "pahade"); steady 66 and 68 (s3 e1's board); steady 78 and 80 (the step confirm and the close's reason); steering 16–22; stuck 66; offtopic 36; every picture caption (A1–A3).

## Second pass (reread 7a21836c; M8, M9)

Walk `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/fix2-walk1/`: both rc 0, every gated predicate 0. Pending rows unchanged: pointNoFit 7, ownStepWorkedHelp 2, thenHelpOtherBoard 2.

| # | fix | heard at |
|---|---|---|
| B1 | The improper-form tail is gone from s3 e1, e2, e3, the own step, c2, c3, rem0 then and rem1 then. It stays once, at c1, as "…2 aur 2/3 kg bacha, jo 8/3 kg hai" (019 B is met by "X aur Y/Z" in each why) | steady 68–88 |
| B2 | s2 e2 `whyAlt` → "2/8 mein aathve hisse aaye, par is line ka har gap chhatha hissa hai; jodne se hisse aathve nahi bante, jod bhi chhathe hisson mein hi hota hai." (it hears her eighths and places no sum; the `simpler` keeps "1/2 ka nishaan … ek gap aage") | stuck 66, offtopic 58 |
| B3 | s2 c3 `whyAlt` → "…dono baarahve hisson se bante hain"; `simpler` → "1/3 ko baarahve hisson mein likho, phir 1/4 ko bhi; uske baad dono ke baarahve hisse jodo." (it goes on from twelfths, it does not hide them) | steady 58 |
| C | Hook → "Cake ho ya patti, barabar hisse kaato toh hisse gin kar bata sakte ho kitna gaya." c3 close → "…dono milkar 7/12, likha hua 2/7 nahi" (no "chhota" handle) | steady 2, 60 |

**M9, the four new modes (`--standard` with `--d32` … `--d35`), before → after: d32 5 → 0, d33 0 → 0, d34 13 → 0, d35 10 → 0.**
- **d34 rule 3** reads "a + b = c" as "b = c". Ten sums are now said in words ("3/6 aur 1/6 milkar 4/6", "12/20 mein se 5/20 gaye toh 7/20"): s2 e2, e3, c1, c2, rem0 then, rem1 then; s3 e2 point and why; s3 rem1 say; the teach-back.
- **d34 rule 4:** `whyAltAsHelp` removed from s1 e2, the s1 own step and the s3 own step (none has a wrongIfMis).
- **d32 rule 1:** new `hindi` for s1 c2, s2 worked step 0, s3 c2 and s3 c3. **d32 rule 7:** s3 worked step 1 has a `pictureBoard` of bars 2/3 and 1/2 (it shows thirds and halves, not sixths). No card needed a PICTURE_NONE entry (M8).
- **d35 rule 1:** `resultBoard`s were added: s1 step 0 bars [11/7 "7/11"]; s2 step 0 compare "4 ka pahada: 4, 8, 12 | 6 ka pahada: 6, 12"; s3 step 1 compare "2/3 = 4/6 | 1/2 = 3/6"; s3 step 2 compare "Poore 3 km | Hisse 7/6 km".
  - The s3 own step is posed on `wholes@1` bars of 6 and 6 (unshaded, unnamed; the caption names the circles of its view). Its answer board names them "1 km" and "kul 4 1/6 km".
  - The s2 own step's answer board marks 2/12 as well.
  - s1 step 0 `right` → "Haan, 7/11: dono baar gyarahve hisse hi rang gaye, toh unki ginti judi."
  - s2 step 0 `told` → "4 ka pahada aur 6 ka pahada, dono mein pehla common number 12 hai."
  - s3 own-step `why` → "hisson se saat chhathe mile: ek poora km aur 1/6; poora km baaki poore mein juda, toh kul 4 1/6 km."

**Changed fields, by card (for the blind re-solve):**
- s1 c1: why (no improper tail).
- s1 c2: hindi.
- s1 e2: whyAltAsHelp removed.
- s1 worked step 0: right, resultBoard.
- s1 own step: whyAltAsHelp removed.
- s2 e2: why, whyAlt.
- s2 e3: why.
- s2 c1, s2 c2: why.
- s2 c3: why, whyAlt, simpler.
- s2 rem0 then, s2 rem1 then: why.
- s2 worked step 0: told, hindi, resultBoard.
- s2 own step: why, answerBoard.
- s3 e1, s3 e3: why.
- s3 e2: point, why.
- s3 worked step 1: resultBoard, pictureBoard.
- s3 worked step 2: resultBoard.
- s3 own step: board, viewCaption, answerBoard (pictureBoard removed), why, whyAltAsHelp removed.
- s3 c1, s3 c2, s3 c3: why. s3 c2 and c3 also hindi.
- s3 rem0 then, s3 rem1 then: why. s3 rem1: say.
- Teach-back: why. s1 hook.

No key or accept list changed. I re-solved every one of these cards and all agree.

**Checks:**
- Plain 8 and `--d36` 8: only the M1 `quick` rows.
- `--standard` 0; `--standard --d32` 0; `--d33` 0; `--d34` 0; `--d35` 0; `--standard --d36` 0.
- `--all` exits 0. The four tests: 58 pass.

**Rows a third reader should hear first:**
- steady 40 and 78 (step confirms over their new result boards);
- steady 80 (the s3 close over the wholes answer board);
- steady 34, 38, 44, 52, 56 and 90 (sums now said in words);
- stuck 66 and offtopic 58 (B2);
- steady 58 and 60 (B3).

## Third pass (third reader 68f6c29f; S4)

Walk `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/fix3-walk3/`: both rc 0, every gated predicate 0. Pending rows unchanged: pointNoFit 7, ownStepWorkedHelp 2, thenHelpOtherBoard 2.

| # | fix | heard at |
|---|---|---|
| B1 (S4) | Every s3 close whose card accepts an improper form ties it, each in its own construction:<br>e1 "35/6 mein bhi chhah-chhah ke 5 poore, 5/6 bache";<br>e2 "kul 3 2/4 ya 3 1/2, jise 7/2 ya 14/4 bhi likhte hain";<br>e3 "32/7 bhi yahi hai, kyunki 28/7 = 4";<br>own step "2 1/6 km, line par 13/6";<br>c1 "…jo 8/3 kg hai";<br>c2 "…yaani 53/12 km";<br>c3 "2 m ke 16/8 milakar 21/8";<br>rem0 then "…2 1/3 m ya 7/3 m bachi";<br>rem1 then "…chauthai mein 15/4 litre" | steady 68–88 |
| B2 | See the note below the table | steady 78 |
| B3 | The own step's answer board is the same 0–3 line marked 7/6 and 13/6. Each mark names its own point; no title sits on the wrong strip | steady 80 |
| C | s1 c2 `hindi` "Zameen …" → "Is kyari ke 1/8 par …"; s3 c3 `hindi` "nali" → "5 metre ke pipe ka 2 3/8 metre kaat diya …"; the "dono milkar" closes at steady 56 and 60 → "dasve hisse jode toh 7/10" and "baarahve hisse gino toh 7/12 bante hain …" | steady 56, 60 |

**B2, why the s3 worked example has new numbers.** No honest board could draw 4 1/6 in the answer, which `--d35` needs:
- A compare answer board must equal its posed board, and `mark.add` is refused (`markGroundErrors`).
- `wholes@1` must be posed with at most one whole shaded or named, and holds three wholes at most.
- A fraction line reaches 3 at most.

So the problem is now **2/3 km + 1 1/2 km = 2 1/6 km**. The carry is kept, and the asked step ("2/3 aur 1/2 ko kis size ke hisson mein badloge?", key chhathe) is unchanged. The told "wholes" step was dropped; the own step adds the one whole.

The own step is posed on a 0–3 line in sixths marked 7/6. This holds the givens (7/6 = a whole and a sixth) and not the answer. Its view, three sixths strips end to end coloured to 7/6, is captioned as drawn. Its answer board adds 13/6. No PICTURE_NONE entry is needed (M8).

**Changed fields by card id (for the blind re-solve):**
- **s3 worked example:** problem, problemAlt, givens, find, board, viewCaption, answer, why. Step "Poore ko jodo" removed. Step 2 (now steps[1]) resultBoard.
- **s3 own step:** **key 2 1/6 km** (was 4 1/6 km), prompt, reask, accept, wrongAnswers (1 1/6 km), board, viewCaption, answerBoard, hindi, why, whyAlt. pictureBoard removed.
- **s3 e1, e2, e3; s3 c1, c2, c3; s3 rem0 then, rem1 then:** why.
- **s2 rem0 then, s2 c3:** why.
- **s1 c2, s3 c3:** hindi.

Re-solved: 2/3 + 1 1/2 = 4/6 + 9/6 = 13/6 = 2 1/6 ✓. The asked step's key (sixths) is unchanged. All other keys are unchanged and agree.

**Checks:**
- Plain 8 and `--d36` 8: only the M1 `quick` rows.
- `--standard`, and `--standard` with `--d32`, `--d33`, `--d34`, `--d35` or `--d36`: 0 each.
- `--all` exits 0. The four tests: 58 pass.

**Left (C):** the s3 own step's named-wrong why and its `simpler` say one idea (as before this pass).

**Rows to hear first:**
- steady 76, 78 and 80 (the new s3 worked problem, the own step on its line, the close's reason);
- steady 68–88 (the improper ties);
- steady 56 and 60.

## Fourth pass (fourth reader 86f7ee48)

**Walk:** `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/fix4-walk1/`. Both rc 0, every gated predicate 0, pending rows unchanged.

**Drives:** the reader's drv and drv3 files, plus one for "2 1/6 km", in `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/drv4/`. The skip counts now land one card later (the s3 worked example has one step fewer); each row below was found by the driven answer.

| # | fix | drive result |
|---|---|---|
| B1 | **s3 worked `answer`** (said on the right-answer path) → "Sunita ghar se market tak 2 1/6 km paidal chali; chhathe hisson mein gino toh 13/6 km". **s3 rem0 then `why`** → "rassi 4 1/6 = 3 7/6 m; 1 5/6 lagi: 14/6 m bachi, yaani 2 2/6, 2 1/3 ya 7/3 m." | **own13** 43 ("13/6"), **own216** 43 ("2 1/6 km") and **ownhi** 45 ("13/6 km") each hear the close with "…chhathe hisson mein gino toh 13/6 km". **rem0imp** 41 ("14/6") hears "14/6 m bachi, yaani 2 2/6, 2 1/3 ya 7/3 m". All are true |
| B2 | **s3 e2 `why`** → "hisse 6/4 = 1 2/4; 2 poore aur yeh 1 milkar 3, toh 3 2/4, yaani 3 1/2 ya 7/2." | **e2told** 43 hears it. **e2imp** and **e2imp14** (7/2, 14/4) and **e1imp** (35/6) hear the short why, which names no form she did not say (the walk's choice, S4) |
| C | **s3 worked step 0 `prompt`** → "1 ruka rahe; 2/3 aur 1/2 ko kis size ke hisson mein badloge?", with its `hindi` likewise. **step 1 `told`** → "Phir chhathe hisse jode: hisse 7/6 km hue." ("kul" is kept for the distance). **s3 c3 `why`** → "…2 m yaani 16/8, 5/8 ke saath 21/8." | steady 76, 78, 88 |

**Changed fields by card id:**
- **s3 worked example:** answer; steps[0].ask.prompt; steps[0].ask.hindi; steps[1].told.
- **s3 e2:** why.
- **s3 c3:** why.
- **s3 rem0 then:** why.

No key, accept list or board changed.

**Checks:**
- Plain 8 and `--d36` 8: only the M1 `quick` rows.
- `--standard`, and `--standard` with `--d32`, `--d33`, `--d34`, `--d35` or `--d36`: 0 each.
- `--all` exits 0. The four tests: 58 pass.

**Left (C):**
- own11 ("1 1/6 km"): the why opens on the whole in 7/6 (as before).
- The ownpic caption, said over a split screen whose left panel still shows the line. The caption is true of the view.

## Fifth pass (fifth reader, r5)

**Walk:** `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/fix5-walk1/`. Both rc 0, every gated predicate 0, pending rows unchanged.

**Drives:** `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/drv5/`, built from the reader's `rem0imp` drive.

| # | fix | drive result |
|---|---|---|
| B1 | **s3 rem0 then `why`** → "rassi 3 7/6 mein se 1 5/6 lagi: 2 2/6 bachi, jo 2 1/3 m; chhathe mein 14/6, tihai mein 7/3." The method's result (2 2/6) comes first; each other form is tied in a short clause of its own | r213, r146, r226 and r73 (child says "2 1/3", "14/6", "2 2/6", "7/3"; row 41 each) all hear this line. True for each |
| C | **s3 worked step 0 `prompt`** "1 ruka rahe" → "1 km ruka rahe; …". Its **`hindi`** carries the question: "Sunita ke raaste mein 1 km alag rakho; bache 2/3 km aur 1/2 km, dono ko kaunse barabar bhaagon mein likh sakte hain?" **steps[1] `told`** → "Phir chhathe hisse jode: 7/6 km hue." **s3 worked `answer`** → "chhathe hisson mein 13/6 km, yaani Sunita ghar se market tak 2 1/6 km paidal chali", so "kyunki" now follows "paidal chali" | steady 76 and 78; drv5 ownhi; steady 80 |

**Changed fields by card id:**
- **s3 rem0 then:** why.
- **s3 worked example:** steps[0].ask.prompt; steps[0].ask.hindi; steps[1].told; answer.

No key, accept list or board changed.

**Checks:**
- Plain 8 and `--d36` 8: only the M1 `quick` rows.
- `--standard`, and `--standard` with `--d32`, `--d33`, `--d34`, `--d35` or `--d36`: 0 each.
- `--all` exits 0. The four tests: 58 pass.

## Sixth pass (sixth reader fa7e5592)

**Walk:** `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/fix6-walk1/`. Both rc 0, every gated predicate 0, pending rows unchanged.

**Drives:** `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch07-t05/drv6/` (r213, r146, r226, r73, and the reader's stepmiss).

| # | fix | drive result |
|---|---|---|
| B1 | **s3 rem0 then `why`** → "rassi 4 1/6 = 3 7/6; 1 5/6 lagi toh 2 2/6 bachi, yaani 2 1/3, jise 14/6 ya 7/3 bhi kehte." It opens on the board's 4 1/6 written as 3 7/6, gives the method's result 2 2/6 first, ties 2 1/3 with "yaani", and ties both improper forms in one construction, "jise … bhi kehte". 22 words | r213 ("2 1/3"), r146 ("14/6"), r226 ("2 2/6") and r73 ("7/3"), row 41 each: all hear this line. True for each |
| C | **s3 worked steps[1] `told`** "Phir chhathe hisse jode: 7/6 km hue." → "Phir unhe jode: 7/6 km hue." | stepmiss: "…dono chhathe hisse ban gaye. Phir unhe jode: 7/6 km hue." Steady: "…aadha 3/6. Phir unhe jode: …" |

**Changed fields by card id:**
- **s3 rem0 then:** why.
- **s3 worked example:** steps[1].told.

No key, accept list or board changed.

**Checks:**
- Plain 8 and `--d36` 8: only the M1 `quick` rows.
- `--standard`, and `--standard` with `--d32`, `--d33`, `--d34`, `--d35` or `--d36`: 0 each.
- `--all` exits 0. The four tests: 58 pass.
