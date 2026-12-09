# Blind solve: c6-maths-ch07-t05 (round d41 S6, 2026-12-09)

Script at 2a465e55 (fixer's third pass: new numbers for the s3 worked example, key 2 1/6 km). Packet:
`check.mjs c6-maths-ch07-t05 --blind q.json --keys k.json` (staged dir): 24 questions, 3 worked examples. Solver: a separate
agent (ae96bca34899adbbd) that read only q.json; answers in scratch `S6/blind-c6-ch07-t05/answers.json`.

- Questions: 24 / 24 agree with the key or an accept form (equivalent forms already in accept: s1/e2 1/5, s2/e2 2/3, s3/e2
  3 1/2, s3/rem1 2 1/3 m). No accept form added.
- Worked examples: 3 / 3 ok.
- Flag: 1, s3/we "givesAway" (the own step is asked after the shown steps give 7/6 = 1 1/6, so 1 1/6 + 1 is left). This is
  the worked example's design (told and asked steps, then her own last move: adding the whole); not a rewrite.
- Rewrites: none. Keys kept: all. To be re-run on any card a later pass changes.

## Re-solve after the fourth and fifth passes (script at 4d9fd526)
Packet remade from 4d9fd526: 24 questions, 3 worked examples (scratch `S6/blind2-c6-ch07-t05/`). A fresh solver (agent
a63e8623438442473), q.json only. 24/24 agree; 3/3 worked ok. Flags: s1/e2 "ambiguous" (2/10 or 1/5: both in accept, key
2/10, so not a fault); s3/we "givesAway" (the own step's last move, by design, as before). Keys kept: all.

## After the sixth pass (01dff0af)
The packet remade at 01dff0af is byte-identical to the one solved at 4d9fd526 (q.json and k.json, `cmp`): blind re-solve 2
(24/24) stands for every card.
