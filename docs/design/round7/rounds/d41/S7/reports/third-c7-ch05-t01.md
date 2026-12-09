# Third read, d41 S7: c7-ch05-t01 (fixer2 13d3832f2, 51999bb44)

- **Walk** (`/tmp/claude-0/s/312180774066/scratchpad/s7/r3-c7-ch05-t01/walk/`): matrix rc 0, check rc 0, gated 0, 16 pending as before. Rows are `director[]` indices.
- **Drives:**
  - `drv/`: 25 drives, with a picture request at every card and asked step.
  - `drv2/`: 29 drives. They cover remediation cards with a picture or Hindi request, the Hindi forms, and wrong answers or "pata nahi" at the own and asked steps.
- **Checker:**
  - All seven member modes give one line: s1 c3's picture. I agree it is M8's case: two equal angles on a straight line draw the right-angle mark, which is the key.
  - The real `--standard` passes, and `--all` exits 0.
- **Captions:** 23 of the 25 are true, new and leave the card open. A1 and B1 are not.

## A
- **A1. steady 16, offtopic 14, drv2 step-s1-pn 8.** Her line is "150 degrees", or "pata nahi" before the told step.
  - What is wrong:
    - "Haan, 150°: patri ke 180° mein se bade angle ka extra 30° hat gaya" is said over the new resultBoard. That board is a crossing with 30°, 150° and a 180° arc.
    - It draws the railway crossing's pair as 30°/150°, which is false: the pair is 75°/105°.
    - It also puts 150° where the next board writes "bada", one sentence before "bada angle kitna hai?".
  - What it must do: draw 180° − 30° = 150° without making 30° and 150° the crossing's angles. Step 2's compare board shows this can be done honestly, so it is not M8's case.

## B
- **B1. drv c14, s3 e2 (the 360° card).** Her line is "picture dikhao".
  - What is wrong:
    - Asha says "Yahan do aadhe chakkar hain: ek upar ke do angle ka, ek neeche ke do angle ka", then "…milkar kitne degree hain?".
    - Two half turns is the key in other words.
    - "Upar ke do" clashes with the lesson's "upar wala", which is the 145° angle alone.
  - What it must do: give her something to add, and leave the full turn to her.
- **B2. stuck 62 → 64 (B5's cure).** Her line is "40°" twice.
  - What is wrong: the new sayAlt leads to 180° − 40°, but it is row 62's idea again: the angle sharing an arm completes the line with 40°.
  - What it must do: give another way in that still ends on 180° − 40°.

## C
- **drv c04, c07, c10:** "Yahan N° ka angle aur seedhi line ka aadha chakkar alag-alag bane hain" is the frame on 14 cards, so a child who asks often hears it each time.
- **drv2 rem-s3c3-hi, hi-c18:** the Hindi forms say "khula hissa" in the same turn as the simpler's "angle".
- **hi-c18:** "seedha khada khula hissa" is not how anyone names the top angle.
- **steering 28:** "wapas apne sawaal par" comes before a point that asks nothing.
- **steady 56:** "BOD nikaalna hai" is said over the "?" on COB.
- **offtopic 18:** the own-step worked simpler is now true, but it is only the problem's givens again (the walk's ownStepWorkedHelp).

## Second reader's rows

| Row | Verdict | Walk |
|---|---|---|
| B1 | Cured (see C, offtopic 18) | offtopic 18 |
| B2 | Cured | steady 56–60 |
| B3 | Cured: s1 says 180° and 30°; s2 says 58° | drv2 hi-s0, hi-s1 |
| B4 | Cured: two different ideas | steering 16–18 |
| B5 | Not cured: now a repeat (B2) | stuck 62–64 |
| B6 | Cured: opens on turning the X | stuck 60, offtopic 52 |
| B7 | Cured before cards (see C, steering 28) | stuck 52 |
| B8 | Cured | offtopic 38 |
| First reader's B3 field | Cured | — |
| C rows | Cured | steady 16, 44; offtopic 32 |

**Also checked:**
- The redrawn s2 crossing against the template: AOC 58° at 1, COB 122° at 2, BOD 58° at 3, and the arc over AB.
- The told own steps (drv2 own-s2-pn 32).

**Ready for a judged run: no.** A1, B1 and B2 stand in the way.
