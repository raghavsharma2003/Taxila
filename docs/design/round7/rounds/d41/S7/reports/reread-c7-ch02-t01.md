# Second read: c7-maths-ch02-t01 (c7-ch02-t01), round d41 S7

Fixer's diff 26804597d (report c317daece). Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/rr-c7-ch02-t01/walk/`
(matrix 0; gated rows only steering 16 and 18, M4). Drives: `.../rr-c7-ch02-t01/drive/out*/`. Member copy: all seven modes 0;
real `--standard` 0; `--all` 0. Every changed card solved again: keys, accepts and named wrong answers hold (teach-back:
120 against 116, Sonu). Goodbye forms: `ackFits` gives at least one form for each of the five replies; R1 holds.
The fixer's "no child walks the s1 own step's answer board" is out of date: steady 22, stuck 34, steering 28 hear it.

## A
- **A1. The s3 remediation says 35 + 3 makes 190.** Drive s3e1-550, row 36 (child "₹550"): "35 + 3 × 5 mein pehle 35 aur
  3 jodo, toh 190 aata hai: itne paise the hi nahi." It skips the × 5 (38 × 5), and the board shows "190, galat" with
  nothing that makes 190. "Itne paise the hi nahi" points at a story this say no longer tells. The same turn is heard at
  s3e2-pic 42 (child "B"). The say must show how adding first gets to 190 and be true as heard. Its "what goes wrong" way
  in is good.

## B
- **B1. The bottle board now faces the wrong way for the cards around it.** Stuck 58 / steering 50 (child "pehli baar"):
  the left bottle "kam piya" sits opposite the toffee card she missed (left = 37 taken). It also sits opposite the card
  asked in the same turn (Rani, left, spent 19). Stuck 62 and steering 54 say the help over it, then she answers "Rani".
  Swapping the sides cured c2's side of the reader's B3 and broke the other two. The board's sides must agree with the
  cards it is said beside, or name no side.
- **B2. R10 at the s1 own step.** The prompt lost ₹170. Stuck 32: "…jab pata ho ki ₹500 mein se kitna bill gaya. Toh
  ₹500 ke note mein se Raju ko kitne rupaye wapas milenge?" Drive s1own-pic 16 ("₹670") is the same. 170 is on the board
  only. Every turn that asks must carry the bill, and step 3 must not say ₹170 right before the prompt does.
- **B3. The s3 own step's dots.** Steady 74: "₹160 ko 4 cousins mein barabar baanta" over 16 unlabelled marks. Only the
  `viewCaption` says a mark is ₹10, and no walk or drive hears it. The answer board writes "4 × 4 = 16" beside "160 ÷ 4 =
  40". Drive s3own-4, 45–48: a child who says "4" is told 40 over four groups of 4, which shows her own 4. A heard
  sentence must say what a mark is worth, or the boards must draw what is said.
- **B4. The teach-back accepts an expression.** "300 − 4 × 45" is in `accept`. Drive tb-expr 48: "Haan, bilkul theek."
  But that reply does not say who has more (R3).
- **B5. The new s1 e1 `hindi` form.** Stuck 10, steering 8: "Ek dukaan par ₹15 ka ek samosa ke hisaab se 4 samose aur ₹10
  ki ek chai ke hisaab se 3 chai liye; …" It is 33 words, its case is wrong ("ka ek samosa ke"), and it goes to a child
  who asked for easier words. It must keep the prices and be short and grammatical.

## C
- The remediation's follow-up picture (drive s1e2-wrong-pic 8, "20 se 5 peeche") repeats the example the remediation
  said one turn before.
- Steady 20: "toh bracket ka bill ₹170. Toh ₹500 ke…" has two "toh" in a row, and "bracket ka bill" is an odd phrase.
- Steady 22: "poora jawab" leaves out the expression the problem asked for.
- `s1.c1.why` still says "14 ghatta 90 se hai" (steady 26) beside its whyShort's "90 mein se" (S3).
- The follow-up card's why opens "nahi:", which the walk says as "Bilkul sahi, kyunki nahi:" (drive s3e1-550pn 44).
- On the s1 own step, a `shape@1` rectangle with corner dots stands for a ₹500 note.

## The first reader's rows
| row | verdict (walk row) |
|---|---|
| B1 | cured: offtopic 26 shows 30 back 7, s3 e2's table has no "×" (s3e2-pic 38); the Papa picture is C above |
| B2 | cured: result boards drawn at steady 20; the close's reason is heard at steady 22 |
| B3 | names cured (steady 32, 38, 46); the bottle clause is cured by something worse (B1) |
| B4 | cured: steady 6, 14; S3's condition met |
| B5 | cured: steering 10 |
| B6 | cured by something worse (A1) |
| B7 | s3 cured (steady 74); s1 cured by something worse (B2) |
| B8 | cured: steady 36 |
| B9 | cured (steady 2, offtopic 6); the new hindi form is B5 |
| B10 | cured: steady 20 |
| B11 | cured (steady 80, 82); its accept list is B4 |

## For the walk order (R4, M4)
- Steering 16 and 18 (orderParts, partOnce, orderDisplaced): M4, known.
- Stuck 32: ownStepWorkedHelp.
- Stuck 52 and 62, steering 54: thenHelpOtherBoard.
- Stuck 38, steering 44: returnColdAfterVerdict.
- A second "picture dikhao" at the teach-back crashes the driven lesson: propose.js:746, "B1: help (end:teachback,
  picture) said over compare@1 … not the board up". Drive file `.../drive/d3.json`, tb-pic. A child's walk never reaches
  it.

## Questions for main
None.

**Ready for a judged run: no.** A1 and B1 to B5 stand in the way.
