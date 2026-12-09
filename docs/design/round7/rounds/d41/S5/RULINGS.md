# Session S5 (round d41, class 5): rulings

These bind every agent of session S5, with `../RULES.md`, `../BRIEF-upgrade.md` and round d39's `RULINGS.md` (R1 to R10).
Where a ruling here and a reader's offered line differ, the ruling holds. A question these cannot settle goes to main.

## S5-1. c5-maths-ch05-t01 is upgraded in place, not rebuilt (2026-12-09)
Its 66 plain-checker errors are 65 of one kind (a bare "m" as a unit, read as a letter: say "metre") and one plural on a
number ("0s"). That is a wording fault spread over many fields, not a script far from its kit's structure; the
`--standard` errors are the same kinds as the other five scripts'. The author fixes it like the others, field by field.
What would reverse this: the author finds the cards, steps or keys no longer match the kit's skills (then a rebuild from
the kit under `docs/design/round7/learning/SCRIPT-PIPELINE.md`, said in the author's report).

## S5-2. The blind solve is run by S5, once per topic, after the last change to any card
Authors and fixers do not start agents. Each fixer leaves `check.mjs <topic> --blind q.json --keys k.json` to S5, which
runs a separate solver after the last pass and rewrites what it disagrees with or flags (then a fresh solver).

## S5-3. A script without the teachback set gets it (2026-12-09)
The standard of the live six includes the v2.4 set on a v2.3 script: `teachback`, `wrap`, second wordings, reasks and the
four seam joints (`isV24` in check.mjs switches on with a teachback). c4-maths-ch01-t02, c4-maths-ch06-t01 and
c6-maths-ch07-t03 carry it, and so do c5-maths-ch01-t01 and c5-maths-ch03-t01. A script of ours that lacks it (c5-maths-ch05-t01,
and any other found so) is given the whole set, written to the live scripts' pattern, so `joints.beforeRemediation` is
legal and the walk's missRemediationJoint rows can be cured. Not by moving the version to 2.4, and not by a checker change.
Reversal: main rules the batch stays without it this round.

## S5-4. Plain mode and STANDARD_STAGED (provisional, asked of main: QUESTIONS.md Q1)
A script brought to the standard is checked in plain mode as the three worked ones are: inside `STANDARD_STAGED`
(where plain mode no longer asks a quick question on every beat, director27, and the pilots' rules hold instead). Until
main answers, an agent reads plain mode as passing when its only errors are the `isD29` ones that membership lifts
("every explain beat has a quick question"), and says so in its report; it never adds quicks --standard refuses. S5 alone
edits `STANDARD_STAGED`, if main says so.

## M1. Main's ruling on Q1 (2026-12-09 06:00 UTC): STANDARD_STAGED membership (settles S5-4, confirms S5-3)
Yes: a staged script that has passed --standard joins `STANDARD_STAGED` (check.mjs:1602), as the three worked staged
scripts did (Learning 019 Part 2). Per topic, in its own small commit on this branch, at the moment that topic passes
all three modes as a member (plain then reads it as --standard does), with a one-line comment beside the list
"(round d41 S5, <date>: brought to the standard, read loop <verdict>)". Not before: CI runs every staged script, and an
unready member turns it red. At merge main takes the union of the four sessions' additions. S5-4's interim reading
holds until then. Once a topic is a member, its worked examples get asked steps where the live standard does (Learning
017 A.4), as the live six do. The v2.4 fields (teachback, wrap and what they switch on) are added where a script lacks
them (S5-3): the gate cannot reach 0 without them.
S5 adds each topic at the end of its read loop (the comment names the verdict); S5 alone edits the list.

## M2 to M6: main's round rulings (docs/design/round7/rounds/d41/MAIN-RULINGS.md on branch claude/r8-d40), binding here
Read that file (`git show origin/claude/r8-d40:docs/design/round7/rounds/d41/MAIN-RULINGS.md`). In short:
- M1 as above; join when all three modes pass as a member AND the read loop says ready.
- M2: the v2.4 fields are the standard; each new field is solved blind and read in the loop.
- M3: the checker reads the view the walk would HOLD; a caption with no view laid out at any band is dead text (info)
  and is still refused if untrue of the held board.
- M4 (also main's answer to S5 Q4, 06:11 UTC): a gated row on a child's walk shown to be the walk's (predicate text,
  rows, why no field cures it at no cost) does not hold the topic back; it is listed in REPORT under "Gated rows that are
  the walk's", nothing else red. c5-maths-ch05-t01 offtopic 24 replyPointCardNext (marked "may be the predicate's":
  BEFORE_HELD_CARD knows no caption) and offtopic 26 boardOfSaidPart are such rows. Rows of this kind need no question.
- M5: `lines@1` draws no 180°; no card needing one is posed on it.
- M6: the target is membership with asked steps; staying out is only an interim where a blocker outside the script
  stops membership, every blocked error listed with "joins when …".
- M7 (main, 2026-12-09, MAIN-RULINGS at ff445810b): on a card whose answer is how a number is read or what a digit's
  place gives (read-aloud, place value, expanded form), the number stays on the card's own HELD board and the prompt
  points at it and names what is asked; every other given the answer needs is still spoken (R10). Applies to
  c5-maths-ch01-t01 most of all.

## S5-5. The answer grader's own readings (2026-12-09, from c5-ch01-t01's reads)
The grader (`classifyFast`, `sameAnswer` in server/grading/) is comma-blind, reads a word key by its value (a lakh
reading and a hundred-thousand reading meet), and grades a reply that carries two numbers ("4,72,018, toh 5") incorrect.
These are the walk's (R4 / M4 kind): listed "For the walk order", never bent around in the grader. What the script owes:
(1) no right answer in any form a child would say grades wrong or as the misconception, and no wrong reading grades right
(probe each card with classifyFast: key, accept forms, named wrong answers, the comma and international forms, the
method's own answer); (2) a named wrong answer never equals a right answer by value; (3) an asking does not invite a
number before the answer it grades ("commas lagakar batao, … kaunsa?" asks two things: ask one).

## M9 (main, 2026-12-09 11:33 UTC, found by S6): seven modes, five lists
The live six and the three worked staged scripts are also members of D32_READY, D32_PICTURES_READY, D33_READY,
D34_READY and D35_READY (Learning 020 to 023). A topic is ready when it passes plain, --standard, --d36 AND --d32, --d33,
--d34, --d35 as a member (S5 runs them as `check.mjs --standard --d3N <topic>`). At ready it joins STANDARD_STAGED,
D32_READY, D33_READY, D34_READY and D35_READY in its one commit (S5's). It joins D32_PICTURES_READY itself only if it
needs no PICTURE_NONE entry; otherwise its report lists the cards (one line each: what every honest drawing would show)
and main enters them and the topic at the merge (M8). The first runs (11:35 UTC) are in `S5/m9/<topic>--d3N.txt`.
Models (main, 11:34): authoring, fixing and reading stay on the larger model; mechanical steps may run on the smaller.

## M10 (main, 11:44 UTC, answer to S5 Q5) and M8's addition (S4-R6)
(a) The western split of "1,07,040" by `statedValues` is a checker fault; SK is asked to fix it. (b) The clash at
c5-maths-ch01-t01 s1's own step (director10 names the value, --d35 wants it drawn, W9 and markGroundErrors refuse the
boards): no rule changes here; SK is asked which field the live scripts use. Meanwhile the 2 --d35 lines go in REPORT as
"blocked outside the script, joins when SK answers" (M6); the topic stays out of D35_READY until then and can still pass
its reads. (c) PICTURE_NONE candidates: first apply M8's addition: a check card or a remediation's then-card may take a
pictureBoard of ANOTHER number by the same method, if that number does not show the card's key by analogy (a reader
solving the card from the picture alone must fail) and the caption says it is another number and names it. Only cards
that cannot meet both go on the list for main, one line each on what every honest drawing would show.

## M11 (SK via main, 12:02 UTC): place-value answer board at a place-value own step (cures Q5's clash)
Merged origin/claude/r8-d41-checker at ead22d3f (Indian-grouping reader `ungroupDigits`) into this branch (88239d42).
For c5-maths-ch01-t01: s1 `workedExample.yourStep.answerBoard` = { template: "place-value@1", params: { value: 107040 } }
(no mark; the value equals the key); `yourStep.why` reworded by digits (the groups "07", "040" are not drawn on the
chart); `whyAlt` checked against the chart now under it. Then --d35 rule 1 is cured there and the topic can join
D35_READY. SK's drives: SK/m11-drives.json. The change is read in the topic's next read like any other.

## M16 (main, 13:25 UTC, from S4's reads): what the accept list owes, and what is the grader's
At a card with a short key, a reply that matches no accept form is graded by code, which marks wrong a right answer said
with its method ("dugna karke 32"), a yes-side reply without "haan" ("yeh sahi hai") and a correction ("18 nahi, 17").
Ruled: the accept list holds every form the script itself invites (options, Hindi form, reask, a help's ending), the
bare value, the short yes/no forms with and without haan/nahi, and the bare correction. Method-phrased answers, long
reasons and multi-number replies are the grader's: listed per topic in REPORT under "Replies the grader marks wrong"
(card, reply, read), drives kept in the repo; they do not hold a topic back; readers fault only misses inside the
script's part. No accept form that a wrong answer could also be said with. (Refines S5-5.)

## M17 (main, 13:51 UTC): when the reply-form tail stops
A topic closes when its last read finds no A or B outside reply forms AND a fresh reader sample of at least 100 in-scope
reply forms finds at most 2 misses; those are fixed and listed, with no further read. Every accept form added in the tail
is held against the wrong side (`tests/r8-script-cards-hear.test.mjs`, the G4 wall, run with the script; a reader asks of
each new form whether a child with the WRONG answer could say exactly this; a form that fails is removed). REPORT gives the
count of forms added in the tail and the last sample's numbers. Method-phrased and multi-number replies are not chased.
S5 runs that test on its six scripts from a scratch copy whose STAGED list names them (the test itself unedited):
`/tmp/claude-0/s/045955851473/scratchpad/d41/g4/g4.test.mjs`.

## M18 (main, 13:56 UTC): the G4 wall on this round's topics
`tests/r8-script-cards-hear.test.mjs` reads only its own STAGED list; each topic is run on a scratch copy with STAGED
naming it (S5 does so: M17's note). A reply read correct that a child with the wrong answer could say is a G4 breach:
always an A, always removed, the card re-solved. REPORT says the wall was run and what it found. Main adds every merged
topic to that list at the merge. (S5's first run, 13:55: wrong side clean on all six; right side: c5-ch03-t02 "B wali".)

## M19, M20, M21 (main, 14:28 UTC)
- M19 (S5 Q6): SK is building the list-key change in the script validator, proving it on c5-maths-ch13-t02; when it
  stands, ch13-t02's factor cards take the honest wrong list as `wrongIfMis`. Until then: listed "waiting on S5 Q6".
- M20: no single-letter option labels (A/B, P/Q, X/Y/Z) in a voice lesson; a card that uses one is relabelled by
  something a child says aloud (a name, a colour, an object, "pehla/doosra"), everywhere the label is said or drawn;
  then the G4 wall (M18) on a scratch copy. Cards found (14:30): ch01-t01 s2 c2, s3 step 1, s3 own step, s3 c3 (+ A/B
  names elsewhere); ch03-t01 s1 e3 (P/Q); ch03-t02 s1 rem0.then, s2 c2, s2 rem1.then, s3 c2 (+ angle names A/B/C, P/Q);
  ch13-t01 s1 c1 (List A/B); ch13-t02 s3 rem0.then. ch05-t01: none.
- M21 (S5 Q7): the reader's table takes the Roman number spellings (to-brain 058 Part F). In an M17 sample a spelling
  the table lacks is the grader's (listed, not a script miss); no more number spellings go into accept lists (those
  added stay).
