# Third read, d41 S7: c7-ch05-t01 (fixer2 13d3832f2, 51999bb44)

- **Walk:** `/tmp/claude-0/s/312180774066/scratchpad/s7/r3-c7-ch05-t01/walk/`. Matrix rc 0, check rc 0, gated 0, 16 pending (as before). Rows are `director[]` indices.
- **Drives:** `.../r3-c7-ch05-t01/drv/` has 25 drives, a picture request at every card and every asked step. `.../drv2/` has 29: a picture or Hindi request at each remediation card, the Hindi forms, and wrong answers or "pata nahi" at the own and asked steps. Every new caption was heard.
- **Checker:** all seven member modes give exactly one line, the S for s1 c3's picture. I agree with listing it for main under M8: two equal angles on a straight line draw the right-angle mark, which is the key. Without the pictures list the script is clean. The real `--standard` passes, `--all` exits 0, and `check.mjs` is untouched.
- **Captions:** 23 of the 25 are true of what is drawn, show something the card's X did not, and leave the card to her. Two are not (A1, B1).

## A
- **A1. steady 16, offtopic 14, drv2 step-s1-pn 8 (told).** Her line is "150 degrees" or "pata nahi".
  - The new resultBoard of s1 step 1 is up while "Haan, 150°: patri ke 180° mein se bade angle ka extra 30° hat gaya" is said. It is a `lines@1` crossing with angles 30° and 150° and a 180° arc.
  - That draws the railway crossing's linear pair as 30° and 150°. This is false of the problem, whose pair is 75° and 105°. The extra 30° is not an angle of the crossing.
  - The board also puts 150° where the next board writes "bada", one sentence before "bada angle kitna hai?". So it leans to "150".
  - What it must do: draw 180° − 30° = 150° without making 30° and 150° the crossing's two angles. Step 2's compare board shows that an honest drawing exists, so this is not M8's case.

## B
- **B1. drv c14, s3 e2 (the 360° card).** Her line is "picture dikhao".
  - The caption is "Yahan do aadhe chakkar hain: ek upar ke do angle ka, ek neeche ke do angle ka." It is said over two half turns, then "…milkar kitne degree hain?".
  - Two half turns is the key in other words, so the picture settles the card. Two 180° arcs make the full turn.
  - "Upar ke do angle" also clashes with the lesson's "upar wala", which is the 145° angle alone.
  - What it must do: give her something to add, such as the card's own angles apart, and leave the full turn to her.
- **B2. stuck 62 → 64 (B5's cure).** Her line is "40°" twice.
  - The new sayAlt now leads to 180° − 40°. But it is the same idea as row 62's simpler, which is said just before it: the angle that shares an arm completes the straight line with 40°. A reworded rule is not help.
  - What it must do: give her another way in, something to do or look at, that still ends on 180° − 40°.

## C
- **Captions:** "Yahan N° ka angle aur seedhi line ka aadha chakkar alag-alag bane hain" is the frame on 14 cards. A child who asks at three cards hears it three times (drv c04, c07, c10).
- **Hindi forms:** "khula hissa" is said in the same turn as the simpler's "angle". In drv2 rem-s3c3-hi, "Neeche wala angle…" is followed by "Seedhe haath wala khula hissa…". In hi-c18, "seedha khada khula hissa" is not how a teacher names the top angle.
- **steering 28:** afterAside[0] says "wapas apne sawaal par" before a point that asks nothing ("Yeh hissa saaf hua?").
- **steady 56:** "Uske aar-paar wala angle BOD nikaalna hai" is said over the "?" on COB. That is true of the step but not of the sentence.
- **offtopic 18, drv2 step-s1-pn 12:** the own-step worked simpler is now true at both steps. It is the problem's two givens again (the walk's ownStepWorkedHelp).

## Second reader's rows

| Row | Verdict | Walk |
|---|---|---|
| B1 | Cured (see C, offtopic 18) | offtopic 18 |
| B2 | Cured | steady 56–60 |
| B3 | Cured. s1 says 180° and 30°; s2 says 58°, with 180° in its simpler | drv2 hi-s0, hi-s1 |
| B4 | Cured: no "itna hi", and two different ideas | steering 16–18 |
| B5 | Not cured: now a repeat (B2) | stuck 62–64 |
| B6 | Cured: opens on turning the X | stuck 60, offtopic 52 |
| B7 | Cured before cards (see C, steering 28) | stuck 52, offtopic 44 |
| B8 | Cured | offtopic 38 |
| First reader's B3 field | Cured ("Ek bhuja share karne wala") | — |
| C rows | Cured: steady 16, steady 44, offtopic 32 | — |

**Checked as true:**
- The redrawn s2 crossing (ends B, A, D, C) against the template. At 1 is AOC 58°, at 2 is COB 122°, at 3 is BOD 58°, and the arc is over AB.
- The told own-step answer over 122°/58° (drv2 own-s2-pn 32).
- s1's yourStep picture (steady 18).
- The new Hindi forms, all heard in drv2.

**Ready for a judged run: no.** A1 (the 30°/150° resultBoard), B1 (the 360° picture) and B2 (stuck 64) stand in the way.
