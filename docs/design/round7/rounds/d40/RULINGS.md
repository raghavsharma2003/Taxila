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
