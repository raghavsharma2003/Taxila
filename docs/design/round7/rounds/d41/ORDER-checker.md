# Order SK: the checker rules round d39's readers applied by hand (round d41, 2026-12-09)

Round d39's 25 reads and its closing test set found faults that no rule of `scripts/lesson-scripts/check.mjs` sees.
Each was cured by hand in one script; the next script will make it again unless the checker holds it. Read
`docs/design/round7/rounds/d41/RULES.md` (it binds you), `docs/design/round7/rounds/d39/RULINGS.md`, and the report
named with each rule. Build each as a rule of `check.mjs` (in the file's own style: a comment that names its source
and the rows it was found on; one function the walk and the checker share where the walk already holds the reading;
never a copy of a walk rule).

## The rules
1. **A remediation never draws or names a fraction (or the key value) of a card that routes to it**, nor its own
   follow-up card's key. Source: c6-maths-ch07-t03 `skills[2].remediation[1]` (reports/reread-c6-ch07-t03.md B2,
   fixer-c6-ch07-t03.md second pass). "Routes to it": every card whose `targets`/`wrongIfMis`/misconception lookup
   lands on that remediation, within its skill (compile.js's lookup).
2. **A step's (or card's) named wrong option is never the next card's key.** Source: c6-maths-ch07-t01, the own step's
   option "7 dost" was c1's key 7 (reports/third-c6-ch07-t01.md B1; RULINGS R7).
3. **An answer board's title or labels name only what it draws.** Source: c5-maths-ch02-t03 "2/7 = 4/14" written over
   seven parts (reports/reread-c5-ch02-t03.md B1). A fraction label n/d on a bar or whole drawn in d' parts where d' is
   not d (and no part count of d is drawn) is an error.
4. **The board-spoken check over unlabelled bars.** `scriptBoardSpoken` (SC2, in tests/r7-board-ref.test.mjs and the
   checker) passes ANY sentence over unlabelled bars ("Koi baat nahi" counts). A remediation's `say` over a bars/wholes
   board must name what is drawn: the parts and the coloured parts as numbers or a fraction it draws. Source:
   reports/reader-c6-ch07-t03.md A (ran `scriptBoardSpoken` on it).
5. **One reading of a board's second view.** The checker reads the second view of a `wholes@1` board drawn as bars
   (`as: "bar"`) as "none", while the walk's `altCall` (server/stagecraft/board-first.js) draws circles; a caption can
   then be refused for being true. Make the checker read the walk's own function. Source: fixer-c6-ch07-t01.md (C
   left), fixer-c6-ch07-t03.md.
6. **Numbers outside a remediation's givens, as words too.** The rule that a remediation's wordings say no number
   outside its givens reads digits only; "do", "teen", "aath", "two"… pass. Read number words (Hindi-English as the
   scripts write them, and English) as numbers. Source: fixer-c5-ch02-t01.md third pass.
7. **R10, every asking says the numbers its answer needs.** Design a rule a script can be checked by (a card, a
   follow-up card, a worked problem, an own step, the teach-back: the numbers of its key's computation that appear on
   its board labels or in its givens must be spoken in the asking, or in the point said in the same turn where the
   walk always says them together), build it if it can be made precise without false alarms on the six live scripts,
   else write what blocks it. Source: RULINGS R10, `rj-r8-numbers-left-on-the-board-only`, tests/r7-learning-d10.test.mjs.

## How it is proved and what it must not break
- Each rule: a test with a failing example built from the source row and a passing one, in
  `tests/r8-d41-checker.test.mjs`.
- Run every new rule on all 34 scripts (live and staged). Where a rule fires on a LIVE script or on one of the three
  worked staged scripts, it is a finding: list it with its row in your report, do not change the script, and gate the
  rule so CI stays green (the checker's existing lists and modes show how earlier rules were brought in: `--standard`,
  `D32_READY`, a version gate). Where it fires on one of the 25 batch scripts, list it: sessions S4 to S7 are upgrading
  those in parallel and will meet your rules at the merge.
- `node scripts/lesson-scripts/check.mjs --all` exits 0; the test files that import `check.mjs` (grep) pass; `npx tsc -b`.
- Report `docs/design/round7/rounds/d41/SK/REPORT.md`: each rule as built (its function, its gate, its test), where it
  fires (script, row, why), what could not be made precise and why.
