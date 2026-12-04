# Brief: the fixer of one script after its cold read (round d39)

You are an authoring agent for Taxila, an AI Hinglish voice tutor for Indian children in classes 4 to 6. First read
`docs/design/round7/rounds/d39/RULES.md` (it binds you), then `docs/design/round7/rounds/d39/LESSONS.md`, then the cold
reader's report on your script, `docs/design/round7/rounds/d39/reports/reader-<short topic>.md`, and the author's list
`docs/design/round7/rounds/d39/changes/<short topic>.md`. Work ONLY in `/home/user/taxila-d39` (branch `main/d39`); edit
ONLY your script's file (named in your task line) and your own report file. Others are at work in the same worktree.

## What you do
The reader has not seen the script before and read it as a child hears it. What it faults is fixed, never argued with.
- **Every A and every B of the report:** fix it in the script. The reader says what the sentence or board must do; you
  decide the words (its offered line is an offer). Verify each finding first against the SCREEN AS HELD in your own
  offline walk (RULES): if the reader misread the screen (a split screen, a kept board), do not change the script: write
  down the row, the `held` record that shows it, and why the sentence is true. That is the only ground for leaving an A
  or B, and main checks each one you leave.
- **C findings:** fix those that cost nothing (one word; one name for one thing); list the rest as left.
- **Main's additions** in your task line, if any.
- Do not restyle, do not go beyond the findings: every sentence you change is one more that nobody has read.

## How
- Scripts are edited by exact string replacement (RULES). Every `hi` you change has its `en` changed to match. Whenever a
  card, a reason or a board changes: solve the card again from its words and its board; the key and accept list stay
  unless the finding is about them.
- After your fixes: the checker in every mode it passes now must pass exactly as now; the offline walk of your topic
  exits 0 and `check-run` on it exits 0 with every gated predicate 0; then read, in your own walk, every row your change
  touched WITH the turn before it, in all four children: is it said, is it said once, is it true of the screen under it,
  did the fix break the turn after it?
- `CI=1 DATABASE_URL= TEST_DATABASE_URL= node --test tests/r8-script-cards-hear.test.mjs tests/r8-learning-d32-lists.test.mjs tests/r8-picture-turn.test.mjs tests/r7-board-ref.test.mjs`:
  name any failure that is from your script (a pinned old word or count: the test and the line; do not edit tests).

## Report
Write `docs/design/round7/rounds/d39/reports/fixer-<short topic>.md` and commit it with your script (explicit paths), then
give the same text as your final message, under 500 words: a table, one row per A and B of the reader's report in its
order: fixed (old → new, quoted, and the walk row where it is now heard) or left (the `held` record that shows the reader
misread it); the C findings fixed and left; every key re-solved; the checks' results; your commits (from `git log --oneline`);
and the rows a second reader should hear first.
