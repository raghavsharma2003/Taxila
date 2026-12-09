# Round d40: main's rulings on what the builders stopped on (2026-12-09)

Order 056 was written from the readers' "for the walk order" rows of round d39 without holding each row against the
gated checks first. Two of its items turned out to ask for what a judged rule forbids. That is the mistake recorded as
`rj-r8-ruling-from-one-walk`, made again by main in writing an order: a reader's row is a symptom; before it becomes a
walk rule it is held against every gated check that reads that turn. Builder A was right to stop.

## R1 (builder A stop 1). Item C1 is withdrawn.
The told own step does not end on the worked problem's close. `ownKeyNoReason` holds to-brain 054 C1 and RULING-C3
item 9 (judged in director36 and director37): after a told own-step key she says the step's own `why`; the close said
there ("Toh poora jawab: …") is flagged. The own step is the last step of its worked problem, so its key with its reason
IS the answer; the readers heard "the close never said" because they expected the close's words. What stays of C1: the
`jointRotation` and `shortAskKind` faults on those rows, which builder A fixed. The code kept in scratch is not merged.

## R2 (stop 2). Item D2 is withdrawn, both halves.
- A third turn running at one question ends on a `joints.yourTurn` form, not the question: that is Brain 049 B4
  (`questionThreeRunning`, director32). The readers' "the question unsaid" at those rows is the rule working.
- A picture request with nothing to draw says a `joints.noPicture` form: Brain 049 B2 (`pictureNoLine`). "Iski aur koi
  tasveer mere paas nahi hai" is true over a written table too.
What stays for later, with a judge's ear: whether a `yourTurn` form after HELP (not after the question twice) should
name the question. It goes to the walk order after the pair run, not to this round.

## R3 (stop 3). The closing question is a live question for `pictureCaption`.
The check's own exemption (Brain 049 B2: "a picture asked for while a question is live is a picture request at that
question") covers a card, an asked step and a quick question; the closing question is the same case and was left out
only because no walk reached it before A1. Extend the exemption to a turn whose question was the closing question,
read by the walk's own function (the one A1 uses to mark it open), not a copy. Pin both ways: tbPic 56 reads clean; a
picture asked AFTER the closing question was answered and closed is still flagged.

## R4 (stop 4). `spentBeforeWorkedWhy` at pw-own-give 40 is the script's: a finding for a fixer.
c4-maths-ch05-t01, skill 2: the worked problem's `why` and the own step's `why` differ by two words, so the walk can
neither say the first (`helpRepeats`) nor leave it unsaid (`spentBeforeWorkedWhy`). The script makes them either one
sentence (then `sameReason` reads them as one) or two reasons that are plainly not the same: the worked `why` about the
whole problem, the step's about its step. A fixer does it under round d39's rules, walked on the driven lessons.

## R5 (stop 5). A park, a miss, then the wrap: find which side is wrong before changing either.
If `waitSecondNotReask` counts a wrap turn as a turn at the closing question, the predicate is corrected (a wrap turn
is at no question; the wrap's own closing question is not the lesson's), through `question-run.js`'s reading, pinned
both ways (a real wait at the closing question still flagged). If instead the walk says the closing question again in
the wrap, that is the walk's fault and it is fixed. Report which it was, with the rows.

## R6 (from builder G's red list). A4 is added: a bare yes or a "let me try" at the closing question gets the wait.
The closing question is a question like any other (A1); 054 B's wait ladder (a wait says the question; its second turn
is not the bare reask; its fourth is the told answer) applies there as at a card. `cardWholeAfterTryOrYes` and
`waitSecondNotReask` firing on the driven tb-all, s3c2-750, s3c2-pn, c3seven and c3nine rows are its cases.

## R7. What stays red after this round is named, not exempted.
`helpLadder` and `helpNotOwn` on a repeated named wrong answer, and `skillRemediation` past the first hearing (order
056 "Not in this round"), `keyAfterFive` at c5-maths-ch02-t03 e3four, and `skillRemediation` at the first named miss
where the skill has no remediation for that mix-up: these stay on `KNOWN-RED.json` with the order item or the reason,
and go to the next order. A KNOWN-RED entry for an item this round built must be gone at the round's close.

# After the cold review (2026-12-09, `reports/review.md`: not ready; A1, A2, A3 and B1 in the way)

## R8 (review A1). A negated reply at the goodbye never gets a form of the kind it denies.
`wrapReplyKind` (`server/director/state.js`) once only filtered forms and now picks one, so its reading must be right:
"maza nahi aaya", "pasand nahi aaya", "sawaal achhe nahi the" are not liking, "mushkil nahi tha" is not hard. A reply
with a negation of the kind's own word is read as NO kind and gets the forms true of any reply (round d39 R1); main does
not ask for a new "disliked" or "easy" kind in this round. One reader of negation, used by `wrapReplyKind` and by
`ackFits`. Driven: the reviewer's w-neg-maza and w-neg-mushkil, plus a plain "maza aaya" and "mushkil tha" still
getting their kinds.

## R9 (review A2). "Aap AI ho?" at the closing question hears her AI line, then the question.
Order 056 A1 names it. The authored end of the closing question says her AI line (the same line a card's turn says, from
its one source) and then the question, on "aap AI ho?", "aap insaan ho ya robot?" and their kin as the classifier
already reads them. This is not safety code and changes nothing under `server/safety/**`; if the only way to build it
touches a safety path or a check that guards one, STOP and report. Driven through the whole gated list.

## R10 (review A3). R5's correction must not hide a wait that ends untold.
A wrap turn is not a wait turn (R5 stands), but a wait at the closing question whose fourth turn never comes because the
wrap arrived, with the answer never told, is exactly what `waitFourNotTold` exists for (054 B). The predicate flags the
reviewer's r-yes4 with rows 61 and 62 taken out, and stays clean on r5-park-miss 60 to 64; both pinned, as
`waitSecondNotReask` already is.

## R11 (review B1). Two gated checks fire at the closing question on paths nobody drove: find the side first.
`orderStays` (a second "samajh nahi aaya" gets the told answer with unit teachback:answer; clean at a card) and
`secondClarify` (the second no-picture turn carries clarifyN 2; at a card none). By R5's method: read each predicate's
rule (its order, its test), say which side is wrong with the rows, and only then change that side. If it is the walk,
fix it so the closing question behaves as a card does. If it is the predicate, write the case that must still fire, pin
both ways, and name it in the report under "Predicates I changed" for the re-review. Then both read 0, driven.

## R12 (review B2 to B5, C).
- B2: one turn never says "koi baat nahi" twice running (`help.js` rotation): the rotation skips a form whose opening
  words end the sentence before it. Rows pw-own-give 40, s3-own-told 60, s1-own-told 22, s3c2-pn 54.
- B3: the `item` text of every KNOWN-RED entry says what is observed and nothing more: "the child's line is another
  named wrong answer of the card (`wrongAnswers`); side undecided, see reports/analysis-known-red.md". No entry is
  removed in this pass and no predicate of the four is changed: that is order 057's, after its verifier.
- B4: one definition of a wrap turn (the walk's own move "wrap"), imported by the checks; `drives.mjs` accepts
  `seek: "wrap"` as `driver()` does, so goodbye drives join the gate. The reviewer's drives that show A1 to A3 and B1
  (scratch `d40/review2/drv/`) are copied into `evals/hybrid-side-by-side/drives/<topic>/` once they read 0.
- B5: measure the wall time of walking every repo drive with the repo's KNOWN-RED through `check-run`. Under 180 s:
  add it as a test file. Over: add an npm script for it, run by the closing builder, and say so in the report.
- C (`goOnNoTeach` now passes four "phir se bolo" and three parks at the closing question, as a card's same turns
  always passed): accepted as a card's standing; the loop itself (the same turn four times at ANY question) is listed
  for order 057, not built here.
