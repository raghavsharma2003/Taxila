# Session S5 (round d41, class 5): report

Branch `claude/r8-d41-c5` (from `claude/r8-d41-base` 186ddcdd; merged main's tools branch 984c08bb and SK's checker at
ead22d3f). Log `NOTES.md` (every agent id and commit), rulings `RULINGS.md` (S5-1..5 and main's M1..M16 as they bind
here), questions `QUESTIONS.md`, agents' task lines `PROMPTS.md`, reports `reports/`, field lists `changes/`, blind
packets and answers `blind/`, first runs of M9's extra modes `m9/`.

## Per topic

Checker: error lines in plain / --standard / --d36 before (base) → after, plain and --d36 now as members (no quick lines);
the four extra modes (M9) after, run as `--standard --d3N` or as members. Walk gate: `dry.sh` on the final script.

| topic | checker before | after (7 modes) | walk gate | reads (verdict) | blind | lists joined |
|---|---|---|---|---|---|---|
| c5-maths-ch01-t01 | 4 / 49 / 5 | 0 / 0 / 0; d33 d34 d35 0; d32 19 = PICTURE_NONE | 0 | cold, 2nd, 3rd … 7th: **yes** (6th, 7th) | 23/23 + teach-back; 3/3 worked; 1 flag kept (M7) | STANDARD_STAGED, D33, D34, D35 |
| c5-maths-ch03-t01 | 2 / 59 / 3 | all 0 | 0 | cold, 2nd, 3rd, 4th, 5th: **yes** | 22/22 + teach-back; 3/3; no flags | all six |
| c5-maths-ch03-t02 | 0 / 64 / 1 | 0 / 0 / 0; d33 d34 d35 0; d32 4 = PICTURE_NONE | 2 walk rows (M4) | cold … 5th: SEE BELOW | SEE BELOW | SEE BELOW |
| c5-maths-ch05-t01 | 66 / 112 / 67 | 0 / 0 / 0; d33 d34 d35 0; d32 3 = PICTURE_NONE | 0 | cold, 2nd, 3rd, 4th: **yes** | 25/25 + teach-back; 3/3; no flags | STANDARD_STAGED, D33, D34, D35 |
| c5-maths-ch13-t01 | 2 / 60 / 3 | 0 / 0 / 0; d33 d34 d35 0; d32 4 = PICTURE_NONE | 5 walk rows (M4) | cold … 5th: **yes** | 24/24 + teach-back; 3/3; 1 flag kept (open card) | STANDARD_STAGED, D33, D34, D35 |
| c5-maths-ch13-t02 | 3 / 65 / 4 | all 0 | 6 walk rows (M4) | cold … 4th: **yes** | 26/26 + teach-back; 3/3; teach-back flag → rewritten, fresh solve agrees | all six |

Every script got the whole v2.4 set (teachback, wrap with R1-true ack forms, second wordings, reasks, did, covered,
captions, the four seam joints) where it lacked it (S5-3, M2), and asked worked steps (M1). c5-maths-ch05-t01 was
upgraded in place, not rebuilt (S5-1). Measures (words per turn, turns over 45/60) per topic: `reports/author-*.md`.

## PICTURE_NONE lines for main (M8/M9/M10: each topic joins D32_READY and D32_PICTURES_READY at the merge)
- c5-maths-ch01-t01 (19, agreed by the fifth reader; s1.c2 took an M8 picture instead): s1 own step, s1 worked step 1
  (a place chart draws the digits asked); s2 e1, e2, e3, the follow-up card, c1, c2, c3, worked step 1, own step (a
  lakh/hazaar chart draws the grouping asked); s3 e1, e2, the follow-up card, c1, c2, c3, worked step 1, own step (a
  drawing of two numbers shows which is bigger, or another pair settles it by analogy). Lines: `reports/fixer-c5-ch01-t01.md`.
- c5-maths-ch05-t01 (3, agreed by the third reader): s1 worked step 1 (any drawing names the unit, "metre"); s2 worked
  step 1 (any drawing marks the part not yet in metres, "4 km"); s3 e2 (any drawing puts tower and 1 km in one unit: "kam").
- c5-maths-ch13-t01 (4, agreed by the third reader): s1 c2 (any count drawn going on gives "haan"); s1 rem0.then and
  s2 rem1.then (hops start at the jump, so a smaller number is never landed on: "nahi"); s2 c2 (lists drawn from their
  first number show nothing below them: "nahi").
- c5-maths-ch03-t02: SEE BELOW.

## Gated rows that are the walk's (M4)
- c5-maths-ch05-t01 offtopic 24 replyPointCardNext ("may be the predicate's": BEFORE_HELD_CARD knows no caption) and
  offtopic 26 boardOfSaidPart (main's answer to Q4); not on the final paths, listed as seen. Drives: skillRemediation on
  named wrong answers (e2cm2000 6/8/10, c2cm3000 16/18/20, e3six2 26/28/30, e3pic 28/30): the predicate does not read
  `wrongNamed` (third reader, d26-predicates.mjs 121–136).
- c5-maths-ch13-t01: steady 10 keyWithWordingUnsaid; steering 16/18 orderParts, partOnce, pictureDrawn, orderDisplaced.
- c5-maths-ch13-t02: steering 16/18 orderParts, orderStays, partOnce, orderDisplaced; offtopic 12 returnLed; steady 54
  skillRemediation.
- c5-maths-ch03-t02: steering 16 orderStays, partOnce, captionPart; stuck 52 returnInsideWorked.

## Replies the grader marks wrong (M16, S5-5)
The grader (`classifyFast`) is comma-blind, reads a word key by its value (lakh and hundred-thousand readings meet),
grades two-number replies incorrect, sends option words and method-phrased replies to the model, and matches accept forms
by containment (a question that repeats an accepted form, "kya hain?", grades right). Rows per topic are in the last
fixer and reader reports; the ones named: c5-ch01-t01 (option words "baad wali", "doosri"; "107,040" right by
comma-blindness); c5-ch05-t01 ("kuch secondon ka" to the model: accepting it trips Learning 019 A.1); c5-ch13-t01
("aur 12 minute baad", "24 minute baad"); c5-ch13-t02 ("8 aur 5", "34 factor hai", "17", "ek baar likhenge");
c5-ch03-t02 ("kya hain?" by containment; method replies listed in its fixer's third pass).

## Waiting on main
- Q6 (list keys' wrongIfMis vs the checker's first-number rule): c5-maths-ch13-t02 s1 c3 ("1, 3, 27" grades incorrect)
  and s2 c3 ("1, 2, 4, 8, 32" to the model); through them s1 rem2 and its follow-up card. Listed "waiting on S5 Q6".
- Q2 (no rush): a clock-face board; c5-maths-ch03-t01 now uses twelve-part `wholes@1` circles lit by `shadeAt`.
- Q3 / grader: comma-reading (c5-maths-ch01-t01 cards ask groups, counts and choices instead).

## Tests that pin lists (named, not edited)
Adding the topics to the lists turns these red, as expected; main repins them at the merge:
`tests/r8-learning-director32.test.mjs` #27 (D33_READY "nine"), `tests/r8-learning-director33.test.mjs` #47 (D34_READY),
#50 (D35_READY), `tests/r8-learning-d32-lists.test.mjs` #1/#10 (D32 lists "nine"; the two lists stay equal).

## For the next walk order
- R1: a wrap reply that hears "mushkil" by name (every topic).
- "Ab tum batao" with the question unsaid after help or a picture (all topics; rows in the readers' reports).
- thenHelpOtherBoard, pointNoFit, ownStepWorkedHelp, vpcWhole, returnColdAfterVerdict (pending rows, per topic).
- `noPictureLine(…, { first: true })` always takes form 1.
- The grader's readings above.
