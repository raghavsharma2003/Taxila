# S4 rulings (round d41, class 4). They bind every agent of this session, with RULES.md and d39 RULINGS R1 to R10.

## S4-R1. The standard includes the v2.4 fields (2026-12-09)
The six live lessons and the three staged scripts worked in d36 to d39 all carry `teachback` and `wrap` (and with them
the v2.4 fields: second wordings, seam joints, reasks, `whyAlt`, `pointAlt`, `viewCaption`, `did`, `covered`, …). All
seven of S4's scripts were v2.3 without them at 186ddcdd. RULES asks for the walk gate with every gated predicate 0,
and the gate's `missRemediationJoint`, `readerAgrees`, `reaskSameAfterHelp` and `plainNoUnhelped` cannot reach 0
without those fields. So every S4 author takes its script to the v2.4 fields (a `teachback` switches them on;
`c4-maths-ch06-t01` and `c4-maths-ch01-t02` in the same folder are the models), and the checker in all three modes then
holds it to them. This is the author's stage, not a later one. What would reverse it: main ruling that d41 stops at the
checker and leaves the gate's v2.4 predicates for a later round.

## S4-R2. A worked example's first told step (2026-12-09)
Where plain mode (director27, quick question on every beat once a step is asked) and `--standard` (no quick question
where point and card fit) pull apart, the author may keep one told step of 10 words or fewer before the first question
and move the rest into the child's own step, as c4-ch03-t01's author did. Asked of main as Q1 (QUESTIONS.md); until
main answers, this holds.

## Main's rulings on Q1, S4-R1 and S4-R2 (main session, 2026-12-09)
- **M1 (Q1).** A staged script that has passed `--standard` joins `STANDARD_STAGED` (`check.mjs`), as the three worked
  staged scripts did (Learning 019 Part 2): per topic, in its own small commit on this branch, at the moment it passes
  all three modes as a member, with a one-line comment "(round d41 S4, <date>: brought to the standard, read loop
  <verdict>)". Not before (CI runs every staged script; an unready member turns it red). Main takes the union of the four
  sessions' additions at merge. S4 adds members itself (one shared file: no agent edits `check.mjs`); the comment's
  verdict is written "under way" at joining and set to the read loop's verdict at the end.
- **M2 (S4-R2).** One told step of 10 words or fewer is a stopgap only: once a topic is a member, its worked examples
  get asked steps as the live six have (Learning 017 A.4), and the topic is walked again. In S4 this goes to the topic's
  fixer as main's addition on its first pass (so the second reader hears it), or to the author where the topic is a
  member before its read.
- **M3 (S4-R1).** Right: d41 brings scripts to the live standard, v2.4 fields included; not stopping at the checker.
  Every new field is solved blind and read in the loop like the rest.

## S4-R3. A read-aloud or place-value card: spec rule 9 over R10 (2026-12-09, from reader-c4-ch04-t01's question)
Her voice says numerals in words. On a card whose answer is how the number is read or what a digit's place gives
(read-aloud, place value, expanded form), saying the number aloud says the key. There spec rule 9 governs
(`LESSON-SCRIPTS-SPEC.md` 9: the number goes on the card's own board and the prompt points at it: "board par likha
number"), and the prompt still names what is asked ("is number mein 5 ki value"). R10 governs every other asking: the
numbers the answer needs are spoken. This is not a clash: R10's reason (the child can answer by ear) does not reach a
card whose spoken number is its answer. What would reverse it: main ruling that R10 binds place-value cards too (then
such a card speaks its number in a form that does not read it out, which the voice cannot do today).

## S4-R4. Pictures on a lesson with none (2026-12-09, from reader-c4-ch04-t01)
A card a child may ask to see drawn gets a `pictureBoard` and `pictureCaption` where an honest drawing exists that does
not draw the key (existing templates only, R5). Where every honest drawing draws the answer, the fixer lists the card
and its reason in its report; S4 does not add `PICTURE_NONE` entries itself (they hold main's judged decisions) and
asks main.

## Main's rulings on Q2 and S4-R3 (main session, 2026-12-09; recorded in d41/MAIN-RULINGS.md on claude/r8-d40 at ff445810b)
- **M4 applied (Q2).** S4's walk rows are under main's M4: c4-ch03-t01 steering 16; c4-ch03-t02 steering 16;
  c4-ch04-t01 steering 16 and offtopic 24. A topic with only these rows left is done when its read loop says ready and
  nothing else is red. Each REPORT lists them under "Gated rows that are the walk's", with the predicate's text, the rows
  and the test that found no script cure. Kind (b) (replyPointCardNext, a picture asked at a point's check-in) is marked
  "may be the predicate's" (to-brain 057 decides). S4 adds no KNOWN-RED and no PICTURE_NONE entries.
- **M7 (S4-R3 confirmed),** with two conditions: (1) the board holding the number is the one the walk HOLDS at that
  asking (not a later beat's or a picture's); (2) every other number the answer needs (a given that is not the key) is
  still spoken.
- Note on M1's wording in MAIN-RULINGS ("joins … when it passes all three modes as a member and its read loop says
  ready"): asked steps need membership first (plain mode), and the asked steps must be read in the loop, so S4 joins a
  topic once it passes as a member and sets the comment's verdict at the end. A committed member always passes all three
  modes; unfinished edits are never committed to a member's script (they go to `wip/` as patches).

## S4-R5. A compare answer board does not `mark.add` its key (2026-12-09)
`markGroundErrors` in `check.mjs` holds main's earlier ruling on the 361 ungrounded marks: an answer board's mark comes
only from the card's key in a grounded form, and "a compare `add` is refused (its column is a guess)". A reader's finding
that a compare answer board does not write the told answer (c4-ch04-t01 B4, c4-ch03-t02's calendar cards) is therefore
left, listed in the REPORT, not cured by bending the board; where a grounded mark exists (a place-value digit), it is
used. What would reverse it: main lifting that refusal, or a template with a grounded answer slot.

## Main's ruling M8 on Q3 (main session, 2026-12-09)
(a) No PICTURE_NONE entries by S4: the 12 picture-less cards of c4-maths-ch04-t01 go in the REPORT, each with one line
saying what every honest drawing on an existing template would show (the key, or its digits); main enters them at the
merge, and one whose line does not convince goes back to a fixer. The topic is not held back by them. (b) A gated row
that is a knock-on of an M4 row (steering 18 orderDisplaced after steering 16) goes under M4 with it, marked "knock-on of
<row>", if the second reader finds no script cure; if it finds one, it is the script's and is fixed. S4-R5 stands.

## Main's ruling M9: the bar is seven modes (main session, 2026-12-09, found by S6)
The live six and the three worked staged scripts are also members of `D32_READY`, `D32_PICTURES_READY`, `D33_READY`,
`D34_READY` and `D35_READY` (Learning 020 to 023), so the live standard includes them. A topic is ready when it passes
plain, `--standard`, `--d36` AND `--d32`, `--d33`, `--d34`, `--d35` as a member (each run with `--standard`); at ready
it joins `STANDARD_STAGED`, `D32_READY`, `D33_READY`, `D34_READY` and `D35_READY` in one commit; it joins
`D32_PICTURES_READY` itself only if it needs no `PICTURE_NONE` entry (otherwise main enters both at the merge: so
c4-maths-ch04-t01 stays out of that list). c4-ch03-t02, read ready after its fourth read, is NOT ready until it passes
the four extra modes: one more fixer pass on those rows, read like any other, the changed cards solved blind again.
Measured at 2026-12-09 ~11:35 UTC (errors in --d32 / --d33 / --d34 / --d35): c4-ch03-t02 34/0/6/10; c4-ch03-t01
45/0/3/7; c4-ch04-t01 38/0/6/24. Note: c4-ch03-t02 and c4-ch03-t01 and c4-ch04-t01 joined `STANDARD_STAGED` early
(for their asked steps, M1); they join the other four lists only at ready.

## S4-R6. A card's picture may draw another number by the same method (2026-12-09, from third-c4-ch04-t01)
The explain cards of c4-ch04-t01 already take as their picture the point's example in the same template (2345 at the
6128 card), which shows the method and not the key. A check card or a then-card may do the same: a `pictureBoard` that
draws another number (not the card's, not its key, not a key of the next card) by the card's method, with a caption that
says it is another number ("Ek aur number dekho: …") and names what is drawn without reciting the card's givens. That is
an honest picture (it gives the child something to look at that the card's board did not), so it, not a PICTURE_NONE
line, is the cure where it exists; a card keeps a PICTURE_NONE line (M8a) only where even another number would draw the
key (e.g. a yes/no card whose reason is the drawing itself). Told to main (it reads the PICTURE_NONE lines at the merge);
what would reverse it: main ruling that a card's picture must be of its own numbers.
- **Main on S4-R6 (2026-12-09, added to M8): accepted, with two conditions.** (1) The other number's picture does not
  show the card's key by analogy: it does not put the asked digit in the asked place, nor draw the same place's value the
  card asks for; a reader solving the card from the picture alone must fail. (2) The caption says it is another number,
  names it, and is true of the picture as drawn. Cards that cannot meet both stay on the M8a list.

## S4-R7. A picture of the card's own numbers (2026-12-09, from author-c4-ch04-t02's question)
S4-R6 widens what a picture may be; it does not narrow it. A `pictureBoard` of the card's own numbers (split by place,
heaped, a scale) is the first choice where it draws neither the key nor a lean to it, and gives the child something to
look at that the card's board did not (LESSONS; Learning 020 rule 7). Readers hold each such picture to that; where it
draws or leans to the key (third and fourth reads of c4-ch03-t01 found three), it changes to another number under S4-R6
with main's conditions, or the card goes on the M8a list.

## Main's M12 on Q4 (main session, 2026-12-09)
The two rules cannot both be met on `compare@1` today. SK is asked to let a "?" item the answer board fills count as
the same item (nothing wider), if the walk's gated checks read 0 on a scratch copy of c4-ch03-t02 with s3 c1 back on "?".
Meanwhile S4 keeps its present cure (boards name the cell, reasons name the date) and does not go back to "?" this round
unless a reader faults the present form. Note: joining `STANDARD_STAGED` early (for asked steps) is tolerable while the
topic passes as a member, but list membership is not the signal of ready: the REPORT says "ready" only after a topic's
read loop says yes and its blind solve is done (M1, M9).
- **M12 stands (main via SK, 2026-12-09):** `filledSlotFigure` (SK commit 869757647, merged here at 7a0944e20): a
  `compare@1` posing item that is or ends in "?", filled on the answer board by the same words with a value, counts as
  the same figure. The calendar cards MAY go back on "?" with answer boards that fill the value; optional for
  c4-ch03-t02 (only if a reader faults the present form), free for topics not yet authored.

## Main's M13 on Q5 and Q6 (main session, 2026-12-09)
- **Q5:** ST is asked to add "chhalaang"/"chhalaangein" (and jump/jumps) to the span label's count words; the board
  stays as it is until main relays that it stands.
- **Q6:** a cause main already has in hand: `skillRemediation` (and `helpLadder`, `helpNotOwn`) read a named wrong
  answer with a reading older than order 053 F; walk order 057 Part A3 corrects the predicate by a positive match on the
  `wrongAnswers` entry. S4 leaves the script, changes no predicate, keeps the drives in the repo
  (`S4/drives/c4-ch04-t01-057a3*.json`), and lists the rows in the REPORT under "Rows that order 057 A3 clears". They do
  not hold the topic back. Main agrees with keeping all slots on the four open topics until they close.

## Main's M14 (amends M9; 2026-12-09)
Tests pin the ready lists exactly: `r8-learning-director32` #27 (D33_READY), `r8-learning-director33` #47 (D34_READY)
and #50 (D35_READY); `r8-learning-d32-lists` #10 holds D32_READY equal to D32_PICTURES_READY. So a ready topic joins
`STANDARD_STAGED`, `D33_READY`, `D34_READY`, `D35_READY` in S4's commit; it joins `D32_READY` and `D32_PICTURES_READY`
TOGETHER, here only if it needs no PICTURE_NONE entry, otherwise at the merge by main with its entries. Edit none of
those tests: they fail on this branch by the lists' growth alone; name them in the REPORT (main re-pins at the merge).
Any other failing test is a finding.

## S4-R8. How far a picture's numbers must keep off other keys; yes/no cards (2026-12-09, from sixth-c4-ch03-t02)
- A picture (own-number or another example) never draws: the key of its own card or step (main's condition 1); the key
  of the next card the walk poses; a key of any card that routes to the same remediation, or of the card a then-card
  returns to (d39 R6). Those are faults (A or B). A number that is the key of some other card far off in the lesson,
  drawn in another relation, is not heard as that card's answer: a C, fixed where it costs nothing, never at the price of
  a worse picture.
- A picture that leans to a wrong answer is a fault (R5). On a yes/no card, every other example either copies to the
  key or leans to the wrong side: such a card goes on the M8a list ("every honest drawing on an existing template copies
  to the key or leans to the wrong answer"), as S4-R6 already said for "a yes/no card whose reason is the drawing itself".
- Every option card (two or more named choices, yes/no included) names each other option as a wrong answer with a
  reason that hears the pick (R6; found on c4-ch03-t01 and c4-ch04-t01 too).
What would reverse it: main ruling that no picture may draw any key of the lesson.

## S4-R9. Where a script's accept list stops (2026-12-09; provisional, asked of main as Q7)
A card's accept list takes: (a) every form the script itself invites (its prompt's options, its Hindi form, its reask,
its help's last words); (b) the bare value and "N hai"/"N hoga"; the short yes/no forms with and without "haan"/"nahi",
"sahi hai", "theek hai", "galat hai", "sach hai"; the bare correction of the value the card asks ("17", "18 nahi, 17").
Wrong forms are named within the cap and never hold a right reply's words. Method-phrased answers ("dugna karke 32",
"54 mein se 9 ghatao toh 45"), long reasons, and replies stating several numbers are the grader's: listed in the REPORT
under "For the grader (Q7)", not chased form by form, and they do not hold a topic back. Readers fault (A/B) only a miss
inside (a) and (b). What would reverse it: main ruling that the accept lists must take method-phrased answers too.

## Main's M16 on Q7 (main session, 2026-12-09): S4-R9 confirmed
The accept list holds every form the script itself invites (its options, its Hindi form, its reask, a help's ending),
the bare value, the short yes/no forms with and without haan/nahi (sahi/theek/galat hai), and the bare correction.
Method-phrased answers, long reasons and multi-number replies are the grader's: listed per topic in the REPORT under
"Replies the grader marks wrong" (card, reply, the read it got), the drive files kept in the repo
(`S4/drives/scratch/…`), and they do not hold a topic back. Readers fault only misses inside the script's part. Two
cautions: an accept form is never one a WRONG answer could also be said with (no bare "haan" where the question has two
halves; no number that is also a given); a two-question card is the script's fault, fixed. Main is having `classify.js`
diagnosed for the next walk order; S4's drives are its evidence.

## Main's M17 on Q8 (main session, 2026-12-09): when the reply-form tail closes a topic
A topic closes when its last read finds no A or B outside reply forms AND a fresh reader sample of at least 100
in-scope forms finds at most 2 misses; those are fixed and listed, with no further read. Conditions: (1) every accept
form added in the tail is checked against the wrong side before it stays: `tests/r8-script-cards-hear.test.mjs` (the G4
wall: rights never wrong, near-wrongs never correct) run with the script, and a reader asks of each new form "could a
child with the WRONG answer say exactly this?" (the question's own verb is the risk: "nahi bacha" where the wrong answer
is also a "nahi"); a form that fails is removed, not kept for coverage. (2) The REPORT gives per topic the count of accept
forms added in the tail and the last sample's numbers. (3) The grader is being changed on main's side (to-brain 058), so
method-phrased and multi-number replies are not chased at all. S4 starts the three unstarted authors now, with one slot
taken from the loop; ch04-t01's tenth read is its last under this rule unless it finds an A or B outside reply forms.

## S4-R10. What counts as a miss in M17's sample (2026-12-09, from ninth-c4-ch03-t02's question; told to main)
A miss is (i) a right-side reply inside the script's part (M16) that is not taken, or (ii) any reply read CORRECT that
a child with the wrong answer could say (a G4-wall breach: always an A, always removed). A wrong-side reply that hears a
bare reask (no verdict, but no false credit) is not counted: it is fixed in the closing pass where naming it is safe
(G4-checked) and listed otherwise. What would reverse it: main counting unverdicted wrong picks as misses.
- **M18 (main, 2026-12-09):** S4-R10 confirmed. The G4 wall's `STAGED` list (`tests/r8-script-cards-hear.test.mjs:132`)
  holds only the three old staged topics: do not edit the test; run it on a scratch copy with the topic added, for every
  topic before it is called ready; fix any breach; say so in the REPORT. Main adds each merged topic to the list.

## S4-R11. A cold "X nahi, Y" (2026-12-09, from tenth-c4-ch04-t01's question)
A correction counts as a bare correction (M16, the script's part) only where the wrong value X was said in that card's
own prompt, Hindi form or reask, or is a value the card names; on a write-the-number card that stated no wrong value, a
cold "X nahi, Y" is a multi-number reply: the grader's, listed, not a miss.
