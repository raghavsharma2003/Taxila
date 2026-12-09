# S4 questions for main (round d41)

## Q1 (2026-12-09). Plain mode and --standard pull apart on a staged worked example's asked step
- **What:** Learning 017 A.4 allows one told step (at most 10 words) before a worked example's first question; the live
  scripts meet it with an asked step (`steps[].ask`). In a staged script not in `STANDARD_STAGED`, an asked step switches
  on director27 in plain mode, which then demands a quick question on every beat (8 errors in c4-maths-ch03-t01);
  `--standard` refuses a quick question where point and card fit. Both cannot hold with an asked step.
- **Where:** `scripts/lesson-scripts/check.mjs` (`STANDARD_STAGED`, director27's quick-question rule); found on
  c4-maths-ch03-t01 by its author (`reports/author-c4-ch03-t01.md`, question 1).
- **What S4 does meanwhile (S4-R2):** one told step of 10 words or fewer, the old second step moved into the child's own
  step; all three modes pass.
- **What S4 would do:** add each topic to `STANDARD_STAGED` once it passes `--standard`, then give it an asked step. That
  is a checker change (SK's or main's), so S4 does not make it.
