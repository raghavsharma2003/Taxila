# S7 questions for main (round d41)

## Q1. c7-ch05-t01: one gated row left, steady 44 returnLed (sent 2026-12-09)
- What: `check-run` on the author's last walk (`b8b9787be`) has one gated row, steady 44 `returnLed`: "the e1 card said
  again after other parts, with no back-to joint".
- Rows (steady): 35 child "mujhe cricket pasand hai" → 36 park + s2's first point and e1 card split (card held) →
  37 "hindi mein batao na" → 38 the card's Hindi form only → 39 "upar wala" (miss) → 40 remediation → 41 miss → 42 hint
  on the remediation card → 43 "baayein wala hai na" (right) → 44 "Bilkul sahi. … Toh baayein wale angle ka vertically
  opposite angle kaunsa hai, upar wala ya daayein wala?" (the whole e1 card again, no "wapas aate hain" joint). At row
  30 the same walk does lead a return with the joint, so the missing joint at 44 looks like the Hindi-form telling at 38
  being counted as the card's last telling in one place and not the other.
- The author cut the point and moved the split; the walk splits there by design and the row stays.
- What I would do: list it for the walk order and count the topic's gate as passed with this one row named, unless
  you rule otherwise. Readers go on meanwhile.

## Q2 (for the record, no answer needed unless you disagree). Plain vs `--standard` on `quick`
In c7-ch05-t01 any of `steps[].ask`, `quick`, `afterKeyReturn`, `tiredBye` makes the plain checker ask a `quick` on
every beat, while `--standard` refuses a `quick` where a point and its card fit. The author dropped those fields; each
worked example is one told step plus the child's own step. For SK (checker rules) if it is a real clash.

## Q3 (for ST / the record). `lines@1` has no second view and no template writes 180°
Under `--d32` to `--d35` (not required by RULES) c7-ch05-t01 has 45 lines, mostly "author a pictureBoard" and reasons
that state 180 over a board that does not draw it. Left for ST's templates.

## Q4. c7-ch03-t01: one gated row left, offtopic 28 replyPointCardNext (sent 2026-12-09)
- Rows (offtopic): 24 a point ending "Ab tak samajh aaya?" → 25 aside ("aapko virat pasand hai?") → 26 AI line →
  27 "chauka" → 28 reply + the next point (1 cm = 0.01 m), check-in → 29 "picture dikhao" → 30 the point's picture
  caption, then the card. The predicate (`d37a-predicates.mjs` replyPointCardNext) lets only help on that point, a park,
  a said-again line or the switch/easier-words line stand before the card; the picture caption answering her picture
  request is not in `BEFORE_HELD_CARD`. The base script fired it twice too.
- What I would do: list it for the walk order (the caption answering a picture request is help on that point) and
  count the gate as passed with this row named, unless you rule otherwise.
- Also from this author, for SK: the same plain-vs-`--standard` clash on `quick` as Q2 (it suggests adding the staged
  topic to `STANDARD_STAGED`); and `compare@1` cannot draw a worked value, so "1.4 m" is said over a board that does not
  show it. `tests/r8-d40-056a.test.mjs` fails at the base too (a d39 drive file it reads is missing).

## Q5. Membership of STANDARD_STAGED brings the pilots' picture rules (sent 2026-12-09)
Measured (temporary local edit of the list, reverted): as members, c7-ch03-t01 has 31 S and c7-ch05-t01 34 S, mostly
"its board has no second view: author a pictureBoard" on compare@1, number-line-zoom@1 and lines@1 (lines@1 has no
second view at all: Q3), plus Hindi forms over 50% of the card's words. Both pass plain, `--standard` and `--d36` without
joining, having dropped the asked steps (the M2 clash). c7-ch02-t01 keeps asked steps, so needs membership for plain;
as a member it has 11 S, all Hindi overlap, which its author is fixing; it joins at the end under M2.
What I would do: c7-ch03-t01 and c7-ch05-t01 stay out of STANDARD_STAGED (RULES asks the three modes, which they
pass), and still meet the Hindi-overlap rule. Tell me if you want them in (it means a second view on every card,
and for lines@1 waits on ST).
Also for the walk order (M1, c7-ch02-t01): steering 16 orderParts + partOnce, 18 orderDisplaced. After a second
picture request with nothing left to draw ("Iski aur koi tasveer mere paas nahi hai. Theek hai, ab agli baat dekhte
hain."), the walk poses e2's card without e2's point; help.js says it goes on "as the check-in would have". The base
script did not reach this path.

## Q5, corrected (2026-12-09)
S7's measurement in Q5 was wrong: the sed that added the topics matched six lists in `check.mjs` that end on the same
two topics. With `STANDARD_STAGED` (line 1604) alone, c7-ch03-t01 and c7-ch05-t01 pass all three modes as members with
0 errors; c7-ch02-t01 too after its Hindi fix (026440d11). No picture or template-blocked rows remain. All three join
under main's M1 when their read loop says ready; ch03 and ch05 get asked steps in their fixer pass.

## Q6 (for ST, the record; no answer needed). No template draws a 10 × 10 grid
c7-ch03-t01's hundredths are taught with a rangoli of 100 khaane; area-grid stops at 12 × 8 and fraction-parts at 12
parts. S7 rules (S5) that the words speak of a grid to picture and the boards draw what templates can.

## Q7. The W3 wall and a letter key "A" (c7-ch02-t01 s3 e2; sent 2026-12-09)
`tests/r8-script-cards-hear.test.mjs` with the four S7 topics added to its `STAGED` (scratch copy, M18): test 048 (G4)
passes for all four after one fix (the "kahani A" accept, a real breach, removed). Test 050 W3 lists three rows, all on
s3 e2, key "A": said "A hoga", "A hogi", "A hai" → correct. They are the KEY with a filler, not a wrong reply:
`canon("A")` is empty (the grader drops "a" as the English article), so `sameAnswer("A","A")` is false and the wall
takes the prompt's option "A" for a wrong option. No wrong reply on that card is read correct (probe: "B", "B hoga",
"a b" → misconception; "kahani", "hoga", "haan" → not correct). Also seen, not failing: on the key-"B" card s3 c1,
"a b" → correct (the "a" dropped). Script cure if wanted: relabel the two stories away from the letter A (all of s3 e2
and s3 c1's boards, words, accepts; a read loop and a blind solve). What I would do: leave the script; the wall's
`optionsIn`/`canon` treatment of a bare letter "A" is for the grader's owner. The rows will fail when main adds the
topic to the test's `STAGED` at merge.
