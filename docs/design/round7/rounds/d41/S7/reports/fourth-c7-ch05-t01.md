# Fourth read, d41 S7: c7-ch05-t01 (fixer3 b8f09d6d0, 179872a7b)

- **Walk** (`/tmp/claude-0/s/312180774066/scratchpad/s7/r4-c7-ch05-t01/walk/`): matrix rc 0, check rc 0, every gated predicate 0, 16 pending (as at the third read). Rows are `director[]` indices.
- **Drives:** the third reader's two sets, walked again against the script as it is now.
  - `drv/`: 25 drives, a picture request at every card and asked step.
  - `drv2/`: 29 drives, the Hindi forms, the remediation pictures, and "pata nahi" or a wrong answer at the steps.
  - Every changed caption, Hindi form and help line is reached by at least one walk or drive.
- **Checker:**
  - All seven member modes give one error line: s1 c3's picture (M8, listed for main).
  - The no-pictures copy passes six modes; `--d32` gives the same one line.
  - The real `--standard` passes, `--all` exits 0, and `check.mjs` is untouched.

## A
None.

## B
None.

## C
- **drv pic-c14 40, the 360° picture.** Her line is "picture dikhao". "…is X par aisi do jodiyan hain" is said over `angle@1`, which shows two angles drawn apart and no X. It needs one word: "us".
- **steering 28, steady 40, offtopic 44.** Her line is the cricket aside. The walk says "Theek hai, achha kiya jo bataya." and then the rewritten afterAside[0] says "Achha, ab wapas padhai par chalte hain." That is "achha" twice in a row. The fixer rewrote this field, so dropping its opening "Achha," costs nothing (R4's exception).
- **steady 56, offtopic 60.** "AOC 58°" is said twice in the turn that now carries "Pehle COB, phir uske bagal wala BOD nikaalenge.": once in the problem and once in the asked step. This was already there before this pass.

## Third reader's rows

| Row | Verdict | Walk |
|---|---|---|
| A1 | **Cured.** "Haan, 150°: patri ke 180° mein se bade angle ka extra 30° hat gaya" is now said over a compare board: "Seedhi patri 180°" beside "180° − 30° = 150°". It draws no crossing and no false 30°/150° pair, and it shows nothing where "bada" is asked next. The told-step wording "Bade angle ka extra 30° alag karte hain: 180° − 30° = 150°" is true of the same board. | steady 16, offtopic 14, drv2 step-s1-pn 8, drv pic-s0 10 |
| B1 | **Cured.** The picture shows 35° and 145° drawn apart. The caption says the X has two such pairs, so she adds, and the full turn is left to her. "Upar ke do" is gone. See C, "is X". | drv pic-c14 40 |
| B2 | **Cured.** Row 62 asks how much completes the line with 40°. Row 64 is a step further: it names 180° and says to take the given angle out of it. That is a new handle (stand on one line, look at one side), not row 62's rule reworded, and it does not give the key. | stuck 62 → 64 |
| C: one picture frame on 14 cards | **Cured.** There are now three frames. | drv c04, c07, c13, c16, c17 |
| C: "khula hissa" beside "angle" | **Cured.** All 7 Hindi forms say "angle", with no repeat of the simpler before them. | drv2 hi-c10, c11, c12, c17, c18, rem-s2e2-hi, rem-s3c3-hi |
| C: "seedha khada khula hissa" | **Cured.** It is now "sabse upar wala angle". | drv2 hi-c18 50 |
| C: "wapas apne sawaal par" before a point | **Cured.** It is now "wapas padhai par". See C, the double "Achha". | steering 28 |
| C: "BOD nikaalna hai" over the "?" on COB | **Cured.** The new line names COB first, and it is true of the board (BOD is beside COB). | steady 56, offtopic 60 |
| C: own-step worked simpler | **Stands.** It is the walk's (ownStepWorkedHelp, R4) and is listed. | offtopic 18 |

**Also checked:**
- Each changed caption against `angle@1`'s drawing: the angle and the 180° line side by side, each labelled. Every caption is true of it ("ek taraf / doosri taraf", "akela / uske paas"), none draws a key, and each is followed by her card's re-ask.
- No key, accept list or routing changed.
- The wrap forms did not change, so they were not heard again.

**Ready for a judged run: yes**
