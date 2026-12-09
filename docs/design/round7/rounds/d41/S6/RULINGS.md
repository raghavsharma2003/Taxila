# Round d41, S6: rulings (this session's own, and main's answers to S6's questions)

These bind every agent of S6 with RULES.md and docs/design/round7/rounds/d39/RULINGS.md R1-R10. Where they speak, they win.

## M1 (main, 2026-12-09, answer to Q1). STANDARD_STAGED, per topic, at the end
A staged script joins `STANDARD_STAGED` (`scripts/lesson-scripts/check.mjs`, line ~1602) per topic, in its own small
commit on this branch, at the moment it passes all three modes as a member: `--standard` passes and the read loop says
ready. One-line comment: "(round d41 S6, <date>: brought to the standard, read loop <verdict>)". Not before (CI runs
every staged script). Main takes the union of all sessions' additions at merge. Until then the quick-question rows of
plain and `--d36` ("every explain beat has a quick question", dc-r8-director27) on a script that passes `--standard`
are expected; every other row of those modes must be 0. Authors, readers and fixers do not edit check.mjs; the
orchestrator makes the one-line commit.

## M2 (main, 2026-12-09, answer to Q2). A gated row that is the walk's
A gated row on a child's walk that is the WALK's does not hold a topic back IF (a) it is shown to be the walk's: the
predicate's own text, the row, and why no script field cures it at no cost (R4's exception; what was tried and which rows
it broke); (b) it is listed in REPORT.md under "Gated rows that are the walk's" with topic, child, row, predicate, the
row's first words; (c) nothing else is red. Main collects these into the next walk order (to-brain 057) and the KNOWN-RED
discipline: they are not exempted, they are owed. First case: c6-maths-ch02-t01 steering 14, `noPictureThenBoard` (a
`pictureBoard` on e1 broke steering 16/18 orderParts, partOnce, pictureDrawn, orderDisplaced). Any agent who meets a
gated row it judges the walk's writes the same evidence (a) in its report; the orchestrator decides.

## S1 (S6, 2026-12-09). Asked worked steps are not required
The c6-ch07-t04 author left worked steps told (one told step, then the child's own step) to avoid the quick-question
rows (M1). With M1 those rows clear once the topic is in STANDARD_STAGED, but no rule asks for asked steps, and a shape
rebuilt only for that is a restyle (RULES 6). The author's shape stands unless a reader finds a particular told step that
the child should have been asked; then the fixer may ask it.

## S2 (S6, 2026-12-09). Chapter 7: "tulna" for compare
The live c6-maths-ch07-t01 says "milao" for compare; the worked c6-maths-ch07-t03 says "tulna" for compare and "milana"
for merging. In c6-ch07-t04 and c6-ch07-t05 a compare is "tulna" ("tulna karo", "tulna karni hai"); "milao/milana" is kept
only where parts are put together. Lines that already say "tulna" are not restyled. (Reader c6-ch07-t04 B2.) The live
t01 is not this session's to change: listed for main in REPORT.md.

## M6 and M7 (main, 2026-12-09, recorded from d41/MAIN-RULINGS.md on claude/r8-d40 at ff445810b)
- **M6.** The target is membership of STANDARD_STAGED WITH asked steps (the live standard, Learning 017 A.4). A topic
  stays out without asked steps only as an interim where membership is blocked outside the script, with every blocked
  error listed and "joins when …" in REPORT.md. **This supersedes S1**: worked examples get asked steps as the live six
  have; the c6-ch07-t04 fixer restores them.
- **M7.** On a read-aloud or place-value card (saying the number says the key) the number stays on the card's held
  board and the prompt points at it and names what is asked; every other given is still spoken.
- **M4 applied (S4).** Kind (a), a picture asked again at a keyed card's check-in after its picture is used or where it
  has none, is the walk's under M4/M2; kind (b), a picture asked at a point's check-in (replyPointCardNext), is marked
  "may be the predicate's": the REPORT names it as owed by one side or the other.
- **M3.** A caption where no view is laid out at any band is dead text (info line) and is still refused if untrue of the
  held board.

## S1 superseded by M6 (2026-12-09).

## S3 (S6, 2026-12-09). Chapter 2 speaks the English names, each glossed once with the Hindi book's word
The c6-ch02-t01 author moved the chapter's names to Hindi (bindu, rekhakhand, rekha, kiran). Against it:
- the chapter's other three scripts speak English (t02: "ray" 49, "point" 72, "angle" ~400; t03: "point" 38, "line" 13;
  t04: "line" 46, "angle" ~330), and t01 itself did before this round ("line segment" 69, "ray" 210, "endpoint" 84):
  the chapter rule (main 2026-11-15) takes the root used most, and moving all four would restyle hundreds of lines
  (RULES 6);
- `tests/r8-picture-turn.test.mjs` "main 21:08 (director20 c6 stuck 18, steering 14)" holds that a picture line says the
  script's own terms and pins that c6-ch02-t01 says "line" and "line segment" (a test that names a rule is read as the rule
  first: `rj-r8-numbers-left-on-the-board-only`);
- the cold reader's B4: the child answers in English and nothing ties it to the Hindi word;
- the live c6-maths-ch06-t01 says "triangle" (the same test).
So in chapter 2: the spoken name is the English one (point, line segment, line, ray, endpoint, angle, vertex/arm as the
scripts already say), glossed ONCE at its first point with the Hindi book's word where it helps ("line segment, yaani
rekhakhand"; oneTermErrors allows a gloss in a point or its mustSay); `hindi` help forms may use the Hindi word as the
checker requires there. Keys are the English names with the Hindi word in `accept`. c6-ch02-t01 goes back to the English
names (its other fixes stay); t02-t04 keep theirs. Reverses if main rules the chapter Hindi-named.

## M8, M9 (main, 2026-12-09; d41/MAIN-RULINGS.md on claude/r8-d40)
- **M9 (answer to S6 Q3).** Ready = passes plain, `--standard`, `--d36` AND `--d32`, `--d33`, `--d34`, `--d35` as a member
  (the live six and the worked three are in D32_READY, D32_PICTURES_READY, D33_READY, D34_READY, D35_READY: Learning
  020-023). At ready a topic joins STANDARD_STAGED, D32_READY, D33_READY, D34_READY and D35_READY in one commit (the
  orchestrator's). D32_PICTURES_READY only if it needs no PICTURE_NONE entry; otherwise (M8) the cards are listed in
  REPORT.md, one line each on what every honest drawing would show, and main enters them and the topic at the merge.
  c6-maths-ch07-t04 is NOT ready under M9: one more fixer pass on its d32-d35 rows, read like any other, changed cards
  solved blind again (its earlier STANDARD_STAGED line, 920ddebc, stays: it passes those three modes as a member).
- **M8.** No session adds a PICTURE_NONE entry. A gated row that is a knock-on of an M4 row goes under M4 with it, marked
  as a knock-on, if the second reader finds no script cure. `markGroundErrors` holds that a compare answer board does not
  mark.add its key: reader findings asking for one are listed, not cured.

## S4 (S6, 2026-12-09). An accepted improper form is tied to the mixed form said back, in differing constructions
c6-ch07-t05 s3: the second reader faulted one improper-form tail on six closes (a frame); the third reader faulted the
closes without it (a whole answer in a form she did not say, LESSONS). Both hold: wherever a card accepts the improper form
and the close says the mixed one, the close ties them, each in its own construction (e.g. "53/12, yaani 4 poore aur 5/12";
"35/6 mein 6-6 ke paanch poore aur 5/6 bache"; "7/2 ka matlab 3 poore aur aadha"), no two neighbouring closes on one frame.
That the walk picks one why whatever the answer's form is the walk's (listed for the walk order), not cured around.

## M8 addition, M10-M14 (main, 2026-12-09; d41/MAIN-RULINGS.md on claude/r8-d40)
- **M8 addition.** A check card or then-card may take a `pictureBoard` of ANOTHER number/case by the same method where a
  picture of its own numbers would draw the key, if the other number does not show the key by analogy (a reader solving
  the card from the picture alone must fail) and the caption says it is another number, names it, and is true of it.
  Only cards that cannot meet both stay on the M8 picture list.
- **M11, M12.** Two narrow same-figure exceptions in the checker (`ungroupDigits`/place-value answer board at an own step
  over compare@1; `filledSlotFigure`: a compare@1 "?" item filled by a value on the answer board counts as the same item).
  Merged here with origin/claude/r8-d41-tools.
- **M14 (amends M9).** A ready topic joins STANDARD_STAGED, D33_READY, D34_READY and D35_READY in this session; it joins
  D32_READY AND D32_PICTURES_READY together, here only if it needs no PICTURE_NONE entry, otherwise at the merge by main.
  Tests that pin the lists exactly (r8-learning-director32 #27, r8-learning-director33 #47 and #50, r8-learning-d32-lists
  #10) fail on this branch by the growth alone: name them in REPORT.md, never edit them. Any other failing test is a finding.

## S5 (S6, 2026-12-09; put to main as Q4). A card that compares drawn figures by eye: the figure is the given
c6-ch02-t02 (comparing angles before degrees): s2 e1, s3 e1, s3 e3, s3 rem[1].then ask which drawn angle is bigger; the blind
solver, who sees no board, flagged them "leans on an undescribed picture". The skill is reading the figure (laying one angle
on another), and no number exists to speak (degrees come later; saying "N is wider" says the key). As M7 for read-aloud
cards: the figure stays on the card's own held board, the prompt points at it ("board par…") and names what is asked;
every other given is spoken. Each such card's held board must decide the answer (a reader checks it on the walk's held
board). A prompt that does not point at the board (s3 e3 "Draw a very big arc on M…") is rewritten to point at it. Such a
blind flag is checked against the held board, not rewritten away. Reverses if main rules otherwise.

## M15 (main, 2026-12-09, answer to Q4; S5 stands)
A card whose answer is read off a figure by eye (two drawn angles, no degrees yet) need not be answerable by ear: the figure
is the card's held board, the prompt points at it and names what is compared, nothing in the prompt says the key. Two
conditions: (1) its blind solve is not "cannot tell": the solver is given the board's own drawn parameters (the template's
facts for that board ref, not the script's key or reason) and must reach the key from them; (2) a reader confirms the
difference is plain to a child's eye as drawn at 360 px (openings clearly unequal, not a few degrees apart; same arm
lengths, unless the card is about arm length on purpose and says so). A card that fails either is rewritten.

## M16 (main, 2026-12-09, from S4's reads). What an accept list holds
At a card with a short key, a reply matching no accept form is graded by code, which marks wrong a right answer said with
its method, a yes-side reply without "haan", and a correction. Ruled: the accept list holds every form the script itself
invites (options, hindi form, reask, a help's ending), the bare value, the short yes/no forms with and without haan/nahi,
and the bare correction. Method-phrased answers, long reasons and multi-number replies are the grader's: list them per
topic in REPORT.md under "Replies the grader marks wrong" (card, reply, read), keep the drives in the repo; they do not hold
a topic back, and readers fault only misses inside the script's part. No accept form that a wrong answer could also be
said with. (S6: the finished topics get an M16 audit of their accept lists before the report.)

## M17 (main, 2026-12-09). When the reply-form tail stops
A topic closes when its last read finds no A or B outside reply forms AND a fresh reader sample of at least 100 in-scope
reply forms (the forms M16 says the accept list holds, graded by the walk's `classifyFast`) finds at most 2 misses; those
are fixed and listed, with no further read. Every accept form added in the tail is held against the wrong side
(`tests/r8-script-cards-hear.test.mjs`, the G4 wall, run with the script; and: could a child with the WRONG answer say
exactly this? if so, removed). REPORT gives per topic the count of forms added in the tail and the last sample's numbers.
Method-phrased and multi-number replies are not chased (the grader changes on main's side, to-brain 058).
S6 plan: each topic, once its read loop says yes, gets one M16/M17 sample-and-audit agent (adds missing in-scope forms,
G4 wall, a 100-form sample); ≤2 misses fixed and listed; the topic then closes.

## M18 (main, 2026-12-09). The G4 wall on this round's topics
`tests/r8-script-cards-hear.test.mjs` "048 G4" reads only its own STAGED list, which holds none of this round's topics. Run
it on a scratch copy with the topic added (S6 tool: `bash /tmp/claude-0/s/046805458998/scratchpad/S6/tools/g4.sh <topic>[,…]`;
never edit the test). A reply read correct that a child with the wrong answer could say is a G4 breach: always an A,
always removed; re-solve the card. REPORT says the wall was run and what it found. Main adds merged topics to the list.
