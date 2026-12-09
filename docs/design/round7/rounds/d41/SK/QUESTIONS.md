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
