# ST review: four board-template parameters (186ddcdd..fec8e7ea)

Independent reviewer, 2026-12-09. Read: CLAUDE.md, d41 RULES.md, ORDER-templates.md, the d39 reports it names, the diff and
the code around it (templates.js, board-first.js, check.mjs, board-ref.js, board-sync.js, board-words.js, shared/whiteboard.js,
Player.tsx, say.js screenContradictions). No model, network or database calls; no file edited but this one.

## A: wrong drawing or wrong behaviour

**A1. A span label may write the count of spaces as the length, or the length as the count (any scale whose step is not 1).**
Where: templates.js:2439 (`scale_span_label_value`) and check.mjs:80 (RANGE `number-line-scale@1`). A label number passes if it
equals the count of spaces OR the length `to − from`, whatever word follows it. Evidence (`expand`, then `C.rangeOk`):
`{from:0,to:20,step:2,spans:[{from:4,to:16,label:"12 khaane"}]}` draws "12 khaane" under 6 spaces, and
`label:"6 cm"` draws "6 cm" under a 12-long span. Both: template DRAWS, RANGE true. A child counts 6 khaane under "12 khaane".
This is the mix-up the order wanted removed (pass 6 C: a number read as the wrong quantity).
Fix: tie each number to its word. A number followed by `khaan\p{L}*|spaces?|gaps?` must equal n = (to − from)/step; any other
number must equal to − from. Use the same rule in the template and in RANGE. Add a step-2 case to the span refusal test.
Nothing changes for step 1, where the two numbers are the same.

## B: should fix

**B1. A heap's title is not checked against the heap.** Where: heapBoard (templates.js:968) reuses groupsTitle (templates.js:935),
which only checks the length and the words. `{heap:15,title:"12 pencil"}` and `{heap:15,title:"3 groups of 5"}` both draw:
15 dots under a false count, or "groups" over a heap with no groups. Whether W4/W8 catches it depends on her line.
Fix: for `heap`, every number in the title must equal N (or the title has no number), and its words must not name groups
(`group|samooh|×|=`). Apply this in the template and in RANGE `equal-groups@1`.

**B2. The span words are now gate words for EVERY board.** This changes existing behaviour. Where: templates.js:136-137 adds
khaana/khaane/space/spaces to BOARD_WORDS. BOARD_WORDS feeds W5 through certifyBoardRef (board-ref.js:126), the turn gate
(board-sync.js:201 TEMPLATE_WORDS) and the checker (check.mjs:1049). So any authored text with these words passes W5 even
when her line does not say them: a compare column, a table cell, or the mark label "6 khaane" that c4-ch06-t01's reader
asked to move. No current script changes result (my base/head dump below is identical, and the scripts already pass), but
the gate is looser for calls that use no span. Fix: leave BOARD_WORDS as it was. Add SPAN_WORD[lang] to `extraWords` only
for a `number-line-scale@1` ref that has a span with no label: in board-ref.js refWords, board-sync refWords and the
checker's call.

**B3. boardWords says "?" aloud for an asked span.** Where: board-words.js:74 `lab`. For
`spans:[{from:3,to:9,label:"?"}]` the output is "Screen par 0 se 10 tak ki line hai; 3 se 9 tak ?." (English: "from 3 to 9 is ?.").
Fix: for "?", name the span without a value ("3 se 9 tak ka hissa poocha gaya hai"), or return `bare`.

**B4. On a circle, the view caption names a piece by its place.** Where: board-first.js:665-667. A strip with `shadeAt:[1]`
gets the circles view captioned "… doosra tukda rangin". On a circle nothing shows which piece is "second" (clockwise from
12 is code's convention), so the sentence cannot be checked against the picture. The strip direction (circle → strips) is
fine: second from the left is the middle. Fix: use place words only when the view is strips (`ac.as === "bar"`). On
circles say the count, as `shade` does ("1 rangin"). Also fix the plural form: "pehla aur teesra tukde rangin" →
"pehla aur teesra tukda rangin".

## C: minor

- C1. RANGE and the template disagree on edge inputs (`expand(...).ok` vs `C.rangeOk`):
  - `marks:null`, a numeric span `label:6` and a whole's `shade:null`: the template draws, RANGE refuses.
  - span `label:""`: the template refuses, RANGE accepts.
  Fix: mirror them (`p.marks == null || Array.isArray`, `String(sp.label)` non-empty, `w.shade == null`).
- C2. Wholes facts are cut at 40 characters (templates.js:342 and its two callers):
  - `{parts:12,shadeAt:[0,2,4,6,8,10]}` reads "…6 shaded, pieces 1, 3, 5, 7, 9,", which looks like five places.
  - With a title such as c6-ch07-t01's "15 cm: teen 5 cm hisse", the cut comes before ", 1 shaded", so Brain's propose.js:502
    reads no shading. This part predates the change for `shade`.

  Fix: list places only when there are at most 3, else give the count only. Put the title last in the row.
- C3. The heap's screen shape is "groups". screenOf takes SHAPE_OF["equal-groups@1"] (board-first.js:64,75) because the heap's
  facts carry no `shape`. Brain is told the screen shows groups. Fix: heapBoard facts `shape: "drawing"`. Also, in
  evals/hybrid-side-by-side/checks.mjs:44 a heap's board nouns are "group samooh plate"; make them "dher heap" for a heap.
- C4. A span label too long for the room at a scale's end is refused with the validator's id (`op10:brace_label_off_board`),
  not a `scale_*` reason. An author reading the checker cannot tell why. Fix: check the label box inside scaleSpans.
- C5. The heap is drawn off its centre for small N. N=2 puts dots at x 200 and 221 around cx 200. For N=15 under a title, the
  heap starts near y 115 under a title at 26, which leaves a large gap. Fix: centre on the mean of the points taken; set cy
  by the heap's height.
- C6. The default span words follow expand's `lang`. The checker and viewOf draw with no lang, so they see "6 spaces"; a
  live Hinglish turn draws "6 khaane". The checker reads a different text from the one the child sees (the same pattern as
  LEGEND).
- C7. Proof the order asks for: as of fec8e7ea, ST/REPORT.md is missing. The spec lines and shots came later, in 157b5c05
  (outside this range). The heap test pins that c4-ch05-t01's pencil example still fails Learning 023 rule 1 on a heap.
  So the source finding needs a script change as well, which REPORT.md should say.

## Checked and sound

- **Existing boards are unchanged.** I exported 186ddcdd to scratch (git archive) and ran the same dump on base and HEAD for
  all 2000 board refs in the live and staged scripts. The dump covers:
  - `expand` in hi and en (ops, facts, board size)
  - `altCall` with `{}`, `ownParts`, and `keys`
  - `boardWords` in hi and en
  - `viewOf`, `figureOf`, `boardKind`, `rangeOk`, `drawnValues`, `refNumbersOf`

  The two outputs are byte-identical. All 110 wholes refs and all 147 scale refs pass the new RANGE entries. The non-shadeAt
  path of altSay and shadedFact is the same code as before.
- **Heap.** For N=2..40, each with no title, a short title and a long title:
  - no two dots touch (minimum gap 21 against a diameter of 16)
  - every dot is inside the board
  - lintScript is clean
  - `drawnCounts` sees N dots and no groups
  - the drawing is the same on every call

  The client draws the same filled `circle` op as the dots of the groups boards.
- **shadeAt.**
  - On strips and on circles exactly the named places are coloured. A sector runs clockwise from 12 (shared/whiteboard.js:734-736).
  - The second view keeps the same pieces both ways. With `equal:false`, piece 0 is the half on both the circle and the strip.
  - Refusals match in the template and RANGE.
  - answerOnBoardErrors and drawnValues count shadeAt as shading.
  - propose.js parses "1 shaded, piece 2" when the row is not cut.
- **Oval with no radii.** It is drawn 105 × 70 (3 : 2) with nothing written on it. Its view draws three unlabelled radii at
  0°, 90° and 225°, each with a different length. One radius alone is still refused.
- **Spans.**
  - The brace ends on the tick x of `from` and `to`, with its label at the span's middle, under the tick numbers and on no mark.
  - A second span goes under the first, including adjacent spans.
  - The board grows (313-328), as one existing board already does (352).
  - validate turns the brace label into its own text op (whiteboard.js:311-328), and Player.tsx draws every op through the
    same opGeometry and braceGeometry. The shots (4-span, 4-span-asked, 2-shadeat, 1-heap) agree, and "?" draws as a slot.
  - A posing board whose default span label is the key is refused by W9, as a mark label is. I ran the checker `--standard`
    on a scratch copy of c4-ch06-t01: "W9.no_reveal span0.l: 6 = answer 6".
- **No second view for heap and scale, on every path.** The heap returns at board-first.js:820 and the scale falls through
  to `return null`. `altCall` returns null with `{}`, with keys and with ownParts. `pictureTurn` gives view null and no split
  for keys [], 6, 5 and 15. `altView` returns null, and the checker's `viewOf` returns null.
- **Wiring.** COUNT_INTS `heap` and the board-sync/board-ref span numbers apply only when the new parameters are used.
- tests/r8-d41-templates.test.mjs: 16/16 pass.
