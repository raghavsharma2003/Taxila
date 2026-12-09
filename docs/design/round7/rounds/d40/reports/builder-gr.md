# builder GR (round d42, order to-brain 058): stop note

The owner paused all work. I stopped during the final proof. Every part A to F is built and committed. The before/after table
is done. The AFTER matrix and `npm run test:drives` were stopped partway through and have no result.

## Parts
| part | state | commit |
|---|---|---|
| pins (`tests/r8-058-grader.test.mjs`) | written before any change; red/green as the order says | c6d5b6850 |
| A no wrong answer credited | built and proved | 0f0d6b583 |
| B right answer with working not told wrong | built and proved | f92d56909 |
| C correction credited under four conditions | built and proved | 86cec8d6e |
| D1 / D2 yes / no reads | built and proved | 158879c06 |
| E walls with no test | tests only: in the pins commit (E's "-180", "15 ya 150", "theek hai" / "ok" were green before any change) and the false-credit wall (green since A) | c6d5b6850, 0f0d6b583 |
| F Roman number spellings | built and proved | 3ba39b42f |

What each part does:
- **A.** `readWorking` (server/grading/spoken-number.js) is the one reader of working. `statedResults` takes its roles from it:
  - a number joined to an operation by "ko…se", "mein", "mein se" or "aur" is an operand;
  - a number after "karke", "toh", "=" and the like is a stated result.

  `workingTrue` moved to server/grading/script-answer.js (classify.js re-exports it). It now checks the Hinglish word orders.
  When working is false, a model's "correct" becomes no evidence. Working with no stated result is no evidence. A question
  read back at a yes / no card is no evidence. The post-label lines are now one exported function, `settleModelLabel`.
- **B.** `methodRead` (classify.js) handles a reply that ends on the key:
  - B2: a sum that code checks true is correct;
  - B3: a method with no operand of its own is correct only where, applied to a number in the card's prompt, it gives the key;
  - anything else is no evidence and is never sent to a model.

  B1 and B4 are at the number_working line and K2's line.
- **C.** `correctionOf` sits beside `selfCorrected`. In `settleModelLabel`, a model's "correct" on a correction is graded as
  the bare Y would be, under the four conditions.
- **D1.** A reply that is only accept forms of one side counts as that side. This does not apply where a denial word is said.
- **F.** 46 spellings added to the reader's existing extra-spellings table. Left out because each is one edit from a different
  number:
  - tetis (teis 23), chautis (chaubis 24), ikis (iktis 31), batis (bais 22);
  - tentis, pentis and sentis (each one edit from another, and from the taintis family);
  - pentalis and sentalis.

  Also left out: bara, tera and chauda, which are ordinary Hinglish words. Each added spelling is pinned both ways.
- **Near pairs already in the table, untouched:** sat/sath, tin/tis, teis/tis, bis/bais, unis/untis, ikkis/iktis,
  chaubis/chabbis, pachis/pachas, sadsath/adsath, and the taintis/paintis/saintis and taintalis families.

## Pins
No pin is still marked todo. Red before any change: A (all), B pins, B2/B3, C credit, D1, and the false-credit wall. Green
before any change: the both-sides pins, the K2 pin, the failed-condition C pin, D2, and E. Their reds and greens match the
order. F's pin is red on the old reader: all nine of S5's spellings read as null there.

## Walls
After every part I ran:
- all of r8-script-cards-hear, r5-spoken-numbers, round2-truth-corroborate, r145-reason-head, round3-truth, round3-fix and
  r7-brain-step-check;
- the 72 to 73 test files that name a function I touched, four at a time;
- `npx tsc -b`.

All green; the only todo left in them is r13's earlier one. Two walls went red on the way, and in each case I changed my code,
not the test:
1. The 048 probe table pins `"nahi, right?"` (d32's closing tag). Fix: A4 removes the tag with `untag` before looking for a question.
2. G4 failed on "fit nahi hoga nahi", which D1 read as two forms of one side. Fix: D1 does not apply where a denial word is said.

## Table: 186 replies (the verifier's 96, its attack replies, its false-credit hunt), before → after
- Wrong or no-answer replies credited: **24 → 1.** The one left is "mera jawab sahi hai", which only a model credits. D2
  rules out reading it in code.
- Right answers marked incorrect: **20 → 7.** All 7 are at the two staged yes / no cards: "usne sahi kaha", "14 even hai" (twice),
  "haan kyunki 14 even hai", "50 even hai", "Riya sahi hai", "even hai". No part of the order touches them; D2 sends
  them to the script's accept lists. **The brief's "must be 0" is not met there.**
- Right answers asked again: **32 → 13.** These are:
  - "nahi, 28 cm hai", "10 aur 4 jodke 14, dugna karke 28", "3 se bhaag karke 5", "15 ka teesra hissa 5", "bhaag karke 5";
  - "3 roti 8 mein bati toh 3/8", "nahi, 3/8 hoga";
  - "galat hai", "usne galat kaha", "woh galat hai", "usne galat nahi kaha";
  - "dugna karke 28", "dugna karke 32" (no number in the prompt gives the key).
- Replies of ambiguous truth now credited, each with true arithmetic: "15 mein se 6 ghatao toh 9", "8 mein se 2 ghatake 6",
  "shayad 4 guna karke 44".

The full table is in scratch: /tmp/claude-0/s/024893540977/scratchpad/d42/builder-gr/table-before-after.md

## What the final proof still owes
- The AFTER matrix of nine topics. The BEFORE run is complete with rc=0 at
  /tmp/claude-0/s/024893540977/scratchpad/d42/builder-gr/before. The AFTER run was stopped.
- `npm run test:drives`.
- Listing and reading every changed row. The script for this is
  /tmp/claude-0/s/024893540977/scratchpad/d42/builder-gr/mdiff.py
- These cannot be proved offline: how a model labels what reaches it, and `evals/grading-truth/run.mjs`.

## For main
- **A4 makes a bare "haan?" no evidence at yes / no cards.** Before, it was exact-correct.
- **Part A also credits sums that code checks true** in the Hinglish word orders, because A1 and A2 together do that.
- **I am least sure of** B3's prompt-number rule on cards whose prompt holds many numbers.

## Commits
3ba39b42f F · 158879c06 D · 86cec8d6e C · f92d56909 B · 0f0d6b583 A · c6d5b6850 pins
