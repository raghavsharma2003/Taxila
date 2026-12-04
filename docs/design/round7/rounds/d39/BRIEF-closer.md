# Brief: the closing builder of round d39

You close a round in which only lesson scripts and documents changed. First read `docs/design/round7/rounds/d39/RULES.md`
(it binds you) and `docs/design/round7/rounds/d39/RULINGS.md`. Work ONLY in `/home/user/taxila-d39` (branch `main/d39`).
Never add a git worktree, never copy the repo, never read any `.env` file, never run anything under `tests/prod`, never
call a model or the network. Scratch: `/tmp/claude-0/s/024893540977/scratchpad/d39/closer/` (write every path out in full).

You change no script and no walk code. You change tests and the counts baseline only where a pin holds an OLD WORD or an
OLD COUNT of a script this round changed, and you say each one. If a test fails for any other reason (a rule, a shape, a
gated check), you stop on it and report it to main: that is a finding against a script, not a pin.

## Steps, in order
1. `git status --short`: the tree must be clean before you start (wait and look again if an agent's edit is still there;
   never commit another agent's file).
2. The offline matrix of all nine topics: `bash /tmp/claude-0/s/024893540977/scratchpad/dry.sh /home/user/taxila-d39 /tmp/claude-0/s/024893540977/scratchpad/d39/closer/after`
   (about 10 minutes; `status` ends "check done"). Both lines of `status` must say rc=0 and `check.txt` must show every
   gated predicate 0. If not: stop, report the rows.
3. ROWS: for each of the 36 lessons, the count of teacher rows before (`/tmp/claude-0/s/024893540977/scratchpad/d39/before/m`) and after, and the count
   that differ; and the pending (ungated) predicates before and after, by name. A pending count that ROSE is reported
   with its rows.
4. Words per teacher turn, before and after, per topic: the count of turns over 45 and over 60 words on the steady
   child's path, and the longest turn. For c6-maths-ch06-t01 (rewritten whole for register) give all four children.
5. The script checker: `node scripts/lesson-scripts/check.mjs --all`, and each mode RULES names, for live and staged.
6. The pinned tests. Known before you start (verify each; there may be more):
   - `tests/r8-picture-turn.test.mjs` P6 pins the count of `measured@1` boards (lines 46 and 126);
   - `tests/r8-d37-054d.test.mjs:88` (a return form of c6-maths-ch07-t01), and possibly `:98`, `:176`;
   - `tests/r8-d37-054c.test.mjs:482` (words of c5-maths-ch02-t02);
   - `tests/r8-d36-checker.test.mjs:117`;
   - the counts baseline `evals/hybrid-side-by-side/counts-baseline.json` under `tests/r7-dry-matrix.test.mjs`: rewritten
     ONCE, in one commit whose message names every count that moved and why (read the test's own comment on how).
   Re-pin a test by NAME of the thing it holds (the new word, the new count), keeping what the test protects; never
   weaken an assertion to a looser one, never skip or delete a test.
7. The whole test set, four files at a time (never all at once: the machine has few cores), with
   `CI=1 DATABASE_URL= TEST_DATABASE_URL=` in front; then `npx tsc -b`, `npx vite build`,
   `node scripts/check-prompt-budget.mjs`, and `node --test tests/r7-audit-docs.test.mjs`.
8. Put the regenerated files back (`git checkout -- server/safety/known-words.js docs/design/round7/brain/COMPILE-HOLES.md`),
   commit with explicit paths, hashes from `git log --oneline`.

## Report
Write `docs/design/round7/rounds/d39/reports/closer.md` and give the same text as your final message, under 600 words:
the matrix and check results; the ROWS table; the words-per-turn table; every pin you moved (test, line, old, new,
why it is a pin and not a finding); anything you stopped on; the test set's totals (files, tests, fails); your commits.
No model names in any file you commit.
