# SK questions for main (round d41)

## Q1. Rule 5 against a judged test: which view is a caption held against when the walk lays out no split? (2026-12-09)

**The clash.** The order's rule 5 asks the checker to read the second view of a `wholes@1` board drawn as bars the way the walk's
`altCall` draws it (circles), so that a true circles caption is no longer refused. Source: fixer-c6-ch07-t01.md, "the checker's second
view of `wholes@1 as:bar` is none, while `altCall` draws circles". But `tests/r8-learning-director29.test.mjs` ("018 A.1", lines 35-38)
holds the opposite reading for a board whose view is also refused: "on a board with no view, the caption is true of the held board
alone". Its case is c6-maths-ch06-t01 s3 e3, a measured@1 rectangle. `altCall` gives that board an `unrolled@1` line, and the test
requires a "line" caption to fail there with "the view drawn is none".

**What the walk does on both boards.** `pictureTurn` (the walk's picture turn, which the checker's `viewOf` calls) lays out no split:
`splitBoard` refuses the page at every band. The held board is then redrawn alone. In say.js, `altLine` is null and `noSecond` is
false, because `altCall` does give a view, so no authored caption is said at all. On these boards a viewCaption is never heard. The
fixer's "altCall draws circles" is true of `altCall`, and say.js `viewCaptionOf` does judge a caption by `viewKindOf(altCall(board))`,
but on these boards nothing reaches that judgment.

**Rows.** 48 boards across the 34 scripts where `pictureTurn` gives no view and `altCall` gives one. 7 of them carry a caption, none
in the batch:
- live: c5-ch02-t03 s3 e2; c6-ch06-t01 s3 e3; c6-ch07-t01 s1 e2, s1 c1, s1 rem[0];
- worked: c4-ch01-t02 s3 e2; c6-ch07-t03 s2 e2.

**What I did.** I left the test as it is. Rule 5 (`captionViewOf`) reads `altCall` only for the order's own case, a `wholes@1`
board with `as: "bar"`. Every other board keeps 018 A.1's reading. Both the test and `tests/r8-d41-checker.test.mjs` pass.

**What I would do, if main rules for one reading.** Either:
- (a) the walk's reading as it runs: no split laid out means no caption said. Then the checker should neither require nor refuse a
  caption there, and both the test and rule 5 change to "a caption here is never heard". The walk row is to say the caption over the
  held board alone, or to lay the view out. Or
- (b) `altCall`'s reading everywhere (rule 5 general). The director29 test's second half changes, which is main's call because it
  holds a judged reading.

**Answered by main (2026-12-09): (a), sharpened.** The checker reads the view the walk would hold: what `altCall` draws and
`pictureTurn` lays out at some band, through the walk's own functions. Where no view is laid out at any band, no caption is heard, so
the checker neither requires nor refuses one there and lists it as an info line "dead text: <field>". Where a view is laid out, the
caption must be true of that view. `tests/r8-learning-director29.test.mjs` 018 A.1 stands as written. Rule 5 is to widen from the one
literal case to every board.

**Built (commit after c4a2e72c).**
- `captionViewOf` calls `pictureTurn` at bands B3, B1, B2, B4 and B5, each in two languages. On the 34 scripts no board's view
  changes with band or language (1882 boards measured), so it gives what `viewOf` gave.
- The altCall-only path is gone. `deadCaptionLines` lists a caption whose board `altCall` draws a view for but `pictureTurn` lays out
  at no band. It prints with `--d41`.
- A board `altCall` draws nothing for (a compare table, a shape) is not dead: say.js `noSecond` (d31) says its caption over the board
  alone.
- Dead text today, 7 captions, all on live or worked scripts:
  - c5-ch02-t03 s3 e2;
  - c6-ch06-t01 s3 e3;
  - c6-ch07-t01 s1 e2, s1 c1, s1 rem[0];
  - c4-ch01-t02 s3 e2;
  - c6-ch07-t03 s2 e2.
- No verdict changed on any script: the checker's output with and without the change is the same in every mode.

## Q2. A ruling and a test: is a dead caption still refused when it names a kind its board is not? (2026-12-09, from Q1)
Main's ruling says the checker "neither requires nor refuses" a caption over a board with no view laid out. Main also says 018 A.1
stands as written. That test's second half requires exactly such a refusal: c6-ch06-t01 s3 e3, a dead caption naming a line over the
measured@1 rectangle, must fail with "names a line, but the view drawn is none". Both cannot hold.

What I did: I kept the test and kept `d30Errors`' refusal of a dead caption that names a kind the held board is not. A dead caption
that names no wrong kind passes, as before, and is listed as dead text. The same holds for 018 A.3's "the answer board has no second
view; write none", which still refuses an `answerViewCaption` over a board without a view.

What I would do if main confirms "neither": drop A.1's kind check and A.3's "write none" where the board is dead, list both as dead
text, and change the second half of the director29 test (and any A.3 test) to expect the D41 line. That is main's to approve, because
it changes a test that holds a judged reading.

**Answered by main (2026-12-09): the test wins.** Both refusals stay exactly as they are (018 A.1's second half and 018 A.3's "write
none"), and the director29 test is unchanged. They hold judged rules: a caption over a board with no view laid out today becomes heard
the day a band or the picture rule changes, so it must still be true of the held board. The dead-text info line stays in addition: it
tells authors the caption is not heard today. Main's corrected reading:
- The checker reads the view the walk would hold (altCall and pictureTurn, the walk's functions).
- Where a view is laid out, the caption must be true of that view.
- Where none is, the caption is dead text (info), and it is still refused if untrue of the held board.

This is what 9a949773 and later commits build. Nothing changed.
