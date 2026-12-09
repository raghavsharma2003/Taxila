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

## Second pass (reread 6da2a6bf, M9, M10)

**Seven modes** (error lines besides S5-4's 8 quick lines, before → after): plain 1 → 0; --standard 1 → 0; --d36 1 → 0;
--standard --d32 24 → 0; --d33 1 → 0; --d34 4 → 0; --d35 8 → 0. `--all` 0. The board-ref loop on this script: 9 boards, 0 misses.
Tests: cards-hear, d32-lists, picture-turn and board-ref pass, 58 of 58. Walk w10: matrix rc=0, check rc=0, every gated
predicate 0. Pending 15 → 13 (pointNoFit 7, thenHelpOtherBoard 6).

| finding | fix | heard at |
|---|---|---|
| A1 rule 7, s2 e2 | The board is `wholes@1` with 12 parts, lighting 12→3. The point is "Is gol ke 12 hisse ghadi ke 12 number hain, upar 12. Sui 12 se quarter turn clockwise le, toh 3 hisse chalkar 3 par rukti hai." | steady 40, stuck 70 |
| A2 s3 e2 hindi | Accept now takes do quarter, 2 quarter(s), do/2 quarter turn. Probed with classifyFast: all grade correct, and "1" grades misconception. | probe |
| B1/B2 s2 rem say | It has a board of its own (12 parts, 12→3 lit): "Ghadi par sui 12 se 1, 2, 3 ki taraf rangin hisson par chalti hai…". It no longer says "Is gol ko ghadi socho". | steady 44, stuck 62, offtopic 56 |
| B3 misplaced quarters | Twelve-part answer boards light the quarter each reason names: s2 e2 2→5, c1 1→4, rem then 5→8, s2 own step 12→3 (its posing board 12→6, the step's result board 12→6), s3 c2 7→10, s3 c1 5→2 (9 parts), teachback 11→2. Each reason now says "12 hisson mein se teen hisse". lines@1 not used. | steady 46–60, 80–82 |
| B4 2/4 twice | The e2 point is now "Ek hissa ghoomkar tum bagal wali deewar dekhte ho; ab ek hissa aur ghoomo. Chaaron hisse ghoomo toh poora chakkar." | steady 12, offtopic 10 |
| B5 rem simpler | "Minute ki sui aadhe ghante mein jitna ghoomti hai, utna aadha chakkar hai: upar se seedha neeche." | stuck 42, steering 18 |
| B6 s2 e3 whyAlt | "gol par teen hisse ek taraf ghoomo ya bacha hua khaali hissa doosri taraf, dono ek hi jagah khatam hote hain" | steady 50 |

**M9 fixes**
- 020 rule 1: ten Hindi forms rewritten in other words.
- 020 rule 4: told lines added for s1 and s2 step 1.
- 020 rule 6 / 052 A5:
  - whyShort added on s1 e2, s2 e1 and s3 e1.
  - s1 e3 and s3 e2 points cut.
- 020 rule 7: pictureBoards for all seven compare-board cards and asked steps, each from another drawing that does not give the key (M10).
- 020 rule 10: the s1 rem then-card's simpler no longer names one option.
- 023 rule 1: the worked reasons and answers state only what their boards draw. s2 step 1 has a resultBoard.

**C fixed:** the s2 e3 named wrong answer no longer calls a place a part.

**PICTURE_NONE:** none needed.

**Keys:** unchanged; S5's blind solve.

**For the walk order:** classifyFast grades "3 quarter turns" at s2 e3 as the misconception (fuzzy match with wrongIfMis). So its named reason in wrongAnswers is reached only if the grader reads it as named. Its routing to the direction remediation is the grader's.

**Rows a third reader should hear first:** steady 40–60 (the twelve-part clock), steady 80–82, stuck 38–42, offtopic 54–62.

## Third pass (third read 9704aa0a)

**Checks.**
- Seven modes: 0 error lines each (plain and --d36 show only S5-4's 8 quick lines). `--all` 0.
- Walk w11: rc 0/0, every gated predicate 0. Pending 13 (pointNoFit 7, thenHelpOtherBoard 6).

| finding | fix | heard at |
|---|---|---|
| A1 s2 e2 simpler | "Board par rangin teen hisse ek quarter turn hain, 12 se 3 tak. Clockwise matlab…" | (second "nahi" path; not in w11) |
| A2 s1 rem1.then hindi | Asks the amount of turn and keeps both clocks: "…Kis sui ka ghoomna zyada hai, lambi wali ka, nanhi wali ka, ya barabar?" | probe |
| B1 one frame in every reason | Each reason in its own words: "teen number aage, 12 hisson ka ek quarter" (s2 e2); "barah barabar hisson ka chauthai" (s2 c1); "12 hisse wale gol par sui teen number aage gayi" (rem then); "12 barabar hisson wali ghadi par…" (s3 c2); "12 mein se 9 hisse" (s3 c1). The worked why no longer repeats "gol ke 12 hisson". | steady 46–82 |
| B2 s2 e3 whyAlt | On a clock: "ghadi par 12 se teen quarter anticlockwise chalo, sui 3 par aati hai; wahi 3 clockwise taraf 12 ke bilkul paas hai" | steady 50 |
| B3 s1 rem0.then simpler | "Socho tumhari naak jis cheez ki taraf hai aur peeth jis cheez ki taraf. Aadha chakkar in dono ko aapas mein badal deta hai." | steady 6, stuck 38, steering 12 |
| B4 s2 step 1 picture | FP 4 parts, 1 quarter: "Yeh ek aur ghoomna hai: chaar hisson ke gol par sirf ek quarter turn rangin." The number 6 cannot be read from it. | not walked |

**C.**
- Fixed:
  - resultCaption removed.
  - s1 e3 hindi now says "angle… bhujayein".
- Invited words: adding "peeth ki taraf", "chhat ki taraf", "ek jaisa" and "ek jitna" to the accept lists made the Hindi forms "name the answer" (019 A.1). Instead, the forms now offer the prompt's own words ("peeche", "upar", "barabar"). Those all grade correct; the old words go to the model.
- Left: strip views lighting both ends of 11→2 and 5→2.

**Probe (classifyFast), every changed card.** Keys and accept forms are correct; named wrong answers are misconception. Two answers grade only incorrect, for the walk order:
- "bagal mein" at s1 e2 (wrongIfMis "at the side")
- "khidki" at s1 rem0.then

**Commits.** This pass's script commit, and this report.

## Fourth pass (fourth read 818804e9)

**Checks.**
- Seven modes: 0 each (plain and --d36 show only S5-4's 8 quick lines). `--all` 0.
- Walk w12: rc 0/0, every gated predicate 0. Pending 13 (pointNoFit 7, thenHelpOtherBoard 6).
- The reader's three drive files, re-run: rc 0, and check-run on each is rc 0, with 0 gated (pictureSame gone).

| finding | fix | heard at |
|---|---|---|
| B1 s2 e2 beat simpler | Another way in: "Minute ki sui pandrah minute mein jitna ghoomti hai, utna ek quarter turn hai: board par 12 se 3 tak ka rangin hissa." | Not reached in the re-run drive: after this pass the walk answers the third "samajh nahi aaya" with the pointAlt and the reask (drive s2e2-nahi rows 22–26). |
| B2 s2 step 1 picture | A bare twelve-part clock, `wholes@1` with nothing lit: "Yahan ghadi ka gol barah barabar hisson mein hai, har hissa ek number." It is new on screen and draws neither 6 nor a half. No PICTURE_NONE line needed. | drive s2-step1-pic, no gated flag |
| B3 s2 e3 close | True of the one lit part: "board par bhara ek hissa hi clockwise ka 1 quarter turn hai; teen-chauthai anticlockwise bhi wahin khatam hota hai" | steady/stuck walk w12; drive s2e2-nahi 30 |

**No-cost cure.** `wrongIfMis` is now a list of spoken forms:
- s1 e2: at the side, bagal mein, ek kinaare, kinaare par
- s1 c1: at the side, ek kinaare par, kinaare par, bagal mein
- s1 rem0.then: the window, khidki, khidki saamne

Probe: all grade misconception, and keys and accept forms still grade correct (drives hi-s1e2, hi-c4, rem0-khidki).

**C.**
- s2 e3 whyAlt is now in quarters: "wahi 3 clockwise taraf 12 ke pehle quarter ke ant par hai".
- s1 rem1.then hindi says "deewar ghadi … haath ghadi … Kis ghadi ki sui …" (drive rem1-hi).
- s2 e3 accepts "ek quarter" (it went to the model).

## Fifth pass (G4 wall, 050 W3)

**Cause.** The grader's `canon("A")` is empty: it reads "a" as the article. The prompt's option "A" never matched the key, so the wall dressed it as a wrong option.
**Fix.** s1 e3's angles are renamed P and Q everywhere in that beat (board, answerBoard, point, pointAlt, prompt, reask, hindi, why, accept, captions). The key is P. wrongIfMis is now ["Q", "angle Q", "Q wala"], and no accept form was added (M16/M17).
**Checks.**
- G4 scratch test: 24/24, and this script's rows are gone.
- Probe: P, P hoga/hai/hogi, angle P, P wala and "chhoti bhujayon wala" grade correct; Q, Q hoga/hai and angle Q grade misconception.
- Seven modes 0. Walk w13: gate 0.

## Sixth pass (M20)

**Change.** s1 e3's angles are now "pehla" and "doosra", in every field (board and answer-board names, point, pointAlt, prompt, reask, Hindi form, why, captions). Key: "pehla".
- accept: pehla/pehle wala, pehla angle, first, the first one, chhoti bhujaon wala.
- wrongIfMis: doosra, doosra/doosre wala, doosra angle, the second one, lambi bhujaon wala.
- No number spellings were added (M21). No other card uses a single-letter label.

**Re-solved.** The first angle is open a half turn, the second a quarter turn, so "pehla" is the right answer.

**Checks.**
- Probe: every pehla form grades correct; every doosra form grades misconception.
- G4 copy: 24/24, no rows from this script.
- Seven modes: 0 each.
- Walk w14: gate 0. All four children reach e3 (steady 14–22, stuck 16–30, offtopic 12–14, steering 34–36).

## Seventh pass

- **B1:** backTo[1] is now "wahi sawaal", backTo[2] "jo sawaal chhoda tha", afterKeyReturn[1] "chhode hue sawaal par wapas…". The script no longer has "pehle wala sawaal" in any line it says (it stays only as an accept form).
- **B2:** the convey says "pehla/doosra".
- **C2:** the Hindi form opens "Pehle angle…".
- **Checks:** e3 probe unchanged (pehla correct, doosra misconception). G4: no rows. Seven modes 0. Walk w15: gate 0.
