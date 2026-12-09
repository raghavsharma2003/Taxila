# S7 report, round d41: the four class 7 staged scripts (2026-12-09)

Branch `claude/r8-d41-c7` (from `claude/r8-d41-base` 186ddcdd; main's tools branch merged twice, 2d106c2c5 and
3fd01da62). Log with every agent id: `NOTES.md`. Rulings: `RULINGS.md` (main's M1–M14 as received, S7's S1–S11).
Questions sent: `QUESTIONS.md` (Q1–Q6; Q5 corrected). Per-topic files: `changes/<short>.md`, `reports/*-<short>.md`.

All four topics are ready: the last read of each says "Ready for a judged run: yes", every card is blind-solved after
its last change, and each has joined the lists main's M9/M14 allow it to join in a session.

## Per topic

| | c7-ch02-t01 | c7-ch03-t01 | c7-ch05-t01 | c7-ch05-t02 |
|---|---|---|---|---|
| checker before (plain / --standard / --d36) | 1 / 47 / 2 | 1 / 52 / 2 | 2 / 52 / 3 | 1 / 56 / 2 |
| after, real checker, plain / --standard / --d36 / --d33 / --d34 / --d35 | 0 everywhere | 0 everywhere | 0 everywhere | 0 everywhere |
| after, `--d32` | 0 | 1 (M8 card) | 1 (M8 card) | 4 (M8 cards) |
| walk gate (dry.sh) | matrix 0; gated only steering 16/18 (M4) | matrix 0, check 0 | matrix 0, check 0 | matrix 0; gated only steering 16/18 (M4) |
| reads (A/B found) | cold 0/11 → reread 1/5 → third 0/1 → fourth **yes** | cold 1/13 → reread 2/5 → third 1/4 → fourth 0/3 → fifth 0/1 → sixth **yes** | cold 2/15 → reread 0/8 → third 1/2 → fourth **yes** | cold 2/8 → reread 1/10 → third 0/3 → fourth 0/3 → fifth **yes** |
| blind solve | 21/21, 3/3 worked; no rewrite | 25/25, 3/3; no rewrite | 26/26, 3/3; s2 e2 rewritten ("ka jod"), re-solved | 25/25, 3/3; s1 e1 rewritten ("neeche"), re-solved |
| lists joined in S7 | STANDARD_STAGED, D32_READY, D32_PICTURES_READY, D33/34/35_READY (8b5ff784a) | STANDARD_STAGED, D33/34/35_READY (fe74d1fe9) | STANDARD_STAGED, D33/34/35_READY (5f5eaba4e, 1f0a93c50) | STANDARD_STAGED, D33/34/35_READY (0a7efc5ba) |
| D32 pair | joined | at merge (M8) | at merge (M8) | at merge (M8) |
| asked worked steps | yes, all three | yes, all three | yes, all three | yes, all three |

Per topic, the authors' measures (words per turn, turns over 45/60, pending predicates) are in
`reports/author-<short>.md`: longest turn fell from 87–119 words to 62–73 in every child's walk; pending (ungated)
predicates fell from 26–36 to 13–18 per topic.

## Cards listed for main under M8 (pictures removed; no PICTURE_NONE entry added)
- **c7-ch03-t01 s2 c1** (how many 0.07 make 0.7): a tenth drawn beside its hundredth always shows it 10 times, the key;
  another number by the same method shows 10 by analogy.
- **c7-ch05-t01 s1 c3** (a new line making two equal angles on a straight line): two equal angles on a straight line
  always draw the right angle, the key.
- **c7-ch05-t02 s2 remediation[0].then** (which pair is perpendicular, A 85° or B "dono tirchhi" 90°): an honest drawing
  shows B's tilted 90° beside A's 85°, the key; angle@1/lines@1 keep one line level, so B can only be drawn upright,
  the misconception's look.
- **c7-ch05-t02 s3 c1** (does the turned set-square fit): the turned tester fitting is the key; the unturned one not
  fitting is the trap.
- **c7-ch05-t02 s2 c2** (is a turned X still perpendicular): any drawing of the turned X shows its 90°, the key (or an
  upright plus, untrue).
- **c7-ch05-t02 s3 e3** (five lines 2 cm apart: how far first to last): five lines drawn show the four gaps, the route
  to the key.
Each was read and agreed by a later reader (third/fourth/fifth reads). Each topic enters `D32_READY` and
`D32_PICTURES_READY` with its entries at the merge (M14).

## Gated rows that are the walk's (M4)
- c7-ch02-t01, steering 16 `orderParts` + `partOnce` ("Iski aur koi tasveer mere paas nahi hai. Theek hai, ab agli
  baat dekhte hain. Kitaab mein '9 less than 45'…"), steering 18 `orderDisplaced` (knock-on): a second picture request
  after e1's key with its picture spent; the walk poses e2's card without e2's point. Kind (a); cutting the point to
  six words did not move it.
- c7-ch05-t02, steering 16 `orderParts` + `partOnce`, 18 `orderDisplaced` ("Iski koi aur drawing mere paas nahi hai."):
  the same kind (a) path after e1's key.
- c7-ch05-t01 steady 44 `returnLed` (Q1) and c7-ch03-t01 offtopic 28 `replyPointCardNext` (Q4, "may be the
  predicate's": a caption answering a picture request is not in `BEFORE_HELD_CARD`) were gated in the authors' walks and
  went away with later script changes; listed here because main ruled on them.

## For the walk order (rows the readers listed as the walk's, d39 R4)
- Help turns ending "Ab tum batao." / "Jo bhi socha hai, woh bol do." with the question unsaid: ch05-t01 steady 8,
  stuck 44/64, steering 14; ch05-t02 s3rem0-miss:52, s3rem1-miss:54, offtopic 26; ch03 s3y-27 50, c6-miss-pic 22.
- `thenHelpOtherBoard` (a remediation's sayAlt said as help at its follow-up card): ch02 stuck 52/62, steering 54;
  ch03 ×8; ch05-t01 ×7; ch05-t02 stuck 40/42.
- `ownStepWorkedHelp`: ch02 stuck 32; ch03 offtopic 18; ch05-t01 offtopic 18.
- `returnColdAfterVerdict`: ch02 stuck 38, steering 44 ("Cricket mein tum kya-kya ginte ho?" straight after a verdict);
  ch03 ×2; ch05-t02 steering 44.
- `pointNoFit` (park, start and aside lines push a card out of its point's turn): ch03 ×7, ch05-t02 ×8.
- A pointAlt said both at the point's check-in and as the card's help: ch05-t02 drv2 s2e1-point-nahi:20 (S11a).
- The picture caption the walk takes after a remediation (`viewCaptionOf` reads the remediation's caption while the
  next card's board is held): ch02 drv2 s3e1-550-pic 38.
- A second "picture dikhao" at the teach-back throws at `server/director/propose.js:746` ("help (end:teachback,
  picture) said over compare@1 … not the board up"); the same drive throws on c6-maths-ch07-t03 (ch02 third read).
- A wrap reply that hears "mushkil" by name (R1), all four topics; `tiredBye` is code's fallback (ch05-t01 stuck 79).
- The walk's go-on line stacked with a script's afterAside ("achha" twice): fixed in ch05-t01 by dropping the
  script's "Achha,".

## Tests
- Gates (CLAUDE.md) at 439e4d052's tree: `npx tsc -b` 0; `npx vite build` 0; `node scripts/check-prompt-budget.mjs` PASS;
  `npm run test:all` (CI=1, no database): 8541 tests, 8517 pass, 9 suites fail, every one accounted for below. After the
  last script edit (0a7efc5ba) the staged-script tests (cards-hear, d32-lists, picture-turn, board-ref, staged-eval,
  card-stated) were re-run: 73/74, the one failure the d32-lists pin below. The single-process `DATABASE_URL= npm test`
  is main's integration step and was not run here.
- Failing suites and why:
  - by the lists' growth alone (below): `r8-learning-d32-lists`, `r8-learning-director31`, `r8-learning-director32`,
    `r8-learning-director33`, `r8-learning-director34`;
  - pins this branch's old c7-ch05-t01: `tests/r8-d41-templates.test.mjs` #19 "straight: the checker on a script that
    uses it — c7-ch05-t01 s1 e1's reason states 180 over a board that now draws it" (it strips `straight` from s1 e1's
    answer board and expects one "180 said over a crossing" line; the fixers redrew s1's boards and reasons, so 0). ST's
    test against S7's script: named, not edited; main re-pins at merge;
  - pre-existing, not from these scripts: `r8-d40-056a` and `r8-d40-056d` (ENOENT on
    `docs/design/round7/rounds/d39/drives/*.json`, files not in the repository) and `gate-reads-no-docs` (it lists those
    two tests' reads of docs/).
- The tests that pin the ready lists fail by the lists' growth alone (M14; named, never edited; main re-pins at merge):
  `tests/r8-learning-d32-lists.test.mjs` "d32 lists: D32_READY and D32_PICTURES_READY hold the same nine topics, each
  once"; "020 the gate: on for the six live scripts and the rewritten staged one…"; `r8-learning-director32` #27
  "021 rule 3 and 5: D33_READY holds the nine rewrites…"; `r8-learning-director33` #47 "022: D34_READY is the nine
  scripts…" and #50 "023: D35_READY holds the nine scripts of round d35…".
- `tests/r8-d40-056a.test.mjs` fails at the base too (a d39 drive file it reads is missing), not from these scripts.
- No test pins these four scripts' words or counts (authors' and fixers' runs of the brief's four test files: all pass).

## What is left, and why
- The six M8 cards above: main's to enter (PICTURE_NONE and the D32 pair) at the merge.
- Small C rows readers left by choice: ch05-t02 "12" said twice at steady 46 (the checker requires 12 in the problem
  and in the asked step's Hindi form); ch03 the Hindi forms' bookish words partly cleared (C2), "lambi" kept; ch02 the
  close does not repeat the expression (shape@1 cannot hold it, Learning 023 rule 1).
- A judged run (the model on the four children) is the next step; nothing here called a model.

## The G4 wall (main's M18, 2026-12-09)
- Run: `tests/r8-script-cards-hear.test.mjs` copied to an untracked scratch file beside it, `STAGED` set to the four S7
  topics, the two count asserts that pin `STAGED.length` dropped in the copy only (the test is not edited; the copy
  was deleted). `CI=1 DATABASE_URL= TEST_DATABASE_URL= node --test <copy>`.
- Found and cured (an A): c7-ch02-t01 s3 e2 (key "A"): the accept forms "kahani A" and "story A" canonicalise to
  "kahani"/"story" (the grader drops "a" like the English article), so a bare "kahani", which names no story, was read
  correct. Both accepts removed (55bac0f1f). After: "kahani" → no_evidence, "A"/"a"/"A hoga" → correct, "B" →
  misconception, "kahani A" → no_evidence (the model lane decides). Card re-solved blind by a fresh solver
  (`a69805f57b1cf4778`): A, no flag. Seven modes 0; walk unchanged (gated only steering 16/18, M4).
- After the fix: test 048 (G4) passes for all four topics (10 scripts, 287 cards, 5037 right forms, 0 graded wrong;
  8539 wrong forms, 0 graded right). All other tests in the file pass except 050 W3, which lists three rows, all on that
  same card: "A hoga", "A hogi", "A hai" → correct. Those are the key said with a filler, not a wrong reply: `canon("A")`
  is empty, so the wall takes the prompt's option "A" for a wrong one. Sent to main as Q7 (QUESTIONS.md), with the
  script cure if main wants it (relabel the two stories of s3 e2 / s3 c1 away from the letter A). Also noted, not
  failing: on s3 c1 (key "B") "a b" is read correct for the same reason.

### The G4 wall, after main's M20 (relabel letter options)
- Scan of every key, accept and wrongIfMis in the four scripts for an empty canon or a single letter: c7-ch02-t01 s3 e2
  (key A) and s3 c1 (key B); c7-ch05-t02 s1 remediation[0].then (key "pair B", accept "B") and s2 remediation[0].then
  (key "crossing B", accept "B"). c7-ch03-t01 and c7-ch05-t01: none.
- c7-ch02-t01: stories renamed by their children: s3 e2 Meenu (key) / Golu, s3 c1 Bablu (key) / Pinki (8f8b7e7ca); the
  relabel read found the told answer's `why` no longer said which story fits (B1), fixed (c6df5e916): each why names
  the key's story and ties it to the expression's block; "Golu ki kahani"/"Pinki ki kahani" now graded as the mix-up.
  Reads: `reports/relabel-c7-ch02-t01.md` (B1) → `relabel2-c7-ch02-t01.md` **Ready: yes** (one C left: the reteach
  after the told why says its Golu half again). Blind: both cards re-solved by a fresh solver (Meenu, Bablu).
- c7-ch05-t02: pehli jodi / doosri jodi (key doosri jodi) and pehli crossing / doosri crossing (key doosri crossing)
  (61329a5df); the relabel read found the Hindi form's "jagah" (A1) and the prompt's colons breaking the option parse
  (B1), fixed (1dbe72ec7). Reads: `relabel-c7-ch05-t02.md` → `relabel2-c7-ch05-t02.md` **Ready: yes** (C: "first one"
  in English goes to the model). Blind: both cards re-solved (second, second crossing), s2 again after its rewording.
- Final run (all four topics in a scratch `STAGED`, the two count asserts dropped in the copy): 24 of 24 tests pass;
  G4 287 cards, 5054 right forms (5049 correct, 5 to the model), 8577 wrong forms, none graded right; W3 96 word-keyed
  cards, 15112 dressed wrong replies, none right. Q7 is closed by M20. Real checker after: plain, --standard, --d36,
  --d33, --d34, --d35 0 for all four; --d32 0 / 1 / 1 / 4 (the six M8 cards); --all 0.
