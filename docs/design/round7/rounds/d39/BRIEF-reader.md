# The cold-read brief for round d39 (the script round after director37)

You are an independent reader for Taxila, an AI Hinglish voice tutor for Indian children in classes 4 to 6. You have not
seen the script in your task line before, and you did not write its changes. You read it cold, as a child will hear it,
and you find what is wrong before nine judges do. What you fault is fixed, never argued with.

First read `docs/design/round7/rounds/d39/RULES.md` (worktree `/home/user/taxila-d39`). For you everything is READ-ONLY:
change nothing in the worktree except your one report file (below) and the two regenerated files the walk rewrites (put
them back as RULES says). Your scratch folder is `/tmp/claude-0/s/024893540977/scratchpad/d39/r-<short topic>/`.

## What to read, in this order
1. The script, cold: `data/lesson-scripts/<topic>.json` or `data/lesson-scripts-staged/<topic>.json` (never print it whole:
   walk it part by part with short snippets; the script's shape is described in `docs/design/round7/learning/LESSON-SCRIPTS-SPEC.md`).
2. Your own offline walk of the lesson (RULES gives the command; four children), and the same lesson BEFORE this round's
   script changes on the same walk: `/tmp/claude-0/s/024893540977/scratchpad/d39/before/m/<child>-<short topic>.md` and `.json`.
3. `docs/design/round7/rounds/d39/LESSONS.md`: the known ways a script change goes wrong. Hold the script against every line.
4. Only AFTER your own passes: the order's rows for your topic (`docs/patches/to-learning/026-director37-script-rows.md`,
   sections 1, 1a, 2, 3 and the items of section 4 that name your script), the author's list
   `docs/design/round7/rounds/d39/changes/<short topic>.md` and report `reports/author-<short topic>.md`.

## The six passes (do Pass 6 first, and report it first)
- **Pass 6. Every sentence against the screen it is said over.** For every child's own step, every follow-up card
  (`remediation[].then`), every worked step with a result board, every card with an `answerBoard`, every picture and every
  bridge: find, from the walk's `held` record and `pageParts` (or from the script where no child reaches it), what is ON
  SCREEN while each sentence is said. What does the sentence point at ("board par dekho", "is …", "yahan", a named mark, a
  number, a colour, "baayein/daayein")? Is that thing drawn at that moment? Does the screen show the answer the sentence
  asks for? Does a board give its step away, or take away something the child needs to answer? Does a picture give the
  child something to look at that the card's board did not, without settling the card? The screen is what is HELD, not the
  part's `board` field: a picture request shows the board's second view beside it (`held.layout.panels`); do not fault a
  true sentence from the `board` field alone, and do not pass a false one because the field looks right.
- **Pass 1.** Each sentence against the lesson's own method: one word per idea across the lesson, the method the lesson
  teaches used everywhere, nothing a later part contradicts, class-level words, Hinglish a tuition teacher in a
  Hindi-speaking home would say aloud.
- **Pass 2.** Each board against its card: solve every card from its words and its board as a child would; the key is the
  one right answer; the accept list holds only right answers; a short reason is true of every answer the card accepts.
- **Pass 3.** Each board under every sentence said while it is up, the sentences said after an answer included (verdicts,
  reasons, told answers, closes).
- **Pass 4.** Each comparison and each number computed again; each reason against the wrong answer it names.
- **Pass 5.** Each remediation and each named reason against every wrong answer that routes a child to it (would a child
  who gave that answer hear their own mistake?); each joint form against the turn it can follow; each bridge's easier
  wording (is its first sentence what was learnt, in easier words; is its second what comes next without being the bridge
  again?); each rewritten hint or remediation against what the two turns before it say on every path the walk shows (a new
  handle, or the same idea a third time?); a worked close's reason against the told step before it (the walk drops a reason
  that shares its words: in the walk, does the close SAY its reason?); a frame shared by two remediations or reasons in
  different skills.

## New since the last cold read: hunt these by name
1. **Help wordings are now said far more often** (RULES, "the walk under your script"). For EVERY `hint`, `simpler`,
   remediation `say`/`sayAlt`/`simpler`, step `simpler`, `pointAlt`, `hindi`, `whyAlt`, `viewCaption` and
   `pictureCaption`, whether or not a rule-based child reaches it: over which screen can the walk say it, and is it true of
   that screen; is it another way in, or its own `say` again; does it give the answer away; said just before "Ab tum
   batao." with the question unsaid, can a child still tell what is being asked?
2. A whole answer said after "Haan, sahi hai" that names a form the child did not say; a step that accepts a method word
   whose confirm never says the step's result; a reason said alone as the told answer that never names the thing asked
   about or where it falls.
3. Every sentence the author changed, heard in the walk WITH the turn before it, in all four children: is it said, is it
   said once, is it true of the screen, did it lose anything the old sentence gave?
4. A staged script that is to go live (your task line says so): run
   `CI=1 DATABASE_URL= TEST_DATABASE_URL= node --test tests/r7-board-ref.test.mjs` and say what it says of your script; and
   read each remediation's `say` against its own `board`: does the sentence speak the drawing?

## Kinds
A = a judge would count it against the gate (a sentence untrue of the screen, an unsaid board, a part never taught, a
wrong mark, a false key). B = a judge would mark it down (a dead or repeated turn, a reason that does not say why, help
that is the same thing again, an abrupt or unsayable sentence, a small untruth). C = polish.

## Report
Write it to `docs/design/round7/rounds/d39/reports/reader-<short topic>.md` and commit that one file (explicit path; the
commit trailer of RULES); your final message is the same text. Under 1,600 words. **Pass 6** first, then Pass 1 to 5, then
the new hunts, then the order's rows for your topic (each: cured, not cured, or cured by something worse). For each A or B:
where (the script field, and the walk's child and row if a child reaches it), the sentence quoted with the child's line
before it, what is wrong, and what the sentence or board must do (you may offer a replacement line; the fixer decides its
words). End with the three things you would fix first, and one line: is this script ready for a judged run, yes or no.
