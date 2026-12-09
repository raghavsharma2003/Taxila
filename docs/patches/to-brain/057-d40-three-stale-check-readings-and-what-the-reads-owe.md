# To Brain 057: three check readings older than the rules they sit beside, and what the rounds' reads still owe the walk

From main, 2026-12-09. Source: round d40 (`docs/design/round7/rounds/d40/`): the analysis of the 52 rows left on
`evals/hybrid-side-by-side/drives/KNOWN-RED.json` (`reports/analysis-known-red.md`), an independent attempt to refute it
(`reports/verify-known-red.md`: could not), the cold review (`reports/review.md`), a diagnosis of a miss joint
(`reports/diagnosis-stepmiss.md`), the second read of a rewritten lesson (`rounds/d39b/reports/reread-c5-ch02-t02.md`),
and the walk rows the six sessions of round d41 listed under main's ruling M4. No judged run stands behind this order:
the project's keys were still missing on 2026-12-09. So Part A takes only what two independent readings of the orders'
own words agree on, and Part B orders nothing: it names what must have its side found before anyone changes either
side.

This order corrects main's own texts: order 056's "Not in this round" and round d40's ruling R7 described these 52
rows as walk work still owed ("a second named-reason turn", "skillRemediation at four hearings", "the skill has no
remediation"). None of the 52 is any of those. In every one a child REPEATS one of a card's other named wrong answers
(`wrongAnswers[k]`, order 053 F), and the walk does what 053 F and 054 C2 say.

## Part A. Three check readings are corrected, each by a positive match, each pinned both ways

The rule that binds the builder throughout: **exempt only on a positive match, never on an absence.** A turn is excused
because the child's line matches a `wrongAnswers[k]` entry of that card (or because the walk's `keyLine` took its
reason-alone branch), never because it is "not `wrongIfMis`" or "has a key seam". The offline matrix cannot show the
difference (no model grades there), so the pins below are the only guard.

### A1. One reader of "which named answer did the child last give"
Three check-side copies exist (`lastAnswerAt` in `help-predicates.mjs`, d35b's `namedOfText`, d37c's `namedReason`).
They become one exported reader, and the walk's own reading where one exists (`ownReasonFits`, `namedReasonOf` in
`server/director/help.js`) is what it calls. The child row of a walk records the grader's `wrongNamed` and
`misconceptionId` (today it records only `read`), so the checks read what the walk read and do not re-derive it.

### A2. `helpLadder` and `helpNotOwn` (cause 1; 29 rows)
A card's marked `whyAlt` is owed as help only after that card's `wrongIfMis` answer. After another named answer, that
answer's own reason is the first rung, then the card's `simpler`, then the key (053 F, in its words: "each named
answer's reason is said once, to a child whose last answer was that answer, as the first rung; then the card's
`simpler`; then the key"). The gated `whyAltNoMiss` already forbids the turn these two demanded.
`requestHelped` (d27, which calls `ownReasonDue`) accepts the reason for the child's last answer through the same
reader; drive it before merging (a `wrongAnswers` answer, then "pata nahi").

### A3. `skillRemediation` (cause 2; 21 rows)
A remediation is owed only for an answer that carries the card's mix-up as the grader recorded it. Another named answer
is its own mistake and has its own reason (the 053 F commit: "the card's remediation stays its wrongIfMis's"; the shape
the check demanded is a judged fault, director34 "a joining error gets the cutting remediation").

### A4. `keyAfterFive` (cause 3; 2 rows)
The fifth wrong answer is met by the told answer in whichever form the walk tells it. A key said as its `why` alone
(054 C2) is a key: the predicate reads `r.keyWhy` with a key seam, ONLY where the walk's `keyLine(part)` takes its
reason-alone branch, through one reader shared with the d26 and d27 readings that RULING-E2 item 3 already corrected.

### A5. The pins (new; through the whole gated list; the side that must still fire was never pinned)
1. A `wrongIfMis` answer followed by the `simpler` while the `whyAlt` is unsaid still flags `helpLadder` and
   `helpNotOwn`.
2. A line graded as the card's mix-up whose text matches NO listed answer still owes the `whyAlt` and the remediation
   (the "nau hazaar rupaye" case at c6-maths-ch06-t01 s3 c2: build the row by hand, since no model grades offline).
3. c5-maths-ch02-t02 steady 118 still flags `skillRemediation` (tests/r8-director26-predicates).
4. c5-maths-ch02-t02 offtopic 20 and the row of tests/r8-d38-055p4:67 still flag `keyAfterFive`.
5. A turn with a key seam that does not carry the value still flags `keyAfterFive`.
6. Each of the three corrected readings clean on its own source rows (one per cause from the analysis).

No existing test changes. The 52 KNOWN-RED entries leave in the same commit as the readings (a stale entry fails
check-run). The counts baseline is the closing builder's.

### A6. Must not change
`whyAltNoMiss` (053 F), `capBeforeOwnReason` and `questionFiveTimes` (054 C3), `keyBeforeHint` (052 A1),
`keyWithWordingUnsaid` (055 C1), `questionThreeRunning` (049 B4), `keyValueTwice` (054 C2), `columnOfRead`,
`orderRemediation`, `missRemediationJoint`: each reads the same turns; all stay 0 on the matrix and unchanged in code.

## Part B. Named, not ordered: each has its side found first, by the method of round d40's R5

For each: read the predicate's rule (its order, its test), reproduce the row, say which side is wrong with the rule's own
words, and only then propose a change. A clash with a gated check is read FIRST as the check holding a judged rule.

1. **Asked steps hear no named mistake.** `scriptStepAskItem` reads neither a step's `wrongIfMis` nor a named wrong
   answer, so a child who names the expected wrong step three times hears the question, a help, the question, and no
   verdict on her own answer (`reread-c5-ch02-t02.md`; the checker already reports "wrongIfMis … is not read", to-brain
   052 B3). Is 052 B3's "a miss at an asked step is told the step" the whole rule, or is the named reason owed there?
2. **A miss joint rewritten by the frame rotation** (`diagnosis-stepmiss.md`): `textReply0`'s v6.5 F1 swap matches a
   prefix and does not know an authored joint; production then clips the opener (`affirmOpenerFix`), which the dry
   harness skips, so no gate sees what production says. Two questions: should the swap skip an authored sentence, and
   should the harness run the same opener step as the live turn? (The script form and a checker rule are Learning's:
   to-learning 027.)
3. **A picture asked again at a keyed card's check-in** (sessions S4 and S6, M4 rows: c4-maths-ch03-t01 steering 16,
   c4-maths-ch03-t02 steering 16, c4-maths-ch04-t01 steering 16 and 18 and offtopic 24, c6-maths-ch02-t01 steering 14):
   the no-picture line, then the next beat with its point unsaid or the next point's board; gated `noPictureThenBoard`,
   `pictureDrawn`, `orderStays`/`orderParts`, `orderDisplaced`, `partOnce`, `boardOfSaidPart`, `captionPart` fire.
4. **A picture asked at a point's check-in** (S4): the held board's `viewCaption` and no picture; `replyPointCardNext`
   fires. May be the predicate's.
5. **`returnLed`** at c7-maths-ch05-t01 steady 44 (S7).
6. **The closing question on undriven paths** (review B1, if builder R's R11 leaves anything), and review C: the same
   turn four times at ANY question ("phir se bolo" four times; three parks); `jointRotation` on a repeated no-picture
   line (k-pic4 22, r-pic3 58); `goOnNoTeach` after two try-firsts (k-try2 22); `returnAlone` (r-park4 66).
7. **The key's turn at an explain card with a `pointAlt`** (the verifier, outside its brief): the third repeat of a
   named answer gets the roti and the key comes only at the fifth miss; 052 A1 and 053 F say "then the key". No gated
   check reads it.
8. **"Hindi mein bolo" at a card with no `hindi` form** (c5-maths-ch02-t02 s3 c3, drv s3c3-ask 60): "Yeh hissa sach
   mein thoda mushkil hai. Ab tum batao."
9. **A throw, first in line for diagnosis.** A second "picture dikhao" at the closing question throws at
   `server/director/propose.js:746` ("help (end:teachback, picture) said over compare@1 … not the board up") on
   c7-maths-ch02-t01 and, with the same drive, on the worked staged c6-maths-ch07-t03 (session S7, ch02 third read).
   Whether a live lesson's closing question can reach it, and what a child hears when the live path meets that throw,
   is not known: find out before anything else in this part.
10. **Session S7's list** (`rounds/d41/S7/REPORT.md`, "For the walk order"; the other sessions' reports carry theirs):
    help turns that end "Ab tum batao." with the question unsaid; `thenHelpOtherBoard` (a remediation's sayAlt said as
    help at its follow-up card); `ownStepWorkedHelp`; `returnColdAfterVerdict` (an aside's return straight after a
    verdict); `pointNoFit` (park, start and aside lines push a card out of its point's turn); a pointAlt said both at
    the point's check-in and as the card's help; the picture caption taken from a remediation while the next card's
    board is held (`viewCaptionOf`); a wrap reply that hears "mushkil" by name; the walk's go-on line stacked on a
    script's afterAside.

## Not the walk's
- A `wrongAnswers` entry cannot name a mix-up, so "750" and "30 m" at c6-maths-ch06-t01 never reach the
  length-plus-breadth follow-up card: Learning's question (a `targets` field on `wrongAnswers`), and a judge's.
