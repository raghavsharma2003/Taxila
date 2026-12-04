# Round d40: rules for every agent (a walk round, built offline)

The order is `docs/patches/to-brain/056-d39-closing-question-goodbye-driven-lessons.md`. Read it whole before anything
else. The round starts from commit 20f35272d (round d39 closed). No judged run is possible until the owner restores the
project's keys, so everything here is proved offline: driven tests, the matrix, reviewers.

## Where and how you work
- ONLY in the worktree your task line names, on the branch it names. Never add a git worktree, never copy the repo.
- Never read any `.env` file. Never run anything under `tests/prod`. Never call a model or the network. Publish
  nothing anywhere (no Artifact tool, no web tools): your tools are the shell and the file tools.
- **Safety code is frozen**: change nothing under `server/safety/**`, nothing in the path around a safety turn, and no
  check that guards them. `server/safety/known-words.js` and `docs/design/round7/brain/COMPILE-HOLES.md` are rewritten by
  dry runs: after every walk run `git checkout -- server/safety/known-words.js docs/design/round7/brain/COMPILE-HOLES.md`,
  and never commit either.
- Write every scratch path out in full in every command (a shell variable that is empty once put files in `/`). Your
  scratch folder is `/tmp/claude-0/s/024893540977/scratchpad/d40/<your short name>/`.
- Commit with explicit paths, after each item that passes. Commit hashes in a report come from `git log --oneline`,
  never from memory. No model names in any file you commit. Text with backticks or dollar signs goes into files through
  the file tools or python, never through an unquoted shell heredoc.
- Long commands: in the foreground with a timeout under ten minutes, or in the background with output to a file in your
  scratch folder that you poll.

## What a walk change must respect
- One definition for one thing: a rule lives in one function that the walk and the checks both call; never a copy.
- A clash with a gated check, a test or a judged rule is read FIRST as the check holding a rule (four of main's
  rulings in round d38 were withdrawn within the hour for forgetting this). Do not weaken, skip or delete a check or a
  test to pass. A test that pins an OLD behaviour this order changes is re-pinned by name, saying what it protected and
  that it still does; anything else that fails is a finding: stop on it and report it to main.
- Lesson scripts are not changed by this round, except where your task line says so.
- The counts baseline (`evals/hybrid-side-by-side/counts-baseline.json`) is rewritten once, by the closing builder, not
  by you: if your change moves counts, list them.

## How a change is proved
- A driven test for every rule, through the WHOLE gated list of `check-run` (the pattern of
  `tests/r8-d38-055gate.test.mjs`): the rows the order names are its cases, the expected list of gated failures is empty.
- The offline matrix of all nine topics: `bash /tmp/claude-0/s/024893540977/scratchpad/dry.sh <your worktree> <an out folder in your scratch>`
  (about ten minutes; `status` ends "check done"; both lines rc=0; every gated predicate 0), and the rows that changed
  against the round's before-walk `/tmp/claude-0/s/024893540977/scratchpad/d40/before/m` listed and READ by you, each
  with the turn before it: is the new turn what the order asks, true of the screen as held (`held`, `pageParts`,
  `held.layout`), and did anything change that the order did not ask for?
- One topic alone: `DATABASE_URL= DATABASE_URL_DIRECT= TAXILA_DB= TAXILA_R7_SCRIPT=on node evals/hybrid-side-by-side.mjs --matrix --director-only --reactive --topics <topic> --dry [--staged] --out <dir>`
  then `node evals/hybrid-side-by-side/check-run.mjs <dir>`. Staged topics (need `--staged`): c4-maths-ch01-t02,
  c4-maths-ch06-t01, c6-maths-ch07-t03. Driven lessons: `--drive <file.json>` (the usage text at the top of
  `evals/hybrid-side-by-side.mjs`); the 46 kept by round d39 are in `docs/design/round7/rounds/d39/drives/`.
- Tests: `CI=1 DATABASE_URL= TEST_DATABASE_URL= node --test <files>`, four files at a time, never the whole set at once.
  Before you report: your own tests, every test file that names a function you changed (grep), `npx tsc -b`.

## What you leave
Your report in `docs/design/round7/rounds/d40/reports/<your short name>.md`, committed, and the same text as your final
message (under 600 words): each item of your task as built (the rule in one sentence, the function that holds it, the
tests), every row of the matrix that changed and why, every pin you moved (test, line, old, new, why it is a pin), what
you stopped on, what you are least sure of, your commits.
