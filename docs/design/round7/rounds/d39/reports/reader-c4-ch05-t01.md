# Cold read, round d39: c4-maths-ch05-t01 (live)

Walk: `/tmp/claude-0/s/024893540977/scratchpad/d39/r-c4-ch05-t01/dry` (four children). The walk exits 0, check-run exits 0 and every gated predicate is 0. The paths match the before-walk turn for turn; only the changed sentences differ. Checker plain, `--standard` and `--d36` exit 0. Pending predicates: pointNoFit, cardNoFit, returnColdAfterVerdict and reasonTwiceAuthored (the walk's), and thenHelpOtherBoard at stuck 30 and 32 (see B2). Second views were checked against `altCall0` in `server/stagecraft/board-first.js`. The unequal pieces were checked against the wholes geometry (one half, the rest sharing the other half).

## Pass 6: each sentence against the screen as held
Points, cards, closes, answer boards and captions are true of the screen in every row walked. Examples: the "Pehli patti … Doosri patti" caption over the split screen (steady 18), "Is circle ke saare tukde" over the circle view, the roti sayAlt over its own 8-part board (stuck 30), and "jaise board par" over the 3×8 answer board (steady 64). Faults:

- **A1. `skills[1].workedExample.yourStep.pictureBoard` and `pictureCaption`** (no child reaches it; any picture request at "ek group mein kitni pencil?" does). The picture is `shade-grid` 3 rows × 5, shade 3. The grid shades row by row, so the three coloured cells are cells 1 to 3 of row 1, and row 1 has 5 cells. The caption says "Pehli qatar ki teen pencil rang di: teeno group ko ek-ek mili." This is false under either reading. If rows are groups (the lesson's own rule: "har qatar ek group", "Har qatar ko ek plate samjho"), all three coloured pencils sit in one group. If columns are groups, there are five groups. Under the lesson's rule, 3 rows of 5 also draws the key (3 groups of 5). What it must do: draw the first round of dealing without drawing 3 × 5, with a caption that is true of it.
- **B1. `skills[1].workedExample.board` and `yourStep.board`** (`shade-grid` 5 rows × 3; steady 68, 70). Read by the lesson's "qatar = group", the grid shows 5 groups of 3. That is the wrong method step 1 offers ("3-3 pencil ke group") and the own step's `wrongIfMis` (3). "15 pencil ke 3 barabar group banane hain" (steady 70) is said over five rows. Order 4.14 lists this row as K1. The fault is worse than an undrawn value: the board leans toward the wrong answer. What it must do: say which way the groups run (the 3 columns), or use a board whose rows are not read as groups.
- **B2. `skills[0].explain[2].ask.whyAlt`** (stuck 36, steering, to "2/1"): "2/1 mein neeche bina rang wala 1 tukda gaya". The circle on screen has 1 coloured piece and **2** uncoloured; the card only asks the child to imagine colouring one more. What it must do: name the imagined state ("ek aur rangne ke baad bina rang ka 1 tukda bachta; 2/1 mein neeche wahi gaya").

## Pass 1
Method and words hold across the lesson: barabar tukde, neeche wala number, group, patti. Minor items (C): the s2 cooking hook "khaane wale tum do" speaks to one child as two; "kat-ti" in `skills[2].checks[1].simpler` will be read oddly; the frame "neeche wala number saare … ginta hai, bache … nahi" runs through s1 and s2.

## Pass 2
I solved every card from its words and board, and every key is the one right answer. The accept lists hold only right answers. "galat" and "sahi nahi" are right for e2's yes/no. "pehla" and "3 group" are right for the s2 step. The short reasons are true of every accepted form, with one exception, B3:

- **B3. `skills[2].explain[1].ask.whyShort`** (steady 86 to 88). The child says "4 wale pizza ka" (accepted). She says "Bilkul sahi. 4 wala kam tukdon mein kata, toh uska tukda bada." The card asks *which fraction*, and 1/4 is never said or drawn (the answer board's titles are "Pizza", "Pizza"). What it must do: the short reason names 1/4.

## Pass 3
Verdicts, told answers and closes are true over their boards. Worked closes that lose their reason (pre-existing; this is the LESSONS rule):
- **B4.** Steady 96: "Toh poora jawab: 3 wali ke 2 tukdon par 6 wali ke 4 tukde aate hain." No reason is said: `skills[2].workedExample.why` shares its words with the step's `right` line and is dropped. Stuck 50: "Toh poora jawab: bache hue tukde barfi ka 2/5 hain." Again no reason: `skills[0].workedExample.why` is dropped after the told step. What it must do: a `why` in other words (for s3, e.g. "2 × 2 = 4").

## Pass 4
I recomputed every number: 2×6, 3×8, 4×5, 3×5, 3×6, the 16/4 comparison against 7, 4×7 = 28, 3×9 = 27, 5×5 = 25, 2.5 fifths in a half, the 1/2 big piece of the unequal laddoo, pizza and cake, and the roti's 2/3. All correct.

## Pass 5
- **B5. Help that is the same thing again.** At steady 82, 84 and 86 the rule "zyada tukde → patla tukda" is said three turns running: the remediation `say`, the then-card close, then `skills[2].explain[1].ask.whyAlt` ("jo pizza zyada tukdon mein kata, uska har tukda patla"). At steady 48 to 50 the then-close ("do tukde barabar hon tabhi har ek aadha hota") repeats `skills[0].remediation[0].then.whyAlt` from the turn before. What it must do: the whyAlt sends the child to the board ("4 wale ka ek tukda aur 6 wale ka ek tukda aamne-saamne dekho"), not the rule a third time.
- Every remediation fits the wrong answers routed to it: 1/1, 2/1 and 1/5 lead to part-part, and Yes, 1/3 and barabar lead to unequal. The bridges' easier wordings say what was learnt first, then what is new.

## New hunts
1. **Help wordings against the screen.** All of them are true of the screen the walk puts under them, except A1 and B2. A remediation's own `simpler` is drawn over its own board (stuck 32 pages: 0 → 25 → 163). Further items:
   - **B6. `skills[1].remediation[0].sayAlt`** (no board; unreached). It is said as help at the then-card after a "1/5", as s1's sayAlt is at stuck 30. Then "shuru ke 5 thailon mein se ek tha; bache 4" is heard straight before "1/5 hai ya 1/6?" and sounds like the child's wrong answer. Its opening ("neeche wala number 0 ho jaata, aur aisa kabhi nahi hota") rests on a rule the lesson never teaches.
   - C: the e1 `pictureCaption` names two same-colour cells as two different children's. `skills[0].remediation[0].viewCaption` turns a rope into a circle (true of the view, odd).
2. **The listed forms.** The Pinky close now names Pinky for a child who said "2/4" (steady 12, offtopic, steering): cured, and not noise. The method-word accepts ("saare tukde", "pehla") get a confirm that says the result ("Haan, 5: …", "Sahi: 15 pencil ke 3 barabar group…"). B3 is the reverse case: an accepted non-fraction answer whose fraction is never said.
3. **Changed sentences in the walk.**
   - Pinky `why`: said once per path and true of the answer board ("2/4" label).
   - c1 `hindi` (steady 106): true and Hindi.
   - e1 `simpler` and `hindi`: at steering 4 to 5 the simpler asks "kaunsi ginti upar … kaunsi neeche" one turn after the pointAlt told exactly that (C; the old simpler did the same). The new `hindi` drops "fraction", so "ek tukda" becomes a natural wrong answer (C).
   - Pinky `hindi` (offtopic 94): true. It is close to the `reask` reworded (C).
   - `afterWorked[1]` (steady 96): fine.
   - `wrap.ack[2]` (steady 108, to "thoda mushkil tha"): right. See B7.
   - `asidePark[2]`: not heard. It matches KEPT_PARK. At a first park, "mujhe yaad hai" about a thing just said is odd (C).
   - `remediation[1].simpler`: see B8.
   - **B7. `wrap.ack[2]` "Sun liya, mushkil laga toh koi baat nahi."** `ackFits` lets every form fit any reply that is neither "hard" nor "liked" ("theek tha", "haan", "pata nahi"). The first wrap turn (`state.js` around line 2898) picks by seed among all forms with no fitting at all. On those paths she tells a child it felt hard when the child never said so. What it must do: a form true of any reply, or the walk keeps it to the hard kind. That second part is the walk's row; name it.
   - **B8. `skills[0].remediation[1].simpler`** (stuck 30 to 32, the child's line "Golu"): "Fraction ko neeche se upar padho: poori chocolate ke itne tukdon mein se, itne tukde khaye gaye. Har jawab ko isi tarah padh kar jaancho." It follows the sayAlt ("neeche wala number 8 hi rehta hai. Upar wala number … khaye hue"). It is the same idea in the same order (bottom = all the pieces, then top = eaten), only reframed as a reading. "itne … itne" has no numbers. "Har jawab" points at 2/4 and 2/2, which are not on the 10-piece board it is said over. What it must do: another way in, or no field (LESSONS).
4. Not applicable (a live script).

## The order's rows for this topic
- Section 2, stuck 30/32 (sayAlt then simpler, same idea): **not cured** (B8).
- Section 2, the Hindi forms (steady 36, steering 8): **cured**. The c1 form is now in Hindi words. The e1 form is still near the point, and it is said with the simpler in one turn (the walk's composition).
- Section 2, "bhinn" (offtopic 32): **cured**. The new form sits close to the `reask` (C).
- Section 1a, kept park form: **cured**. "yaad hai" matches KEPT_PARK, and she does not claim to write anything.
- 4.5, goodbye by kind: **cured for "mushkil" and for "liked"; cured by something worse for every other reply** (B7).
- 4.12, `afterWorked[1]`: **cured** (steady 96).
- 4.14, K1: left by the author, as the order allows. B1 sharpens the 5×3 row.
- 4.3, 4.6, 4.2: not this script's to fix. 4.13: nothing to do.
- Author's part 4 (Pinky `why`): **cured**.

## Fix first
1. A1 and B1: the pencil worked example's board and picture. The grid's rows are the lesson's groups, so draw neither 5 groups of 3 nor the 3 × 5 answer, and give the picture a caption that is true of it.
2. B8: `skills[0].remediation[1].simpler` needs a different way in, or no field.
3. B7 and B3: `wrap.ack[2]` true of any reply; the pizza card's `whyShort` names 1/4.

**Ready for a judged run: no.** It is close: the A is on an unwalked picture path, and the order's own section 2 row is not cured.
