# Author report: c6-maths-ch07-t04 (c6-ch07-t04), round d41 S6

Script `data/lesson-scripts-staged/c6-maths-ch07-t04.json`; every changed field in `../changes/c6-ch07-t04.md`.
Before-walk and before-checker outputs: `/tmp/claude-0/s/046805458998/scratchpad/S6/before/c6-ch07-t04/`.

## Checker (error lines by kind)
- Before: plain 0; `--standard` 70 (hindi forms 25, answerViewCaption 13, hook over 20 words 6, point+card fit 4 and
  first-turn fit 3, worked opening 3 and told steps 3, remediation over 49 4, joints 4, Learning 019 B 3, step simpler 2);
  `--d36` 1 (first turn 101 > 60) plus 7 P lines.
- After: plain 0, `--standard` 0, `--d36` 0 (T36 first turn 60/60; 5 P notes left: common-denominator reasons such as
  "4/7 = 36/63" whose answer boards, by rule the posing board marked, cannot draw them). `check.mjs --all` exits 0.
- A teach-back and wrap were added (the live six's standard), which brings in the v2.4 rules; all of them pass.

## Walk gate (`dry.sh`, last walk in scratch `author-c6-ch07-t04/w7`)
- Both rc: matrix 0, check 1. Gated flags before 33 (missRemediationJoint 7, firstTeachLong 4, questionThreeRunning 3,
  plainNoUnhelped 3, and 11 more kinds); after 2, both steering row 16 (noPictureThenBoard, noPictureAfterView): the
  walk's, Question Q1.
- Pending before 38 (pointNoFit 20, repeatedAuthored 10, reaskNoForm 5, ...); after 14 (pointNoFit 9,
  returnColdAfterVerdict 3, workedNoFit 1, ownStepWorkedHelp 1).

## Blind solve
Blind solve: run by the orchestrator after the reads. I solved every card, step, teach-back and worked example myself as I
changed it (24 cards, 3 worked examples, teach-back); all keys check.

## Measures (words per turn, signs counted; before → after)
| child | turns | mean | >45 | >60 | longest |
|---|---|---|---|---|---|
| steady | 57 → 52 | 41.4 → 44.7 | 20 → 26 | 13 → 5 | 83 → 69 |
| stuck | 34 → 43 | 36.9 → 41.8 | 9 → 17 | 6 → 3 | 87 → 69 |
| offtopic | 35 → 38 | 42.7 → 43.0 | 14 → 19 | 8 → 4 | 83 → 69 |
| steering | 31 → 34 | 40.0 → 42.5 | 10 → 16 | 5 → 4 | 89 → 70 |
Turns over 45 rose because a point and its card now share one turn (Learning 017); the longest turns (67 to 70) are a
close + joint + worked opening, whose opening alone is within 53.

## Questions
- **Q1 (walk), steering row 16.** After e1 is keyed (row 12), two picture requests: row 14 draws e1's second view; row 16
  says the no-picture line, then "Chalo, abhi aage badhte hain" and e2's point over e2's board in the same turn. Tried:
  a `pictureBoard` on e1 (row 16 then moves to e2 and poses e2's card with its point never said: orderStays, partOnce,
  captionPart) and an e1 `answerViewCaption` (orderStays, partOnce). Kept the variant in which every part is said. I
  would order the walk to keep the board up and not go on in a no-picture turn after a keyed card.
- **Q2 (checker), plain vs `--standard`.** A script with an asked worked step or `joints.afterKeyReturn`/`tiredBye` is
  `isD27`; outside STANDARD_STAGED the plain run then asks a `quick` on every explain beat, which `--standard` refuses on a
  beat that fits. So this script has no asked steps (one told step of 10 words, then the own step), leaves out those two
  joints (the walk's fallbacks), and, not being d27, its remediations' own boards are not drawn (removed; the says are
  method sentences true over the then-card's board). I would put the topic in STANDARD_STAGED once read, then bring back
  asked steps and the two joints.
- **After S6 RULINGS M1/M2 (read after this work):** Q2 is answered by M1: once the topic is in STANDARD_STAGED the
  d27 shape (asked worked steps, remediations with their own boards, `afterKeyReturn`/`tiredBye`) may come back; I did
  not rebuild it, the fixer or main decides. Q1 is offered under M2 as a gated row that is the walk's: steering-c6-ch07-t04,
  row 16, `noPictureThenBoard` ("a page change on a turn that says a joints.noPicture form") and `noPictureAfterView`, row
  text "Iski koi aur drawing mere paas nahi hai. Chalo, abhi aage badhte hain. Ab line par 10 barabar gap hain..."; no
  script field cures it at no cost (the two tries above broke row 16 into orderStays, partOnce, captionPart); nothing
  else is red.

## For the walk order
steering 16 (Q1); stuck 26 ownStepWorkedHelp (the worked simpler said as own-step help, R4); returnColdAfterVerdict
offtopic 42, steady 68, steering 40 (an aside's return straight after a verdict); a wrap reply that hears "mushkil" by
name (R1).

## Rows a cold reader should hear first (w7)
steady 12 and 44 (worked openings, 69 words), steady 14, 38, 58, 82 (remediations, now method sentences without their
own board), steady 34 (s2 e3 one-part-short), steady 94-98 (teach-back), stuck 60-64, steering 14-16.
