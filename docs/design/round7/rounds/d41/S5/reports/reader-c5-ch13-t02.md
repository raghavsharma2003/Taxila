# Cold read: c5-maths-ch13-t02 (c5-ch13-t02), staged, to go live; d41 S5

- **Walk:** matrix rc 0, check rc 1, with the author's 7 gated rows.
- **Checker:** `--standard`, `--d32`, `--d33`, `--d34` and `--d35` exit 0. Plain and `--d36` show 8 errors, all "every explain beat
  has a quick question" (S5-4/M1).
- **Grader:** about 230 replies probed with classifyFast.
- **`tests/r7-board-ref.test.mjs`:** 17/17, but it reads live scripts only. Its two loops pass on this file too.

## Pass 6: sentences against the held screen
- **A1. s2 e1 `ask.prompt`.** The card is "In jodiyon ke saare number gino. 20 ke kitne factors hain?"
  - The walk says it on its own four times: steady 34 after "haan"; stuck 74, offtopic 66 and steering 58, each after a whole
    remediation and the 40-card.
  - Each time the screen shows the 4×5 grid only. "In jodiyon" points at pairs that are neither drawn nor said in that turn
    (R10).
  - Fix: the prompt carries the pairs, as the reask already does: "1 × 20, 2 × 10 aur 4 × 5: in jodiyon ke saare number gino…".
    The `hindi` form needs the same.
- **A2. s1 rem1 `then.board` (3×3 grid).** The card asks "9 ya 11, kaunsi sirf ek lambi row mein?" (stuck 20, offtopic 22).
  - The board draws 9 as a square. That shows 9 has a second rectangle, so the card is settled by elimination.
  - `then.simpler` then says "Board ki kursiyan ek se zyada rows mein bhi lagti hain", which gives the answer away (offtopic 24).
  - Fix: a posing board that arranges neither number (a heap, or a compare of the two counts). Keep the 3×3 as the answer board and
    reword the simpler.
- **A4. s1 rem2 `then.simpler`.** It says "40 kursiyan 5 barabar rows mein hain" over the card's heap of 40, whose caption says
  "abhi rows mein nahi". Help at a then-card is said over its own board (stuck 68 shows this for s2's 40-heap). No child reaches it,
  because of Q6, but the fix is cheap: "Socho, 40 kursiyan 5 barabar rows mein lagao…".
- **B.** Three boards lead to the wrong answer or show nothing:
  - **s1 rem0 `then.board` (5×7 grid).** The board draws exactly the wrong answer "5, 7", and the prompt says "Yeh 35 kursiyan
    barabar rows mein lagani hain" over chairs that are already in rows. Stuck says "5, 7" four times (34 to 42). Use a heap of 35.
  - **s2 c1 board.** 45 chairs in rows of 10, 10, 10, 8 and 7. It shows nothing the card uses, and it has five rows, which is the
    key (steady 52/62). Use a heap.
  - **s2 rem0 `say`.** It is said over its 3×9 grid (steady 56, stuck 64, offtopic 62, steering 50) and never speaks the 27 or the
    3 × 9. Only `sayAlt` does. Hunt 4 asks that the say speak its drawing: swap the two, or let the say name 27 = 3 × 9.
- **B. Told steps that tell nothing.**
  - s1 worked `steps[1].told`, "Aage ki row-gintiyon mein bhi paudhe bachte hain, ya rectangle ulta hokar dobara aata hai." It names
    no row count and never names 2 × 8.
  - s3 worked `steps[1].told`, "Ab yahi jaanch doosri table par karo…". It never says 9 or 9 × 4 = 36.
  - Both are said over step 1's board (6,5,5 and the 6-table). The checker's rule that a told names only drawn numbers leaves them
    empty.
  - Fix: give step 2 a `resultBoard` (for s3, the 9-table to 36) so the told can say its result.
- Everything else said over a board is true of what is held.

## Pass 1: method and words
- **B. s1 e3 `point`.** "…Ab 13 kursiyan socho: 13 bada number hai." Bigger than what? 10 is never said in the point. Offtopic 16
  says the point alone, so the child never hears what 13 is bigger than. Fix: "Yeh 10 kursiyon ka rectangle hai: …".
- **B. s3 e3 `point` (changed by the author).** The old point ended "Isliye 8, 28 ka factor nahi hai." The new one ends on "4 bachta
  hai" and never says what that means (steady 78). Only `pointAlt` keeps the conclusion.
- **C.** "likho" in voice help. Two names for one thing: saathi/jodidaar, dabba/dibba, table/pahada. s3 rem0 `sayAlt`'s "jo bada
  nikalta hai" is vague.

## Pass 2: cards against their boards and keys
- All keys hold when solved again: 1; 1,2,3,6; 10; 3; 1,2,4,8,16; yes; no; 1,3,9,27; 1,5,7,35; 11; 8; 6; once; 3; 1,2,4,7,14,28;
  5; 1 × 14; 1,2,4,8,16,32; 10; 33; no; 4 and 6; 48; no; 7; 6; multiple; 15; A; 1,2,4,11,22,44.
- **C.** s2 yourStep asks for the factors "chhote se bade kram mein", but it accepts unordered lists and the grader passes any order.
  Drop the order from the prompt.

## Pass 3: boards under verdicts and closes
- **B. s1 worked close.** In all four walks the close is "Toh poora jawab: 16 ke factors 1, 2, 4, 8 aur 16 hain." with no reason
  (steady 20, stuck 50, offtopic 48, steering 36). The before-walk is the same.
  - `workedExample.why` shares its words with the own step's prompt said the turn before ("koi paudha nahi bacha", "rows aur ek
    row"), and LESSONS says the walk drops a reason like that.
  - Rewrite it in other words, for example from the pairs 1 × 16, 2 × 8, 4 × 4, then walk again to confirm the close says it.
  - (s2's and s3's closes do say their reasons.)

## Pass 4: numbers
- Every computation checks out.
- **B. Two reasons test one row count only.**
  - s1 c2 `whyAlt`: "29 ki 5 rows mein kuch kursiyan bach jaati hain…";
  - s1 rem1 `then.whyAlt`: "11 ÷ 3 mein 2 bachte hain…".
  - Neither shows that 29 or 11 has no other rectangle.
  - Also, s1 e1 `whyShort` (offtopic 6) says "3 rows mein 5-5 ke liye 15 chahiye" and never gets to her 1. Add "14 mein 1 kam".

## Pass 5: help against the mistake
- **B. s1 e1's help never touches the card.** Its `pointAlt` (2 × 7 = 14, factors) and its `simpler` (2 rows of 7) are said after
  "0" and after "pata nahi": steady 4/6, stuck 6/8, offtopic 4, steering 6/8. Neither touches 3 rows. A child who said 0 never hears
  why 14 will not go into 3 equal rows. The `simpler` should end on the card ("3 rows mein 4-4 lagao…").
- **B. The same idea three times after s1 e3.**
  - Order heard: rem1 `say` (abstract, no instance, no board), then `sayAlt` "Bada number, kam tareeke", then `pointAlt` "Number
    bada hone se rectangle zyada nahi bante", then `simpler` "Bada number hone se zyada factors nahi milte" (stuck 20→24→26,
    offtopic 22→28→34).
  - The say needs its instance (12 vs 13), and the simpler needs a new handle (13's only rectangle is 1 × 13).
- **B. s2 e2: the first help misses her mistake.** After "do baar", `pointAlt` gives the stop rule, not why 6 is listed once
  (steady 44, offtopic 70).
- **B. Bridges (R2, LESSONS).**
  - s1 `bridgeToNext.simpler`: its second sentence is the bridge's own ("jodiyon mein likhna"). Heard at stuck 60, offtopic 58 and
    steering 46.
  - s2 `bridgeToNext.simpler`: one sentence, the bridge again, with nothing about what was learnt.
- **B. s1 rem2 `simpler` (R3).** It ends "ek row ki kursiyan gino" over the remediation's 2×6, which gives 6. The follow-up card
  (40, key 8) does not take that. No child reaches it.

## Hunts
- Hunts 1 and 3 are covered above.
- Hunt 2: every confirm says its result.
- Hunt 4: the test passes, but s2 rem0's say does not speak its board.

### Grader (S5-5)
- **A3. s1 rem2 `then`.** "40 kursiyan 5 rows… kaunsa factor?" grades "5 × 8" incorrect, and also "5 aur 8". s2 rem0's then-card
  accepts "4 × 10", so this is the author's own pattern. Add "5 × 8" to the accept list.
- **Otherwise correct:** keys, accept forms, reversed lists, named wrong answers. No wrong reading grades right.
- **C.** Add "ek hi baar" (it goes to the model). "Sonu sahi hai" reads as incorrect, not as the mix-up.
- **Q6 touches:**
  - s1 c3: "1, 3, 27" reads as incorrect;
  - s2 c3: "1, 2, 4, 8, 32" goes to the model;
  - through these, s1 rem2 and its then-card are reachable only if the classifier names the mix-up.

### New pictureBoards (M10)
- **Pass (another number, the same method, does not settle the card):** s1 e2, e3, step0, yourStep, rem0, rem1, rem2; s2 e1,
  step0, yourStep, c3, rem0, rem1; s3 e1, e2, e3, step0, yourStep, c3.
- **B. s1 e1: 13 chairs as 5,4,4.** This is the card's 14 less one. Add one chair and you have the answer board (5,5,4). Use a
  number that is not next to 14, or another row count.
- **B. s3 c1 (10's factors and multiples) and s3 c2 ("12 se bade: koi nahi").** Each gives the rule that settles a two- or
  three-way card by analogy: the one below 18; 40 > 8, so a multiple.
- **B. s3 rem0 `then` (a heap of 34).** It is the card's own number, its caption does not call it another number, and it shows
  nothing new.
- **C. s2 e2 (12 = 3 × 4).** It passes but gives nothing. Every square-pair picture would give "once" by analogy. A PICTURE_NONE
  candidate, for main: "s2 e2: any drawn square pair (n × n) shows that n is listed once".

## The gate's 7 rows (M4)
| row | script cure at no cost? | why |
|---|---|---|
| steering 16/18 (orderParts, orderStays, partOnce, orderDisplaced) | no | After e1's key was told (row 10), the whyAlt reteach (12) and the answer-board view (14), "ek aur picture" leaves e1 no field to show. Moving the request reply to e2's card without its point is the walk's routing. |
| offtopic 12 (returnLed) | no | The `backTo` forms exist. The seam's opener went to the asidePark reply. |
| steady 54/56 (skillRemediation, orderRemediation) | no | The grader reads "koi nahi chhoota" as the mix-up with its id (probe), and the remediation fits. The walk chose verdict plus check-in at 54 and gave the remediation after "mujhe lagta hai haan". The same pair is in the before-walk at s1 c3. |

## The author's list and report
- **Agree:** the gated rows are the walk's; Q1 (Q6) is main's; Q2 ("mushkil") goes in the walk order; the R6 changes.
- **Pending rows** (cardNoFit, thenHelpOtherBoard, pointNoFit) are not judged here.
- **Partly agree:** "right answers graded incorrect: fixed" (A3 is open).
- **Disagree:** "no pictureBoard gives the key" (s1 e1, s3 c1, s3 c2, s3 rem0).

## For the walk order
- "Ab tum batao" with the question unsaid: offtopic 26, steady 92, stuck 26/38/70, steering 56.
- ownStepWorkedHelp: offtopic 46.
- The three M4 groups.
- A two-number reply ("5 aur 8").
- A "mushkil" wrap reply.

## Fix first
1. A1: the s2 e1 card says its pairs.
2. A2/A3/A4: s1 rem1's then-board and simpler; s1 rem2's accept list and simpler.
3. s1 e1's help and s1 e3's help ladder (B), and the s1 worked close's reason.

Ready for a judged run: no
