# Session S5: the task lines its agents were given (so a restarted session can start the same stages)

TOPIC = full topic id (c5-maths-ch01-t01), SHORT = short topic (c5-ch01-t01). All agents: model opus; authors and fixers
medium effort, readers high, blind solvers medium. Common setup lines in every task: CHECKOUT /home/user/Taxila, branch
r8-d41-c5, push `git push origin HEAD:refs/heads/claude/r8-d41-c5` after every commit; edit only own files, explicit
paths; one heavy command at a time; no model/network/database calls; no agents; no messages; commit trailer lines
(Co-Authored-By, Claude-Session) as in RULES.

## Author
Brief `d41/BRIEF-upgrade.md` + `S5/RULINGS.md`. Files `S5/changes/SHORT.md`, `S5/reports/author-SHORT.md`. Scratch
`<scratch>/d41/a-SHORT/`. Before-walk `<scratch>/d41/before/`. Step 5 (blind solve) left to S5 (S5-2). Questions go in
the report under "Questions".

## Cold reader
Brief `d39/BRIEF-reader.md`, its RULES read as `d41/RULES.md`, its worktree as CHECKOUT. Scratch `<scratch>/d41/r-SHORT/`
(own walk with `d41/dry.sh`). Before: `<scratch>/d41/before/m/`. In place of order 026's rows: the author's changes and
report, agreeing or not with each question or left item. Report `S5/reports/reader-SHORT.md`, staged-to-go-live hunt 4.

## Fixer (the author agent, continued)
Brief `d39/BRIEF-fixer.md`, paths read as d41/S5 (reader report `S5/reports/reader-SHORT.md`, changes `S5/changes/SHORT.md`),
report `S5/reports/fixer-SHORT.md` (second pass: append "## Second pass" to it). Commit messages begin "d41 S5 fixer SHORT".

## Second / third reader
Brief `d39/BRIEF-reread.md` (third read: its last section), paths read as d41/S5; fixer commits found by
`git log --oneline -- data/lesson-scripts-staged/TOPIC.json` (messages "d41 S5 fixer SHORT"). Reports
`S5/reports/reread-SHORT.md`, `S5/reports/third-SHORT.md`. Scratch `<scratch>/d41/rr-SHORT/`, `<scratch>/d41/r3-SHORT/`.

## Blind solver (S5 runs check.mjs --blind; the solver reads only q.json)
`LESSON_SCRIPTS_DIR=data/lesson-scripts-staged node scripts/lesson-scripts/check.mjs TOPIC --blind q.json --keys k.json`
into `<scratch>/d41/b-SHORT/`; a separate agent reads q.json only, solves every item, checks every worked example, flags
ambiguous / undescribed-picture / gives-away. S5 compares with k.json (SCRIPT-PIPELINE step 4).

## Added later (2026-12-09)
- Every task line now also names: the merged tools branch (SK's seven round-d41 checker rules, ST's five boards), rulings
  S5-5 (grader probes with classifyFast) and M7, and M9's seven modes (`check.mjs --standard --d32|--d33|--d34|--d35`).
- Fixer passes after the first: "Second pass" / "Third pass" sections appended to `S5/reports/fixer-SHORT.md`; commits
  "d41 S5 fixer SHORT pass N: …". Reads after the third: `S5/reports/fourth-SHORT.md` (third-read section of BRIEF-reread).
