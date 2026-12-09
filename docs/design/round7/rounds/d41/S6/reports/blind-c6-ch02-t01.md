# Blind solve: c6-maths-ch02-t01 (round d41 S6, 2026-12-09)

Script at 571ecb55 (fixer's third pass, M9). Packet: `check.mjs c6-maths-ch02-t01 --blind q.json --keys k.json` (staged
dir): 23 questions, 3 worked examples. Solver: a separate agent (a30066ed070f8efef) that read only q.json; answers in
scratch `S6/blind-c6-ch02-t01/answers.json`.

- Questions: 23 / 23 agree with the key or an accept form. Worked examples: 3 / 3 ok.
- Flags (4), the orchestrator's decision on each:
  - s1/e2 "ambiguous" (a 5 cm and a 50 cm piece of line MN: "is the blackboard's line longer?"; a child shown the two
    drawn pieces could fairly say yes). **To be rewritten**: the question must ask about the line, not the drawn pieces,
    so that "nahi" is the one fair answer.
  - s3/e2 "givesAway" (the point lists 4, 3, 2 and 1; the card asks their total: a bare sum, LESSONS "a reason that names
    every addend"). **To be rewritten**: the point leaves her a move (e.g. gives A's and B's, and she goes on).
  - s1/rem1 "ambiguous" (6 cm segment, arrows added: is its length still 6 cm?). Kept: the remediation just said only what
    stops at both ends can be measured; with arrows it is a line; "nahi" is the lesson's one answer. A reader may say
    otherwise.
  - s1/rem2 "givesAway" (torch → lighthouse). Kept: a follow-up card is a near case of what the remediation just said, by
    design (the same method on new numbers or objects).
- Rewritten cards are solved again by a fresh solver after the fixer's pass.

## Re-solve after the fourth pass (script at 3d0abc2f)
Packet remade from 3d0abc2f: 23 questions, 3 worked examples (scratch `S6/blind2-c6-ch02-t01/`). A fresh solver (agent
a756e3c890a424d54), q.json only. 23/23 agree; 3/3 worked ok. The rewritten s1/e2 and s3/e2 are no longer flagged.
Flags: s1/rem1 "ambiguous" again (second solver: "is its length still 6 cm?" — the drawn AB part is still 6 cm). **Two
solvers flag it: to be rewritten** (ask about the line, not the drawn part). s1/e3, s2/e1, s2/e2 "givesAway": each is an
explain check asked right after the point that teaches it (the lesson's design: point, then a quick check of it); kept.

## Re-solve 3 after the fifth pass (script at 1712ac0c)
Fresh solver (ac2902b07a70c70b8), q.json only: 23/23 agree (s2/rem1 "the torch at E" = key "E wali"); 3/3 worked ok.
Flags and decisions:
- s1/rem1 "ambiguous" a third time ("is AB's whole length still 6 cm?": the drawn part is still 6 cm). **Rewrite to another
  question**, e.g. whether the line can now be measured end to end with a ruler (key nahi), not about AB's length.
- s3/rem1 "picture" (PQRST's order around the pentagon unstated). **The prompt says the five points stand in a ring, in
  order** (one clause).
- s3/we "givesAway" (the own step lists 5, 4, 3, 2, 1): kept. R10 (main) requires the asking to say the numbers its answer
  needs; the own step is the worked example's last move (the sum), as the cold reader's B11 asked.

## Re-solve 4 after the sixth pass (script at 847cc507)
Fresh solver (a47ae42c58c108899), q.json only: 23/23 agree; 3/3 worked ok; no ambiguous flags (s1/rem1 now has one
fair answer). Four "givesAway" flags on follow-up cards and one explain check (s1/rem1, s1/rem2, s2/rem2, s2/e2): each is
asked right after the remediation or point that teaches it, a near case by design; kept.

## Re-solve 5 after the seventh pass (script at 356031ec)
Fresh solver (a0a979ada7dda50ab), q.json only: 23/23 agree (the redesigned s1/rem1 "line segment or line?" → line, the key);
3/3 worked ok; no flags (notes only: s2/c3 "what part" answered as the segment, accepted; s3/we's listed addends, R10).

## After the eighth pass (359aab46)
The packet remade at 359aab46 is byte-identical to the one solved at 356031ec (`cmp`): re-solve 5 (23/23) stands.
