# Second read: c7-ch03-t01 (staged, class 7), round d41 S7

I heard the fixer's diff (2570fab98~1..b3764d24e) in my own walk and in 20 driven lessons. Walk: `s7/rr-c7-ch03-t01/walk` (matrix 0, check 0, every gated predicate 0, 18 pending). Drives: `s7/rr-c7-ch03-t01/dr`, `dr2`.

Checker: as a member, plain, `--standard` and `--d36` all give 0. On the real `check.mjs`, `--standard` gives 0. Plain and `--d36` fail only on the 9 `quick` lines that membership removes. `--all` gives 0. The wrap forms meet R1 (checked with `ackFits`).

## A
- **A1. The s3 own step's picture caption is false of its screen.** Drive s3y-pic, rows 45→46, child "picture dikhao". She hears "Yahan 7 cm aur 1 m naap ke hisaab se do pattiyon mein bane hain…". The held board is the `pictureBoard`, a plain `compare@1` table ("7 cm | 7 cm", "1 m | 100 cm"). It has no `scale: true`, so no strips are drawn. The picture must draw what the caption says (the to-scale view is `scale: true`, the view altCall gives), or the caption must name the table.
- **A2. The s1 asked step refuses a right value.** Drive st1-wrong, rows 7→8. The step asks "3 cm ke aage ke 4 chhote hisse centimetre ka kaunsa fraction hain?" She says "0.4", the form the point before it taught ("har ek 0.1 cm"). She hears "Nahi, yeh nahi hai." 0.4 cm is 4/10 cm. The step must take 0.4 cm as right, and its confirm must tie 0.4 to 4/10.

## B
- **B1. The s1 own step's picture leans to 1.4** (steady 18; drive s1y-pic, rows 10→11, "1.4 cm"). The picture draws one whole cm and 4/10. The rubber has three whole cm. The picture must draw the problem's own 3 cm, or must not show a count of wholes that differs from it.
- **B2. Gullak help.** Drive gullak-44, rows 24 and 26, "44 paise" three times. After the card's own `simpler`, she hears the point's `pointAlt` and then its `simpler`: "Pehli jagah ka 2 das-das paise ke do jhund…" and then "Pehli jagah ka 2 matlab… 20 paise". That is the same idea twice running, both times about the 2s of ₹0.2, while her card has 4s. Since the numbers changed, one of these two must be another way in.
- **B3. s3 rem[1] `sayAlt`** (steady 88; drive pen 54). The child said "dono barabar" for ₹3.5 and ₹3.05, and hears "aakhir ka 0 kuch nahi badalta". She already believes the 0 changes nothing. The help must set where the 0 sits against her two prices (3.50 against 3.05).
- **B4. s2 rem[1] `sayAlt` ends on rows** (steering 60, stuck 64). It says "Point ke baad pehla ank batata hai kitni poori rows rangni hain". Read on its own, that gives "0". The card asks for khaane (R3). It must end on what the card asks.
- **B5. s3 asked step, steady 77→78.** She says "7/100 m" and hears "Haan, 0.07 m, kyunki…", with nothing tying the two forms. The confirm must tie them (one word: "yaani").

## C
- C1. Steady 40→42: "4 tenths aur 7 hundredths" is said three times in two turns: the told step, the close and the answer.
- C2. Steering 8: the Hindi request is answered with "numerator… denominator". Offtopic 70 still says "Upar wale number" (s2 c2 `simpler`), so the reader's C2 is only half done.
- C3. Steering 24: two "later" lines are stacked ("Cricket ki baat bhi hogi…" and then "Is tarah ka hisaab phir aayega"), and "saath mein dekhte hain" is followed by a question she answers alone.
- C4. Steady 42: "47/100 = 0.47" is said over 4/10 shaded. This is the template's limit.
- C5. Steady 80: "kyunki 7 cm das se kam hai, isliye…" uses two connectives, and "das" has no unit.
- C6. Drive gullak-0, row 26: the 0.06 card's why says "koi poori row nahi" to a child who has not yet met rows. Likewise, the s1 coin `sayAlt` (steady 8) ends in rupees.
- C7. The s1 `then` answerViewCaption names "laal ki 0.2 m", which is not drawn (not reached). The gullak card accepts a bare "0.36" as an answer to "kitne paise".

Solved again: 36 paise, 82 cm, 4/10 cm, 4 rows, 0.07 m, 2.07 m, kitaab, 6 khaane. All are right. The named wrong answers "0 paise" (stuck 59), "3 hundredths" (offtopic 75), "2.7 m" (drive s3y-27) and "dono barabar" each reach a turn that hears her mistake.

## First reader's rows
| Row | Verdict | Walk row |
|---|---|---|
| A1 | cured | stuck 60, steering 56, offtopic 76 |
| B1 | cured within S5 | steady 38 |
| B2 | cured for its captions; a new caption is false (A1) | steering 14, drives e1-pic, s2e1-pic, tb-pic |
| B3 | boards cured; the picture is cured by something worse (B1) | steady 14–20 |
| B4 | cured; the help ladder is new (B2) | steady 34–38 |
| B5 | cured | steady 68 |
| B6 | cured | steady 94–98 |
| B7 | cured | offtopic 74 |
| B8 | cured at s1; at s3 cured by something worse (B3) | steering 10–18, steady 88 |
| B9 | cured | stuck 26 |
| B10 | cured | steady 26 |
| B11 | cured | stuck 50 |
| B12 | not cured (B4) | steering 60 |
| B13 | cured | steady 80 |

## For the walk order
The pending rows are pointNoFit 7, thenHelpOtherBoard 8, returnColdAfterVerdict 2 and ownStepWorkedHelp 1 (offtopic 18). The no-picture line at the asked steps (drive st3-pic 44) is also the walk's.

**Ready for a judged run: no.** A1, A2 and B1 to B5 stand in the way.
