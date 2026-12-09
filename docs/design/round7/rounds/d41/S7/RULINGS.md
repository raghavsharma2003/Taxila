# S7 rulings (round d41)

Bind S7's agents together with d41 RULES.md and d39 RULINGS R1 to R10. Main's rulings win over these.

## Main's rulings (received 2026-12-09 06:02 and 06:07 UTC)
Main keeps them in `docs/design/round7/rounds/d41/MAIN-RULINGS.md` on `claude/r8-d40`, numbered there M1 to M5 for all
sessions. Below, S7's M1 = main's M4 (gated rows that are the walk's; Q1 and Q4), S7's M2 = main's M1 (membership,
including: once a member, worked examples get asked steps as the live six have, Learning 017 A.4), S7's M3 = main's M5;
main's M2 (the v2.4 fields are part of the standard) and M3 (the checker reads the view the walk would hold) bind too.
- **Q4 (c7-ch03-t01 offtopic 28 replyPointCardNext):** under M1, listed in REPORT marked "may be the predicate's" (a
  caption then the card is the request answered; `BEFORE_HELD_CARD` lacks "caption"). Do not change the predicate. Rows
  of this kind: apply M1 and list them, no need to ask.
- **M1 (Q1, and by the same reading Q4): a gated row that is the walk's.** It does not hold a topic back IF (a) S7 has
  shown it is the walk's: the predicate's own text, the rows, and why no script field cures it at no cost (d39 R4's
  exception); (b) it is listed in REPORT.md under "Gated rows that are the walk's" with topic, child, row, predicate,
  first words; (c) nothing else is red. Owed to the next walk order (to-brain 057), not exempted.
- **M2 (Q2): `quick` clash, plain vs `--standard`.** A staged script joins `STANDARD_STAGED` (`scripts/lesson-scripts/check.mjs`
  near line 1602) per topic, in its own small commit on this branch, once it passes all three modes as a member and the
  read loop says ready, with a one-line comment "(round d41 S7, <date>: …)". Main takes the union at merge.
- **M3 (Q3): `lines@1` draws no 180°.** Passed to ST as optional. Until it lands, no card is posed that needs a 180°
  drawing on `lines@1`: use the angle template that draws it, or say it without a drawing where the no-picture list
  allows.

## S7's own
- **S1. Who adds a topic to `STANDARD_STAGED`.** S7 itself, after the last read says ready and the blind solve is done,
  one commit per topic; then the checker in all three modes and `--all` again. An agent never edits `check.mjs`.
- **S2. What joining `STANDARD_STAGED` costs (CORRECTED 2026-12-09).** S7's first measurement edited six lists in
  `check.mjs` that end on the same two topics, not `STANDARD_STAGED` alone, and its counts (ch03 31 S, ch05 34 S, the
  "no second view" rows) came from the other lists. Measured again with line 1604 alone: c7-ch02-t01 11 S, all Hindi
  overlap (Learning 020 rule 1; fixed in 026440d11, now 0); c7-ch03-t01 0; c7-ch05-t01 0, in all three modes. So all
  three can join. Once members, their worked examples get asked steps as the live six have (main's M1, Learning 017 A.4).
- **Main on Q5 (2026-12-09 06:09 UTC), binding:** the target is membership with asked steps (the live standard).
  Dropping asked steps to pass without membership is an interim only where membership is blocked from outside the
  script. (1) c7-ch02-t01: fix the Hindi overlap, join under M2. (2) c7-ch03-t01 and c7-ch05-t01: do the membership work
  that is authoring (pictureBoards for compare@1 and number-line-zoom@1, Hindi forms under 50%, then asked steps once a
  member); list each template-blocked error with its field (lines@1 has no second view; ST item 5). If only
  template-blocked errors remain, the topic stays out for now, without asked steps, REPORT says "joins when lines@1 gets
  a second view", and main brings it in after ST merges. Out of budget: stop cleanly with finished-but-unjoined topics,
  never half-joined. c7-ch02-t01 steering 16/18 (orderParts, partOnce, orderDisplaced) go under M1.
- **S4. How S7 does it.** For c7-ch03-t01 and c7-ch05-t01 the membership work is the asked steps (no picture or Hindi
  rows remain, S2 corrected): it goes into the fixer's first pass with the reader's A and B, so the second reader hears
  it all; the fixer checks it as a member. The fixer checks membership by a temporary copy-edit-restore of `check.mjs` (never committed;
  `git diff scripts/lesson-scripts/check.mjs` empty before every commit); S7 itself makes the one commit that adds a topic.
- **S3. The ch02 card quoting the book's English ("9 less than 45").** Stays (cold reader, fb2cc9589): in Hindi "45 se 9
  kam" already puts 45 first, so only the book's English shows the mistake the cards target; each card frames it as the
  book's words and the Hindi form stays as help. Condition: the sentence around it says plainly which number is taken
  from which (reader's B4). How the voice reads the quoted English is for a judged run to hear.
- **S5. No template draws a 10 × 10 grid (c7-ch03-t01 reader, B1 and its question).** Not a question for main: no
  sentence points at a grid that is not on screen ("yeh row", "board par khaane"); a grid may be spoken of as something
  to picture ("socho ek 10 × 10 ka grid…"), true over any screen; draw what a template can (tenths on
  `number-line-zoom@1`, a part shaded on `fraction-parts@1`, up to its limits) and let the captions name what is drawn.
  The template gap is noted for ST in QUESTIONS (no answer needed).
- **S6. ST's straight angle (main, 11:17 UTC).** With the tools branch merged, `lines@1` { kind: "cross", straight:
  true | "?" } writes 180°: M3 (main's M5) no longer holds. c7-ch05-t01 applies it where a crossing's reason says 180°
  (ST REPORT §5), in a fixer pass read like any other; c7-ch05-t02 uses it from the start.
- **S7. M7 and the bill card (c7-ch03-t01 s3 e4, the fixer's question).** M7 covers a card where saying the number
  says the key. Here the key is "₹3 aur 8 paise" and the trap is reading 3.08 as 80 paise: saying "3.08" does not say
  the key, so it is not M7's case, and R10 holds: the number stays spoken (as the fixer kept it). Not sent to main.
- **S8. Main's M8 and M9 (11:33 UTC).** Ready = all seven modes as a member of the six lists (AGENTS.md). At ready,
  one commit adds the topic to `STANDARD_STAGED`, `D32_READY`, `D33_READY`, `D34_READY`, `D35_READY` (and
  `D32_PICTURES_READY` only if no card needs a `PICTURE_NONE` entry; else the cards are listed for main). Measured
  11:40 UTC (error lines, full bar / without the pictures list): ch02 9/9 (fixer's working copy; worked-board values
  not drawn); ch03 41/27; ch05-t01 46/20 (26 picture rows on lines@1); ch05-t02 40/19. S2's "corrected" reading was
  the wrong one: the first measurement (six lists) was the real bar. The rows go to each topic's next fixer pass, read
  like any other.
- **S9. c7-ch03-t01 after the fourth read (to converge).** (a) B3: the reader showed an honest drawing exists for s2 e2
  (0.62): a titled `wholes@1` strip of another tenth (0.3 to 0.4, 5 coloured, no tenths label), passing all seven modes
  on a scratch copy: use it; the card leaves the M8 list. (b) B1: the 0.07 card (how many 0.007s… / tenth against its
  hundredth): every honest drawing of a tenth beside its hundredth shows the key, 10: list it under M8 and remove its
  picture (no PICTURE_NONE entry). (c) B2: the gullak `simpler` is removed if the checker allows it ("or no field");
  else one new handle that ends in paise (counting up from 4 paise to 40 paise). Nothing else changes.
- **S10. Main's M14 (12:24 UTC), amending M9 and S8.** A ready topic joins `STANDARD_STAGED`, `D33_READY`,
  `D34_READY`, `D35_READY` in S7's commit; `D32_READY` and `D32_PICTURES_READY` TOGETHER, in S7 only if no card needs a
  `PICTURE_NONE` entry, else at the merge by main with its entries. Tests pinning the lists (r8-learning-director32 #27,
  r8-learning-director33 #47 and #50, r8-learning-d32-lists #10, and the 020 gate test) fail by the lists' growth alone:
  named in REPORT, never edited; any other failing test is a finding. Applied to c7-ch05-t01 (1f0a93c50). Also new:
  M8's addition (a pictureBoard of ANOTHER number or case by the same method, if it does not show the key by analogy and
  its caption says so), M11/M12 (two same-figure exceptions in the checker; tools branch merged again, 3fd01da62).
- **S11. c7-ch05-t02 after the fourth read (to converge).** (a) B1: the s2 e1 `pointAlt` is said both at the point's
  check-in and as the card's help; three passes found no wording true on both at no cost, and it is cured at the card:
  the check-in row (drv2 s2e1-point-nahi:20) is listed for the walk order (d39 R4), the field stays. (b) B2: s3
  remediation[0].simpler takes a handle neither the say nor the sayAlt (paper corner) uses: the straight line's halves
  ("crossing par dono taraf ke angle barabar hon, toh har ek 180° ka aadha, 90°"), ending on the card's question. (c) B3:
  s3 remediation[1].simpler counts the difference in millimetres (each 0.1 cm is 1 mm), ending on the card's question
  in cm. (d) C: the clock's Hindi form says 12 (R10). Nothing else changes.
- **S12. Main's M20 (answer to Q7): relabel letter options.** A single letter is a bad option label in a voice lesson
  (the grader drops "a" as an English article, `canon("A")` is empty; a spoken "A" is heard as "ye"/"eh"). Name the
  options by something a child says aloud and the grader keeps (the stories' own names, or pehli/doosri), key and
  accept forms rewritten to match, no accept form a wrong answer could be said with. Then for the changed cards only: a
  reader who hears just those cards and their help and told-answer turns; blind re-solve; seven modes; the G4 and W3
  walls on a scratch copy with the topic in STAGED; all clean. S7's scan of every key, accept and wrongIfMis
  (empty canon or a single letter): c7-ch02-t01 s3 e2 (key A) and s3 c1 (key B); c7-ch05-t02 s1 remediation[0].then
  (key "pair B", accept "B") and s2 remediation[0].then (key "crossing B", accept "B"); c7-ch03-t01 and c7-ch05-t01
  none. In c7-ch02-t01 prefer the stories' own names over pehli/doosri: "pehla/doosra" already names the sums of s2
  (cold read B3, one name for one thing).
