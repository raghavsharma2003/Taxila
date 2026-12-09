# Third read: c4-maths-ch03-t01 (c4-ch03-t01), staged, round d41 S4

Diff heard: 10442614b against its parent (report 3e9ca250f). Walk: scratch `r3-c4-ch03-t01/` (matrix rc 0, check rc 1; gated:
steering 16 only, four predicates on one row, the walk's under M4; the 18 flagged rows are the second reader's, row for row).
Checker rc 0 in plain, `--standard`, `--d36`; `--all` rc 0. Drives in `r3-c4-ch03-t01/drv/` (s1, s2, s3, s3b).

## Findings

- **B1 (new; B2's cure for s3 is worse). s3's step `simpler` ends on a sub-task the step refuses** (drive s3-koinahi 52-54,
  s3-zero 52-54). After a miss the reask is spent, so the walk says the simpler with "Ab tum batao" and no question: "16 aam ko
  do-do karke jodiyon mein rakho, aur jo aam akela rahe use alag rakhte jao. Ab tum batao, main sun rahi hoon." The child does
  it and says "koi akela nahi bacha" (or "0"): true, not taken, and not heard. She gets only "Pehli tokri ke 16 aam odd hain
  ya even?" The old simpler ended on naming 16 from the lone ones. R3: the simpler should end on the doing the step asks
  (name 16 from what is left over), without repeating the reask. s1's and s2's new simplers end on what their steps take
  ("use alag rakh do" leads to the count 1; "jo ank bacha use dekho" leads to 7).
- C. Drive s1-5jodiyan 11-12: "5 jodiyan" now gets "Nahi, aisa nahi hai. 5 jodiyon mein 10 chudiyan lagi, aur 1 akeli bachi."
  The problem no longer asks for pairs, so this is a misread question, and the told step names her 5. Left as it is.
- C. stepMiss forms 1 and 2 differ by one word ("Nahi, yeh nahi hai." / "Nahi, aisa nahi hai.").
- C. At s1's step and own step, the heap has no second view (spec), and there is no worked `pictureBoard`, so a picture request
  still hears "Iski aur koi drawing mere paas nahi hai" (offtopic 26; drive s1-patanahi 16). This is unchanged from before. At
  the step, every drawing that pairs the bangles also draws its key 1.

## The new boards
- **s1 worked, `heap: 11`, title "11 chudiyan":** dots in rows of 4, 3 and 4. No pairs and no dot set apart. It is drawn from
  "Ek dibbe mein 11 chudiyan hain" and held through the asked step and the own step (steady 20, 22; held). Nothing said over it
  claims pairs on the screen, and it draws neither key (1, odd). The close is said over the `[2,2,2,2,2,1]` answer board
  (steady 24). The viewCaption "11 chudiyan ek dher mein" is true of the heap and is not reached.
- **e1 `pictureBoard`, `heap: 9`:** rows of 4, 3 and 2. It draws no lone child and does not lean to "nahi". The caption
  "saare bachche ek jhund mein hain; inhe do-do karke gino" is true of it (steering 14, held `e1#picture`), and counting it
  leads to the card's yes. It no longer says e2's "har khaana ek bachcha".

## The second reader's rows

| row | verdict | walk row |
|---|---|---|
| A1 | cured: the problem states the task; the step is the only question | steady 20; offtopic 22; drive s1-5jodiyan 10 |
| B1 | cured: the problem states the task; "odd" is now just wrong for 16 and gets the reask | steady 86; drive s3-odd 48-50 |
| B2 | s1 cured (offtopic 24; drive s1-patanahi 12); s2 cured (drive s2-patanahi 32); s3 cured by something worse (B1 above) | as listed |
| B3 | cured: "Nahi, aisa nahi hai." is said and the walk does not throw | drives s1-5jodiyan 12, s2-patanahi 34 |

## For the walk order
- steering 16 (M4); "Ab tum batao" with the question unsaid at offtopic 26 and drive s3-koinahi 52; ownStepWorkedHelp at
  steady 92 and steering 30; returnColdAfterVerdict at offtopic 8 and steering 36. All are unchanged.

Ready for a judged run: no (B1: s3's step `simpler`, `skills[2].workedExample.steps[0].simpler`)
