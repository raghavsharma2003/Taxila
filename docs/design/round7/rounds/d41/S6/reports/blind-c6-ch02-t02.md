# Blind solve: c6-maths-ch02-t02 (round d41 S6, 2026-12-09)

Script at 1127877e. Packet: 23 questions, 3 worked examples (scratch `S6/blind-c6-ch02-t02/`). Solver: a separate agent
(a431535ceb199300e), q.json only.
- 19 / 23 agree with the key or an accept form (s1/c3 "HOM or MOH": both accepted). 3/3 worked examples ok.
- 4 "picture" flags, answered "cannot tell": s2/e1 (key angle B), s3/e1 (key angle Q), s3/e3 (key angle N), s3/rem2 (key
  haan). Each compares drawn angles by eye; under S5 (Q4 to main) the figure is the given on the held board. To do: the
  next read checks each held board decides its key; s3/e3's prompt is rewritten to point at the board. Not "a key the solver
  cannot reach" in the RULES-4 sense if the held board decides it; recorded as such in REPORT.md.

## Re-solve 2 at af1aed2d, with the board's drawn facts (M15 (1))
Packet remade at af1aed2d; the four by-eye questions (s2/e1, s3/e1, s3/e3, s3/rem2) carry the template's drawn facts
(angle@1 openings from the script's board params, arms equal), never the key. A fresh solver (a0c57dc97ed0e37e0), q.json
only: 22/23 agree; all four by-eye cards reach their keys from the drawn facts (B, Q, N, haan); 3/3 worked ok.
- Disagreement: s2/c1 ("starts at 12, one full turn, then goes on to 9: how many quarter turns?"; key 7), solver 5. A
  second fresh solver on that card alone (abbd230c20b935064) also first wrote 5, then corrected to 7 and named the trap:
  "goes on to 9" can be read as a quarter turn back. **To be rewritten**: say the direction ("ghadi ki disha mein aage") so
  7 is the one fair answer; solved again after.
- Flag: s1/we "givesAway" ("swap R and S, keeping T in the middle"): the asked step's own method; kept.

## Re-solve 3 at 90e9baea (fifth pass), drawn facts for the by-eye cards (M15 (1))
Fresh solver (ae726f0fb1a1c11f6): 23/23 agree with key or accept (the clock card s2/c1 now 7: the direction clause cured the
trap); 3/3 worked ok. Flags: s1/e2 and s1/c3 "the name" (both orders already in accept: not a fault); s3/e2 "picture"
(that by-eye card was missing its drawn facts in the packet): solved again alone with them (a9b6672676a923be5: A 60° short
arms, B 60° long arms, arcs equal → "equal", not ambiguous) = key "barabar". All five by-eye cards reach their keys from
the board's drawn facts (M15 (1)); the r5 reader confirmed M15 (2) for all five. Keys kept: all.
