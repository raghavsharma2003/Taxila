# Second read: c5-maths-ch01-t01 (c5-ch01-t01), round d41, session S5

Diff read: bb507a88..b69daa21 (fixer). My walk: both rc 0, gated 0; 15 pending (pointNoFit 6, vpcWhole 4,
ownStepWorkedHelp 2, thenHelpOtherBoard 2, returnColdAfterVerdict 1). Checker: `--standard` 0. Plain and `--d36` have 8
errors each, all "every explain beat has a quick question", so they pass under S5-4/M1. `--all` exits 0. I probed the
grader with `classifyFast` on every keyed card: the key, each accept form, each named wrong answer, the comma forms, and
the replies a child would give. M7 was read with the rest.

## A
- **A1. s3.e1 marks a right "doosra" wrong** (steady 68, offtopic 74). The fixer's new card is "Kaun bada hai: pehla
  89,000 ya doosra 1,10,000?", over a board titled pehla / doosra. Its `accept` holds only the number forms. The grader
  gives "doosra", "doosra wala", "second" and "doosra bada hai" → incorrect. The same lesson keys s3.c1 and c2 by
  "doosre", so a child will say it here. Must: every label the card offers is a right answer.
- **A2. The teach-back still grades the comma-anywhere reading right** (first reader's A1, teach-back row: not cured).
  "Indian commas lagakar ise words mein kaise padhoge?" (steady 82). "304,050" → correct. "three hundred four thousand
  fifty" and "teen sau chaar hazaar pachaas" → correct too. The cause: the key's own words are read as a value (#304050),
  so removing "3,04,050" changed nothing. s2's own step has the same hole: "six hundred nine thousand two hundred
  seventy-five" and "609,275" → correct. Must: the closing question asks for an answer the international reading cannot
  match. Otherwise, main rules that the grader's reading of lakh against hundred-thousand by value is the walk's, and it
  goes to the walk order.

## B
- **B1. The bridge's inserted labels** (steady 66, offtopic 72, said on every path): "Agle hisse mein do bade numbers,
  pehla aur doosra, milakar dekhenge…". No teacher would say that aloud. The checker forced it: without it,
  W5.words_from_line_or_kit refuses "doosra" (tried on a scratch copy). Must: the bridge says what comes next plainly. The
  new word comes another way, or the card stops needing it.
- **B2. s2.e3's yes/no card cannot fail a second try** (steering 53–61: "nahi", remediation, "nahi", help, "haan").
  After one miss the only answer left is the key, so a flip passes. Must: ask something a flip cannot reach (where, or
  after which digit, the lakh comma goes).

## C
- s2.c2's reask says "ke do likhe hue roop mein se" (steady 62). The word should be "roopon", or the line should point at
  the board.
- s2.c1: the three-name board plus the hint "har do naamon ke beech ek comma" (steady 58) leave only counting the gaps.
  Acceptable for a hint.
- The hook names "das-hazaar ke khaane" in the same turn as the card keyed 10,000, while B10 took that name out of the
  simpler (steady 2).
- s3.e1: "pehla" → incorrect, not the misconception. The named wrong answer is "89,000".
- M7: every read-aloud card holds its number on its own board at the asking (steady 10, 12, 20, 24/30, 54, 82). The
  prompts say groups, not the reading, except s2's own step, where the voice says "two hundred seventy-five", which is
  part of the key.
- Left by the fixer, and I agree they are C: "107,040" and "205,400" are graded right at s1's own step and at s1.c2.

## Named wrong answers after the fix
Every card's `wrongIfMis` grades as misconception. The three comma forms the first reader named are no longer right:
"723,50", "615,200" and "350,000" → incorrect. Each changed card solves as written: s1.c2 2,05,400; s2.c1 2; s2.c2 B;
s2.e3 haan; s3.e1 1,10,000; s1's own step 1,07,040.

## First reader's rows
| Row | Verdict | Walk row |
|---|---|---|
| A1 | s2.e1, s2.e2 and s2.c1 cured. Teach-back not cured (A2). | steady 47, 59, 82 |
| B1 s1.c2 board | cured | steady 22, stuck 52 |
| B2 s2.c1 board | cured (C above) | steady 56–58 |
| B3 s3.e1 board | the board is cured; the new labels caused A1 and B1 | steady 68 |
| B4 titles | cured | steady 40, 48 |
| B5 s2.c2 | cured (reask C) | steady 60–62, offtopic 66 |
| B6 remediation | cured: it hears the lakh miss and 1740 | steady 26, stuck 30, steering 18 |
| B7 hook | cured, and true | rows 2–4 |
| B8 s1.e2 point | cured | steady 10 |
| B9 | reasons varied: cured. s2.e3 is now a comma question, but a yes/no one (B2) | steady 48–52 |
| B10 | cured | steady 4 |

The changed walk-order help (s1.e1 pointAlt, both worked `simpler`s) is true and ends on the task (steady 6, stuck 40,
offtopic 54).

## For the walk order
- The pending rows above, as the fixer listed them.
- The grader takes a word key by value, so lakh and hundred-thousand readings meet (A2), unless main rules otherwise.

**Ready for a judged run: no.** In the way: A1 (s3.e1 accept), A2 (the teach-back, or main's ruling), B1, B2.
