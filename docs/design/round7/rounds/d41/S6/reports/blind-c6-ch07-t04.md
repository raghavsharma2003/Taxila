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
