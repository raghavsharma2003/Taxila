# Session S5: questions for main

## Q1 (2026-12-09, ANSWERED by main 06:00 UTC: yes, see RULINGS M1): may a staged script brought to the standard join STANDARD_STAGED in check.mjs?
What: RULES asks plain, --standard and --d36 all at 0. A script with steps[].ask or a teachback but outside
`STANDARD_STAGED` (check.mjs:1602) gets director27's rule in plain mode ("every explain beat has a quick question",
check.mjs:1176, lifted by `isD29`), while --standard (which pushes the topic into STANDARD_STAGED for the run) holds the
pilots' rules that refuse those quicks. So plain and --standard cannot both be 0 without membership.
Where: c5-maths-ch01-t01 after its author (8 plain errors, all `sN/eM.quick`), c5-maths-ch05-t01's author (its Question 2:
kept told worked steps of 10 words to dodge it). The three worked scripts (c4-maths-ch01-t02, c4-maths-ch06-t01,
c6-maths-ch07-t03) are in the list (added 2026-11-23 by main).
What I would do: add each S5 topic to STANDARD_STAGED in one commit of S5's own when its read loop ends (four sessions
will touch the same line: main may prefer to add them all at merge). Meanwhile S5 agents read plain mode as passing when
its only errors are those membership lifts (RULINGS S5-4).

## Note, no answer needed: c5-maths-ch05-t01 had no teachback set
Its missRemediationJoint rows need `joints.beforeRemediation`, legal only with the v2.4 set (isV24). S5 rules it gets
the whole set as the live six have it (RULINGS S5-3), no checker change.

## Q2 (2026-12-09, no rush): a clock face board
c5-maths-ch03-t01 (s2, s3) teaches turns by a clock hand ("sui 2 par… 5 par") over plain circles cut in four that draw no
numbers; --d36 counts 8 card reasons that state such numbers. No clock template exists and order ST has none. The author
kept the circles (the sentences say "socho" and are true of the quarters drawn). Ask: a clock face (12 numbers, one or
two hands) for a later ST order? S5 keeps the circles meanwhile.

## Q3 (2026-12-09, for the walk order, no answer needed now): the answer reader drops commas
c5-maths-ch01-t01 (Indian place-value commas): the reader takes "723,50" as 72350, so no card can test where a comma goes
(before-walk steady 48, 68; offtopic 60). The author rewrote those cards to ask a group, a count or a choice. A card that
tests comma placement needs the grader to read commas first; S5 leaves it to main.

## Q4 (2026-12-09, ANSWERED by main 06:11 UTC: M4, list them, see RULINGS): two gated walk rows no script field can cure (c5-maths-ch05-t01)
What: the walk gate (RULES: every gated predicate 0) fires twice at one turn of the offtopic child, and the cold reader
and the author both trace it to the walk. At e3 of skill 1 (`c5-maths-ch05-t01-s1`), the child asks for a picture at the
point's check-in after an aside reply. D2 holds e3's card behind the aside-reply point; for a picture request the walk
says the point's viewCaption, then the card, and pages the held card's board from word 0 under the caption.
Rows (S5 author's walk `/tmp/.../a-c5-ch05-t01/v24a/`, reader's walk the same):
- offtopic-c5-ch05-t01 24 replyPointCardNext: "says caption before its card (caption > card)";
- offtopic-c5-ch05-t01 26 boardOfSaidPart: "the e3 card's board drawn at 0, before the card's first word (59)".
Without the viewCaption the code's picture line is still a caption, so removing the field does not cure it.
What I would do: list both under "For the walk order" (a picture request at a held point's check-in gets the point's
help or the point's own board under its caption, then the card) and count the topic's gate as 0 but for these two rows,
named, until the walk is changed. Or main tells me which field cures it. Also for the walk order: `noPictureLine(...,
{ first: true })` always takes form 1 (the script cure, a picture at the card, is being made).

## Q5 (2026-12-09, ANSWERED by main 11:44 UTC: M10, see RULINGS): --d35 rule 1 against director10 / markGround at a place-value own step (c5-maths-ch01-t01)
What: at s1's own step (key 1,07,040) the `workedExample.answer` and `yourStep.why` must name the value (director10),
and --d35 (Learning 023, `statedValues`) wants every stated value drawn under the sentence. The posing board cannot draw
it (W9: it would draw the key), and a compare@1 answer board can only ring an existing item, not add one (markGround).
Also --d35's reader splits "1,07,040" the western way ("07,040").
Rows: `check.mjs --standard --d35 c5-maths-ch01-t01` → 2 lines, `workedExample.answer` and `yourStep.why` (S5 fixer pass 4,
57c7d7fb). Everything else in the seven modes passes but rule 7 of --d32 (20 cards listed for PICTURE_NONE under M9/M8).
What I would do: have `statedValues` read Indian grouping (so 1,07,040 is one value), and allow a place-value answer
board at an own step; until then list the 2 lines in REPORT. Or tell me which field cures it.

## Q6 (2026-12-09; main 12:38: not ruled yet, SK asked; cards listed in REPORT as "waiting on S5 Q6"): a check's wrongIfMis may not start with the key's first number, but on list keys every honest wrong list does
What: c5-maths-ch13-t02 (factors by rows of chairs). A checker rule refuses a check's `wrongIfMis` that starts with the
key's first number. On a card whose key is a list of factors ("1, 3, 9, 27"), every honest wrong list a child gives
starts with 1 ("1, 3, 27", the list without 9). So the named mix-up is kept as the author could write it, and a child's
own "1, 3, 27" grades incorrect, not as the misconception, and gets no remediation.
Rows: the author's report `S5/reports/author-c5-ch13-t02.md`, Questions 1 (commits 39c64465, 3b77a382).
What I would do: exempt list keys from that rule (a list's wrong form is judged by the whole list, not its first number),
or tell me the field that names a wrong list. Meanwhile the topic's reads go on; the row is listed in REPORT.

## Q7 (2026-12-09): number-word spellings the reader's table lacks
What: M17 samples on c5-maths-ch13-t01 keep finding right answers graded incorrect because the spoken-number reader
(`server/grading/spoken-number.js` READER_TABLES) lacks common speech-to-text spellings: athara/athaara/atharaa/athrah
(18), chobis/chobees (24), chattis/chhatis (36), beyalis/byaalis (42), artaalees/artalees (48), chhiyasat/chhiyaasat/
chiyasath (66), beesh (20), tetis (33), pandra (15). Sample d: 7 such misses, sample e: 12 (`S5/reports/m17-sample-d.md`,
`m17-sample-e.md`). The Devanagari forms grade right; only the Roman spellings miss.
What S5 does meanwhile: each script accepts the common spellings on every card keyed on that number (ch13-t01 pass 7,
ch13-t02 pass 6). What I would ask: that the reader's table take them (order to-brain 058 with the grader), and that M17
samples count a spelling the table lacks as the grader's, not a script miss.
