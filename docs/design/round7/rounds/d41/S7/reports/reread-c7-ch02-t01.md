# Second read: c7-maths-ch02-t01 (c7-ch02-t01), round d41 S7

Fixer's diff 26804597d. Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/rr-c7-ch02-t01/walk/` (matrix 0; gated only
steering 16 and 18, M4). Drives: `.../rr-c7-ch02-t01/drive/out*/`. Member copy: seven modes 0; real `--standard` 0;
`--all` 0. Changed cards solved again: all hold (teach-back: 120 against 116, Sonu). `ackFits`: R1 holds. Steady 22,
stuck 34 and steering 28 do hear the s1 own step's answer board.

## A
- **A1. s3 remediation: "35 + 3 → 190".** Drive s3e1-550, row 36 (child "₹550"): "35 + 3 × 5 mein pehle 35 aur 3 jodo,
  toh 190 aata hai: itne paise the hi nahi." It skips the × 5, and the board shows "190, galat" with nothing that makes
  190. "Itne paise" points at a story this say no longer tells. The same turn is heard at s3e2-pic 42. It must show how
  adding first reaches 190, true as heard.

## B
- **B1. The bottle board's sides are reversed.** Stuck 58 / steering 50 (child "pehli baar"): left "kam piya" is opposite
  the missed toffee card (left = 37 taken). It is also opposite the Rani card asked in the same turn (left, spent 19).
  The help is said over it at stuck 62 and steering 54, then "Rani". The swap cured c2's side and broke two. Its sides
  must agree with the cards it is said beside, or name no side.
- **B2. R10, s1 own step.** The prompt lost ₹170. Stuck 32: "…₹500 mein se kitna bill gaya. Toh ₹500 ke note mein se
  Raju ko kitne rupaye wapas milenge?" Drive s1own-pic 16 is the same. Every asking must carry the bill, without step 3
  saying ₹170 just before it.
- **B3. s3 own step dots.** Steady 74: "₹160 ko 4 cousins mein…" over 16 unlabelled marks. Only the unheard
  `viewCaption` says ₹10 a mark. The answer board writes "4 × 4 = 16". Drive s3own-4, 45–48: a child who says "4" is
  told 40 over groups of 4. A heard sentence or the board must say what a mark is worth.
- **B4. The teach-back accepts "300 − 4 × 45".** Drive tb-expr 48: "Haan, bilkul theek." But the reply never says who
  has more (R3).
- **B5. s1 e1 `hindi`.** Stuck 10, steering 8: "₹15 ka ek samosa ke hisaab se 4 samose aur ₹10 ki ek chai ke hisaab se
  3 chai liye; …" It is 33 words with wrong case, and the child asked for easier words. It must keep the prices and be
  short and grammatical.

## C
- Drive s1e2-wrong-pic 8: the picture repeats the remediation's example from one turn before.
- Steady 20: "toh bracket ka bill ₹170. Toh…"
- Steady 22: "poora jawab" leaves out the expression the problem asked for.
- Steady 26: `s1.c1.why` "14 ghatta 90 se hai" (S3).
- Drive s3e1-550pn 44: "Bilkul sahi, kyunki nahi:" (the then-card's why).

## The first reader's rows
| row | verdict |
|---|---|
| B1 | cured (offtopic 26; s3e2-pic 38) |
| B2 | cured (steady 20, 22) |
| B3 | names cured (steady 32, 38, 46); bottle cured by something worse (B1) |
| B4 | cured (steady 6, 14); S3 met |
| B5 | cured (steering 10) |
| B6 | cured by something worse (A1) |
| B7 | s3 cured (steady 74); s1 cured by something worse (B2) |
| B8 | cured (steady 36) |
| B9 | cured (steady 2, offtopic 6); new hindi is B5 |
| B10 | cured (steady 20) |
| B11 | cured (steady 80, 82); accept is B4 |

## For the walk order
- Steering 16 and 18: M4.
- Stuck 32: ownStepWorkedHelp.
- Stuck 52 and 62, steering 54: thenHelpOtherBoard.
- Stuck 38, steering 44: returnColdAfterVerdict.
- A second "picture dikhao" at the teach-back crashes the drive: propose.js:746, "B1: help (end:teachback, picture) said
  over compare@1 … not the board up" (`.../drive/d3.json`, tb-pic).

## Questions for main
None.

**Ready for a judged run: no.** A1 and B1 to B5 stand in the way.
