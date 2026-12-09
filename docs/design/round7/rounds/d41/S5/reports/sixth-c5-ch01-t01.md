# Sixth read: c5-maths-ch01-t01 (c5-ch01-t01), round d41, session S5

Heard: 57c7d7fb..43adff24 (fixer report a7b101e8), checked at branch head 9eaaf86f. The script is unchanged since 43adff24.

**Walk:** rc 0/0, gated 0, 11 pending: pointNoFit 7, thenHelpOtherBoard 2, ownStepWorkedHelp 1, returnColdAfterVerdict 1. These are the same kinds as last time.

None of the four children reaches the changed Hindi forms. I drove "Hindi mein bolo" at every card and step, then the right answer and each named wrong answer. I also drove the s3 follow-up card through "pehle mein".

**Modes:**
- Plain and `--d36`: only the 8 quick-question lines (S5-4).
- `--standard`, `--d33`, `--d34`: 0.
- `--d32`: 19, which is the PICTURE_NONE list (s1.c2 has left it).
- `--d35`: 3. Two are at s1's own step (M10). The third, "s3 steps[1].told states 2", is new. It comes from SK's checker merge (88239d42), not from this pass. The 2 is on the held board, as the lakh digit of 2,48,600 and 2,84,060, so this is not a fault as heard.
- `--all`: 0.

## A
None.

## B
None.

## C
- **s2.c3 hint** (offtopic 66): "8 ka naam wahi hai jo doosre comma ke baad shuru hota hai." In s1, "comma ke baad" means right of the comma ("comma ke baad 040"). Here "baad" means further left, counting from the right. The repair's own words, "doosre comma ke left", would not be ambiguous.
- **s3.c1 and s3.c2 Hindi forms:** each form offers a wrong option, "pehle shehar ki" and "pehle gaane ki". When a child repeats it, it goes to the model. "pehle ki" grades as the misconception or incorrect. The fixer wrote that none of these is offered any more, which is not so.
- **s3.c3 Hindi form:** it says "gaadi" while the card says "truck", and it drops "km". The answer "Y ki doori" goes to the model.
- **s1 own step:** the Hindi form "…ankon mein kaise dikhaoge?" is one word away from the reask "…kaise likhoge?". On two driven paths ("phir se bolo" or "samajh nahi aaya", then "Hindi mein bolo") they are said one turn apart.

## Probes (`classifyFast`)
- **Correct:** "sattar hazaar assi", "70,080", "saath hazaar chaalees", "60,040", "1,07,040", "107040", "2,05,400", "lakh", "lakh ka", "doosre ki", "doosre shehar ki", "doosre gaane ki", "Y", "Y ki", "Y wali", "pehle", "pehle wali".
- **Incorrect:** "150", "ek sau pachaas", "100", "sau", "3,08,000", "2", "do".
- **Misconception:** "seven thousand eighty", "six thousand forty", "1740", "25,400", "hazaar", "pehle ki" (at s3.c1), "barabar", "X ki", "doosre".
- No right form grades wrong, and no wrong form grades right.

## Fifth reader's rows
| Row | Verdict | Walk row |
|---|---|---|
| A1 s1.e2 and s1.c1 Hindi forms described a sum | Cured. Each now says one number split by a comma, true of its board; 150/100 grade incorrect | drives c01hi, c04hi, e2hi150, c1s1hi100 |
| B1 s2 step 0 board showed 609 | Cured. The body shows "ank 2 7 5 \| pehla comma"; the own step's card board shows 6 (lakh) and 2 7 5 (baaki). No board shows 609 | offtopic 50, steady 54 |
| B2 s2.c3 hint ended on a count | Cured. The hint now ends on a name, then re-asks hazaar or lakh (see C) | offtopic 66 |
| B3 offered words went to the model | Cured for the right options: the offered right words grade correct. The offered wrong words go to the model (see C) | drives c17hi, c18hi, r1hi, c1hiwrong |
| B4 s3.c3 Hindi form had no letters (R10) | Cured. Each distance is tied to its letter | drives c19hi, c3hiwrong |
| B5 s1 own step Hindi form was harder than the prompt | Cured (see C) | drives c03hi, ownhi1740 |
| B6 s1.c2 had no picture | Cured. The chart shows 3,08,000 and the caption names it as another number. 25,400 is still the misconception | offtopic 26 |

## For the walk order
Unchanged from the fifth read. The grader ignores commas (so "107,040" grades correct) and sends option words to the model. A picture turn ends on "Ab tum batao."

## For S5
M11 (12:02 UTC) came after this pass. It adds an answerBoard and a reworded `yourStep.why` at s1's own step. That is a new change, and the next read hears it. Until then, the two s1 lines under `--d35` stay listed as M10.

**Ready for a judged run: yes**
