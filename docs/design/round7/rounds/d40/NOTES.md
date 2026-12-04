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
