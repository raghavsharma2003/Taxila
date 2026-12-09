# Fourth read: c7-maths-ch02-t01 (c7-ch02-t01), round d41 S7

I heard the third pass, e3a3b8384 (8 fields). Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/r4-c7-ch02-t01/walk/`. Matrix rc 0. The only gated rows are steering 16 and 18 (M4).

Drives are in `.../r4-c7-ch02-t01/drv/` (s3e1-550, s3e1-550pn, s3e2-pic, s3own-4) and `.../drv2/` (new: s3e1-550-pic, a picture asked at the s3 remediation's check-in). The gated driven rows are the ones the third reader's drives already had, on fields this pass did not change.

Checks:
- Member copy: 0 in all seven modes.
- Real `--standard`: 0. `--all`: 0.

## A
None.

## B
None the script can cure. See the walk's row below.

## C
- **C1. The remediation sounds like an order to add first** (drv s3e1-550 36). Her line is "₹550". She hears "35 + 3 × 5 mein pehle jodo: …". Only the board says "galat". It must be heard as a supposition ("agar").
- **C2. The new `simpler` says "add"** (drv s3e1-550pn 42). Her line is "pata nahi". She hears "Kahani ke paise jodkar dekho…", and the card asked next is Kabir's, whose story ends "sab 10 guna". It must say to work out the story's money, not to add it.
- **C3. Packet, then block** (s3e1-550pn 38, 40). The two help turns are still one idea said twice. Those fields did not change.

## Third reader's rows

| row | verdict | walk |
|---|---|---|
| B1 | Cured. The board switches at "35 + 3 × 5" (char 60), and both titles carry it. 190 and 50 now hang on one expression. | drv s3e1-550 36; s3e1-550pn 36 |
| C (one idea three times) | Cured in part. The `simpler` is another way in (C2). Packet and block remain (C3). | s3e1-550pn 38–42 |
| C (₹10 twice) | Cured. ₹10 is said once, at "Board par", over `heap 16`. The "4" reason hears her mistake. | steady 74; drv s3own-4 40, 46 |
| C (c1 picture) | Cured. It is a new example, true of 50 hopping 12 back. | offtopic 26 |

## For the walk order
- **The remediation's `viewCaption` is said over the follow-up card's board** (drv2 s3e1-550-pic 38).
  - The child asks "picture dikhao" after "Ab tak samajh aaya?". The walk picks the remediation's caption (`viewCaptionOf`, the held unit).
  - The screen it holds from char 0 is Kabir's board ("25 + 6 × 10" | Kahani). So "Dono taraf 35 + 3 × 5 hai…" is false there.
  - The old caption was just as false there, so the new wording is not worse.
  - No script field cures it at no cost:
    - Removing the field fails the checker: `S skills[2].remediation[0].viewCaption` (scratch copy, `.../try/`).
    - No wording is true of both boards.
  - So this is the walk's (R4).
- Steering 16 and 18 (M4).
- Stuck 32 (ownStepWorkedHelp).
- Stuck 52 and 62, steering 54 (thenHelpOtherBoard).
- Stuck 38, steering 44 (returnColdAfterVerdict).
- The teach-back picture throw.

## Questions for main
None.

**Ready for a judged run: yes**
