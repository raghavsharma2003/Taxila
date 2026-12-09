UNFINISHED (stopped at the owner's request)

**How far I got:** all six passes, the new hunts, the seven checker modes, G4, the board-ref test, three drives and step 4 (the author's rows) are done. The report is written in full. It was not checked against the 1,600-word limit or re-read before commit.

# Cold read: c6-maths-ch02-t04 (staged, to go live after a judged run), round d41 S6

**Evidence**
- **Walk:** `/tmp/claude-0/s/046805458998/scratchpad/S6/reader-c6-ch02-t04/walk/`. matrix rc 0, check rc 1. The gated rows are steering 16, `orderStays` and `partOnce`. 13 rows are pending.
- **Drives:** `drv/`, `drv2/` and `drv3/` in the same folder: pictures at the s2 and s3 worked steps, a wrong answer at the s3 step, and two "pata nahi" at s2 e1.
- **Checker:** plain and `--d36` exit 1 on the 9 quick-question rows only (M1). `--standard`, `--d32`, `--d33`, `--d34` and `--d35` exit 0.
- **G4:** 0 breaches.
- **`r7-board-ref`:** 17/17 pass, but it reads only `data/lesson-scripts/`, so it says nothing about this staged script (hunt 4).
- **Remediation boards:** each remediation `say` speaks its own board, apart from the "rang" lines (B6).
- **Grading:** `classifyFast` over 190 invited replies (`tools/grade.mjs`).
- **By eye (M15):** no card is answered by eye. Every asking says its numbers.

## Pass 6: every sentence against the screen
Each caption was held against what the template draws (angle@1 writes each angle's degrees, or its name; reflex boards write the inside and outside values; lines@1 angles 2 and 4 face each other).
- **Captions:** every `viewCaption` and `pictureCaption` is true of its view. The reflex, lines@1 and shape@1 captions are dead text (no second view, M3), and true.
- **Steering 16:** untrue of the screen, but I judge it the walk's (see the end of this report).
- **B6 (s2 `remediation[1].say` and s3 `remediation[1].say`; steady 48, 72; stuck 70; steering 56; offtopic 54).** "Bahar ka bada hissa doosre rang se bharo … dono hisse" and "Dono rang milkar 360° bharte hain" are said over a board that fills nothing in any colour. The board draws the inside arc with 90°/65° and the outside arc with 270°/295°. The sentence should speak the two drawn arcs ("andar ka chhota arc … bahar ka lamba arc"), not colours.

## Pass 1: method and words
- **B7 ("seedha" carries three ideas).** In this lesson "seedha" means "not tilted" (seedha/tirchha, the shape names), "seedhi line" means 180°, and in s1 `remediation[0].say` "ek seedha kona banta hai, tester" means 90°.
  - Stuck 20 and steering 24: "…seedha kona banta hai, tester. … Triangle ka kona seedha rakhne par 60° tha."
  - Two meanings of "seedha" fall within one breath, and "seedha kona" sounds like the straight angle that s2 teaches.
  - Say "page ke kone jaisa kona" there, as every caption does.
- **B8 (`wrap.covered`, steady 82):** "aur 180° tak obtuse. Theek 180° straight hai". This contradicts e2's "180° se kam" and leaves obtuse with no lower limit (rule 14). Say "90° se 180° ke beech obtuse".

## Pass 2 and 4: cards, keys, numbers
Every key and computed number checks: 360−100, −120, −50, −60, −30, −80, −65; 180−50, −60; 5×30, 7×30, 4×30; and the crossing's supplements. None is wrong.
- **B9 (s3 e3 `pictureBoard` gives the key by analogy).** The card asks the type of the corner facing the 115° one. The picture's caption says "aamne-saamne ke do kone 50° ke, aur baaki do 130° ke". From the picture alone, the corner facing the obtuse one is obtuse, so a reader solving from the picture gets the key (fails the M8 addition). Draw a case where it does not settle the type, such as two acute corners facing each other, or leave the view.

## Pass 3 and 5: help, reasons, routing
- **A1 (s2 `explain[0].pointAlt` tells s2 c1's key in c1's own numbers; drive `drv3`, rows 19-34).** The child says "pata nahi" at e1's card.
  - The hint at row 20 is the pointAlt: "Ghadi ki sui 12 se 6 tak ghoome … Itna ghumaav aadha chakkar hai, 180°, aur yahi straight angle hai."
  - Seven turns later c1 asks "6 baje ghadi ki dono suiyan ulti disha mein hoti hain. Unke beech ka angle kitne degree ka hai?" (key 180°).
  - This breaks rule 10, and the checker misses it. A beat's pointAlt is the usual hint at its card (steering 18, offtopic 58). Give the pointAlt another handle (a door, or a road U-turn), never the clock at 6.
- **B10 (s3 worked example, steady 76 and drive `w-s3step1` row 52).** The problem asks "unke type batao".
  - The steps are 60° (told), acute (asked) and 300° (her step). No step gives 300°'s type.
  - The close is "Bilkul sahi. / Haan, sahi hai. Toh poora jawab: chhota angle 60° acute hai aur bada angle 300° reflex hai." No reason is heard on either path: the worked `why` and the step's `why` are both dropped. So "reflex" arrives as a result nobody worked out (LESSONS).
  - Add a told or asked step "300° ka type: 180° se bada, reflex", or a close whose reason names 180°. Then walk it and confirm the close says its reason.
- **B11 (s1 c1 is e3 again).** e3 asks the type of a tilted square's corner, and its accept list takes "90°". e3's pointAlt (stuck 24) and whyAlt turn a book on the table. c1 then asks the degrees of a tilted square book's corner, on the same board.
  - Stuck 46-50 hears the same idea a third and fourth time (simpler, told, whyAlt).
  - Give c1 another object and question (R7), such as a tilted door frame tested at a corner, or a corner the child must judge as not 90°.
- **B12 (s2 `remediation[1]`, reflex-missing).** It is routed from e3 "obtuse" (for 240°), the s2 own step "obtuse" (310°) and c3 "180°". Steering 55-56: the child called 240° obtuse and hears only that an outside angle exists (90/270), then the Kabir 80° card.
  - Nothing tells her that an angle past 180° is not obtuse. The kit's sign "Calls 270° obtuse" is this misconception.
  - Add one clause on the 270°: "yeh 180° se bhi aage hai, isliye obtuse nahi".
- **B13 (dead `simpler`s).** All five remediation `simpler`s are their `say` cut down. For example, s2 rem1 "3 baje chhota angle 90° hai. Dono hisse milkar 360° hain, toh bahar wala 270° hai.", and the same for s3 rem1, s1 rem0, s2 rem0 and s3 rem0. LESSONS: dead text. Each needs another way in, or no field.
- **B14 (s2 `remediation[0].sayAlt`, stuck 64 and offtopic 44).** "Pencil ab seedhi line jaisi dikhti hai" is true of any pencil in any position. The two positions of the pencil (start and end) form the line, not the pencil. Say so.

## New hunts
1. **Help wordings (R3, M16).** Replies the script itself invites, graded wrong by code:
   - **s2 c2** (key Yes): its simpler ends "dekho ki poora chakkar banta hai ya nahi", and "banta hai" and "haan, banta hai" are graded **incorrect**. Its hindi asks "Kya yeh hisaab sahi baitha, haan ya nahi?", and "sahi baitha" and "haan, sahi baitha" are graded **incorrect**.
   - **s2 rem0 then** (key haan): its hindi asks "kya isme koi ghumaav hua, haan ya nahi?", and "haan hua", "hua" and "haan, ghumaav hua" are graded **incorrect**. Its simpler offers "ghooma ya wahin khada raha", and "ghooma" is graded **incorrect**.
   - **s1 rem0 then** (key 60°): its reask asks "60° hi rehta hai ya badal jaata hai?", and "rehta hai" and "wahi rehta hai" are graded **incorrect**.
   - **s1 e3 simpler** ends "…ki tulna karke batao", a comparison the card does not ask (R3; stuck 26). End it on "right ya acute?".
   - None of these forms is open to a child with the wrong answer.
   - Together these are **B15**.
2. **Told answers.** s1 c2's told answer (drive `drv2`, row 18) is its why alone: "Right angle khulaav se pehchaana jaata hai…". It never says that Zoya's claim is wrong (C).
3. **Changed sentences in the walk:** each is said once and is true of its screen, apart from the items above.

## The author's rows for a cold reader to hear first
- **Steady 2:** 59 words. The hook is over a blank board, and the samkon gloss is heard once. Fine.
- **Steady 14-20:** fine. The asked right-angle step is confirmed, and the close says its why.
- **Steady 38-44:** fine. The step-2 result board writes "BOC 130°" only after the child said 130.
  - The board draws AOC, AOB and BOC as three separate angles, not one line with a ray, though the problem says "O beech mein". No sentence points at the figure (C).
  - A picture at the 310° step shows two testers, which give nothing toward an outside angle (C).
- **Steady 68-76:** B10.
- **Steady 80-84:** the teach-back is sound, and its board does not give the 240°. The wrap is B8. R1 holds.
- **Stuck 18-22:** the triangle then-card is sound, apart from B7. The frame picture (tester on the straight frame) gives nothing toward a turned 60° corner (C).
- **Stuck 58-66:** B14, and B15 for the blade card's hindi form.
- **Pictures of another case:** all 13 captions are true of what the template draws. Only s3 e3 (50/130) settles its card (B9). None of the reflex pairs or other crossings does.

## Steering 16: the walk's (M4 kind a), with one difference from c6-ch02-t02
- **What happens:**
  - Row 10 tells e1's key. Row 14 draws e1's tester view with `e1.viewCaption` (true there).
  - Row 15 is "ek aur picture dikhao".
  - Row 16 holds `s1:e2` (90°/130°, split with the tester view), says e1's caption again and poses e2's card without e2's point.
- **The difference:** in t02 the repeated caption happened to be true of e2's view. Here it is **untrue**: "40° wale ki doosri arm kone ke andar hai" is said over a board that draws no 40°, and whose 130° arm lies outside the tester.
- **Why no script cure:**
  - A caption true of both views must drop the arm detail that e1's caption gives, so the cure is not free (R4).
  - A `pictureBoard` on e1 broke four rows in t01 (M2).
- **For the walk order:** on a moved picture request, say the held unit's own caption, or none.
- **Also the walk's (R4):** stuck 26 "Ab tum batao" with the question unsaid; the sayAlt-as-help endings at stuck 64, offtopic 44 and steering 60; the own step's help from the worked simpler at stuck 38 and offtopic 18.

## Three things to fix first
1. **A1:** s2 e1's pointAlt must not tell c1's 6-o'clock 180°.
2. **B10:** give 300°'s type a step or a reason in the s3 worked example, and confirm on a walk that the close says its reason.
3. **B15:** accept the invited forms ("banta hai", "sahi baitha", "haan hua", "ghooma", "rehta hai"), and end s1 e3's simpler on the card's question.

Ready for a judged run: no
