# Rules for every agent of round d39 (Taxila): the script round after director37

Taxila is an AI Hinglish voice tutor for Indian children in classes 4 to 6. A lesson script (`data/lesson-scripts/<topic>.json`,
staged ones in `data/lesson-scripts-staged/`) is a JSON file of everything the teacher may say for one topic; a server-side
walk (`server/director/`, `server/brain/`) says it turn by turn; `evals/hybrid-side-by-side/*-predicates.mjs` are code
predicates that read walked lessons; `scripts/lesson-scripts/check.mjs` is the script checker.

## Where and how you work
- The one worktree is `/home/user/taxila-d39`, local branch `main/d39` (a full checkout). Never push, never switch
  branches, never `git worktree add`, never `git stash`, never copy the repository. Several authors work in it at once:
  edit ONLY your own script's file and your own files under `docs/design/round7/rounds/d39/`; commit with explicit paths
  (`git add <paths> && git commit -m "…"`); never `git add -A`, never `git commit -a`; never `git checkout` or
  `git restore` a file that is not yours (the two regenerated files below excepted). If `git commit` fails because another
  commit is in flight (an index lock), wait a few seconds and retry.
- A commit message ends with your own model's `Co-Authored-By:` line and the line
  `Claude-Session: https://claude.ai/code/session_0135KCpT8GA8E1uzNPiw2Hw3`. The machine can be rebuilt without warning and
  everything outside the repository is then lost: commit small and often; whatever must outlive you goes in the repository.
- Scratch (may vanish): `/tmp/claude-0/s/024893540977/scratchpad/d39/<your short name>/`. Write every scratch path out in full in every command (shell
  variables do not carry between Bash calls). Create, move or delete nothing outside the worktree and your scratch folder.
  Never read anything under `/root/.claude/`. Long output goes to a file in your scratch folder; then read the part you
  need. Keep your context small: never print a whole script or lesson JSON; use short `python3 -I` or `node -e` snippets.
- Tools: Bash, Read, Edit, Grep, Glob only. No MCP tool, no Monitor, no agents. No model, network or database calls. Never
  read `.env*`. Never run `npm run test:all` or anything under `tests/prod`. Plain commands only: nothing interactive.
- One heavy command at a time. Tests: `CI=1 DATABASE_URL= TEST_DATABASE_URL= node --test --test-concurrency=2 <files>`.
- Safety code is frozen: change nothing under `server/safety/`. The offline walk rewrites `server/safety/known-words.js`
  and `docs/design/round7/brain/COMPILE-HOLES.md`: after every walk run
  `git checkout -- server/safety/known-words.js docs/design/round7/brain/COMPILE-HOLES.md` (other agents do the same).
- Report commit hashes from `git log --oneline`, never from memory. Stop and report at about 250k tokens of context, with
  what is done, what is not, and your commits.

## What this round is
- This round changes lesson SCRIPTS only (and one line of the script checker where a task says so). Change no file under
  `server/`, `src/` or `evals/` (decision `dc-r8-one-author-rounds`). A row you believe is the walk's: name it in your
  report; do not work around it in the script. The main loop writes no sentence a child hears; script authors write
  sentences for their own script only, and only what their order's rows need.
- The order is `docs/patches/to-learning/026-director37-script-rows.md` (it carries order 025 whole; section 1a was added
  on 2026-11-26). The judgement is `docs/design/round7/judgements/director37-2026-11-25.md`. The run's rows are frozen under
  `tests/fixtures/eval-results/hybrid-side-by-side/results/2026-11-25-director37/` (rows under `director`, 0-based; file
  names use the short topic, e.g. `stuck-c6-ch06-t01.json`). The nine judges' reports are in
  `evals/hybrid-side-by-side/results/2026-11-25-director37/judges/`.
- Topic lists. Live, six (no flag): `c4-maths-ch05-t01,c5-maths-ch02-t01,c5-maths-ch02-t02,c5-maths-ch02-t03,c6-maths-ch06-t01,c6-maths-ch07-t01`.
  Staged, three (checker prefix `LESSON_SCRIPTS_DIR=data/lesson-scripts-staged` and `--standard`; the offline walk needs
  `--staged`): `c4-maths-ch01-t02,c4-maths-ch06-t01,c6-maths-ch07-t03`.
- The walk under your script is round d38's (merged 2026-11-26; order `docs/patches/to-brain/055-director37-the-cap.md`,
  section "As built"): where she would tell an answer at a question heard four times she first says one more help wording
  of it, ending on an invitation; so EVERY help wording of a script (`hint`, `simpler`, a remediation's `say`, `sayAlt`
  and `simpler`, a step's `simpler`, `pointAlt`, `hindi`) is now said far more often, each over the screen the walk puts
  under it. And after help at an asked step of a worked problem the child's answer is now read, so the rule-based children
  answer steps they used to talk past: paths no judge had heard. Order 026 section 1a holds the rows this has shown so far.
- **The screen as held.** A sentence that names a figure, a mark or a number must be true of what is ON SCREEN when it is
  said, on every path the walk can say it on. That is not always the part's `board` field: a picture request shows the
  board's second view BESIDE it (a split screen), a kept board stays under a later turn, an answer board replaces a posing
  board. Read a walked row's `held` record (`held.layout.panels`, `held.pages`, `held.picture`) and `pageParts`.

## Scripts, the checker, the walk
- Scripts are edited by exact string replacement on the raw file (assert the old string occurs once, replace,
  `json.loads` the result before writing; never re-serialise a whole script). Every `hi` you change has its `en` changed
  to match.
- Checker modes that must pass for a script when you finish, exactly as before you started: plain
  (`node scripts/lesson-scripts/check.mjs <topic>`), `--standard`, `--d36` (for a staged script each with the prefix above);
  and `node scripts/lesson-scripts/check.mjs --all` must still exit 0.
- The offline walk of one topic (no model), from the worktree's root:
  `DATABASE_URL= DATABASE_URL_DIRECT= TAXILA_DB= TAXILA_R7_SCRIPT=on node evals/hybrid-side-by-side.mjs --matrix --director-only --reactive --topics <topic> --dry [--staged] --out <your scratch dir>/dry`
  then `node evals/hybrid-side-by-side/check-run.mjs <your scratch dir>/dry` (exit 0 wanted: every gated predicate 0), then
  the `git checkout --` of the two regenerated files. Rows are under `director` in each `<child>-<short topic>.json`; the
  lesson as heard is the `.md` beside it. Four rule-based children per topic: steady, stuck, offtopic, steering.
- The walk of all nine topics BEFORE this round's script changes: `/tmp/claude-0/s/024893540977/scratchpad/d39/before/m/` (if that folder is gone, the machine
  was rebuilt: make your own before-walk from `git show ac2d83007:<your script's path>` in your scratch folder, or compare
  with `git diff ac2d83007 -- <your script>`).
- Tests that pin a script's old words or counts fail after an author's change: name the test and the line in your report;
  do not edit tests unless your task says so. The counts baseline (`tests/r7-dry-matrix.test.mjs`) is rewritten once, by
  the round's closing builder.
