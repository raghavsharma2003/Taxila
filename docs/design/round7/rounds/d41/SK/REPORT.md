# SK report: the checker rules round d39's readers applied by hand (round d41, 2026-12-09)

Branch `claude/r8-d41-checker` from `claude/r8-d41-base` (186ddcdd). Order: `../ORDER-checker.md`. Log: `NOTES.md`. Cold review:
`review-cold.md` (an agent that built none of it) and what was done about it, at the end.

All seven rules are in `scripts/lesson-scripts/check.mjs`, in the section "Round d41" above the CLI block. Each has a comment that
names its source and the rows it was found on, and returns hits (`…Hits(s)`). `d41Errors(s)` turns rules 1–4, 6 and 7 into errors
for every v2.3 script (it is the last entry of structureErrorsV2's v2.3 list). Rule 5 changes what `d30Errors` reads, so it has no
gate of its own. The gate is row by row: `D41_SEEN` lists each row where a rule fires on a live script or a worked staged one,
with the values it was seen with. A listed row is skipped only for those values (a new value there is held), and `--d41` prints it as an `N41` line. Every other row of every script is held. If a listed row stops firing,
that is an error ("take it off the list"). I changed no script.

## The rules as built

| # | function | what it holds | gate | test (`tests/r8-d41-checker.test.mjs`) |
|---|---|---|---|---|
| 1 | `remediationCardValueHits` (with `routedCards`, `fractionsNamed`, `lowestTerms`) | A remediation's `say`, `sayAlt` and `simpler` never name, and its `board` and `sayAlt.board` never draw, a fraction or key of a card that routes to it. Routing uses compile.js's `remedy` lookup: the cards of the skill whose `targets` is the remediation's, read through `routedCards`. They also never name the own then-card's key, or that card's compared fractions in lowest terms. | d41Errors + D41_SEEN | s3 rem[1] of c6-ch07-t03 as it stood at b49c1daf fails (9/12 and 3/4: said, sayAlt, drawn). Today's script passes. |
| 2 | `wrongIsNextKeyHits` (with `walkCards`, `keyValueOf`, `unitIn`) | A card's named wrong answers (`wrongIfMis`, `wrongAnswers[].answer` and accept forms) are never the key or an accept form of the next card the walk poses. | d41Errors + D41_SEEN | The own step of c6-ch07-t01 s2 with "7 dost" (444ccd26) fails against c1's "7 hisse". With "8 dost", as today, it passes. |
| 3 | `answerLabelHits` | An answer board's `wholes[].title` or `bars[].label` fraction n/d sits on a whole or bar of d parts, or some whole or bar of the board has d parts. | d41Errors + D41_SEEN | c5-t03 s3 rem[1].then titled "2/7 = 4/14" over 7 parts (ee70e8f7) fails. "2/7" passes, and so does "1/4 = 2/8" beside an 8-part whole. |
| 4 | `remediationBarsUnsaidHits`, sharing `scriptLineSays` (board-first.js) | A remediation's `say` (and a `sayAlt` with its own board) over fraction-bars@1, wholes@1 or fraction-parts@1 names every bar or whole drawn: its coloured parts of its parts, as the fraction or as the two counts, or its uncoloured count. | d41Errors + D41_SEEN | c6-ch07-t03 s1 rem[0]'s say at 34d1d7af passes `scriptBoardSpoken` (the gap) and fails here. Today's say passes. |
| 5 | `captionViewOf` (calls `pictureTurn`), `deadCaptionLines`, read by `d30Errors` A.1 | Main's ruling on Q1: a caption is held against the view the walk would hold, which is what `altCall` draws and `pictureTurn` lays out at some band, read through the walk's own functions. A caption over a board whose altCall view `pictureTurn` lays out at no band is never heard. It is listed as `D41 dead text: <field>` (`--d41`) and is not an error. A board `altCall` draws nothing for is not dead (say.js `noSecond`). | info lines; A.1's refusal of a wrong kind over a dead board and A.3's "write none" stay (main on Q2: a dead caption must still be true of the held board) | c6-ch07-t01 s1 e2 (wholes@1 as:bar): altCall draws circles, `pictureTurn` lays out none, so its caption is dead text and a "line" caption there is still refused. c5-t02's worked board is laid out (circles), so a line caption fails against it. c6-ch06-t01 has exactly one dead caption, and the nine live and worked scripts have 7 between them. |
| 6 | `remediationWordNumberHits` (with `numbersSaid`, `numberWordsSaid`) | A remediation's `simpler` says no number word outside its givens (its say, as v22Errors reads them). The digits stay v22Errors'. | d41Errors + D41_SEEN | c5-t01 s1 rem[0].simpler, the live source row, reads as 2 and 3. Without those numbers it passes, and a given's ordinal counts as given. |
| 7 | `askingNumberHits` (with `boardWrites`) | R10: the turn that asks says the numbers it needs. See the next section for what it reads. | d41Errors (no row listed) | c6-ch06-t01 at 4912d742: the triangle's sides are on the board only, so it fails. Today's card passes. All four R10 askings at 4912d742 fire (triangle, rectangle, khet, kyari). |

Shared readings, each with a test:
- `numbersSaid` reads number words: Hindi-English as the scripts write them, plus English.
  - "do" counts only before a thing counted ("mila do", "bata do ki" are verbs).
  - "ek" and "aadha" count only for rule 4.
  - "the two" and "other two" are "both", not a count.
- `fractionsNamed` reads "a/b", "b mein se a" and "a out of b".
- `keyValueOf` returns null unless the form is a single number or fraction, so "paanch bata teen", "5 tihaai", "ten twelfths" and "2 se guna" are not values.

How rule 7 reads R10 (it fires on none of the six live scripts):
- **Which numbers count:** those the asking's posing board writes (labels, side values, items) that its answer's computation uses. A number counts if:
  - its own reason says it (`why`/`whyShort`; for a worked problem, `why` and `answer`); or
  - the key is the sum of the board's numbers (the khet, where the reason says only "29 m").
- **What it leaves out:** the key itself; a constant a `mustSay` before the asking states in a relation; the unit facts (60, 90, 100, 180, 360, 1000).
- **What counts as said in the turn:**
  - a card: with its beat's point;
  - a follow-up card: with its remediation's say;
  - a check or the closing question: alone;
  - an own step: with the worked problem and the steps told before it (R10 names "the problem");
  - a worked problem: alone, less the numbers its steps work out.

The board-first.js change is a refactor that keeps behaviour. `scriptBoardSpoken` now calls the exported `scriptLineSays`, which holds the reading it had inline. `tests/r7-board-ref.test.mjs` and `r8-learning-director27.test.mjs` still pass.

## Where the rules fire (all 34 scripts)

Live and worked scripts: each row below is in `D41_SEEN` and was left unchanged, as the order asks.

| rule | script | row | why |
|---|---|---|---|
| 1 | c4-maths-ch05-t01 (live) | s2 rem[0].sayAlt | It names 1/3, which is s2 c1's key ("toh bhi uske laddoo 1/3 nahi ban jaate"). |
| 1 | c5-maths-ch02-t03 (live) | s2 rem[0].sayAlt and .board | It names ("3 hisson mein se 1") and draws 1/3, s2 c1's own fraction (1/3 = ?/12). |
| 1 | c5-maths-ch02-t03 (live) | s3 rem[0].sayAlt | It names 1/4 and 2/8, s3 e1's two fractions, and says they are the same ("bas naam alag hain: 1/4 aur 2/8"). That answers e1. |
| 2 | c4-maths-ch05-t01 (live) | s2 e1 | The wrong answer "2" is s2 e2's key (2 groups). |
| 2 | c4-maths-ch05-t01 (live) | s3 e3 | The wrong answer "2 tukde" is the key of the s3 worked step 1 (2 tukde). |
| 3 | c5-maths-ch02-t03 (live) | s2 yourStep.answerBoard | Titled "3/5 = 6/10 = 9/15" over one whole of 5 parts. |
| 3 | c6-maths-ch07-t03 (worked) | s1 rem[1].then, s2 c1, s2 rem[0].then, s2 rem[1].then, s3 rem[1].then | Titles "4/7 = 8/14", "4/7 = 12/21", "2/9 = 6/27", "3/7 = 6/14" and "3/4 = 15/20" each sit over 7, 9 or 4 parts. |
| 3 | c6-maths-ch07-t03 (worked) | s2 e1.answerBoard | Label "15/20" on a bar of 4 parts with 3 shaded. |
| 4 | c5-maths-ch02-t03 (live) | s2 rem[0].say | "Patti ka har hissa 2 mein kaato…" is said over 1/3 and 2/6 bars and names neither. This is the same fault the order cites from c6-ch07-t03. |
| 4 | c6-maths-ch07-t03 (worked) | s1 rem[1].say | "Aadhi rangeen patti ke har hisse ko chaar mein kaato…" is said over 1/2 and 4/8, and 4/8 is not named. |
| 6 | c5-maths-ch02-t01 (live) | s1 rem[0].simpler | The source row ("do gaps … teen gaps … do marks"). The fixer kept the field. |
| 6 | c5-maths-ch02-t01 (live) | s2 rem[2].simpler | "do number mein bolo … do jagah … do alag number": 2, and the say has none. |
| 6 | c6-maths-ch06-t01 (live) | s3 rem[0].simpler | "chaar bhujaon ko do jodiyon mein": 4 (and 2 in the en), and the say has none. |

Rule 7 fires on no live or worked script. Rule 5 is an information line: the 7 dead captions above, in the limits section.

Batch scripts (for S4 to S7 at the merge; I changed none of them):

| rule | script | row |
|---|---|---|
| 2 | c6-maths-ch07-t05 | s2 c1: the wrong answer "3/8 litre" is s2 c2's key "3/8 litre". |
| 6 | c4-maths-ch07-t01 | s2 rem[1].simpler: "teen ₹100 ke notes" (3); the say has ₹300 and no 3. |
| 7 | c5-maths-ch13-t01 | s2 c2: the board writes "4, 8, 12"; the reason uses 8 and 12; the card says only 4, 6 and 2. s2 c3: the same for 12. |
| 7 | c7-maths-ch05-t02 | s1 rem[0].then: the board writes "doori 3 cm aur 4 cm" and "2 cm"; the card says "Board ke dono pair dekho". |

Checker before and after:
- live `--all`: the output is byte-identical to the baseline, and the exit code is 0.
- The three worked staged scripts: identical output in plain, `--standard` and `--d36`, and each exits 0.
- Batch: c4-ch07-t01 plain goes from ok to FAIL (rule 6). c6-ch07-t05 gains one error in each mode (rule 2). c5-ch13-t01 gains two rule 7 errors per mode, and c7-ch05-t02 one.

## What could not be made precise, and why
- **Rule 7 under-reads by design.** The checker cannot see a key's computation, so it counts only the board numbers the card's own reason says, or all of them when the key is their sum. Some faults are missed: an asking whose reason recites nothing ("a reason need not recite a sum the board shows", R10) and whose key is not a plain sum. A number a `mustSay` before the asking states in a relation ("1 m = 100 cm") is exempt as a constant, so a relation-stated number reused as a given would be missed too. A broad reading (every number the board writes) fires 131 times on the 34 scripts. Most of those hits are scale ticks, place-value digits, numeral-reading cards whose numeral must stay on the board (`spokenKeyErrors`), the point's example strips under a card about another strip, and step results. None of these can be told from a given without the computation. So the rule leaves out:
  - scales (number-line-scale@1, fraction-line@1, number-line-hop@1) and place-value@1;
  - cards whose prompt asks how a numeral is read, written or named;
  - asked steps (R10 names none).
- **Rule 5 follows main's rulings (Q1 and Q2, both answered).** On the 34 scripts no board's second view depends on band or language (1882
  boards), so "laid out at some band" gives what `viewOf` gave, and no verdict changed. The fixer's c6-ch07-t01 circles caption is
  dead text, not true. There are 7 dead captions:
  - live: c5-ch02-t03 s3 e2; c6-ch06-t01 s3 e3; c6-ch07-t01 s1 e2, s1 c1, s1 rem[0];
  - worked: c4-ch01-t02 s3 e2; c6-ch07-t03 s2 e2.

  The ruling says "neither refuse", but `tests/r8-learning-director29.test.mjs` 018 A.1 (which main says stands) refuses a dead
  caption naming a wrong kind, so I kept that refusal and asked. Main's answer to Q2: keep both refusals and the test, and keep the dead-text line in addition, because a dead caption becomes heard the day a band or the picture rule changes.
- **For the walk order:** on such a board (c6-ch07-t01 s1 e2's titled strips), a picture request draws the held board alone, and say.js says no authored caption, because `altLine` is null and `noSecond` is false while `altCall` gives a view. The caption the checker now accepts is therefore never heard there. That is the walk's row, not the script's.
- **Rule 2 reads numbers and fractions only.** A two-way card's word options ("kam"/"zyada", "haan"/"nahi", "dono barabar", "obtuse") are often the next card's key in the worked c4-ch01-t02 and in the batch. Naming them gives no value away, so the rule does not read them. An asked step's `wrongIfMis` is never read by the walk and its `whyAlt` never said (to-brain 052 B3, the checker's own F line), so an asked step names no option.
- **Rule 1 small numbers.** The own then-card's key is read only when it is a fraction or a number above 10, the same reading as `remediationKeyErrors`. A whole number of 10 or less in a teaching line ("3 se 4, aur 4 se 5" before a key of "4 cm") is too common to read.

## Gates run (on the final tree, 8e31a738 code)
- `node scripts/lesson-scripts/check.mjs --all` exits 0. Its output is byte-identical to the baseline at 186ddcdd.
- The three worked staged scripts exit 0 in plain, `--standard` and `--d36`, with output identical to the baseline.
- `npx tsc -b`: 0. `node scripts/check-prompt-budget.mjs`: PASS.
- `tests/r8-d41-checker.test.mjs`: 21/21 (after M7, S5 Q5, M11 and M12). The 60 checker test files: 704 pass, 0 fail; tsc 0.
- The 59 test files that import `check.mjs` or `board-first.js`, the new one included, ran four at a time: 681 pass, 0 fail.
- `npm run test:all` and `vite build` were not run: the order's gates are the ones above, and the machine has four cores.
- Tests that pin old words or counts of my scripts: none. I changed no script.

## MAIN-RULINGS M7 (after the usage stop, 2026-12-09 11:10 UTC)
M7: on a card whose answer is how a number is read or what a digit's place gives, the number stays on the held board, and every other
given is still spoken. Rule 7 had skipped such cards (place-value@1 boards, and prompts that ask how a numeral is read, written or
named: R10_READ). It now measures them the same way as other cards. Because the checker cannot tell which written number is the one
being read, a miss on such a card is an info line (`R41 …`, printed with `--d41` by `askingReadLines`), never an error. Today: 5 R41
lines, all batch:
- c4-ch04-t01 s1 rem[0].then (7284);
- c4-ch04-t01 s2 e1 (7382);
- c5-ch01-t01 s1 rem[0].then (50, 600);
- c5-ch01-t01 s2 e1 (800);
- c5-ch01-t01 s2 c3 (6).

Each is the number read, so none is a missed other given. Rule 7's errors are unchanged. Test: `d41 rule 7 (M7)`, 18/18 in the file.

## After the stop: S5 Q5 (c5-maths-ch01-t01, s1's own step, key 1,07,040)
This branch merges `origin/claude/r8-d41-tools` (d8edfeb0, a fast-forward: SK's rules and ST's boards).

**(1) One number reader.** The checker has no named reader, but one reading recurs inline in about 15 places
(`spokenKeyErrors`, `earlierKeyErrors`, `ladderRepeatErrors`, `keyValueOf`…): `(\d),(?=\d{2,3}\b)` → `"$1"`. It reads Indian
grouping and western grouping both. The `--d35` pair used the western `,(?=\d{3}\b)`, which turns "1,07,040" into "1" and "07040".
- I named the existing reading once, `ungroupDigits`.
- I routed through it the `--d35` pair, `statedValues` and `drawnValues`, and my own d41 readers (`numbersSaid`,
  `remediationWordNumberHits`, `boardWrites`, `keyValueOf`).
- Other inline copies are untouched: `pointKeyErrors` (594), `ladderRepeatErrors`' sort (3564), and the v22 simpler rule (866,
  already Indian).
- Tests in `tests/r8-d41-checker.test.mjs`:
  - "1,07,040" → 107040 and "12,34,567" → 1234567, each one value;
  - "4,815" → 4815;
  - "3, 4 aur 5" → three values;
  - a `place-value@1` board of 107040 draws 107040.
- Nothing changed in the live or worked scripts: `--all` is byte-identical, and the three worked scripts are the same in plain,
  `--standard`, `--d36`, and `--standard --d35 --rules --d41`.
- The only changed lines are in batch c5-ch01-t01: its `--d35` and `--d36` lines now name whole values ("107040", "609275",
  "205400" …) where they named western fragments ("07040", "09275", "05400" …). The lines for s3 c1 and s3 rem[0].then.why
  ("04500", "09000") go away, because 1,04,500 and 1,09,000 are now drawn.

**(2) The clash, with no rule changed.**
- **How the live scripts satisfy `--d35` rule 1 at an own step whose value is the key: `workedExample.yourStep.answerBoard`.** Rule 1
  (`statedSentences`) reads `workedExample.answer` and `yourStep.why` over `yourStep.answerBoard ?? yourStep.board ??
  workedExample.board`. All 27 own steps of the six live and three worked scripts carry an `answerBoard`, and each draws the key.
  Example: `data/lesson-scripts/c4-maths-ch05-t01.json` `skills[0].workedExample.yourStep`, key 2/5: the posing `board` is
  fraction-parts@1 with 5 parts unshaded, and the `answerBoard` is fraction-parts@1 with 5 parts, 2 shaded.
- **Is `place-value@1` accepted in that field today?** The template is (rule 1 reads 107040 as drawn on `{ value: 107040 }`), but
  not at this step. I tried it on S5's script (57c7d7fb) in a scratch copy:
  - **A `place-value@1` answerBoard, with the step's own `compare@1` board kept.** It cures `workedExample.answer`, but
    `structureErrorsV2` refuses it with "director10 cause #2" (main 2026-11-08, check.mjs ~814): an own step with a board of its own
    keeps its answerBoard on the same figure (`figureOf`: `compare@1{…}` ≠ `place-value@1{…}`).
  - **The same, with the step's own board removed.** Learning 024 rule 1 (`ownStepBoardHits`, `--d36`) refuses it: an own step
    states its board where a step has a `resultBoard`, and s1's two steps do. Taking the board away would also pose the step on step
    2's resultBoard, which lists every digit by place: the key.
  - **A `compare@1` answerBoard ringing an item.** `markGroundErrors` (main on the 361 ungrounded marks) refuses a mark the key does
    not name. Adding an item "1,07,040" changes the figure, which director10 cause #2 refuses.
  - **A `place-value@1` posing board.** It has no parameter to hide its number (`board-ref.js`: `value`, `mark` on answer boards
    only), so W9 (a posing board never draws the key) refuses it.
- **Remaining in every variant:** `yourStep.why` says the groups "07" and "040"; a place-value chart draws digits, not groups. That is
  S5's wording to change (for example "hazaar mein 7, dahai mein 4"). It is not a rule.
- **Proposed smallest change, for main to rule on:** in director10 cause #2, accept an own step's `place-value@1` answerBoard whose
  `value` is the step's key (`keyValueOf`) over a `compare@1` posing board. The chart shows the number the compared parts compose,
  which is the step's answer, and is no other figure's reveal. One condition in the `shown` loop. With it, S5's own step can be cured
  in its script: an answerBoard `{ template: "place-value@1", params: { value: 107040 } }` plus a why worded by digits. Until main
  rules, S5 lists its two lines.

## MAIN-RULINGS M11 (S5 Q5 follow-up): built, and the walk's condition proved
**The exception.** In director10 cause #2 (`structureErrorsV2`, the `shown` loop), an own step (`workedExample.yourStep`) posed on a
`compare@1` board may answer on a `place-value@1` board with no `mark` whose `value` is exactly the step's key (`keyValueOf`, so
"1,07,040" is 107040). Nothing wider.

Tests (`d41 M11`):
- the pair is accepted;
- another value (170040) is refused;
- a marked chart is refused;
- another cross-figure pair (number-line-hop@1) is refused;
- an explain card (not an own step) with the same pair is refused.

`--all` is byte-identical to before.

**The condition.** I ran it on a scratch git worktree: this branch, plus S5's c5-maths-ch01-t01 (57c7d7fb) with
`yourStep.answerBoard = { template: "place-value@1", params: { value: 107040 } }`. The worktree is removed. The drives are kept in
`m11-drives.json`.
- **The offline walk** (`d41/dry.sh`, four children): matrix rc 0, check rc 0, every gated predicate 0. Pending only: pointNoFit 7,
  thenHelpOtherBoard 2, ownStepWorkedHelp 1, returnColdAfterVerdict 1, as on the script without the change.
- **Three driven lessons at s1's own step** (right; missed to the told answer by "pata nahi"; a wrong "1,70,040" then told): every
  gated predicate 0, including `boardChange`, `boardOfSaidPart`, `orderStays` and `keyAnswerBoard`. Pending: vpcWhole at row 4 (the
  e1 card, before the step), and ownStepWorkedHelp at row 14 (the second help, as without the change).
- **Rows read against `held`:**
  - Right, row 12: chars 0–228 are said over the chart (L TTh Th H T O; 1 0 7 0 4 0; "1,07,040"): "Bilkul sahi. Toh poora jawab:
    … numerals mein 1,07,040 hai, kyunki ek lakh chhah ank ka hota hai, toh das-hazaar, sau aur ikai ke khaali khaane 0 se bharte
    hain: 1,07,040." True of the chart. The page switches to c1's board at char 228, at the card.
  - Told and wrong-told, rows 16, 18 and 20, all over the chart (row 16 newly drawn, rows 18 and 20 kept):
    - "Lakh ka 1, hazaar ka group 07, aur baaki 040: 1,07,040.";
    - "Chhahon khaanon mein se teen khaali the, aur teeno mein 0 likha gaya…";
    - "Ek lakh chhah ank ka hota hai, toh das-hazaar, sau aur ikai ke khaali khaane 0 se bharte hain: 1,07,040."

    Each is true of the chart. The second is true only of the chart: the posing word list draws no six boxes.
  - Row 22: the page switches to c1's board at char 38, at the card.
  - The posing word list stays up through both help turns (rows 13 and 14), so the figure changes only with the told answer or the
    close.
- **One term note, not a fault:** the chart writes its columns as L/TTh/Th/H/T/O while she says lakh, das-hazaar…; nothing she says
  is untrue of it.

The exception stands.

## MAIN-RULINGS M12 (S4 Q4): built, and the walk's condition proved
**The reading.** `filledSlotFigure(answer, posing)`, beside `figureOf` and read by director10 cause #2. A compare@1 answer board is its
posing board's figure where:
- the titles and every other parameter are equal (a ring, `mark`, aside);
- each column has the same number of items;
- every item is equal except the asked slots: a posing item that is "?" or ends in "?", filled on the answer board by the same words
  with a value in place of the "?".

`figureOf` and this function are the checker's only (no file under `server/` reads them), so the walk holds no copy.

Tests (`d41 M12`):
- the filled slot is accepted;
- a changed non-slot item, an added item, a changed title and another figure are each refused;
- "Theek neeche ?" filled as "Theek neeche 15 tareekh" is accepted;
- an unfilled "?" is no fill.

`--all` is byte-identical.

**The condition.** I ran it on a scratch worktree: this branch, plus S4's c4-maths-ch03-t02 (33ddd5745) with s3 c1 back on "?":
`board` compare@1 Friday ["8 tareekh"] | Theek neeche ["?"], and `answerBoard` the same with ["15 tareekh"]. The worktrees are removed.
The drives are kept in `m12-drives.json` (right; "pata nahi" to told; a wrong "9" then told; all reach `script:…-s3:c1`).
- **The offline walk with four children:** matrix rc 0, check rc 1. The only gated flags are two at steering row 16
  (`noPictureThenBoard`, `pictureDrawn`: "Iski aur koi drawing mere paas nahi hai…", s2). They are not M12's: the same two fire on S4's
  script unchanged in this tree, and on S4's own branch at 33ddd5745 walked as it is. They are S4's, in progress. On every s3 c1 row
  of the four children, the gated predicates are 0.
- **The three driven lessons:** every gated predicate 0, including `boardChange`, `boardOfSaidPart`, `orderStays` and
  `keyAnswerBoard`. Pending only: thenHelpOtherBoard at wrong-told rows 48 and 50 (the remediation's then-card, not c1).
- **Rows read against the held pages:**
  - The card and its help ("Column mein ek line neeche jaana … kaunsi tareekh hai?") are said over the "?" board.
  - The told answer "Theek neeche agle hafte ka Friday hai, 15 tareekh." and the reteach "… 8 ke saath 1 nahi, poore 7 din judte hain"
    are said over the filled board (8 tareekh | 15 tareekh). Both are true of it.
  - The right close "Sahi jawab, kyunki theek neeche agle hafte ka Friday hai, 15 tareekh." (chars 0–70) is said over the filled board.
    The page switches to c2's board at its card. The same holds at steady row 74.
  - A wrong "9" hears its verdict over the "?" board. The page goes to the remediation's board at its own part. The return to c1
    switches to c1's board at its card.

The exception stands.

## After the stop: S5 Q6 (c5-maths-ch13-t02, factor-list cards; findings only, nothing built)
**First, plainly: no wrong list is graded right.** At s1 c3 (key "1, 3, 9, 27") I tried two graders on scratch copies of S5's script
(e24ec0919):
- the code grader (`classifyFast`, `server/director/classify.js`, as the walk calls it);
- the offline walk itself: seven driven lessons that reach `script:c5-maths-ch13-t02-s1:c3`, with no model.

| reply | as authored (wrongIfMis "the list without 9: 1, 3, 27") | wrongIfMis "1, 3, 27" (grader only) | offline walk, as authored |
|---|---|---|---|
| 1, 3, 9, 27 | correct | correct | correct |
| 1, 3, 27 | **incorrect** | misconception (miss-pairs) | incorrect |
| 1, 3, 9 | incorrect | incorrect | incorrect |
| 3, 9, 27 | incorrect | incorrect | incorrect |
| 1 3 9 27 | correct | correct | correct |
| ek, teen, nau, sattaees | correct | correct | correct |
| 1, 3, 9, 27, 81 | to the model | to the model | no_evidence (offline, no model) |

"27, 9, 3, 1" and "1, 3, 9, 27 hain" are correct too, and "9, 27" goes to the model. The right list is right in every form. Every wrong
list is incorrect, or the model's. With the honest list as `wrongIfMis`, "1, 3, 27" is read as the mix-up.

**1. The rule, its source and its fault.** It is not a checker rule and it does not guard the grader. It is the walk's own script
validator, `server/director/script.js`:
- line 218, `validateSkillScriptV2`, and its v1 twin at line 93;
- `if (firstNum(c?.wrongIfMis) && firstNum(c?.wrongIfMis) === firstNum(c?.key)) err("checks[i]: wrongIfMis equals the key")`.

It came with the first script validator: commit 450890c4b, "r7 brain: lesson-script schema + validator (T-schema)", 2026-11-05.
Its comment is "checks: 2-3, keyed, a real misconception with its wrong answer, the key never inside the question". The spec's
words (LESSON-SCRIPTS-SPEC rule 2) are "`wrongIfMis` is the answer that misconception produces". The rule is a schema sanity check
that a card's named mix-up is not its own key, read cheaply by the first number ("15 cm" against "15"). No order and no grader
fault is named for it.
- It reaches the checker through the V gate (`runtimeErrors`).
- It also acts at runtime: `validateTopicScript` makes a skill that fails it unwalkable. A script with `wrongIfMis: "1, 3, 27"`
  would lose skill s1 in the live walk, not just fail the checker. Measured: the validator gives "s1: checks[2]: wrongIfMis equals
  the key".
- It reads checks only. The own steps and the closing question of this script already carry honest lists ("2, 4, 8",
  "1, 2, 4, 28", "1, 2, 4, 44").
- The grader itself already tells the right list from a wrong one, by the whole list (048 G7, `sameAnswer` on a list in its
  order). The rule protects nothing the grader needs.

**3. `wrongAnswers` (053 F).** Yes, it can hold the list with its own reason, and the refusal does not apply: the validator and the
checker read `wrongIfMis` only. Measured with `wrongAnswers: [{ answer: "1, 3, 27", accept: ["1 3 27"], why }]`: no error, and
"1, 3, 27" grades `misconception` with `wrongNamed: 1` and no misconception id. By 053 F and 051 C6, that named answer's help is its
own reason (`help.js namedReasonOf`), not the card's remediation. So it cures the grading and gives the child a reason, but not the
miss-pairs remediation. That needs `wrongIfMis`.

**4. The smallest change, if main wants the remediation.**
- **What:** in `script.js`, at both lines, judge a list key as a whole list. Where the key holds two or more comma-separated
  values, a check's `wrongIfMis` equals the key only when it is the same list: the same values, by the grader's one reader
  (`canon` / `sameAnswer` of `server/grading/script-answer.js`, in any order, since the key's accept forms take any order). Any
  other key keeps the first-number reading.
- **Where it lives:** this is walk code, since the validator is the walk's. It would run as M11 and M12 did:
  - both-ways tests (an honest wrong list accepted; the key's own list, reordered, refused; a non-list key read as before);
  - `--all` byte-identical;
  - three driven lessons at s1 c3 on a scratch copy (right list; "1, 3, 27"; "3, 9, 27"), every gated predicate 0, and the
    remediation said after the mix-up.
- **Nothing built**, as ordered.
- **S5's in-progress walk (not this question):** the children's walk of S5's script raises gated flags at steering 16 and 18
  (orderParts, orderStays, partOnce, orderDisplaced: s1 e2), offtopic 12 (returnLed) and steady 54 and 56 (skillRemediation and
  orderRemediation: miss-pairs at s2 c1, whose skill has no remediation for it). These are S5's rows. No driven lesson raised a
  gated flag.

## MAIN-RULINGS M19 (S5 Q6): the walk's validator judges a list key as a whole list
**Built** in `server/director/script.js`, at both places: v1 `validateSkillScript` and `validateSkillScriptV2`. They share one
function, `wrongIsKey(wrong, key, accept)`, which calls the grader's `canon` / `sameAnswer` (server/grading/script-answer.js) and
copies neither. Nothing else in `server/` changed.
- **A list key:** a comma and two or more numbers by `canon`. "1,07,040" is one number, so it is not a list. A list key's
  `wrongIfMis` is the key when the grader would credit it: the same answer as the key or one of its accept forms.
- **Every other key:** keeps the first-number reading.

**One departure from the ruling's words, with its reason.** The ruling said "the same list, in any order". Read that way, three
live checks fail the validator, so `--all` changes and those skills would stop being walkable:
- c4-ch05-t01 s3 c3: key "1/10, 1/7, 1/4", wrongIfMis "1/4, 1/7, 1/10";
- c5-ch02-t02 s1 c2: "1/12, 1/6, 1/3" against "1/3, 1/6, 1/12";
- c5-ch02-t02 s3 c1: "4/9, 4/7, 4/5" against "4/5, 4/7, 4/9".

These are ordering cards ("sabse chhote se sabse bade tak"), and the reversed list is their named mix-up. The grader reads a list
in its order (048 G7), and a factor card lists its reorderings as accept forms ("27, 9, 3, 1", "1, 27, 3, 9"). So "what the grader
would credit" refuses a factor card's reordered key through those forms and keeps an ordering card's reversed list as its mix-up.
I built that reading and keep "any order" out. If main still wants "any order", those three live rows are what it costs.

Tests (`d41 M19`):
- an honest wrong list is accepted;
- the key's own list reordered (as an accept form) is refused;
- an ordering card's reversed list is accepted;
- "15" against "15 cm" is still refused, and "16" is accepted;
- a lakh-grouped key is read as before;
- on S5's skill, the validator passes "1, 3, 27" and refuses "27, 9, 3, 1".

`--all` is byte-identical to the merged baseline (fb0998684). The staged scripts' plain output is unchanged by M19.

**The walk's condition.** I ran it on a scratch worktree: this branch, plus S5's c5-maths-ch13-t02 (e24ec0919) with s1 c3's
`wrongIfMis` = "1, 3, 27". The worktree is removed, and the drives are in `m19-drives.json`.
- Skill s1 is walkable. All three drives reach `script:…-s1:c3`.
- No driven lesson raises a gated flag. Pending only: cardNoFit at rows 16 and 26, before c3.
- **The right list** is graded correct, and the close is "3 × 9 = 27, toh rows 1, 3, 9 ya 27 ho sakti hain…".
- **"1, 3, 27"** is graded `misconception`. s1's own miss-pairs remediation follows: "1, 3, 27 sahi nahi hai. Ek alag tareeka
  dekhte hain. Har tareeka do factor deta hai…". Then its follow-up card.
- **"3, 9, 27"** is graded `incorrect`. The hint follows, then the told answer.
- The four children raise the same gated flags as on S5's script unchanged (the Q6 control): steering 16/18, offtopic 12 and
  steady 54/56. They are S5's, and none is at c3.

The exception stands.

## MAIN-RULINGS M20 (S7 G4): forms the grader reads as nothing, or as the question's phrase with its label letter dropped
**Built** as `canonFormHits(s)` in check.mjs, with the grader's own `canon` / `sameAnswer` imported (one definition). It reads every
card `d32Cards` names. Both rules are on for every v2.3 script, and their live and worked rows go in D41_SEEN.
- **Rule 8, M20 (1):** a key or accept form whose `canon` is empty.
- **Rule 9, M20 (2) narrowed:** an accept form whose canon is the same answer as a 1–4-word phrase of its own prompt that is not
  itself one of the card's forms, where the phrase is the form with only an uppercase label letter dropped. The grader keeps "B"
  and "C" but drops "A" and "I" as English words.
- **The broad (2) is an info line only** (`canonEchoLines`, printed with `--d41-echo`): any echo of a question phrase. Measured
  across the 34 scripts:
  - 626 echoes as the ruling worded it, nearly all honest: "haan" against "… hain haan?", "the first" against "the first is",
    "0.30" against "0.3", "2 mm" against "do";
  - 95 where a dropped filler makes the collapse ("11 wali" read as "11"), all the same answer;
  - 7 where the dropped word is a label letter: the fault itself. Only those are held.

**Confirmed on the grader** (`classifyFast`, c7-ch02-t01 s3 e2, key "A", accepts "a", "kahani A", "story A", "(a)"):
- a bare "kahani" or "story" is graded **correct**;
- "B" is graded misconception;
- "kahani B" and "sirf A" go to the model.

An empty-canon key is still matched by its exact words, so "A" is correct, but no other wording of it is.

**Where they fire.** I changed no script.
- **Live:** one, already listed in D41_SEEN. c5-ch02-t03 s3 c2's accept form "bilkul" has an empty canon. The grader reads a bare
  "bilkul" as "haan" before canon (BARE_YES, to-brain 052 B5): measured "bilkul" → correct. So it is dead text, not a fault.
- **Worked:** none.
- **Batch** (for S4 to S7), each pairing an empty-canon "A" key with forms that drop it:

| script | row | empty (rule 8) | label dropped (rule 9) |
|---|---|---|---|
| c4-ch03-t02 | s1 c1 | key "A"; "sirf A", "only A", "A wala" | "pattern A" → "pattern" |
| c4-ch07-t01 | s3 e1 | accept "minus" | — |
| c5-ch03-t01 | s1 e3 | key "A"; "A wala" | "angle A" → "angle", "A bada hai" → "bada hai", "A is bigger" → "is bigger" |
| c5-ch03-t02 | s2 c2 | key "A"; "sirf A", "only A" | "angle A" → "angle" |
| c5-ch13-t02 | s3 rem[0].then | key "A"; "sirf A", "only A" | — |
| c7-ch02-t01 | s3 e2 | key "A"; "a", "(a)" | "kahani A" → "kahani", "story A" → "story" |

Tests (`d41 M20`):
- S7's card as found gives the three empty forms and the two collapses, and `d41Errors` carries rules 8 and 9;
- named another way ("pehli", "pehli kahani"), it gives none.

`--all` is byte-identical: the live row is listed in D41_SEEN, and the worked scripts have none.

## The cold review and what was done (`review-cold.md`)
An agent that built none of this reviewed HEAD 9a949773 at high effort. Each rule caught its source row as the reader found it, and CI
stayed green. Fixed at the next commit:
- **A1.** A listed row hid any new fault on it, because rows were matched by topic, rule and location only. `D41_SEEN` rows now carry
  `values`, and a hit there with any other value is an error. Tested: a new number word on the listed c5-t01 simpler, and a new label
  on a listed c6-ch07-t03 bar.
- **B1.** Rule 2: a named wrong answer's bare accept forms now carry its unit ("5 cm" with accept "5" is not the next step's "5
  hisse"). The c6-ch07-t01 s1 e3 row was a false alarm and is off the list. Tested.
- **B2.** Rule 7 had exempted any number in any mustSay of the skill. Now only a mustSay that states a relation (=, ×, per, har, …)
  and comes before the asking counts, 12 is no longer a unit fact, and a fraction in the reason is read as the fraction. The source
  row now fires on the triangle's 4, 5 and 6, as R10 names them. A bug went with it: every skill's fallback set had held the whole
  script's mustSay. The test now asserts the full 4, 5 and 6.
- **B3.** Rule 3 now fires only where d does not divide the drawn parts. "2/3" and "3/4" on 12 parts (c6-ch07-t03 s2 e3) are true
  common-denominator labels and are off the list. Tested. Every source fault still fires.
- **B4.** Superseded: rule 5 was rebuilt to main's ruling (Q1).
- **C items done.** Rule 1's routing no longer counts asked steps (one reading with rule 2). 018 A.3 reads the same `captionViewOf`
  as A.1 (no output changed). The `d41Errors` comment now names rule 7.
- **C items left, as notes:**
  - Rule 1 reads authored routing only (knows.js `remedyNow` picks by the classified mix-up at turn time).
  - Rule 2 reads the authored order (runtime `checkOrder` can reorder).
  - `numbersSaid` overlaps l018's `NUM_W` (a checker reading, not a walk rule).
  - Rules 4 and 7 read the hi wording only.
  - Rule 7 does not model REM_WHOLE (no row depends on it).
  - The c4-ch07-t01 rule 6 row ("teen ₹100 ke notes" under "₹300") is true by the letter but derivable: S4's and main's to judge.
