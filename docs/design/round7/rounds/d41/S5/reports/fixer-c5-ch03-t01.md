# Fixer report: c5-maths-ch03-t01 (c5-ch03-t01), round d41 S5

Walk: `scratchpad/d41/a-c5-ch03-t01/w9/`. Row numbers are `<child> <row>` in that walk.

| finding | fixed: old → new | heard at |
|---|---|---|
| A1 s2 e2 board not the script's | board shade 0 → 1, the 12→3 quarter the point names. The point opens "Is gol ko ghadi socho: upar 12, daayein 3, neeche 6, baayein 9." (S5's ruling: the clock map). r7-board-ref loop run on this script: 8 boards, 0 misses | steady 42, offtopic 50 |
| A2 s1 rem[0].then close/board give e1's key | why "Aadha chakkar 2/4 chakkar hai…" → "ek quarter ke baad ek aur quarter tumhe ulti taraf ghuma deta hai, toh peeche wala poster…"; answerBoard 2/4 → unshaded circle; whyAlt has no quarters. s3 rem[0].then: why "do quarter… 3 + 3" → "ghadi mein 12 number, aadha chakkar unka aadha…"; board and answerBoard → compare (sui / 10 se chalti hai; clockwise / aadha chakkar), no 2/4; simpler/whyAlt have no "do quarter" | offtopic 6, stuck 44, steering 22 |
| A3 c2's wrong 4 = teachback key | teachback 7 → 2, one right angle anticlockwise, key 11 (crosses 12), wrongIfMis 5 | steady 82–86 |
| B s1 c2 bare board | angle@1, two 90° corners "chhota"/"bada", short/long arms, tester view captioned | stuck 54–56 |
| B s3 e1 close names the unshaded half | "6 se 9 aur 9 se 12" → "6 se 12 tak clockwise do quarter hain" | steady 70 |
| B s2 rem say over a circle without numbers | "Is gol ko ghadi socho: upar 12, neeche 6. Ungli 12 se daayein 3…" | steady 46, stuck 62, offtopic 54 |
| B "tester" unexplained | "…ek tester rakha hai: kaagaz ka ek seedha kona, quarter turn jitna" | steady 18 |
| B s1 bridge leaves out 3/4 | "Ghoomna quarter turn ginkar naapte hain: ek quarter, aadha chakkar, teen-chauthai ya poora chakkar." | steady 34 |
| B 2/4 said twice | the e1 close now reads "aadha chakkar 2 quarter turn hai…"; the e2 point is the first to say 2/4 | steady 12 |
| B s2 e3 why mixes turns | "3 bhare hisse ek taraf, 1 khaali hissa doosri taraf: dono milkar poora gol…" (whyAlt redone too) | steady 54 |
| B s2 bridge "aage" after anticlockwise | "…3 number chalti hai" | steady 66 |
| B s1 rem[0].sayAlt repeats | new handle: a book turned half way round on the table | steady 8, stuck 40 |
| B s2 e3 routing (R6) | "3 quarter turns" is now a `wrongAnswers` entry with its own reason; wrongIfMis → "3 quarter turns anticlockwise", which still goes to the direction remediation (offtopic 53–54). "3 quarter turns" walked by hand: its reason, then the reask | offtopic 53–54 |
| B s3 rem[0] ends on "gino" (R3) | "…toh quarter-quarter 3 number jodo" | not walked |
| B s3 e2 hindi "kitne kone" | "Woh kitne quarter ghoom gayi?" | not walked |
| B s1 own step: hindi and simpler share a frame | hindi "Pehle gol ke 4 mein se 2 hisse ghoome, phir ek hissa aur…" | offtopic 32 |

None were left.

**C findings.**
- Fixed: the teachback's told answer now ends on the landing number (11).
- Left: gol/gola/gole (many lines); s2 e1 accepting "suiyon wali disha" (the checker refuses it, since the hindi would then name an answer); s3 rem[1].then answerBoard; quarter answer boards shading 12→3; s2 e3 pointAlt and the s2 own step's simpler as near-answers.

**Keys re-solved.** Teachback: 2 → 1 → 12 → 11. s1 c2: equal. s2 e2: 5, and its board does not draw 5. s1 rem[0].then: poster. s3 rem[0].then: 6, ending at 4. s2 e3: 1. All need S5's blind solve.

**Checks.**
- Checker: `--standard` 0; plain and `--d36` show only the 8 quick lines (M1); `--all` 0.
- Walk: matrix rc=0, check rc=0, every gated predicate 0. Pending flags went 15 → 15: pointNoFit 7, thenHelpOtherBoard 6, workedNoFit 1, ownStepWorkedHelp 1 (new; that one is the walk's).
- Tests: cards-hear, d32-lists, picture-turn and board-ref pass, 58 of 58.
- One gated flag came up between runs: jointRotation (the noPicture line repeated) when s1 rem[0].then had a compare board with no second view. Moving it back to a circle board cured it.

**Commits.** 6482574e (script), plus this report.

**Rows a second reader should hear first.** steady 42–46 (the clock map), steady 82–86 (teachback), offtopic 6 and stuck 44 (A2), stuck 54–56 (doors), offtopic 53–54 (routing).
