# d40 builder K: order 057 Part A (three check readings, by positive match)

No walk code, no lesson script, no safety file changed. Every exemption is a positive match.

## As built
- **A1.** One reader, `lastAnswerAt` (help-predicates.mjs), now returns `n`: the grader's `wrongNamed` from the child row, else the child's words against the card's named answers (`namedAnswersOf`/`namedOfText`, moved from d35b, which re-exports them; d37c's `namedReason` copy now calls them). The harness's child row records `misconceptionId` and `wrongNamed` (from the reading the turn acted on, `p.cls`).
- **A2.** Rule: the marked `whyAlt` is owed only after the card's own named answer; another named answer is never its trigger. `lastAnswerAt`: old `named = !right && !!wrongs.length && (listed || (!!node.targets && read === "misconception"))`; new adds `&& !(n >= 1)`. helpLadder (H4, d34c) and helpNotOwn read it through `ownReasonDue`. requestHelped (d27) also accepts the turn when it says the reason of the child's last answer and that answer was another named answer (`otherNamedReasonAt`).
- **A3.** Rule: a remediation is owed only for an answer that carries the card's mix-up. `skillRemediation` (d26) gains `if (lastAnswerAt(L, i, ctx, part)?.n >= 1) return null;` before its flag.
- **A4.** Rule: a key said as its why alone is a told key only where `keyLine(part)` takes its reason-alone branch and the turn carries the value. `keyWhySeam(r)` is RULING-E2 item 3's reading; d26 goOnAfterKey and d27 requestHelped now call it in place of their inline `r.keyWhy && …key seam` copies. `keyToldAsWhy(r, script)` = `keyWhySeam` + keyLine's text has no "Iska jawab hai" head + `whyNamesKey(part.key, r.text)` (for a yes-or-no key, its why said). keyAfterFive (d29) gains `if (keyToldAsWhy(r, ctx?.script)) return null;`.
- KNOWN-RED loses all 52 entries, each in the commit of the reading that clears it. The list is now empty.

## Pins (`tests/r8-d40-057a.test.mjs`, through lessonFlags' whole gated list)
- `pin 1`: "2" (wrongIfMis) at c5-t03 s2 e3, then the simpler and the roti with the whyAlt unsaid. Still flags helpLadder and helpNotOwn.
- `pin 2`: "nau hazaar rupaye" and "poore khet ka daam", graded by hand as the mix-up at c6 s3 c2. Each still owes the whyAlt (helpLadder) and the remediation (skillRemediation ×3).
- `pin 3`: c5-t02 steady 118 still flags skillRemediation.
- `pin 4`: c5-t02 offtopic 20, and r8-d38-055p4's second C1-shaped turn, still flag keyAfterFive.
- `pin 5`: keyAfterFive still flags a key seam with keyWhy but no value; the value at a card whose keyLine is not reason-alone; and keyWhy with no key seam.
- Pins 1 to 5 passed before any change (commit 0fa988975).
- `pin 6 (A4)`, `pin 6 (A2, A3, A4)`: a why-alone key carrying the value passes. The e3four and s3c2-750 drives have zero gated flags. Both were red before the change.
- `A1`: "4" records `wrongNamed` 1 and `misconceptionId` null.
- Made rows: after "4", a give-up answered with 4's own reason passes requestHelped; the same turn with the whyAlt is flagged. Tested by mutation: with the new branch off, this test fails.

## requestHelped as driven
"4", then "pata nahi" ×3 (and "4", "samajh nahi aaya", "4", "pata nahi"). The reason for 4 is always said on the miss turn itself, and the requests get the simpler. So no walk reaches the new branch; only the made rows exercise it. The driven walk has zero gated flags.

## Matrix (nine topics, 46 drives), before (HEAD 3872fc79d) and after
- Both runs: rc=0/rc=0, "check done".
- I dumped every flag, gated and pending, of every lesson. 215 before, 163 after. Only-after: none. Only-before: exactly 52 (helpLadder 25, helpNotOwn 4, skillRemediation 21, keyAfterFive 2), each matched to its KNOWN-RED entry.
- No row differs except the 431 child rows that gained the two record fields (timings aside).
- c5-maths-ch02-t03 and c6-maths-ch06-t01 alone with their drives: check-run rc=0 (10 drives each).

## A6, on the final matrix (children and drives)
whyAltNoMiss, capBeforeOwnReason, questionFiveTimes, keyBeforeHint, keyWithWordingUnsaid, questionThreeRunning, keyValueTwice, columnOfRead, orderRemediation and missRemediationJoint all read 0, as do requestHelped and goOnAfterKey. None of their bodies changed. But capBeforeOwnReason and questionFiveTimes call d37c's `namedReason`, whose matcher is now the one reader's (canon `sameAnswer`, not d37c's "same numbers"). On the matrix this moved nothing, and r8-d37-054c passes.

## Tests
I ran 28 files, four at a time, all passing:
- every file naming a touched function or predicate;
- the harness drives (055gate, 051a, 056a/b/d/g, r7-dry-matrix, director23-harness, staged-eval, 052e, d37-close).

`npx tsc -b` rc=0. No existing test changed. Counts baseline untouched; counts of children did not move.

## Stopped on
Nothing.

## Least sure
1. d37c's `namedReason` now reads by canon, not by "same numbers". A line such as "4 ke baad" would now differ from before; nothing walked shows it.
2. A row without the record falls back to the words. A hand-made row whose text matches `wrongAnswers` is exempted even when a model graded it as the card's own mix-up. The live record (`wrongNamed`) settles that case.
3. requestHelped's new branch is pinned only on made rows.

## Commits
- 0fa988975 d40 builder K: to-brain 057 A5 pins 1 to 5, the side that must still fire (pass on today's readings)
- 80ccd9830 d40 builder K: to-brain 057 A1 and A2, one reader of the child's named answer; helpLadder and helpNotOwn read it
- dd3fbac17 d40 builder K: to-brain 057 A3, skillRemediation owes no remediation to another named answer
- 8e6283985 d40 builder K: to-brain 057 A4, keyAfterFive reads a key told as its why alone, by one reader
