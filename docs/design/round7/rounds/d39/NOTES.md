# Round d39: main loop's running notes (kept in the repository since 2026-12-04)

The main loop's scratch notes were lost twice when the machine was rebuilt. From this round on the round's rules, briefs,
reports and these notes live here and are pushed to `origin claude/r8-d39` as the round goes.

## State when the round (re)started, 2026-12-04 07:05 UTC
- Production: release 63 (commit 8354c98, since 2026-11-25 23:36 UTC), six lessons live. Rollback is release 62
  (`node scripts/release.mjs 96007c2 --rollback`); never 60 or 58.
- `origin int/r6` = ac2d83007 (integration 98): round d38's walk (the cap; the step read after help, a fault live in
  production since about 2026-11-18) built, reviewed, judged on a pair run and merged; NOT released. Records: order
  `docs/patches/to-brain/055-director37-the-cap.md` ("As built"), context `dc-r8-d38-the-cap` and its neighbours,
  `docs/design/round7/OWNER.md`.
- 2026-11-26 about 10:20 UTC: the account's weekly usage limit stopped every agent (nine script authors and one research
  reader, minutes after they started). The session then sat idle until 2026-12-04, when the owner wrote "continue full
  power". By then the machine had been rebuilt: every local checkout (`taxila-int`, `taxila-d36`, `taxila-m3doc` with its
  `.env.local`) and the whole scratchpad were gone. Lost with them: two small author commits on the local branch `main/d39`
  (nothing else unpushed), the briefs and rulings of rounds d33 to d38 (their substance is in the orders and in context),
  and the offline walks.
- **No project keys on this machine**: 2 of the 89 names in `scripts/handoff/keys.json` are set in the environment (and
  those two are the harness's own). So no paid run, no deploy and no release can be made until the owner puts the keys in
  the cloud environment's settings again (HANDOFF.md section 4; then `node scripts/handoff/write-env-local.mjs`). Everything
  offline goes on: authors, readers, the offline matrix, the tests, CI through GitHub.

## Layout of this round
- Worktree `/home/user/taxila-d39` (full checkout), local branch `main/d39` from ac2d83007; pushed as `origin claude/r8-d39`.
  Integration checkout `/home/user/taxila-int` (branch `main/int-r6`, at ac2d83007).
- `RULES.md`, `BRIEF-author.md`, `BRIEF-reader.md`, `LESSONS.md` here; authors leave `changes/<short topic>.md` and
  `reports/author-<short topic>.md`; readers leave `reports/reader-<short topic>.md`.
- The walk before the round's script changes: scratch `d39/before/m` (remade on 2026-12-04 from ac2d83007; `check-run`
  result in `before/status`).

## Plan
1. Nine authors in parallel, one script each (order 026: sections 1 and 1a first).
2. Main reads every changed sentence; a cold reader per script (six passes, and the walk of four children against the
   screen as held); a fixer per script for what the reader faults; never ruled away.
3. Closing builder: the matrix of nine (check-run 0), counts baseline, pinned tests, the test set.
4. What a 4 on register sounds like (from the judges' own words, director30 to director37 and the d38 pair), then ONE
   lesson rewritten whole to it.
5. Whole read; gates (tsc, build, prompt budget, script checker, CI, leak check); `int/r6`.
6. NEEDS KEYS: the full run director38 (about $2.1), nine judges, release 64, records.

## Carried to the next walk order (not this round)
S1, S2, S3 of order 055; the "maine likh li hai" fallback; a second named-reason turn at one question; a named wrong answer
at four hearings where `skillRemediation` wants the remediation; three turns no run has reached (order 055, "Measured").

## Log
- 2026-12-04 07:05 UTC: workspace rebuilt (worktrees from `origin int/r6`, `npm ci`); the before-walk started; rules and
  briefs rewritten into this folder.
