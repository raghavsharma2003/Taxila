# Blind solve: c6-maths-ch07-t04 (round d41 S6, 2026-12-09)

Script at 7bcef086 (after the last change to any card: the fixer's second pass; the third read changed nothing).
Packet: `check.mjs c6-maths-ch07-t04 --blind q.json --keys k.json` (staged dir): 25 questions (every card, follow-up card,
explain check, asked worked step) and 3 worked examples. Solver: a separate agent (agent af5087da7fe27e08e) that read only
q.json; its answers in scratch `S6/blind-c6-ch07-t04/answers.json`. Compared by the orchestrator against k.json.

- Questions: 25 / 25 agree with the key or a form in `accept` (s1/e2 "8" = key; s3/e1 "before 1/2", s3/e2 "less",
  s3/c1 "exactly half", s3/rem1 "2" all in accept). No accept form added.
- Worked examples: 3 / 3 ok.
- Flags: 1, s2/c2 "ambiguous: the prompt holds {friend}". Not a fault: `{friend}` is the walk's name slot
  (server/director/friend.js), filled at turn time; the solver's answer (Anjali) agrees. Two notes, not flags: s2/e3 "both
  are two parts short of 1" (true as a count; the lesson's point is that the parts differ), s3/we states "half of 13 is
  6.5" (a scaffold, not the answer).
- Rewrites: none. Keys kept: all.

## Re-solve after the M9 passes (script at 51d43ed3, the last change to any card)
Packet remade from 51d43ed3: 25 questions, 3 worked examples (scratch `S6/blind2-c6-ch07-t04/`). A fresh solver (agent
afe1d70775fe7af32) that read only q.json. 25/25 agree with the key or an accept form; 3/3 worked examples ok; no flags.
One note: s2's own step ("which is bigger, 5/6 or 4/5") follows the told step that says 25/30 and 24/30, so its answer is
nearly read off what was just said. That is the worked example's design (a told step, then her own last move: the
comparison), as the M9 restructure intends; not a rewrite. Keys kept: all.

## Re-solve after the fifth to seventh passes (script at de25942a)
Packet remade from de25942a: 25 questions, 3 worked examples (scratch `S6/blind3-c6-ch07-t04/`). A fresh solver (agent
a306f88866e2e4309), q.json only. 25/25 agree; 3/3 worked examples ok; no flags (two notes: s1/rem1's context states its rule,
as a remediation card does; s2/we's told step does most of the comparison, by design). Keys kept: all.

## After the eighth pass (f9280191)
The eighth pass changed only the s2 own step's `simpler`. The packet remade at f9280191 is byte-identical to the one solved
at de25942a (q.json and k.json both, `cmp`), so blind re-solve 3 (25/25) stands for every card.
