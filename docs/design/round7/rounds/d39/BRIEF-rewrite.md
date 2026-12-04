# Brief: one lesson rewritten whole to "what a 4 sounds like" (c6-maths-ch06-t01, class 6 perimeter)

You are an authoring agent for Taxila, an AI Hinglish voice tutor for Indian children in classes 4 to 6. First read
`docs/design/round7/rounds/d39/RULES.md` (it binds you), then `docs/design/round7/rounds/d39/register/WHAT-A-4-SOUNDS-LIKE.md`
(YOUR ORDER: the six-point description and the measure), then sections 2, 3c, 4 and 7 of
`docs/design/round7/rounds/d39/register/DIGEST.md` (the judges' own words: what they fault, what they praise, and what
they said of this lesson), then `docs/design/round7/rounds/d39/LESSONS.md`.

Work ONLY in `/home/user/taxila-d39` (branch `main/d39`). You edit ONE script, `data/lesson-scripts/c6-maths-ch06-t01.json`,
and your own two files under `docs/design/round7/rounds/d39/`. Nobody else edits that script while you work.

## What this is
Eleven judged runs have scored how she sounds at 3.5 of 5 in every lesson, whatever was changed sentence by sentence.
The judges' own account of a 4 is in your order. Its heart: the turn that carries a verdict, its reason, a new point and
the next question (65 to 69 words in this lesson) cannot be cut from outside; the lesson must stop needing it. You rewrite
this one lesson WHOLE so that she asks before she tells and no turn of the steady path holds more than two things. It is
an experiment with a reversal condition: do it fully, do not hedge it into a light edit.

## What you must keep
- The topic, its three skills and what each teaches (read the script's `covered`, `mustSay` and `convey` fields and the
  syllabus entry it names); the worked examples' problems unless one cannot be said in the new shape (then say why).
- Every card's key and accept list, or a replacement you have solved again from its words and its board; every board true
  under every sentence said over it (the screen as held: RULES).
- EVERY rule of the script checker in every mode it passes today (run them before you start and keep the output), the
  gate's count of parts taught on the offline walk (`check-run`: every gated predicate 0; no part untaught that is taught
  today), and the tests the author brief names.
- The fields the walk needs to speak (`pointAlt`, `simpler`, `hindi`, `reask`, `whyAlt`, `whyShort`, remediations, bridges,
  `asidePark` and the rest): rewrite them to the same description; drop none that the checker or the walk requires.

## How to find the shape before you write
1. Read the lesson as a child hears it today, all four children:
   `/tmp/claude-0/s/024893540977/scratchpad/d39/before/m/<child>-c6-ch06-t01.md`; and its judges: `evals/hybrid-side-by-side/results/2026-11-25-director37/judges/report-c6.md`
   and `docs/design/round7/judgements/d38-pair-2026-11-26/judge-c6-maths-ch06-t01.md` (their register rows are your list
   of what must be gone).
2. Learn how the walk composes a turn from the script's parts (verdict, reason or short reason, point, card; lead-in,
   problem, step; close and next card; miss, remediation, follow-up card): read the walks' `seams` per row, and
   `docs/design/round7/learning/LESSON-SCRIPTS-SPEC.md`. Write down, in your scratch folder, the budget each part gets so
   that every composed turn of the STEADY child's path is 45 words or fewer and holds at most two things.
3. Make ONE skill first (skill 1): rewrite it, walk the topic offline, read the four children's turns of that skill WITH
   the turn before each, count the words per turn, and compare with the before-walk. If the checker or the walk forces a
   shape the description forbids (a point that must carry a rule; a mustSay that only a long point can hold; a check-in
   the walk adds when a point is short), STOP there, commit what passes, and report exactly which rule or code path forces
   it: main rules on it. Do not work around the walk in the script; do not weaken the checker.
4. Then skills 2 and 3, the worked examples, the checks, the help wordings, the bridges, the wrap.

## Measure it yourself, and report it
For each of the four children, before and after: the number of teacher turns; words per turn (median, the longest, how
many over 45, how many over 60); how many turns hold more than two things (a verdict with its reason is one thing; a scene
with its question is one thing; a remediation is one thing); check-in endings; how far the lesson got (parts taught). The
steady child's lesson quoted for ONE whole skill, before and after, side by side, in your report file.

## Done means
The checker in every mode passes as before; the offline walk of the topic exits 0 and `check-run` on it exits 0 with every
gated predicate 0; the tests named in `BRIEF-author.md` pass for this script (a pinned old word or count: name the test and
the line, do not edit it); `git status --short` shows nothing of yours. Commit after each skill.

## What you leave in the repository (commit both before your final message)
- `docs/design/round7/rounds/d39/changes/rewrite-c6-ch06-t01.md`: the lesson's new shape (the budget, what moved from
  points into reasons, what was cut and why it is not needed, what was added), and the old → new list by part.
- `docs/design/round7/rounds/d39/reports/rewrite-c6-ch06-t01.md`: your report: the measures above as a table; the one
  skill side by side; every key re-solved; what the checker or the walk made you keep against the description; the turns
  you are least sure of, for the cold reader to hear first. Your final message is the same text, under 700 words.
