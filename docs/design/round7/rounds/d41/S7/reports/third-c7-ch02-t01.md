# Third read: c7-maths-ch02-t01 (c7-ch02-t01), round d41 S7

Fixer2 diff: 861c3309e~1..c6ed8e3bf. Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/r3-c7-ch02-t01/walk/`. Matrix rc 0. The only gated rows are steering 16 and 18 (M4). Drives: `.../r3-c7-ch02-t01/drive/out` (d), `out2` (d2, with "₹550" at s3 e1), `out3` (d3), `outref`. Rows are `director[]` indices.

Checks:
- Member copy, seven modes: 0 each.
- Real `--standard`: 0. `--all`: 0.
- Changed cards solved again; all keys hold (330, 40, Sonu, nahi, 4 × 15 + 3 × 10).

## A
None.

## B
- **B1. The s3 remediation never says the expression it reads two ways.** d2 s3e1-550, row 36; s3e2-pic, row 42. Her line is "₹550".
  - She hears: "Nahi, yeh jawab nahi hai. Ek doosri tarah se samajhte hain. Pehle 35 + 3 = 38 jodo, phir 38 × 5 = 190 banta hai; par ₹35 aur ₹5 ke 3 sikke…"
  - "35 + 3 × 5" is not spoken, and the board titles are only "Pehle jod: galat" and "Pehle guna: sahi". So "35 + 3" comes from nowhere. Nothing tells her that 190 and 50 are two readings of one line, the way her 550 is a reading of 50 + 5 × 10.
  - It must say or draw 35 + 3 × 5 once, before the two roads.

## C
- **d2 s3e1-550pn, rows 38 → 40 → 42.** Her line is "pata nahi" three times. She hears "packet", then "block", then the new `simpler`, "Guna wala block… ek saath aata hai": one idea three times.
- **d s3own-4, row 46.** The reason for "4" ends "har note ₹10 ka hai", and the re-ask goes straight on to "board par ₹10 ka har note". Also, "board par ₹10 ka har note" sits awkwardly in the middle of the sentence (steady 74).
- **c1's `pictureBoard` (offtopic 26)** is now e2's own picture again (30, −7). A child who asks for a picture at both cards sees the same drawing.

## Second reader's rows

| row | verdict | walk |
|---|---|---|
| A1 | Cured: 190 is reached step by step and the coins are told. The cut lost the expression (B1). | d2 s3e1-550 36 |
| B1 | Cured. Left is "zyada piya", which agrees with the toffee card (37) and with Rani (19). | stuck 58, 62; steering 50, 54 |
| B2 | Cured. The own step's prompt says ₹170. | steady 20; d s1own-pic 16 |
| B3 | Cured. A note is said to be worth ₹10, and "4" has a reason (see C). | steady 74; d s3own-4 46 |
| B4 | Cured. "300 − 4 × 45" now gets help and then the told answer. | d3 tb-expr 48–50 |
| B5 | Cured: short and grammatical, and the prices are kept. | stuck 10; steering 8 |
| C rows | Cured, except "poora jawab" (the fixer's reason holds). | d s1e2-wrong-pic 8; steady 20, 26; d2 s3e1-550 44 |

**The tb-pic throw:**
- I checked the fixer's claim and it holds. My `dref.json` drive on c6-maths-ch07-t03 (`seek` wrap, closing "picture dikhao") throws at propose.js:746, "B1: help (end:teachback, picture) said over compare@1 … not the board up".
- Both scripts carry a teach-back `pictureBoard`, so the throw belongs to the walk.

## For the walk order
- Steering 16 and 18: M4.
- Stuck 32: ownStepWorkedHelp.
- Stuck 52 and 62, steering 54: thenHelpOtherBoard.
- Stuck 38, steering 44: returnColdAfterVerdict.
- The teach-back's second picture request throws (d3 tb-pic; c6-maths-ch07-t03).

## Questions for main
None.

**Ready for a judged run: no.** B1 stands in the way.
