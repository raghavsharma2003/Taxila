# Round d39: the closing builder's report

Tree clean at 5a28e0bf0. No walk, checker or other code changed since ac2d83007.

## Matrix and checker
- Nine topics, dry: `matrix rc=0`, `check rc=0`, every gated predicate 0.
- Checker: `--all` 0; plain, `--standard` and `--d36` all 0 for the six live and the three staged scripts.

## ROWS
36 lessons: 1392 → 1391 teacher rows, 523 differ. Largest: c6-ch06-t01 (steady 52→52 with 47 differ; stuck 37→41 with 34 differ), c4-ch01-t02 steady 60→55 (43), c6-ch07-t01 steady 47→46 (33).

Pending predicates, all lessons: pointNoFit 64→65, returnColdAfterVerdict 12→6, reasonTwiceAuthored 7→6, thenHelpOtherBoard 23→22, ownStepWorkedHelp 2→3, repeatedAuthored 2→1, cardNoFit 3→3, vpcWhole 5→5.

Rose in a lesson:
- steady c4-ch01-t02 pointNoFit 0→2 (rows 50, 56)
- steady c6-ch07-t01 pointNoFit 1→2 (56, 62)
- c6-ch07-t03 thenHelpOtherBoard 1→2: steering (18, 22) and stuck (40, 42)
- stuck c6-ch06-t01 ownStepWorkedHelp 0→1 (40)

## Words per teacher turn
Signs + − = × ÷ ₹ count as words. Steady child unless named.

| topic | >45 | >60 | longest |
|---|---|---|---|
| c4-ch01-t02 | 30→28 | 12→11 | 72→73 |
| c4-ch05-t01 | 32→32 | 10→9 | 68→73 |
| c4-ch06-t01 | 20→22 | 3→3 | 67→67 |
| c5-ch02-t01 | 32→33 | 11→13 | 75→75 |
| c5-ch02-t02 | 38→39 | 9→10 | 70→70 |
| c5-ch02-t03 | 29→29 | 12→13 | 73→73 |
| c6-ch06-t01 steady | 30→0 | 8→0 | 66→45 |
| c6-ch06-t01 stuck | 18→0 | 5→0 | 66→45 |
| c6-ch06-t01 offtopic | 22→0 | 6→0 | 65→45 |
| c6-ch06-t01 steering | 15→0 | 4→0 | 66→45 |
| c6-ch07-t01 | 29→29 | 8→8 | 65→65 |
| c6-ch07-t03 | 27→28 | 7→7 | 73→71 |

## Pins moved
Each is an old word or count of a script changed this round. Every assertion is kept, none loosened.
- `r8-picture-turn` P6 (:99, :126):
  - measured@1 21/22→22/23 (c6-ch06 own step)
  - compare@1 0/1→0/2, shade-grid@1 1/6→1/4 (c4-ch05, R5)
- Studio 014 (:369, :381):
  - c4-ch05: compare→none 0→2, shade-grid→none 4→2
  - c4-ch01-t02: tester 10→11, shape→none 9→8
- `r8-d36-checker:117`: P lines for c5-t02 2→3 and c5-t03 2→3; c6-ch06 first turn 60→44, P 16→15.
- `r8-d37-054c:482`: "Sana ka hissa"→"Sana ko mila".
- `r8-d37-054d`:
  - :88: c6-ch07-t01's new asideReturn forms survive a told aside. The null branch is now held on c6-ch06-t01.
  - :98: c5-t01's new back-to form is said with the verdict.
  - :176: c6-ch06-t01's new kept park form. Code's line is held after that form was said.
- `r8-learning-director29:93`: 61→60 (c5-t03 answer board removed).
- `r8-d37-close:263`: c6-ch07-t03 s1 c1 got new numbers (R7): "das mein se chhah".
- `r8-d34-052p:34`: re-pinned (full reason 8 + card 18 = 76) but **left uncommitted** by main's ruling.
- Counts baseline: rewritten once (116 counts, named in 596d79326). **The c6-ch06-t01 rows and the 052p pin are to be redone after that script's fix.**

## Stopped on: findings against c6-maths-ch06-t01
- `r7-learning-d10:51` is left failing by main's ruling. The kyari's sides were moved off the worked problem and its givens, so D10 now passes on no numbers.
- `r8-learning-director27:95` (016 C): s3 rem0 has no board and is not a "socho" telling. 6651987fc changed its say to "Kone se saamne wale kone tak ungli chalao: …".

## Test set
837 files, four at a time:
- 8487 tests, 5 failed.
- Three of those pass after the re-pins (052p, d37-close, director29). Two remain: d10 and director27.
- One batch timed out because `r8-games-kon-layout` alone takes 607 s. Its four files pass when run one by one.

`tsc -b` 0, `vite build` 0, prompt budget PASS, `r7-audit-docs` 15/15.

## Commits
1322ab308 (test re-pins), 596d79326 (baseline), then the d37-close and director29 re-pins with this report.

## Second pass

After 2dac0ac95, the author's fix of c6-maths-ch06-t01 for both findings. Nothing else changed since 596d79326.
At the start, the only uncommitted file was the 052p re-pin. The others and this report were already in c1bad237f.

### Matrix
- Live six (as for the baseline): rc 0.
- Nine topics with check-run: `matrix rc=0`, `check rc=0`, every gated predicate 0.
- Pending totals are as in the first pass. Every other topic's pending lines are identical, and c6-ch06-t01 still has 10.

### What moved
- **Counts baseline (ceed16de8):** only c6-maths-ch06-t01 moved. turnsOver45Words went 0→1 for steady and for offtopic. Both come from the s1 e1 point and card, now with "Is triangle ki bhujayein 4, 5 aur 6 cm hain". That turn is 46 by counts.mjs, which splits "kinaare-kinaare", and 45 by my count.
- **`r8-d36-checker:117`:** c6-ch06-t01's first turn 44→51; P stays 15.
- **`r8-d34-052p:34`:** checked against the fixed script and unchanged (full reason 8, card 18, 76 words). Committed in 9fcf7749e.
- **`r8-picture-turn`:** no count moved.
- `r7-learning-d10` and `r8-learning-director27` pass, unedited.

### Words per teacher turn, c6-maths-ch06-t01
Signs and ₹ are counted as words.

| child | >45 | >60 | longest |
|---|---|---|---|
| steady | 0 | 0 | 45 |
| stuck | 0 | 0 | 45 |
| offtopic | 0 | 0 | 45 |
| steering | 0 | 0 | 45 |

### Tests this pass
I ran 132 files, four at a time: every file naming c6-maths-ch06-t01, `lesson-scripts` or `counts-baseline`, plus the five that failed in the first pass. Result: 1845 tests, 0 failed.

### Final state
- Every file of the whole set that failed in the first pass now passes.
- The one timed-out batch was `r8-games-kon-layout`, which takes 607 s alone. It is not from this round, and its four files pass when run one by one.
- The scripts stay staged where they were; nothing was moved live.

### Commits
- 1322ab308, 596d79326 and c1bad237f (first pass)
- ceed16de8: the counts baseline, second rewrite
- 9fcf7749e: the 052p and d36-checker re-pins
- this section, in the commit after 9fcf7749e
