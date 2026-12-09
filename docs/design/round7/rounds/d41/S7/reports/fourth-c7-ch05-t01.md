# Fourth read, d41 S7: c7-ch05-t01 (fixer3 b8f09d6d0, 179872a7b)

- **Walk** (`/tmp/claude-0/s/312180774066/scratchpad/s7/r4-c7-ch05-t01/walk/`): rc 0 and 0, gated 0, 16 pending as before.
- **Drives:** the third reader's `drv/` (25 picture requests) and `drv2/` (29 Hindi, remediation and step drives), walked again. Every changed line is reached.
- **Checker:**
  - All seven member modes give one line, s1 c3's picture (M8, for main).
  - The real `--standard` passes and `--all` exits 0.

## A
None.

## B
None.

## C
- **drv pic-c14 40.** "…is X par aisi do jodiyan hain" is said over `angle@1`, which draws no X. One word: "us".
- **steering 28, steady 40, offtopic 44.**
  - The walk says "achha kiya jo bataya."; the rewritten afterAside[0] then opens "Achha, ab wapas…". That is "achha" twice.
  - Dropping "Achha," costs nothing (R4's exception).
- **steady 56.** "AOC 58°" is said twice in the problem's turn. This was there before this pass.

## Third reader's rows

| Row | Verdict | Walk |
|---|---|---|
| A1 | **Cured.** "Haan, 150°…" is said over a compare board, "Seedhi patri 180°" beside "180° − 30° = 150°". There is no false crossing pair and nothing where "bada" is asked. The told step is true of the same board. | steady 16, offtopic 14, drv2 step-s1-pn 8 |
| B1 | **Cured.** 35° and 145° are drawn apart and "two such pairs" leaves her to add up the full turn. See C. | drv pic-c14 40 |
| B2 | **Cured.** Row 62 asks what completes the line with 40°. Row 64 names 180° and the take-away from a new handle, one step down, with no key. | stuck 62 → 64 |
| C: one picture frame | **Cured:** three frames now. | drv c04, c13, c16 |
| C: "khula hissa" | **Cured:** the 7 Hindi forms say "angle". | drv2 hi-c10/11/12/17/18, rem-s2e2-hi, rem-s3c3-hi |
| C: "seedha khada" | **Cured.** | drv2 hi-c18 50 |
| C: "apne sawaal par" | **Cured** (see C). | steering 28 |
| C: "BOD nikaalna hai" | **Cured:** COB first, and true of the board. | steady 56 |
| C: own-step simpler | **Stands:** it is the walk's (R4). | offtopic 18 |

**Also checked:**
- Each changed caption against `angle@1`. It draws the angle and the 180° line side by side; every caption is true of it, and none draws the key.
- No key, accept list or routing changed.
- The wrap forms did not change.

**Ready for a judged run: yes**
