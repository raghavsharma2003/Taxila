# Round d39: main's rulings for the fixers (2026-12-04)

These bind every fixer of this round, with `RULES.md` and `BRIEF-fixer.md`. Each answers a question a cold reader left
to main. Where a ruling and a reader's offered line differ, the ruling holds.

## R1. The goodbye reply (`wrap.ack`): every form is true of any reply
Four readers found the same fault: the author wrote the three forms by kind of reply (order 026, 4.5), and the walk
cannot keep them to their kind. How the walk chooses (`server/director/state.js`, `ackFits` and `toWrap`):
- the wrap's first turn takes a form by the lesson's seed, whatever the child said;
- the second turn, to a child who liked it, takes a form with no noting words (`samajh gayi`, `sun liya`,
  `pata chal gaya`) and no opening `Hmm`; to a child who found it hard, a form with no thanks (`shukriya`, `thank`);
- to ANY other reply ("theek tha", "haan", "pata nahi", "bore ho gaya") every form fits.

So, in the script: all three forms are true of any reply. No form says the lesson was hard, none says she is glad,
none praises or grades (the spec), none promises. One form carries thanks for the telling (it reaches the child who
liked it and never the one who found it hard); one carries a noting word and no thanks (it reaches the child who found
it hard); the third is either. A reply that hears "mushkil" by name is the walk's to build (forms by kind): write that
one line under "For the walk order" in your report. Do not try to get it by a conditional ("mushkil laga ho toh…").

## R2. A bridge's easier wording, and the checker's refusal of a recap
The checker (`bridgeTrueErrors`) holds a judged rule (director21 row 12): a bridge is said on every path, so it never
says what the child or the lesson did ("humne…", "tumne…", "ab tak…"). LESSONS asks that the easier wording's first
sentence say what was learnt. Both hold together: say the idea itself as a fact of the maths in the present tense
(the thing that is true), never as the history of the lesson; the second sentence says what comes next in words that
are not the bridge's own. If the script's old wording did that and passed the checker, it may come back.

## R3. Help that leads to an answer the card refuses
Where a help wording sends the child to a count or a part-answer the accept list does not take ("gino" → "8"; "jitni
ungliyan uthi" → "5"): change the wording so it ends on the thing the card asks. Do not widen an accept list to take a
part-answer.

## R4. What is the walk's is listed, not written around
These are the walk's and no script field cures them: a help turn that ends "Ab tum batao." with the question unsaid;
the first wrap turn's choice of form; a second help wording said at an own step (`ownStepWorkedHelp`); an
`asidePark` form rotated into a first park; the values order 026 section 4.14 leaves (K1). Do not bend a sentence to
hide one. List each you meet, with its walk row, under "For the walk order" at the end of your report. One exception:
where a wording can be made true on both paths at no cost (a help wording that carries the card's question in itself;
a park form true at a first park and at a later one, still matching the walk's kept form), do that.

## R5. Boards
A board may be changed where the reader shows that it draws the key, leans to the wrong answer, or shows nothing new
for a picture request. Existing templates and their existing parameters only: no template, renderer or walk code.
Keys do not change. Say in your report every board you changed and what a test may pin about it (a board count, a
template name), for the closing builder.

## R6. Routing fields are the script's
`targets`, `wrongAnswers`, `wrongIfMis`, `whyAltAsHelp` and a remediation's own fields are script fields: change them
where the reader shows a child routed to help that does not hear her mistake. After any such change, walk the wrong
answer by hand through the script to the turn it now reaches, and say that row in your report.

## R7. New numbers for a card
Allowed where the reader shows the lesson already gave the card's answer in the same numbers. The new card is solved
again from its words and its board; the key, the accept list, each named wrong answer and its reason are written for
the new numbers, and the checker passes in every mode.

## R8. A step on the checker's no-picture list keeps no picture (added 08:20 UTC)
`PICTURE_NONE` in `scripts/lesson-scripts/check.mjs` lists the cards and steps where any honest drawing draws the
answer, each with main's reason from an earlier cold read. A reader's wish for a picture at a listed step does not
take the step off the list: the list holds a judged decision. For c4-maths-ch01-t02 (Sonu's step 1, "seedha ya ghuma
kar"): the unturned tester drawn on the slanting tile shows that it does not fit, which is the step's answer; the step
stays without a picture. What the child hears after a picture request there (the no-picture line, the problem said
again, and no question) is the walk's row.

## R9. A value a short reason must name (added 08:20 UTC)
Where the checker requires a short reason to name the card's value and the accept list is a range, the reason says why
the child's own number works (the measure behind it), names the usual value as usual, and reads out no range.

## R10. The numbers a child needs are said in the turn that asks (added 10:15 UTC, at the close)
Found by a test, not by a reader: `tests/r7-learning-d10.test.mjs` holds director15's rule D10 (a worked problem says
every number its givens use: it is the one line always said), and Learning 017 holds the same for a card ("cut the
point, never the card's givens"). The whole-lesson rewrite of c6-maths-ch06-t01 moved the numbers of four askings onto
the board only (the triangle's 4, 5 and 6 cm; the rectangle's 6 and 4 cm; the khet's five sides; the kyari's 8, 9 and
14 m). Three reads and main passed it ("a child can answer by ear and eye"). Main's ruling, against its own earlier
reading: the lesson is heard first; a figure's labels do not say its numbers. In every turn that asks, the numbers the
answer needs are spoken in that turn (in the point, the card or the problem), in the shortest true form. Where a turn
cannot hold both this and 45 words, the numbers win and the turn's length is reported. A reason need not recite a sum
the board shows; an asking must say what is asked about.
