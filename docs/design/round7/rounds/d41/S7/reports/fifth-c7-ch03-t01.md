# Fifth read: c7-ch03-t01, round d41 S7

Heard: diff 9824c91ca, held against S9. The walk at `s7/r5-c7-ch03-t01/walk` gave matrix 0, check 0 and gated 0, with the same 18 pending rows. I drove 13 lessons (`.../dr`, 13 walked, gated 0). They cover every changed caption and the 0.62 picture after a right answer, a miss and "pata nahi". They also cover the 0.07 card with and without a miss, the gullak card after "44", after "0" and after "samajh nahi aaya", and the rassi Hindi form.

Checker: as a member, each of the seven modes gives 1 line, the s2 c1 picture (listed under M8). Without the pictures list it is 0, except that same row in `--d32`. The real `--standard` is 0 and `--all` is 0. On a scratch copy, removing the gullak `simpler` fails ("a simpler { hi, en }"), so the field has to stay.

## A
None.

## B
- **B1. The gullak help repeats the coins and leans toward the trap** (gullak-44 26, gullak-nahi 26). At 24 she hears "pehli jagah das-das paise ke sikke ginti hai, doosri jagah ek-ek paise ke". At 26 she hears "Socho gullak mein bade sikke tenths ke hain aur chhote sikke hundredths ke; kharch hue sikke hatao, aur jo bache unhe paise mein bolo."
  - The 26 line is the same coins handle straight after 24, with the values left out. It is not another way in.
  - ₹0.4 is 4 big coins and no small ones, so the 4 small coins that were spent cannot be taken away unless she breaks a big coin into 10 small ones, and the line never says to. A child who takes 4 coins away from 4 gets the card's named wrong answer, "0 paise".
  - The line converts to paise only after the take-away, the opposite order of the help at 22.
  - What it must do: give one handle that is not coins counted by place, needs no exchange, and ends in paise. S9's count up from 4 paise to 40 paise is one such handle.

## C
- C1. "Ek aur misaal: yahan ek doosra tenth hai" says "another" twice (c6-pic 20).

## Heard and true
- 0.62 picture (c6-pic 20; c6-miss-pic 22): it shows a tenth split into hundredths, which the board does not show. It does not give 8, and the caption is true of the strip.
- 0.07 card (c9-pic 28): she hears the no-picture line, the hint and the question. No `PICTURE_NONE` entry was added.
- "Ek aur misaal" captions: c1-pic 6, st0-pic 8, stuck 53.
- "lambi" (rem1-hindi 6–8) now matches the why.
- No key changed.

## Fourth reader's rows
| Row | Verdict | Walk row |
|---|---|---|
| B1 (0.07 picture) | cured: listed under M8, picture removed | c9-pic 28 |
| B2 (gullak help) | not cured, and worse (my B1): it ends in paise, but repeats the coins and leans toward "0 paise" | gullak-44 26 |
| B3 (0.62 picture) | cured | c6-pic 20 |
| C1 | cured | st0-pic 8 |
| C3 | half cured (rassi); toffee form left | rem1-hindi 6 |
| C2, C4 | left (S9: nothing else changes) | — |

## M8 list
- s2 c1 (0.07): any drawing of 0.7 beside 0.07, or of another pair by the same method, shows one fitting into the other 10 times, which is the key.

## For the walk order
- Unchanged: pointNoFit 7, thenHelpOtherBoard 8, returnColdAfterVerdict 2, ownStepWorkedHelp 1.
- After a miss, a picture turn ends on "Ab tum batao, main sun rahi hoon" (c6-miss-pic 22).

**Ready for a judged run: no.** Only B1 (the gullak `simpler`, `skills[1].explain[2].simpler`) stands in the way.
