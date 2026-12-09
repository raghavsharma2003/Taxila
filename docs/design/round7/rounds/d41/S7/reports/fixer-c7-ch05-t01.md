# Fixer, first pass: c7-ch05-t01

Old → new for every field: `../changes/c7-ch05-t01.md`, section "Fixer". Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/fixer-c7-ch05-t01/w3/`. Rows are rows of that walk.

| # | Finding | Now | Heard at |
|---|---|---|---|
| A1 | s2 rem[0] card reversed e1's own pair | "Crossing par daayein wala angle 40° hai. Neeche wala angle kitna hai?" (key 140°, wrongIfMis 40°) | steady 50 |
| A2 | s1 c3 drew square corners | `angle@1` straight angle, `noView`. Card: "…nayi line aise nikalti hai ki uske dono taraf ke angle barabar hon. Har angle kitna hai?" | steady 24 |
| B1, B14, B15 | s1 worked example | Problem names what to find ("Dono angle nikaalne hain"). Asked step 150°, told 75°, own step 105° over X75 (75 and "bada"). Close: "75° aur 105° milkar 180° bharte hain…" | steady 14–16 |
| B2 | protractor over X50 | The remediation's own board is `angle@1` 180° ("aadha chakkar") | steady 4 |
| B3 | "ek line share" | "ek bhuja share" everywhere | |
| B4 | rule without its limit | s2 c1.whyAlt "…barabar sirf tab hote hain jab dono 90° hon"; rem[1].say "bagal wale sirf 90° par" | |
| B5 | point lost "Vertically ka matlab…" | Put back in s2 e1's point | |
| B6 | "kona" for 90° | "right angle" | |
| B7 | s3 rem[0].say | "…ghatakar milta hai" restored | steady 80 |
| B8 | whyShort with no why | "102° aur 78° ek bhuja share karte hain: 180°" | |
| B9 | Zoya help | Picture is 38° and 52° apart; sayAlt and simpler say "linear pair ke dono angle milkar itna hi…". "38/52" stays in the card's own hint: the checker refuses it in a remediation's say ("acts out its then-card's own case") | steering 14 |
| B10 | park forms | "…bas thodi der mein." and "…sambhaal ke rakhi hai, baad mein zaroor sunungi." | |
| B11 | s2 worked simpler | "Pehle woh angle dekho jo AOC ke saath seedhi line AB par hai…" | |
| B12 | c3 hint gave the arms | "Pehle socho ki OP ki ulti ray kaunsi hai, aur OR ki…" | |
| B13 | Hindi forms without numbers | s2 e2, s3 e1 and s3 e2 now say their numbers in the card and in the Hindi form | |

## C findings
- Fixed:
  - "48 or 132" and "the right angle" are out of the accept lists.
  - "aisa jodi" → "aisi jodi".
  - "band hota hai" → "utna hi chhota hota hai".
- Left:
  - "Seedhi line 180° ki hoti hai" stays, because mustSay holds it.
  - "Achha" twice is the walk's.

## Membership
- The three worked examples now have asked steps:
  - s1 asks 150°, then tells 75°; the own step is 105°.
  - s2 asks COB = 122°; the own step is 58°.
  - s3 asks the angle across, 72°; the own step is 108°.
- The new joints afterKeyReturn and tiredBye are in.

## Keys re-solved
- s1 asked step 150°, own step 105°.
- s1 c3: 90°.
- s2 rem[0] card: 140°.
- s2 asked step 122°.
- s3 asked step 72°.
- The rest are unchanged.

## Checks
- The member checker passes in all three modes.
- The real checker passes `--standard` (with SK's new rules); `--all` exits 0.
- The real checker fails plain and `--d36` only on the 7 "quick on every beat" lines, which membership removes.
- `check.mjs` is untouched.
- The walk passes: matrix rc 0 and check rc 0, with no gated row. Steady 44 returnLed is gone with A1.
- 16 pending rows remain.
- The 4 test files of the brief ran 58 tests, all passed.

## Second reader, hear first
1. The asked steps:
   - s1 150° (steady 14, stuck 18 picture, stuck 20 miss);
   - s2 COB 122° (steady 56, stuck 78, offtopic 60);
   - s3 72° (steady 74, offtopic 84).
2. s2 rem[0]'s new card and the return to e1 (steady 50–54).
3. s1 c3 on the straight angle (steady 24–26, offtopic 28–30).
4. The Zoya help ladder (steering 10–16).

## Straight-angle pass
- **Changed:** `straight: true` is on 14 answer boards (listed in changes). On each, the reason's 180° is angles 1 and 2 on line 1. I read every close over them in the walk: steady 12, 14, 16, 20, 22, 24, 40, 56 (s2 c2), 72, 84, 86, and the teach-back miss. Every one says the 180° the arc writes.
- **Not on posing boards:** they would draw the key.
- **Still saying 180° with no board that can write it:**
  - Pairs on line 2 or below line 1: s2 c1, s2 remediation[0] and [1] cards, s2 own step (COB with BOD), s3 c2, s3 c3, s3 remediation[1] and [2] cards.
  - s2's asked step and told step (AOC with COB, over the worked board).
  - The arc only covers angles 1 and 2.
  - s1's worked example and s1 c3 are on `angle@1`.
- **`--d35` lines naming 180:** 40 before, 20 after (record only).
- **Checks:**
  - Member checker passes in all three modes.
  - The real checker passes `--standard`; `--all` exits 0.
  - Walk: matrix rc 0, check rc 0, no gated row, 16 pending (unchanged).
