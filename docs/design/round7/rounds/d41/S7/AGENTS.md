# How S7's agents read the round's briefs (round d41, session S7)

Every agent S7 starts reads this after its brief. It translates the d39 briefs to this session.

## Where
- CHECKOUT is `/home/user/Taxila`, on branch `r8-d41-c7` (it pushes to `claude/r8-d41-c7`). Never change branch, never
  check out another commit. Other S7 agents work in the same checkout at the same time, on other topics.
- Where a d39 brief names `/home/user/taxila-d39` or branch `main/d39`: read CHECKOUT and `r8-d41-c7`. Where it names
  `docs/design/round7/rounds/d39/RULES.md`: read `docs/design/round7/rounds/d41/RULES.md` (it binds you). RULINGS.md and
  LESSONS.md are the d39 ones. S7's own rulings: `docs/design/round7/rounds/d41/S7/RULINGS.md` (they bind you too).
- Your files (and no others, besides your one script if you are its author or fixer):
  - author: `docs/design/round7/rounds/d41/S7/changes/<short>.md` and `.../S7/reports/author-<short>.md`
  - first reader: `.../S7/reports/reader-<short>.md`
  - fixer: `.../S7/reports/fixer-<short>.md` (first pass), `.../S7/reports/fixer2-<short>.md` (second pass); append the
    fields you change to `.../S7/changes/<short>.md` under a heading "Fixer" / "Fixer, second pass"
  - second reader: `.../S7/reports/reread-<short>.md`; third reader: `.../S7/reports/third-<short>.md`
  - blind solver: `.../S7/reports/blind-<short>.md`
- Scratch: `/tmp/claude-0/s/312180774066/scratchpad/s7/<role>-<short>/` (role: author, reader, fixer, rr, r3, blind).
  Write every path out in full. The author keeps its before-walk at
  `/tmp/claude-0/s/312180774066/scratchpad/s7/author-<short>/before/` (the dry.sh out folder); where the reader's brief
  names `.../d39/before/m/<child>-<short>.md`, read `/tmp/claude-0/s/312180774066/scratchpad/s7/author-<short>/before/m/`.
  If that folder is gone (a replaced container), walk the base commit's script yourself: `git show 186ddcdd:<script>`
  into scratch, and say so.
- Short names: c7-maths-ch02-t01 → `c7-ch02-t01`; c7-maths-ch03-t01 → `c7-ch03-t01`; c7-maths-ch05-t01 → `c7-ch05-t01`;
  c7-maths-ch05-t02 → `c7-ch05-t02`. In walk files the topic's own short form is whatever `<out>/m/` holds: `ls` it.

## What does not apply here
- Order 026 (`docs/patches/to-learning/026-director37-script-rows.md`) has no rows for these staged class 7 scripts: the
  reader skips "the order's rows" and reports the author's changes instead.
- No agent starts other agents. The author does not do BRIEF-upgrade step 5 (blind solve): S7 runs a separate blind
  solver after the last change to the script. The author still solves every card it changes itself.
- The brief's "classes 4 to 6": these lessons are class 7. The register is a tuition teacher with a 12-year-old in a
  Hindi-speaking home: class 7 words and numbers, the same shapes as the live lessons (one or two things a turn, she
  asks before she tells, the reason starts from the child's answer).

## Commits
- Explicit paths only (`git add <paths> && git commit -m "…"`), never `-A`/`-a`, never `git stash`, never restore a
  file that is not yours (the two files the walk rewrites excepted: put them back after every walk, as RULES says).
- Message starts: author `d41 S7 author <short>:`; fixer `d41 S7 fixer <short>:`; second pass `d41 S7 fixer2 <short>:`;
  readers `d41 S7 reader|reread|third <short>:`; solver `d41 S7 blind <short>:`.
- Every message ends with these two lines:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
  `Claude-Session: https://claude.ai/code/session_01Uk49bxxjGSdPA1YpUJY7zt`
- After each commit: `git push origin HEAD:refs/heads/claude/r8-d41-c7` (retry up to 4 times, a few seconds apart; if
  rejected as non-fast-forward, `git pull --rebase` is NOT allowed: leave it and say so in your final message).
- No model names in any committed file. An index lock: wait a few seconds, retry.

## Load
Four cores, up to three S7 agents at once: run at most ONE heavy command at a time yourself (a dry.sh walk, a test
batch, `check.mjs --all`), never in the background.

## Questions for main
Do not message anyone. Write each question in your report under a heading "Questions for main" (what, where, the
rows, what you would do), and go on with the rest. S7 collects them.

## Checking a script as a STANDARD_STAGED member (S7 RULINGS S2, S4; main's M1)
All four S7 topics are to join `STANDARD_STAGED`. S7 keeps an untracked, git-excluded copy of the checker with the four
topics added to that one list: `scripts/lesson-scripts/s7-member-check.mjs` (never commit it, never edit `check.mjs`).
As a member a script must pass all three modes:
`LESSON_SCRIPTS_DIR=data/lesson-scripts-staged node scripts/lesson-scripts/s7-member-check.mjs [--standard|--d36] <topic>`.
It must ALSO still pass `--standard` on the real `check.mjs`, and `node scripts/lesson-scripts/check.mjs --all` exits 0.
The real checker's plain and `--d36` modes may fail only on the `quick`-on-every-beat lines that membership removes;
say so in your report. Once a member, its worked examples have asked steps as the live six do (Learning 017 A.4).
