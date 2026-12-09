# ST report: four board templates, and a fifth (round d41, 2026-12-09)

Branch `claude/r8-d41-templates`, from `claude/r8-d41-base` (`186ddcdd`). Order: `../ORDER-templates.md`. Running log:
`NOTES.md`. Cold review: `REVIEW.md` (one agent that built none of it; every A and B fixed, C1-C5 fixed, C6 and C7 below).

Each new board is a parameter of an existing template, built only from ops the client already draws (circle, rect, sector,
stroke, arrow, brace with its label). Those ops go through the shared geometry in `shared/whiteboard.js`, so the server's
SVG paths and the client (`src/modules/whiteboard/Player.tsx`) draw them the same way. The shots below were taken from the
client against the server's `expand()` output. The screenshot script reads the drawn SVG back: every word the script writes
is drawn, and nothing lies outside the Studio box.

No live or staged script changed. **Existing boards draw exactly as before.** Every board ref in the live and staged
scripts (1480 distinct refs) was run through `expand` in hi and en, through `altCall`, and through the expand of that
`altCall`. The output was identical before the first change and after every commit (scratch `baseline.mjs`). The
reviewer ran an independent dump of 2000 refs at base and head, adding `boardWords`, `viewOf`, `figureOf`, `rangeOk` and
the drawn values, and found it byte-identical.

## 1. A heap: `equal-groups@1` { heap: 2-40, title? }
- **As built:** N dots, each one thing, on a triangular lattice nearest the centre. The heap is centred, never touches
  itself, and is the same every time. There are no containers, no sum and no dealing. An optional title goes over the
  heap.
- **Refused:**
  - N out of 2-40, or not a whole number (`heap_range`).
  - Any of the groups' own parameters alongside it (groups, each, sizes, equalTo, as, hideResult, showSum;
    `heap_with_groups`).
  - A title with a number other than N, a word for groups (group, samooh), or a sum (`heap_title`).
- **Facts and counts:** counts `{ heap: N }` (a new key in `shared/whiteboard.js` COUNT_INTS and `ScreenCounts`). The
  facts give shape "drawing", never "groups".
- **Second view: none.** Any rows, grid or groups of the same N would draw the grouping the card asks about. This is
  explicit in `altCall`, so a card posed on a heap needs a `pictureBoard` (checker rule 7).
- **Checker:**
  - `RANGE` holds the template's rules.
  - `boardKind` is "figure", so a caption that calls it a grid is refused.
  - `figureOf` is `groups[N]`: a heap is the same collection as N dealt into groups, so its answer board may deal it out.
  - The drawn numbers include N.
- **Board words:** "Screen par 15 cheezon ka ek dher hai, abhi group nahi bane." If that would state the key, it is cut to
  the bare form.

## 2. Pieces by place: `wholes@1` { wholes: [{ parts, shadeAt: [i…] }] }
- **As built:** the named pieces are coloured. 0 is the first piece: clockwise from 12 o'clock on a circle, from the
  left on a strip. The middle of three is `[1]`. Unequal wholes (`equal: false`) work too. `shade: n` still colours the
  first n pieces.
- **Refused:** an empty list, a place out of range or not a whole number, a place repeated, or `shade` given as well
  (`wholes_shade_at`).
- **Facts:** "3 equal parts, 1 shaded, piece 2". The count comes first, so Brain's `propose.js` reads "N shaded" as
  before. Places are listed only when there are three or fewer.
- **Second view:** the existing one, circles ↔ strips, which carries `shadeAt`, so the same piece is coloured. Her picture
  line names the place only on strips ("3 barabar tukde, doosra tukda rangin"). On circles, where no piece is first, it
  gives the count ("1 rangin").
- **Checker:** a new `RANGE` entry for `wholes@1`, the template's own range. All 110 live and staged wholes boards pass
  it. A card posed on a whole shaded by place counts as shaded (answerOnBoard), and the drawn numbers count the places.

## 3. An oval with nothing written on it: `shape@1` { shape: "oval", centre?, name? } (no `radii`, or [])
- **As built:** one closed outline, 3 : 2 across and up, with the centre dot. Only the name and the centre are written.
- **Refused:** one radius alone (`oval_radii`, as before), because one number cannot say which oval. Two equal radii are
  still a circle.
- **Second view:** the existing radii view. It draws three radii, unlabelled and of three different lengths: the longest
  (0°), the shortest (90°) and one between (150°, clear of the centre label's leader line). No length is written.
- **Checker:** no rule needed. The checker's `shape@1` range takes any shape name, and the resolver refuses what the
  template refuses.

## 4. A span on a scale: `number-line-scale@1` { …, spans: [{ from, to, label? }] }
- **As built:** a brace under the line and its numbers, from tick to tick. Its label sits at the span's middle, on no
  mark. A second span goes under the first, and the board grows rather than cutting it off.
- **The label:**
  - By default it is the count of spaces, in the board's language: "6 khaane" in Hinglish, "6 spaces" in English.
  - "?" asks for it (drawn as a slot).
  - A label you write has each number read by the word after it. Before khaane, spaces or gaps it must be the count;
    any other number must be the length, `to − from`. On a scale of 2s, "12 khaane" over 6 spaces is refused.
- **Refused:**
  - 0 or more than 2 spans, the same span twice, an end off the ticks or off the scale, or `to ≤ from`
    (`scale_spans`, `scale_span_range`, `scale_spans_same`).
  - A false number (`scale_span_label_value`).
  - A label too wide for the room at the scale's end (`scale_span_label_room`).
- **Words:** khaana, khaane, space and spaces are the template's own words only on a scale with an unlabelled span
  (`ownWordsOf`, used by `certifyBoardRef`, board-sync's turn gate and the checker). `BOARD_WORDS` is unchanged.
- **Numbers:** a span label frees and shows its numbers as a mark's label does (board-ref `refNumbersOf`, board-sync
  `withoutLabels`). The reviewer checked that a posing board whose default span label is the card's key is refused (W9),
  as a mark label is.
- **Board words:** "Screen par 0 se 10 tak ki line hai; 3 se 9 tak 6 khaane." An asked span is not described. A scale
  without spans is not described, as before.
- **Second view: none** (explicit in `altCall`).
- **Checker:**
  - A new `RANGE` entry for `number-line-scale@1`, the template's own range. All 147 live and staged scale boards pass it.
  - `figureOf` leaves spans out, so a card posed on the bare scale may close on the scale with its span.

## 5. A straight angle on a crossing: `lines@1` { kind: "cross", …, straight: true | "?" } (main's optional item 5)
- **Why:** session S7's Q3. c7-maths-ch05-t01's reasons say "… = 180°" over crossings that never write 180, and the
  checker's Learning 023 rule 1 lists them (`--d35`).
- **As built:** one circular arc round the crossing, from line 1's right ray over the top to its left ray (radius 108,
  outside every angle's own arc and label). Its words, "180°" (or "?", asked), sit beside the arc in the wider of
  angles 1 and 2, moved out until clear of the arc. The counts give 180 among the angles written; the facts give
  "angles 1 and 2 on line 1: 180°".
- **Refused:** on parallel lines, or in any other form (`lines_straight`). A crossing with no room for the words is
  refused with `lines_straight_room`; none occurs for deg 20-160.
- **Second view: none.** lines@1 has none yet, and S7's Q3 also asks for one. A crossing's view is a separate decision
  and is not built here.
- **Checker:** `figureOf` of a cross is its `deg`, so a card posed on the bare crossing may close on it with the straight
  angle drawn. The drawn numbers include 180. On c7-ch05-t01 s1 e1, adding `straight: true` to the answer board clears
  its "states 180 over its answerBoard" line (pinned in the test).
- **Shots:** `5-straight-light-360.png`, `5-straight-dark-360.png`.

## Shots (`shots/`, 360 px wide, light = Kaksha "dawn", dark = "night")
`node docs/design/round7/rounds/d41/ST/shots.mjs` (after `npx vite build`). `shots/README.txt` lists what was read back.

| board | light | dark |
|---|---|---|
| heap, 15 pencil | `1-heap-light-360.png` | `1-heap-dark-360.png` |
| strip, middle piece | `2-shadeat-strip-light-360.png` | `2-shadeat-strip-dark-360.png` |
| … its circles view | `2-shadeat-strip-view-wholes-light-360.png` | `…-dark-360.png` |
| oval "anda" | `3-oval-light-360.png` | `3-oval-dark-360.png` |
| … its radii view | `3-oval-view-radii-light-360.png` | `…-dark-360.png` |
| span 3 to 9, "6 khaane" | `4-span-light-360.png` | `4-span-dark-360.png` |
| span asked, "?" | `4-span-asked-light-360.png` | `4-span-asked-dark-360.png` |
| crossing with its straight angle | `5-straight-light-360.png` | `5-straight-dark-360.png` |

## Proof
- **`tests/r8-d41-templates.test.mjs`:** 19 tests, all passing. For each board they cover:
  - parameters in range, and refused out of range;
  - the drawing's parts, measured from the ops;
  - the second view;
  - the checker's figure rules on a real script that uses it: c4-maths-ch05-t01's pencil worked example, c6-maths-ch07-t01's
    answer strip, c4-maths-ch01-t02's egg, c4-maths-ch06-t01's crayon answer board and c7-maths-ch05-t01's linear pair.
    Each is edited in memory, and the
    errors it gains are compared with the errors it had before.
- **Gates:** `npx tsc -b` 0; `npx vite build` 0; `node scripts/check-prompt-budget.mjs` PASS;
  `node scripts/lesson-scripts/check.mjs --all` 0.
- **`npm run test:all` (at `3ef8552d`, items 1-4):** 842 suites, 8517 tests. 8498 pass, 3 fail, 14 are skipped. All three
  failures (`gate-reads-no-docs`, `r8-d40-056a`, `r8-d40-056d`) are d40 tests that came with the base branch. They read
  `docs/design/round7/rounds/d39/drives/*.json`, which is not in the checkout. They are not this branch's. Item 5 then
  ran the new test file, the 4 test files that use lines@1, `tsc -b` and the full-script baseline.

## How a script author writes them
`docs/design/round7/learning/LESSON-SCRIPTS-SPEC.md` "Boards" now lists the four (added in this branch). Examples:
- **The pencil worked example:**
  `{ "template": "equal-groups@1", "params": { "heap": 15, "title": "15 pencil" } }`
- **c6-ch07-t01's answer strip:**
  `{ "template": "wholes@1", "params": { "as": "bar", "wholes": [ …, { "parts": 3, "shadeAt": [1], "title": "15 cm: teen 5 cm hisse" } ] } }`
- **c4-ch01-t02's egg:**
  `{ "template": "shape@1", "params": { "shape": "oval", "centre": "centre", "name": "anda" } }`
- **c4-ch06-t01's answer boards:** keep the marks' own numbers and put the count on the span:
  `"marks": [{ "value": 3, "label": "3" }, { "value": 9, "label": "9" }], "spans": [{ "from": 3, "to": 9 }]`
- **c7-ch05-t01's linear pairs:** add `"straight": true` to a crossing's answer board where its reason says 180°.

## What is left, and for whom
- **The scripts are not changed** (the order forbids it). The staged sessions or main apply the four uses above. Each
  needs the usual read loop.
- **The pencil example (C7).** On a heap, the told step's "3" and "1/3" are not drawn, so the checker's Learning 023
  rule 1 still asks for a board that shows them, or for words that say what the heap shows. This is pinned in the heap
  test. Its author must also change those lines or give the step a `resultBoard` (for example equal-groups 3 × 5).
- **C6, not changed.** The checker expands boards with no language, so it reads a default span label as "6 spaces",
  while a Hinglish turn draws "6 khaane". Both are the template's words on that board. The legend rows work the same way.
- **Not built:** wholes@1 cannot draw unequal pieces to given lengths (7, 5, 3 cm; fixer-c6-ch07-t01). That is not in
  this order.
- **Nothing is blocked on the owner.** No keys, no model calls, no deploy.

## After the stop: S4 Q5 (main's ruling M13)
- **Asked:** c4-maths-ch04-t02 counts a scale's spaces as jumps, so "6 chhalaang" on a span was read as a length.
- **Built:** one list of count words, `SPAN_COUNT_WORDS` in `templates.js`:
  - khaana, khaane, khaanon;
  - chhalaang, chhalaangein, chhalaangon;
  - space, spaces, gap, gaps, jump, jumps.
- **Who uses it:** the span label's reader (`spanLabelTrue`, which the template and the checker's RANGE both call) and
  the template's own words (`ownWordsOf`, now given on any scale that has a span).
- **The rule:** a number before a count word is the count of spaces; any other number is the length, as before. The
  default label stays "N khaane" ("N spaces" in English).
- **Narrower than before:** "khaan…" used to match any word starting "khaan"; now only the listed forms count. No
  board used spans before this round, so nothing changes.
- **Branch:** merged `origin/claude/r8-d41-tools` first (a fast-forward to `86975764`).
- **Proof:**
  - `tests/r8-d41-templates.test.mjs`, 20 tests, all pass. Accepted: "6 chhalaang", "6 chhalaangein" and "6 jumps" over
    6 spaces, on a scale of 1s and of 2s. Refused by the template and the checker: "12 chhalaang", "12 chhalaangein"
    and "12 jumps" over 6 spaces on a scale of 2s. Still read as a length: "12 cm", "12 m", "12 kadam" (accepted) and
    "6 cm", "6 kadam" (refused).
  - Every live and staged board ref (1480) gives identical `expand`/`altCall` output before and after (the merged head
    exported to scratch against the working tree).
  - The nearest test files pass: r8-d41-templates, r8-d41-checker, r7-board-ref, r8-live-scripts, 61 tests in all.
  - `tsc -b` 0.
