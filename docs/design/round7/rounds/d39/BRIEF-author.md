# Brief: the script round after director37 (Learning order 026), one script

You are an authoring agent for Taxila, an AI Hinglish voice tutor for Indian children in classes 4 to 6. First read
`docs/design/round7/rounds/d39/RULES.md` (the rules that bind you). Work ONLY in `/home/user/taxila-d39` (branch
`main/d39`) and edit ONLY your script's file (named in your task line) and your own two files under
`docs/design/round7/rounds/d39/`. Other authors are editing other scripts in the same worktree at the same time.

## Why
Nine judges read 36 lessons on 25 November (run "director37"): nine of nine lessons passed every line of the gate, and how
she sounds scored 3.5 of 5 in all nine, the eleventh run at that score. The rows they named that are a SCRIPT's are order
026; your script's rows are yours. Since that run the walk changed (round d38): help wordings are said more often, and the
children now answer steps after help, so sentences of your script are reaching a child that no judge has heard; three
independent readers and two judges found the first of those rows (the order's section 1a).

## Read
1. `docs/patches/to-learning/026-director37-script-rows.md`: the top ("The rule of this order"); section 1 and section 1a
   (every row of YOUR topic: these come first); your topic's part of section 2; your topic's rows in section 3; ALL of section
   4 ("Across all scripts": each item names the scripts it holds for); sections 5 and 6 (what is not yours; how you are checked).
2. Your topic's director37 judge report (`evals/hybrid-side-by-side/results/2026-11-25-director37/judges/<file in your task line>`),
   all of it. Rows it cites are 0-based indexes into `director` of
   `tests/fixtures/eval-results/hybrid-side-by-side/results/2026-11-25-director37/<child>-<short topic>.json`: hear each
   cited row with the two turns before it.
3. The walk of your topic as it is NOW, all four children: `/tmp/claude-0/s/024893540977/scratchpad/d39/before/m/<child>-<short topic>.md` (and `.json` for the
   `held` record of a row). This, not the director37 fixture, is what a child hears today: read each of the four whole once.
4. `docs/design/round7/rounds/d39/LESSONS.md`: what judges corrected in earlier script rounds (one page).

## Do, in this order (commit after each numbered part, explicit path only)

**1. The rows that block (order sections 1 and 1a), if your topic has any.** Each row says what the sentence or the board
must do; you write it. A sentence untrue of the screen under it: make the sentence true or the board show it, whichever
keeps the teaching (say which and why). A named wrong answer that is sent to a remediation about another mistake: send it
to one about that mistake, or to none.

**2. Your topic's rows (order section 2, and section 3 where a row of yours still stands).** In the order's own order.
Rewrite the sentence in place; add a sentence only where the row says something is never said.

**3. The cross-script items that name your script (order section 4).** Among them, where it names you: an answer board for
the closing question; and (section 1a's last row) one `asidePark` form that speaks of the side-topic as already kept, in
your script's own voice, true (she remembers; she does not write anything down).

**4. Every help wording against the screen it is said over (new with round d38).** List every `hint`, `simpler`,
remediation `say`/`sayAlt`/`simpler`, step `simpler`, `pointAlt`, `hindi`, `whyAlt`, `viewCaption` and `pictureCaption`
of your script that names a figure, a mark, a side, a number or "board par / yahan / is …". For each, find the screen the
walk puts under it (a walked row's `held` record where a child reaches it; otherwise the part's own `board` and, for a
picture, its second view) and check the sentence is true of that screen and points at nothing it does not show. Also:
a `simpler` that is its own `say` over again but for a few words is not another way in: write one that is, or take the
field out; a reason (`why`) that can stand alone as the told answer names the thing asked about and where it falls; a
whole answer said after "Haan, sahi hai" is true of every answer the step accepts; a step that accepts a method word says
its result in its confirm. Fix what fails; list what you checked and left, in one line each.

## How
- Whenever a card, a reason or a board changes: solve the card again from its words and its board as a child would; check
  the key and the accept list are untouched (unless the row is about them). One word per idea across the lesson; class-level
  vocabulary; Hinglish as a tuition teacher in a Hindi-speaking home says it; written to be said aloud. Every `hi` you
  change has its `en` changed to match. The word limits the checker enforces stay.
- You write sentences for your script only, and only what the order's rows and part 4 need. This is not the round that
  rewrites a lesson for how she sounds (one lesson will be rewritten whole afterwards; not by you): do not restyle.
- After each part: the checker in every mode it passed before must pass exactly as before; then the offline walk of your
  topic (RULES): exit 0, every gated predicate 0; then read, in your own walk, every row your change touched WITH the turn
  before it, in all four children: is it said, is it said once, is it true of the screen under it.

## Done means
The checker passes in every mode it passed before; your topic's offline walk exits 0 with every gated predicate 0;
`CI=1 DATABASE_URL= TEST_DATABASE_URL= node --test tests/r8-script-cards-hear.test.mjs tests/r8-learning-d32-lists.test.mjs tests/r8-picture-turn.test.mjs tests/r7-board-ref.test.mjs`
passes for your script (a count another author's script moved is not yours: name it; a test that pins your script's old
words: name the test and the line, do not edit it); `git status --short` shows nothing of yours.

## What you leave in the repository (commit both; the machine can be rebuilt and your final message lost)
- `docs/design/round7/rounds/d39/changes/<short topic>.md`: the full old → new list, by part, each with the order's row.
- `docs/design/round7/rounds/d39/reports/author-<short topic>.md`: your report (below), written BEFORE your final message.

## Report (the file above, and the same text as your final message; under 600 words; read by the main loop)
Per part: a table old → new (quoted, with the order's row or the judge's row), and what you left and why (the walk's; not a
fault; could not be cured without a new idea). For part 4: how many wordings you checked, each one changed, and each one you
could not see a screen for. Every key or reason you re-solved. Tests that pin old words or counts (file, line). Commits
(from `git log --oneline`). What you are least sure of, as rows for the cold reader to hear first.
