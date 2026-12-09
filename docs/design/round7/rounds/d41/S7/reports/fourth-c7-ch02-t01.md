# Fourth read: c7-maths-ch02-t01 (c7-ch02-t01), round d41 S7

I heard the third pass, e3a3b8384 (8 fields). Scratch: `/tmp/claude-0/s/312180774066/scratchpad/s7/r4-c7-ch02-t01/`.
- Walk: matrix rc 0; the only gated rows are steering 16 and 18 (M4).
- Drives: `drv/` (the third reader's s3 drives, re-run) and `drv2/` (new: a picture asked at the s3 remediation's check-in). Their gated rows are the third reader's, on fields this pass did not change.
- Checks: member copy 0 in all seven modes; real `--standard` 0; `--all` 0.

## A
None.

## B
None the script can cure (see the walk's row below).

## C
- **C1** (drv s3e1-550 36; her line is "₹550"). She hears "35 + 3 × 5 mein pehle jodo:". It sounds like an order to add, and only the board says "galat". It must be heard as a supposition ("agar").
- **C2** (s3e1-550pn 42; her line is "pata nahi"). The new `simpler` says "Kahani ke paise jodkar dekho". Kabir's story, asked next, ends "sab 10 guna". It must say to work the money out, not to add it.
- **C3** (s3e1-550pn 38, 40). Packet, then block: one idea twice. These fields did not change.

## Third reader's rows

| row | verdict | walk |
|---|---|---|
| B1 | Cured. "35 + 3 × 5" is said where the board switches (char 60), and both titles carry it. | drv s3e1-550 36 |
| C (three times) | In part. The `simpler` is new (C2); C3 is left. | s3e1-550pn 38–42 |
| C (₹10 twice) | Cured. ₹10 is said once, over `heap 16`, and "4" hears her mistake. | steady 74; s3own-4 40, 46 |
| C (c1 picture) | Cured. It is a new example, and true. | offtopic 26 |

## For the walk order
- **drv2 s3e1-550-pic 38.** She asks "picture dikhao" after the remediation. `viewCaptionOf` takes the remediation's caption, but the screen held from char 0 is Kabir's board ("25 + 6 × 10" | Kahani), so "Dono taraf 35 + 3 × 5 hai…" is false there.
  - The old caption was equally false there.
  - Removing the field fails the checker (`S skills[2].remediation[0].viewCaption`, scratch `try/`).
  - No wording is true of both boards, so it is the walk's (R4).
- Steering 16 and 18 (M4).
- Stuck 32 (ownStepWorkedHelp).
- Stuck 52 and 62, steering 54 (thenHelpOtherBoard).
- Stuck 38, steering 44 (returnColdAfterVerdict).
- The teach-back picture throw.

## Questions for main
None.

**Ready for a judged run: yes**
