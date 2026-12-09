# Round d41: main's rulings on the sessions' questions (sent by send_message; recorded here)

- **M1 (S4 Q1, S5 Q1, S6 Q1, S7 Q2; 2026-12-09).** A staged script brought to the standard joins `STANDARD_STAGED`
  (`scripts/lesson-scripts/check.mjs`), per topic, in its own small commit on the session's branch, at the moment it
  passes all three modes as a member and its read loop says ready, with a one-line comment naming the session and date.
  Not before: CI runs every staged script. Plain and `--standard` cannot both pass for a script with asked steps
  outside the list (director27's quick on every beat in plain; `--standard` refuses a quick where point and card fit):
  membership is how the three worked staged scripts were brought in (Learning 019 Part 2). Main takes the union of all
  sessions' additions at merge. Once a member, its worked examples get asked steps as the live six have (Learning 017
  A.4); a session's stopgap of one told step of 10 words or fewer (S4-R2) holds only until then.
- **M2 (S4-R1).** Round d41 brings scripts to the live standard, which includes the v2.4 fields (teachback, wrap and
  what they switch on); the gate cannot reach 0 without them. Each new field is solved blind and read in the loop.
- **M3 (SK Q1).** The checker reads the view the walk would HOLD: what `altCall` draws AND `pictureTurn` lays out at
  some band, through the walk's own functions. Where no view is laid out at any band, no caption is heard: the checker
  neither requires nor refuses one, and lists it as info ("dead text"). Where a view is laid out, the caption is true of
  that view. `tests/r8-learning-director29.test.mjs` "018 A.1" stands.
  **Corrected the same day (SK Q2):** "neither requires nor refuses" contradicted 018 A.1, whose second half refuses
  an untrue caption over a board with no view laid out; the test holds a judged rule and wins. A caption where no view
  is laid out is dead text (info line) AND is still refused if untrue of the held board: it becomes heard the day a band
  or the picture rule changes. 018 A.1 and A.3's refusals stay; the dead-text line is in addition. Seven captions are
  dead text today (SK's list).
- **M4 (S6 Q2, S7 Q1).** A gated row on a CHILD's walk that is the walk's (noPictureThenBoard, c6-maths-ch02-t01
  steering 14; returnLed, c7-maths-ch05-t01 steady 44) does not hold the topic back if the session has shown it is the
  walk's (the predicate's text, the rows, why no script field cures it at no cost: d39 RULINGS R4's exception), lists it
  in its REPORT under "Gated rows that are the walk's", and nothing else is red. Owed, not exempted: main collects them
  into to-brain 057.
- **M5 (S7 Q3).** `lines@1` draws no 180°: passed to ST as an optional fifth item. Until it lands, no card that needs a
  180° drawing is posed on `lines@1`.
- **M6 (S7 Q5).** The target is membership with asked steps (the live standard). A topic may stay out of
  `STANDARD_STAGED` without asked steps only as an interim where membership is blocked outside the script (a template
  with no second view, e.g. `lines@1`), with every blocked error listed and the reason "joins when …" in the REPORT;
  main brings it in after the blocker merges. A finished-but-unjoined topic is better than a half-joined one.
- **M4 applied (S4 Q2).** S4's rows are under M4: c4-ch03-t01 steering 16; c4-ch03-t02 steering 16; c4-ch04-t01
  steering 16 and offtopic 24. Kind (a), a picture asked again at a keyed card's check-in after its picture is used or
  where it has none (noPictureThenBoard, pictureDrawn, orderStays/orderParts, partOnce, boardOfSaidPart, captionPart),
  and kind (b), a picture asked at a point's check-in (replyPointCardNext). Two readers tested a script cure and found
  none, which meets M4's "no script field cures it at no cost". A topic with only these rows left is done when its
  read loop says ready and nothing else is red. Kind (b) is marked "may be the predicate's": 057 decides which side is
  wrong (d40 R5's method), so the REPORT names it as owed by one side or the other, not as the walk's alone.
- **M7 (S4-R3 confirmed).** On a card whose answer is how a number is read or what a digit's place gives (read-aloud,
  place value, expanded form), saying the number says the key: the number stays on the card's own board and the prompt
  points at it and names what is asked (spec rule 9). This is R10's own reason, not an exception to it: R10 protects a
  child answering by ear, and here the spoken number IS the answer. Two conditions: (1) the board holding the number is
  the one the walk holds at that asking (M3's held view), not a later beat's or a picture's; (2) every other number the
  answer needs (a given that is not the key) is still spoken. What would reverse it: a voice form that names a number
  without reading it out, or a run where children asked at such a card cannot find the number on the board.
- **M8 (S4 Q3).** (a) A session adds no `PICTURE_NONE` entry (they hold main's judged decisions). Cards where every
  honest drawing on an existing template shows the key or its digits (12 place-value cards of c4-maths-ch04-t01) are
  listed in the REPORT, one line each on what the drawing would show; main reads each and enters them at the merge, or
  sends one back to a fixer. They do not hold the topic back. (b) A gated row that is a knock-on of an M4 row
  (c4-maths-ch04-t01 steering 18 `orderDisplaced` after steering 16) goes under M4 with it, marked as a knock-on, if
  the second reader finds no script cure. S4-R5 stands: `markGroundErrors` holds the judged rule that a compare answer
  board does not mark.add its key; reader findings asking for one are listed, not cured.
- **M9 (S6 Q3; to all four batch sessions).** S6 is right and RULES and M1 were incomplete: the live six and the three
  worked staged scripts are also members of `D32_READY`, `D32_PICTURES_READY`, `D33_READY`, `D34_READY` and
  `D35_READY` (Learning 020 to 023), so "the live standard" includes them. A topic is ready when it passes plain,
  `--standard`, `--d36` AND `--d32`, `--d33`, `--d34`, `--d35` as a member, and at ready it joins `STANDARD_STAGED`,
  `D32_READY`, `D33_READY`, `D34_READY` and `D35_READY` in its one commit. `D32_PICTURES_READY` it joins itself only if
  it needs no `PICTURE_NONE` entry; otherwise main enters the entries and the topic at the merge (M8). A topic already
  called ready under the old reading (c6-maths-ch07-t04) is NOT ready: one more fixer pass on the d32 to d35 rows, read
  like any other, the changed cards solved blind again. New authors get all seven modes in their checks from the start.
  **M8 addition (S4-R6 accepted, 2026-12-09).** A check card or a then-card may take a `pictureBoard` of ANOTHER number
  by the same method, where a picture of its own numbers would draw the key. Conditions: the other number does not show
  the card's key by analogy (not the asked digit in the asked place, not the asked place's value; a reader solving the
  card from the picture alone must fail), and the caption says it is another number, names it, and is true of the
  picture as drawn. Only cards that cannot meet both stay on the M8a list.
- **M10 (S5 Q5).** c5-maths-ch01-t01 s1's own step (key 1,07,040). (a) `statedValues` (--d35) splitting "1,07,040" the
  western way is a checker fault: SK reads Indian grouping through one number reader, with tests. (b) director10 makes
  the answer and the step's why name the value; --d35 wants a stated value drawn; W9 and `markGroundErrors` refuse the
  boards at hand. No rule changes in a batch session: SK is asked which field the live scripts use to draw an own
  step's value and whether a place-value board is taken there, and proposes the smallest change if none can. Until
  then the 2 lines are listed as blocked outside the script (M6) and the topic stays out of `D35_READY`. (c) A
  place-value lesson's `PICTURE_NONE` list is cut first by the M8 addition (a picture of another number).
- **M11 (SK's proposal after S5 Q5; conditional).** SK found: no named number reader existed; the grouping regex is now
  one function `ungroupDigits` (Indian and western), --all byte-identical. The live scripts satisfy --d35 rule 1 at an
  own step through `workedExample.yourStep.answerBoard` (all 27 live and worked own steps draw their key there);
  director10 cause #2 refuses a place-value answer board over a compare@1 posing board (the same figure rule). Ruled:
  in cause #2 an own step's `answerBoard` may be a `place-value@1` board whose value is exactly the step's key, over a
  `compare@1` posing board; nothing wider. S5's step writes a numeral from its words on a compare@1 board used as a
  word list, and the numeral in its places is the honest drawing of the answer. CONDITION, proved by SK before it
  stands: on a scratch copy of the script, the offline walk and two driven lessons at that step (right; missed to the
  told answer) read 0 on every gated predicate and every sentence is true of the screen as held across the change of
  figure. If not, the exception is reverted and the rows reported. What would reverse it: a judged run in which a child
  is lost at the change of board on this step.
- **M12 (S4 Q4; conditional, as M11).** Learning 022 and 023 rule 1 ask a card posed over a "?" board for an answer
  board that fills the slot; on compare@1 the same-figure rule compares every item and refuses it. Ruled: a compare@1
  item that is or ends in "?" on the posing board and is the same item with the "?" replaced by a value on the answer
  board counts as the same item; nothing wider (same titles, same item counts, every other item equal). SK builds it
  where the figure is read, tested both ways, and proves on a scratch copy of c4-maths-ch03-t02 (s3 c1 back on "?")
  that the walk's gated predicates read 0 at that card, right and missed. If not, reverted. S4 keeps its present cure.
  Also: joining `STANDARD_STAGED` before the read loop (c4-maths-ch04-t02) is tolerated where the topic passes as a
  member, but "ready" is said only after the read loop and the blind solve.
  **M12 stands (2026-12-09 12:20 UTC):** SK built `filledSlotFigure` (869757647; checker-only, nothing in server/
  reads it), proved on S4's c4-maths-ch03-t02 with s3 c1 back on "?" (three drives at the card, gated 0, rows true of
  the held board). **M11 stands** (ead22d3f): a place-value@1 answer board with no mark and exactly the key, at an own
  step posed on compare@1; proved on S5's c5-maths-ch01-t01. Both are in `claude/r8-d41-tools`.
- **M13 (S4 Q5, Q6).** Q5: the span label of `number-line-scale@1` reads a number before khaane, spaces or gaps as the
  count; ST adds "chhalaang", "chhalaangein", "jump", "jumps" as count words (one list, tested both ways), because
  c4-maths-ch04-t02 counts the same spaces as jumps. Q6: `skillRemediation` firing on six driven rows of
  c4-maths-ch04-t01 s2 e2 after a named wrong answer ("daayein") is order 057 A3's cause, found independently; the
  script stays, no predicate is changed in a batch session, the six drives are kept in the repo and listed in the REPORT
  as rows 057 A3 clears.
- **M14 (from S5's first ready topic, c5-maths-ch01-t01; to all batch sessions).** Three tests pin the ready lists
  exactly ("the nine scripts": r8-learning-director32 #27 `D33_READY`, r8-learning-director33 #47 `D34_READY` and #50
  `D35_READY`) and r8-learning-d32-lists #10 holds `D32_READY` equal to `D32_PICTURES_READY`. So, amending M9: a ready
  topic joins `STANDARD_STAGED`, `D33_READY`, `D34_READY` and `D35_READY` in the session; it joins `D32_READY` AND
  `D32_PICTURES_READY` together, in the session if it needs no `PICTURE_NONE` entry, otherwise at the merge by main
  with its entries (M8). A session edits none of those tests: they fail on its branch by the list's growth alone, it
  names them in the REPORT, and main re-pins them at the merge (a true re-pin: the list grew by topics that passed).
  Any OTHER failing test on a batch branch is a finding.
- **M15 (S6 Q4; S6's own ruling S5 confirmed).** A card whose answer is read off a figure by eye (c6-maths-ch02-t02:
  two drawn angles compared before degrees) is not answerable by ear and need not be (R10's reason, as in M7): the
  figure is the card's held board, the prompt points at it and names what is compared, and says nothing of the key.
  Conditions: the blind solve of such a card is given the board's own drawn parameters (the template's facts, never the
  key or the reason) and must reach the key from them, "cannot tell" is not a pass; and a reader confirms the
  difference is plain to a child's eye on the board as drawn at 360 px. A card that fails either is rewritten.
- **Open (S5 Q6, not ruled):** the checker refuses a `wrongIfMis` that starts with the key's first number, which
  shuts out every honest wrong factor list on c5-maths-ch13-t02 (key "1, 3, 9, 27"). SK is asked for the rule's order
  and reason and for how the offline grader grades right and wrong lists there, before anything changes.
- **M16 (S4 Q7; S4-R9 confirmed; to all batch sessions).** At a card with a short key, a reply matching no accept form
  is graded by code, and code marks WRONG three families that reads keep finding (about 2,000 driven replies in S4):
  a right answer said with its method ("dugna karke 32", "54 mein se 9 ghatao toh 45"), a yes-side reply without
  "haan" ("yeh sahi hai"), a correction ("18 nahi, 17"). A child's phrasing is open, so accept lists do not converge.
  Ruled: the accept list holds every form the script itself invites (options, Hindi form, reask, a help's ending), the
  bare value, the short yes/no forms with and without haan/nahi, and the bare correction. Method-phrased answers, long
  reasons and multi-number replies are the grader's: listed per topic with card, reply and read, drives kept in the
  repo; they do not hold a topic back, and readers fault only misses inside the script's part. Cautions: no accept form
  that a wrong answer could also be said with; a two-question card is the script's. The grader's side (a right answer
  marked wrong) is being diagnosed for order 057.
- **M17 (S4 Q8; to all batch sessions): when the reply-form tail stops.** Since M16 every A or B the class 4 reads find
  is a reply form inside the script's part that is not taken (the question's own verb, a restatement, a correction):
  each reader drives 200 to 960 fresh lessons and finds 2 to 44, each fixer adds them and their kin, and the tail
  shrinks without ending (c4-maths-ch04-t01 is on its tenth read). Ruled: a topic closes when its last read finds no A
  or B outside reply forms AND a fresh reader sample of at least 100 in-scope forms finds at most 2 misses; those are
  fixed and listed with no further read. Conditions: every accept form added in the tail is held against the wrong side
  (`tests/r8-script-cards-hear.test.mjs`, the G4 wall, run with the script; a reader asks of each new form whether a
  child with the WRONG answer could say exactly this; a form that fails is removed); the REPORT gives the count of
  forms added in the tail and the last sample's numbers; method-phrased and multi-number replies are not chased (order
  058 changes the grader). Unstarted topics are started now rather than waiting for the tail.
- **M18 (S4-R10 confirmed; the G4 wall and staged scripts; to all batch sessions).** In M17's sample a miss is a
  right-side reply inside the script's part that is not taken, OR a reply read correct that a child with the wrong
  answer could say; the second kind is a G4 breach, always an A, always removed (S4's c4-maths-ch03-t02: "B, A nahi"
  read correct because of two added forms). A wrong-side reply that gets only a bare re-ask is not counted.
  `tests/r8-script-cards-hear.test.mjs` (the G4 wall) reads only the staged topics in its own `STAGED` list, which
  holds none of this round's: a session runs the wall on a scratch copy with its topic added, for every topic before it
  is called ready (and again for those already called ready), fixes any breach, and says so in the REPORT. A session
  does not edit the test; main adds every merged topic to its `STAGED` list at the merge, and a topic that fails there
  goes back to a fixer.
- **M19 (S5 Q6, on SK's findings).** The refusal of a `wrongIfMis` that starts with the key's first number is not a
  checker rule and guards no grading: it is the walk's script validator (`server/director/script.js`, near 93 and 218;
  commit 450890c4b, the first schema check that a card's mix-up is not its own key, read cheaply by the first number).
  SK measured that no wrong factor list is graded right at c5-maths-ch13-t02 s1 c3 and the right list is right in every
  form. Ruled: where a check's key holds two or more comma-separated values, `wrongIfMis` equals the key only when it
  is the same list by the grader's one reader (any order); every other key keeps the first-number reading. SK builds
  it, tested both ways, proved on a scratch copy of S5's script with three driven lessons at the card (the mix-up read
  as the mix-up and its remediation said; another wrong list incorrect; gated 0), or it is reverted. Until it stands a
  wrong list can be carried as a `wrongAnswers` entry with its own reason (no remediation).
- **M20 (S7's G4 run; to all batch sessions).** S7's c7-maths-ch02-t01 s3 e2 (key "A"): accept forms "kahani A" and
  "story A" canonicalised to "kahani" because the grader drops "a" as an English article, so a bare "kahani" was read
  correct; canon("A") is empty. Ruled: a single letter is not an option label in a voice lesson (the grader cannot hold
  it and a spoken "A" is heard as "ye"); the two cards are relabelled by something a child says aloud and the grader
  keeps, read once, solved blind again, and run through the seven modes and the G4 and W3 walls. SK adds a checker rule
  refusing a key or accept form whose `canon` is empty, and an accept form whose canon is a word of the card's own
  prompt that is not the key (info only if it fires on honest forms), and lists every hit across all scripts.
- **M21 (S5 Q7; to all batch sessions).** M17 samples on c5-maths-ch13-t01 keep missing on Roman spellings of number
  words the spoken-number reader's table lacks (athara 18, chobis 24, chattis 36, beyalis 42, artalees 48, chhiyasat 66,
  beesh 20, tetis 33, pandra 15); the Devanagari forms grade right. Ruled: the table takes them (order 058 Part F, with
  a near-pair rule so no spelling can be read as a different number); in an M17 sample a spelling the table lacks is the
  grader's, listed, not a script miss; a script does not need to carry number spellings in its accept lists.
