# d40 builder K: order 057 Part A (three check readings, by positive match)

No walk code, script or safety file changed.

## As built
- **A1.** One reader, `lastAnswerAt` (help-predicates.mjs), returns `n`: the grader's `wrongNamed` from the child row, else the child's words against the card's named answers (`namedAnswersOf`/`namedOfText`, moved from d35b, which re-exports them; d37c's `namedReason` copy now calls them). The harness's child row records `misconceptionId` and `wrongNamed`.
- **A2.** The marked `whyAlt` is owed only after the card's own named answer. In `lastAnswerAt`:
  - old: `named = !right && wrongs && (listed || targets-misconception)`; new adds `&& !(n >= 1)`.
  - helpLadder (H4, d34c) and helpNotOwn read it through `ownReasonDue`.
  - requestHelped also accepts the turn when it says the reason of the child's last answer and that answer was another named answer (`otherNamedReasonAt`).
- **A3.** A remediation is owed only for an answer carrying the card's mix-up. `skillRemediation` (d26) gains `if (lastAnswerAt(L, i, ctx, part)?.n >= 1) return null;`.
- **A4.** A why-alone key counts as told only where `keyLine(part)` takes its reason-alone branch and the turn carries the value.
  - `keyWhySeam(r)` is RULING-E2 item 3's reading. It now replaces the inline copies in d26 goOnAfterKey and d27 requestHelped.
  - `keyToldAsWhy(r, script)` is `keyWhySeam`, plus a keyLine text with no "Iska jawab hai" head, plus `whyNamesKey(part.key, r.text)` (for a yes-or-no key, its why said).
  - keyAfterFive (d29) gains `if (keyToldAsWhy(r, ctx?.script)) return null;`.
- **KNOWN-RED.** All 52 entries leave, each in the commit of the reading that clears it. The list is empty.

## Pins (`tests/r8-d40-057a.test.mjs`, whole gated list)
- `pin 1`: "2" (wrongIfMis) at c5-t03 s2 e3, then the simpler and the roti, whyAlt unsaid: still flags helpLadder and helpNotOwn.
- `pin 2`: "nau hazaar rupaye" and "poore khet ka daam", hand-graded as the mix-up at c6 s3 c2: still owe the whyAlt and the remediation.
- `pin 3`: c5-t02 steady 118 still flags skillRemediation.
- `pin 4`: c5-t02 offtopic 20 and 055p4's second C1-shaped turn still flag keyAfterFive.
- `pin 5`: keyAfterFive still flags each of these:
  - a key seam with no value;
  - the value at a card whose keyLine is not reason-alone;
  - keyWhy with no seam.
- Pins 1 to 5 passed before any change.
- `pin 6` (×2): a why-alone key carrying the value passes, and the e3four and s3c2-750 drives have zero gated flags.
- `A1`: "4" records `wrongNamed` 1.
- Made rows: after "4", a give-up answered with 4's reason passes requestHelped; with the whyAlt it is flagged. It fails with the branch off.

## requestHelped as driven
Driven: "4" then "pata nahi" ×3 (and a clarify variant): zero gated flags. The reason for 4 is said on the miss turn itself and the requests get the simpler, so only the made rows reach the new branch.

## Matrix (nine topics, 46 drives)
- Before (at 3872fc79d) and after: rc=0/rc=0.
- Every flag, gated and pending: 215 before, 163 after.
  - Only after: none.
  - Only before: exactly 52 (helpLadder 25, helpNotOwn 4, skillRemediation 21, keyAfterFive 2), each matched to its KNOWN-RED entry.
- No row changed except 431 child rows gaining the two record fields.
- c5-maths-ch02-t03 and c6-maths-ch06-t01 alone with drives: check-run rc=0.

## A6, final matrix
All read 0, bodies unchanged: whyAltNoMiss, capBeforeOwnReason, questionFiveTimes, keyBeforeHint, keyWithWordingUnsaid, questionThreeRunning, keyValueTwice, columnOfRead, orderRemediation, missRemediationJoint. Note that capBeforeOwnReason and questionFiveTimes call d37c's `namedReason`, whose matcher is now the one reader's (canon, not "same numbers"). This moved nothing on the matrix, and r8-d37-054c passes.

## Tests
- 28 files, four at a time, all pass: every file naming a touched function, and the harness drive tests.
- `npx tsc -b` rc=0.
- No existing test changed; counts baseline untouched.

## Stopped on
Nothing.

## Least sure
1. d37c's matcher changed from "same numbers" to canon. Nothing walked shows a difference.
2. A row with no record falls back to the words. A model-graded line whose text matches a `wrongAnswers` entry would be exempted; live rows carry `wrongNamed`.
3. requestHelped's new branch is pinned on made rows only.

## Commits
0fa988975 (A5 pins), 80ccd9830 (A1, A2), dd3fbac17 (A3), 8e6283985 (A4), and this report.

Correction (d40 builder R2, RULING R14): "live rows carry `wrongNamed`" (Least sure, 2) is untrue: only code-graded rows at a card with `wrongAnswers` do (`classify.js:859`); a model-graded row carries none, so a row with a grade record and no `wrongNamed` now counts as 0 and its words excuse nothing (`help-predicates.mjs` `namedOfRow`).
