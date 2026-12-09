# SK cold review: d41 checker rules (HEAD 9a949773)

Reviewer: cold, independent; built none of it. Scope: `git diff 186ddcdd -- scripts/lesson-scripts/check.mjs
server/stagecraft/board-first.js tests/r8-d41-checker.test.mjs`, reread at c4a2e72c and again at 9a949773 (rule 5 changed twice
during the review). Line numbers are 9a949773's. Scratch: `/tmp/claude-0/s/895614703868/scratchpad/review/` (`hits.mjs` runs each
rule's hit function on all 34 scripts; `old.mjs` runs them on the source rows from git history; `gate.mjs` probes D41_SEEN).

## What holds (verified)
- `check.mjs --all` exits 0. The three worked staged scripts exit 0 in plain, `--standard` and `--d36` mode. `npx tsc -b` passes.
  `tests/r8-d41-checker`, `r8-learning-director29`, `r8-picture-turn` and `r7-board-ref` pass (53/53). Every other test file that imports
  check.mjs also passes (197 + 86). An earlier batch showed 8 "not ok" lines, but my own `timeout` had killed that run; each file passes on a rerun.
- Each rule catches its source row as the reader found it:
  - rule 1, b49c1daf c6-ch07-t03 s3 rem[1]: say, sayAlt and board each hit 9/12 (from e3) and 3/4 (then-card in lowest terms).
  - rule 2, 444ccd26 c6-ch07-t01 s2 yourStep: "7 dost" against c1's key "7 hisse".
  - rule 3, ee70e8f7 c5-ch02-t03 s3 rem[1].then: "2/7 = 4/14" over 7 parts.
  - rule 4, 34d1d7af c6-ch07-t03 s1 rem[0].say: missing 2/3 and 4/6.
  - rule 6, today's c5-ch02-t01 s1 rem[0].simpler: words 2 and 3.
  - rule 7, 4912d742 c6-ch06-t01: all four R10 askings fire (s1 e1, s1 e3, s1 rem[0].then, s1 yourStep). Some of their
    numbers are missed; see B2.
- `scriptBoardSpoken` behaves exactly as before the refactor: `scriptLineSays` is the old `said` and `spoken`, moved out. Rule 4's
  SC2 assertion (test line ~108) is not a tautology. The same "Koi baat nahi" fails over labelled 2/3 and 4/6 bars and passes over the
  unlabelled ones.
- No TDZ problem: `D41_SEEN`, `NUMBER_WORDS` and the `R10_*` constants are read only at call time. `D35_FRAC` is global, which
  `matchAll` requires. A null key gives `keyValueOf` → null, and every caller tests the result before using it. No shared state is
  mutated.
- Where the rules fire across the 34 scripts (31 hits): live and worked scripts exactly match D41_SEEN. In the batch they fire on
  c4-ch07-t01 (rule 6), c5-ch13-t01 (rule 7), c6-ch07-t05 (rule 2) and c7-ch05-t02 (rule 7).

## A: must fix
**A1. D41_SEEN masks any new fault on a listed row** (check.mjs:3356 `d41Listed`; :3358 `d41Errors`). A listed row is matched on
`(topicId, rule, at)` alone, so every hit at that `at` is skipped whatever its value. The stale check only notices when a row stops
firing altogether. `gate.mjs` shows each of these passing with `d41Errors` empty:
- c5-ch02-t01 s1 rem[0].simpler with "Aath gaps mein saat marks" added (the hit's numbers become 2, 3, 8, 7);
- c6-ch07-t03 s2 c1's answer title changed to "4/7 = 40/70";
- a fifth bar (2/5) added to c6-ch07-t03 s1 rem[1]'s board, unsaid (the hit's missing list becomes 4/8, 2/5).

These are the rows main has been asked to fix by hand, so they are the rows most likely to be edited next. **Fix:** give each
listed row the values it was seen with (`value` / `wrong` / `fraction` / `missing` / `numbers`, as each rule's hit names them) and
skip only a hit whose values are a subset of those. Add a gate test for a changed value on a listed row.

## B: should fix
**B1. Rule 2 raises a false alarm against its own unit principle, and the false row is listed as a finding for main**
(check.mjs:3167; D41_SEEN row c6-ch07-t01 s1/e3).
- e3's wrong answer "5 cm" has the accept form "5". The worked step 1's accept list contains "5" and "5 hisse".
- `u = unitIn("5")` is null, so the bare wrong form matches the next card's count.
- The comment at :3155 says the opposite: "a wrong '5 cm' is not the next card's '5 hisse'". The next card's bare forms inherit
  its key's unit (`unitOf`), but a wrong answer's bare accept forms never inherit the unit of their `answer`.

**Fix:** build the wrong forms as `[form, unitIn(form) ?? unitIn(w.answer)]`. Drop the D41_SEEN row. Add a test with this row.

**B2. Rule 7's exemptions drop the source row's own numbers** (check.mjs:3277, :3258; test lines 181 and 184 assert the hole).
- `TAUGHT` holds every number in any `mustSay` of the skill and of every earlier skill, number words included. On 4912d742 that
  means s1 e2's hexagon example "5 cm" exempts the triangle's 5 (s1 e1) and the khet's 5 m (rem[0].then). From s2 on, "4 × bhuja"
  and "chaar barabar bhuja" exempt every 4, and "6 cm", "60 m", "40 m" exempt their numbers too.
- So "Is triangle ki do bhujayein 4 aur 6 cm hain…", which leaves 5 on the board only, passes.
- The comment says "a number some point uses as its own example is no such constant", but the code does not make that distinction.
- `R10_UNIT_FACTS` contains 12, which also drops real givens. In c5-ch13-t01 s2 c2, 12 is a multiple the board writes, and the hit
  lists 8 only.

**Fix:** count as taught only a mustSay that states a relation (`=`, `×`, "per"), and only from beats before the asking. Take 12
out of the unit facts. Make test line 174 expect ["4","5","6"].
- Note on the same rule (judgement, not a code bug): c5-ch13-t01 s2 c2's 8 and 12 are multiples the child works out, not givens.
  "The numbers its reason says" sweeps in derived values, which makes this likely a false alarm. c7-ch05-t02 s1 rem[0].then
  (distances 2, 3 and 4 cm on the board only) is a true fault.

**B3. Rule 3 refuses true labels at a common denominator** (check.mjs:3189; D41_SEEN c6-ch07-t03 s2 e3 bars[0] and bars[1]).
- "2/3" over 12 parts with 8 shaded, and "3/4" over 12 parts with 9 shaded, are true. They are the standard drawing for comparing
  2/3 with 3/4, and future comparison cards will keep drawing them.
- The source fault is a label whose parts are not drawn (4/14 over 7; 15/20 over 4; 6/10 and 9/15 over 5), i.e. n is not a multiple of d.

**Fix:** fire when `n % d !== 0` (with no bar of d), and optionally also when `shade × d ≠ a × n`. Every source fault and every other
listed row still fires. Drop the two "main to rule" rows and test both cases.

**B4. Rule 5 as committed at c4a2e72c** (superseded). It special-cased `wholes@1 as:"bar"`, which gave two readings to boards in the same
walk situation: pictureTurn lays out no view while altCall gives one. Of the 7 captioned boards in that situation, 2 were held against
altCall's circles and 5 against "none". Q1's own finding is that say.js says no caption on any of them. **At 9a949773 this is fixed**:
- `captionViewOf` calls pictureTurn at every band and both languages (one reading, the walk's own function, no copy);
- `deadCaptionLines` lists exactly those 7 boards (I reproduced the list with altCall plus captionViews).

Left over, all C: Q2 (d30Errors still refuses a dead caption naming a wrong kind, which the ruling's "neither requires nor refuses"
forbids; correctly escalated rather than weakened), and C4.

## C: notes
- **C1. Rule 1 routing** (check.mjs:3082 `routedCards`):
  - It reads authored `targets` only, i.e. compile.js's `remedy.default`. knows.js `remedyNow` sends a classified mix-up to any
    remediation of the skill at turn time. That cannot be read statically; say so in the comment.
  - It includes asked steps (c5-ch02-t01 s1 step 0 has `targets`). state.js tells the step on a miss, and rule 2 skips asked steps
    for that very reason (:3162). The two rules read asked steps two ways. Make the steps one reading in both.
- **C2. Rule 1 narrowings.**
  - The then-card's whole-number key is read only above 10 (:3109). Cases this drops: c4-ch09-t01 s2 rem[2] says "1 × 7 … sirf 1
    group" before then key 1 (borderline). The c5-ch02-t03 "2 se guna" lines are incidental (no fault).
  - The `taughtBy` exemption for prompt fractions drops c6-ch07-t01 s1 rem[0]'s 1/3 (of e2) and 1/4 (of c1), and c6-ch07-t04 s3
    rem[0]'s 1/2. These are concept fractions, so the exemption is justified.
  - A routed card's non-fraction key ("5 cm") in a sayAlt is read by neither rule 1 nor remediationKeyErrors, which reads say and simpler only.
- **C3. Rule 2** uses `walkCards`' fixed order. Runtime `checkOrder` and `hardestFirst` can change which card comes next. It reads
  only the immediately next card, as R7 does.
- **C4. Rule 5** (9a949773):
  - `answerCards` (:1540) still uses `viewOf` at band B3 only, while A.1 uses every band. They agree on the 34 scripts, but that is two readings again.
  - The synthetic ask carries no keys. altCall's `keyless` can null a view on a real card turn, so a caption can be dead at run time
    though the checker counts it live (inherited from 018).
- **C5. Copies of checker readings, not walk rules.**
  - Rule 7's `TAUGHT` re-implements earlierKeyErrors' `defined` (:3625).
  - `numbersSaid` / `NUMBER_WORDS` duplicate l018's `NUM_W` (:1489).
  - Rule 4's use of `scriptLineSays` is sharing in name mostly: the checker hands it a synthetic line built by `numbersSaid`, so words,
    "ek" and "aadha" are read on the checker side.
  - None copies a server/director or server/stagecraft rule.
- **C6. Rule 7 follow-ups** take the turn as the remediation's say plus the then-card's prompt, ignoring REM_WHOLE (where the say is
  said alone and the card later). No row depends on it today (measured: clearing every say changes no hit).
- **C7. Small items.**
  - The `d41Errors` doc (:3357) says "rules 1-4 and 6"; rule 7 is in too.
  - Rules 4 and 7 read `hi` only.
  - `DO_BEFORE` lacks number words: "do-teen baar" reads 3 only, and "in do mein" and "kam se kam do" read nothing.
  - Rule 6's c4-ch07-t01 hit ("teen ₹100 ke notes" under a say of "₹300") is true by the letter but derivable; main to judge.
- **C8. Test gaps.**
  - Lines 181 and 184 assert the B2 hole as expected.
  - Nothing tests a bare accept form of a unit wrong answer (B1), a common-denominator label (B3), or a changed value on a listed row (A1).

## Batch rows (for S4 to S7, unchanged)
c4-ch07-t01 s2 rem[1].simpler (rule 6, 3); c5-ch13-t01 s2 c2 (rule 7, 8; see B2); c6-ch07-t05 s2 c1 wrongIfMis "3/8 litre" = c2's key
(rule 2, true); c7-ch05-t02 s1 rem[0].then (rule 7, 2, 3 and 4 cm; true).
