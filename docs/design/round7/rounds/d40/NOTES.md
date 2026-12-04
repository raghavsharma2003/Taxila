# Round d40: main's running notes

- 2026-12-04 11:30 UTC: opened from 20f35272d (round d39 closed offline; CI and the leak check on that commit were
  running). Order: `docs/patches/to-brain/056-d39-closing-question-goodbye-driven-lessons.md`. No keys on the machine:
  the round is built and proved offline. Three build streams in three worktrees, so that they do not edit one file
  under each other; main merges them:
  - `/home/user/taxila-d40a`, branch `main/d40a`: items A (the closing question), C (the close after a told own step),
    D (a follow-up card over its own board; the no-picture line ends on the question).
  - `/home/user/taxila-d40b`, branch `main/d40b`: item B (the goodbye reply by kind).
  - `/home/user/taxila-d40g`, branch `main/d40g`: item G (driven lessons in the gate).
  Then: merge the three into `main/d40` in `/home/user/taxila-d39`, a reviewer who did not build, the matrix with the
  driven lessons, a closing builder, CI, the leak check, int/r6.
- 2026-12-04 11:35 UTC: three builders launched (medium effort; each brief is its task line plus `RULES.md` and the
  order): builder A a173b893bbea87936 (taxila-d40a: A1 to A3, C1, D1, D2; tests `tests/r8-d40-056a.test.mjs`);
  builder B aa0932780652a9dd3 (taxila-d40b: B1 to B3, the checker's two new fields, the fields added to
  c6-maths-ch06-t01 only; `tests/r8-d40-056b.test.mjs`); builder G a05a9d91e5177e0b1 (taxila-d40g: drives under
  `evals/hybrid-side-by-side/drives/<topic>/`, walked by the matrix, checked by `check-run`, a KNOWN-RED list that
  fails when stale; `tests/r8-d40-056g.test.mjs`). Each leaves `reports/builder-<x>.md`. The round's before-walk:
  scratch `d40/before/m` (the d39 closing matrix). Merge order when they report: G first (harness only), then A, then
  B; KNOWN-RED emptied against A's fixes; then a reviewer who built none of it.
