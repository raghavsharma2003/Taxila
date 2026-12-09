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
