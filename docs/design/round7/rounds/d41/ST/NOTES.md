# ST running log (round d41, board templates)

Branch `claude/r8-d41-templates` (local `r8-d41-templates`), from `claude/r8-d41-base`. Order: `../ORDER-templates.md`.

## Plan (decided 2026-12-09)
All four are parameters of existing templates, built only from existing whiteboard ops (circle, rect, line, sector,
stroke, arrow, brace, text), so the server's geometry (`shared/whiteboard.js` opGeometry, the SVG paths) and the client
(`src/modules/whiteboard/Player.tsx`, which draws the same ops through the same geometry) draw them alike.

1. Heap: `equal-groups@1` `heap: N` (2-40), optional `title`; no groups, no sum. Second view: none (any arrangement of
   N things into rows or a grid reads as groups, which is the card's question).
2. Chosen pieces: `wholes@1` per whole `shadeAt: [i, ...]` (0-based piece indices, distinct, in range; not with `shade`),
   circles and strips alike. Second view: the existing one (circles <-> strips), carrying `shadeAt`.
3. Oval with no written radii: `shape@1` `shape: "oval"` with `radii` absent or `[]`: a fixed 3:2 ellipse, nothing
   written on it. Second view: the radii view (three unlabelled radii at the long, the short and a between place).
4. Span label: `number-line-scale@1` `spans: [{ from, to, label? }]` (1-2): a brace under the line between two values,
   its label at the brace's middle; default label the count of spaces ("6 khaane" / "6 spaces"); "?" asks; an authored
   label's numbers must be the count of spaces or the length. Second view: as the scale's (none today).

Baseline of every board in the live and staged scripts (expand in hi and en, altCall and its expand), taken before any
change: scratch `baseline-before.txt` (1480 refs, 4440 lines; script `baseline.mjs`). Re-run after each template: must be
identical.

## Log
- 1. Heap built (`equal-groups@1` `heap`; templates.js heapBoard, counts.heap in shared/whiteboard.js COUNT_INTS and
  shared/studio.ts ScreenCounts, BOARD_REFS text, altCall → none, checker RANGE / boardKind "figure" / figureOf groups[N] /
  drawn numbers, boardWords). Baseline identical. Tests: tests/r8-d41-templates.test.mjs heap part (4 pass); tsc -b 0;
  12 nearest test files pass (studio015, studio014, board-ref, w2b-explainer, why-figure, live-scripts, content-explainers,
  motion-templates, board-grammar, learning-d13, dev-cards, picture-turn). The full gate (test:all) runs once at the end.
- 2. Chosen pieces built (`wholes@1` per whole `shadeAt`; templates.js shadeAtOf / shadedPlaces / shadedFact on circles
  and strips; facts "1 shaded, piece 2" (count first, as Brain's propose.js parses "N shaded"); board-first view caption
  names the place ("doosra tukda rangin"); BOARD_REFS text; checker RANGE "wholes@1" new (the template's own range: all
  110 live and staged wholes boards pass it), answerOnBoard counts shadeAt, drawn numbers take shadeAt). Second view:
  the existing circles <-> strips, carrying shadeAt. Baseline identical. Tests 9 pass; tsc 0; nearest 12 files pass.
- 3. Oval with no written radii built (`shape@1` `oval`, `radii` absent or []: 3 : 2, nothing written but name and centre;
  one radius alone still refused). Second view: the existing radii view, its places for an unlabelled oval the longest
  (0°), the shortest (90°) and one between (225°), unlabelled. Baseline identical. Tests 12 pass; nearest files pass.
- 4. Span label built (`number-line-scale@1` `spans` [{ from, to, label? }] 1-2: a brace under the line from tick to tick,
  label at its middle; default the count of spaces "6 khaane" / "6 spaces" (by the board's language), "?" a slot, an
  authored label's numbers must be the count or the length). Its words khaana/khaane/space/spaces join BOARD_WORDS (the
  gate's template words). board-ref refNumbersOf and board-sync withoutLabels take span labels as marks' labels.
  Checker RANGE "number-line-scale@1" new (the template's own; all 147 live and staged scale boards pass it). boardWords
  describes a scale only when it has spans (a scale without one: null, as before). Second view: none (explicit in
  altCall). BOARD_REFS shape@1 text now says an oval may have no radii. Baseline identical. Tests 16 pass; tsc 0;
  12 nearest files pass.
