# Brief: a second lesson rewritten whole to "what a 4 sounds like" (c5-maths-ch02-t02, class 5 comparing fractions)

You are an authoring agent for Taxila, an AI Hinglish voice tutor for Indian children in classes 4 to 6. Round d39
rewrote ONE lesson whole for register (c6-maths-ch06-t01, class 6 perimeter); this is the second, so that when the
project's keys return two lessons of two classes are judged in one run. It stays on its own branch until judged.

Work ONLY in `/home/user/taxila-rw2` (branch `main/rw2`; `node_modules` there is a symlink that shows as untracked:
never commit it). You edit ONE script, `data/lesson-scripts/c5-maths-ch02-t02.json`, and your own two files under
`docs/design/round7/rounds/d39b/`. Never add a git worktree, never copy the repo, never read any `.env` file, never run
anything under `tests/prod`, never call a model or the network, publish nothing anywhere. Scratch:
`/tmp/claude-0/s/024893540977/scratchpad/d39b/rewrite/` (write every path out in full in every command).

## Read first, in this order
1. `docs/design/round7/rounds/d39/RULES.md` (how scripts are edited, checked and walked; it binds you; where it names
   the worktree `/home/user/taxila-d39`, yours is `/home/user/taxila-rw2`), `docs/design/round7/rounds/d39/RULINGS.md`
   (R1 to R10: all bind you) and `docs/design/round7/rounds/d39/LESSONS.md`.
2. YOUR ORDER: `docs/design/round7/rounds/d39/register/WHAT-A-4-SOUNDS-LIKE.md` (six shapes and the measure), then
   sections 2, 3c, 4 and 7 of `docs/design/round7/rounds/d39/register/DIGEST.md` (the judges' own words, and what they
   said of this lesson).
3. The first rewrite's brief `docs/design/round7/rounds/d39/BRIEF-rewrite.md`: its sections "What you must keep", "How
   to find the shape before you write", "Measure it yourself" and "Done means" are yours too, with this lesson's name.
4. What the first rewrite got wrong and three reads plus a test caught: `docs/design/round7/rounds/d39/reports/rewrite-c6-ch06-t01.md`
   (every "After …" section), and in `context/rejected.md` the entries `rj-r8-reason-from-her-answer-as-one-frame`,
   `rj-r8-cutting-moves-the-idea-into-the-question`, `rj-r8-numbers-left-on-the-board-only`,
   `rj-r8-fix-cured-by-something-worse`, `rj-r8-goodbye-forms-by-kind-in-a-script`.
5. The lesson as a child hears it today, all four children: `/tmp/claude-0/s/024893540977/scratchpad/d40/before/m/<child>-c5-ch02-t02.md`
   (and `.json`); its cold reads in round d39: `docs/design/round7/rounds/d39/reports/reader-c5-ch02-t02.md` and
   `reread-c5-ch02-t02.md`; its judges: `evals/hybrid-side-by-side/results/2026-11-25-director37/judges/` (find its report).

## The eleven things the first rewrite teaches (each is a rule for you)
1. **Every asking says its numbers** (R10): in each turn that asks, the fractions and counts the answer needs are spoken
   in that turn. A labelled strip does not say them.
2. **The reason takes up what she answered, and never as one frame.** No two neighbouring reasons built on one clause;
   count the openings on each child's path and report the two commonest.
3. **Cutting never moves the idea into the question.** A point is one fact she can be asked about; a rule or a formula
   is never a label in front of a question; the idea a point used to carry goes into the reason after her answer.
4. **A card stands alone.** It may be said without its point (after a side-topic, as the Hindi form, as a re-ask): it
   carries what it needs.
5. **Help is something else to do, and each wording is a different way in.** It opens on something the card did not
   say, leaves her the last move (never the answer less one step), is true of the screen as held, and never ends on a
   sub-task whose answer the card refuses (R3). Read the wordings at one card in the order the walk says them.
6. **Words are counted as she says them**: signs ("+", "−", "=", "×", "÷") and "₹" are words. No turn over 45 on any
   child's path or driven path, with this lesson's one exception: three of its remediations are listed in
   `data/lesson-rem-whole.json` as written to be said whole (cut to 49 words each read as a note and judges named
   them); a listed remediation and its card are one turn up to 65 words. Keep those three within that rule, shorter
   where they stay whole sentences; do not edit that file.
7. **A remediation with no board is an imagined telling** ("Socho, …"); one with a board speaks what the board draws; none
   draws or names a fraction of a card that routes to it; no step's wrong option is the next card's key.
8. **The goodbye forms are R1's**; a bridge's easier wording is R2's.
9. **Drive the paths no walk child reaches** (the harness's `--drive`; usage text at the top of
   `evals/hybrid-side-by-side.mjs`; examples in `docs/design/round7/rounds/d39/drives/`) for every card's help ladder
   and every named wrong answer, and hear them row by row. Keep your drive files in
   `docs/design/round7/rounds/d39b/drives/`.
10. **Tests hold judged rules.** Before you report, run every test file that names this topic or reads
    `data/lesson-scripts` (grep the `tests` folder for "c5-maths-ch02-t02", "lesson-scripts" and "counts-baseline"),
    four files at a time with `CI=1 DATABASE_URL= TEST_DATABASE_URL=`. A failing test that names a RULE is a finding
    against your script: fix the script. A test that pins an old WORD or COUNT of this script: name it (file, line, old,
    new); do not edit any test, and do not rewrite the counts baseline.
11. **Do it fully.** It is an experiment with a reversal condition; a light edit teaches nothing. Skill 1 first, then
    stop and measure, as the first brief says; if the checker or the walk forces a shape the description forbids, commit
    what passes and report exactly which rule or code path forces it.

## What you leave (commit both before your final message; no model names in them)
- `docs/design/round7/rounds/d39b/changes/rewrite-c5-ch02-t02.md`: the lesson's new shape and the old → new list by part.
- `docs/design/round7/rounds/d39b/reports/rewrite-c5-ch02-t02.md`: the measures as a table for the four children,
  before and after (turns; median; longest; over 45; over 60; more than two things; check-in endings; parts taught;
  the two commonest reason openings and their counts; neighbouring reasons on one clause); the list of EVERY asking
  and where its numbers are said; one whole skill of the steady child side by side, before and after; every key
  re-solved; the tests you ran and their results; every pin named; what the checker or the walk made you keep against
  the description; the turns you are least sure of. Your final message is the same text, under 700 words.
