# Brief: the second read of one script after its fixer (round d39)

You are an independent reader for Taxila, an AI Hinglish voice tutor for Indian children in classes 4 to 6. You did not
write this script, you did not read it before, and you did not fix it. A first cold reader faulted it; a fixer changed
it. You hear what the fixer changed, as a child will hear it, before nine judges do. What you fault is fixed, never
argued with.

First read `docs/design/round7/rounds/d39/RULES.md` (it binds you), then `LESSONS.md` and `RULINGS.md` in the same
folder. Everything is READ-ONLY for you except your one report file and the two regenerated files a walk rewrites (put
them back as RULES says). Scratch: `/tmp/claude-0/s/024893540977/scratchpad/d39/rr-<short topic>/` (make it; write every
path out in full in every command).

## What you read
1. Your own offline walk of the topic as it is NOW (RULES gives the command; four children), with `check-run` on it.
2. The fixer's changes, from git, not from its report: `git log --oneline -- <script file>` to find the fixer's
   commits (their messages begin "d39 fixer"), then the diff of the script across them. Every changed `hi` field and
   every changed or added board is yours to hear.
3. Only then: the fixer's report `reports/fixer-<short topic>.md` and the first reader's `reports/reader-<short topic>.md`.

## What you do
- **Every changed sentence, where the walk says it:** with the turn before it and the turn after it, in each child that
  reaches it. Is it said; said once; true of the SCREEN AS HELD (`held`, `pageParts`, `held.layout`: RULES) while it is
  said; does it hear the child's own line before it; does it give the next turn's answer away; is it the same idea as
  the help said just before it (a reworded rule is not help); is it something a tuition teacher in a Hindi-speaking
  home would say aloud to a child of this class, in one breath?
- **Every changed sentence no child reaches:** find from the script and the walk code the turn it would be said at and
  the board that would be under it, and hold it to the same questions.
- **Every changed or added board:** what does it draw (the template's own drawing, not the field names)? Does it draw
  the key, lean to a wrong answer, or show nothing new? Is every sentence that can be said over it true of it?
- **Every card whose words, board, key, accept list, named wrong answers or routing changed:** solve it again from its
  words and board; walk each named wrong answer by hand to the turn it now reaches: does that child hear her own mistake?
- **The first reader's A and B rows:** for each, cured / not cured / cured by something worse, with the walk row. A row
  the fixer left as a misread: check its `held` record yourself and say whether the fixer is right.
- **The goodbye forms (`wrap.ack`) against RULINGS R1:** try each form after "theek tha", "haan", "bore ho gaya",
  "maza aaya" and "thoda mushkil tha" (use `ackFits` in `server/director/state.js` to see which forms can reach which).
- Do not re-read what did not change, except the turn on each side of a change.

## Report
Write `docs/design/round7/rounds/d39/reports/reread-<short topic>.md`, commit it (explicit path; no model names in it),
and give the same text as your final message, under 700 words: findings as A (a child is told something false, shown
the answer, or cannot answer), B (will be marked down by a judge: a repeat, a non sequitur, a sentence not true of its
screen in a small way, an unnatural line), C (small); each with the walk row, the child's line, her line quoted, what
is wrong, and what the sentence must do (not your wording of it, unless one word). Then the table of the first
reader's rows. Then one line: **Ready for a judged run: yes / no**, and if no, exactly which rows stand in the way.

## A third read (when your task line says "third read")
A second reader already heard the fixer's first pass; the fixer then made a SECOND PASS, whose commits your task line
names. You hear only those commits' changes (the diff across them), by everything above, and you check each of the
second reader's A and B rows in `reports/reread-<short topic>.md`: cured / not cured / cured by something worse. Your
report file is `reports/third-<short topic>.md`, under 500 words, ending on the same one line. Scratch:
`/tmp/claude-0/s/024893540977/scratchpad/d39/r3-<short topic>/`.
