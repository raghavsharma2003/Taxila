# Order ST: four board templates the lessons need (round d41, 2026-12-09)

Readers and fixers of round d39 could not draw four things with the existing templates
(`server/forge/explainer/templates.js`, its `BUILD` table; the board's second view in
`server/stagecraft/board-first.js` `altCall`; the script checker's figure rules in `scripts/lesson-scripts/check.mjs`).
Read `docs/design/round7/rounds/d41/RULES.md` (it binds you) and the reports named. Build each as a parameter of an
existing template where that is natural, else a new template; every one drawn the same way in the server's SVG and in
the client (find the client's renderer of these templates under `src/`), with its second view decided (or "none") in
`altCall`, its parameters validated in the checker as the others are, and its words for the board-word rules.

1. **N things in one heap, with no groups** (15 pencils, before they are dealt). `equal-groups@1` takes 2 to 6 groups;
   `shade-grid@1` stops at 10 columns, so 15 cells read as groups. Source: reports/reread-c4-ch05-t01.md, builder G's
   and fixer reports for c4-maths-ch05-t01 (the pencil worked example drew nothing to look at).
2. **A chosen piece of a strip or whole coloured** (the middle piece of three). `wholes@1` shades only the first k
   parts. Source: reports/reread-c6-ch07-t01.md B2 and C1, fixer-c6-ch07-t01.md.
3. **An oval with no written radii** (an egg, to compare with a circle). `oval` refuses fewer than two numeric radii,
   and the labels answer the card. Source: reports/third-c4-ch01-t02.md C, fixer-c4-ch01-t02.md.
4. **A span label on a scale** (the count of spaces written on the span between two marks, not on the end mark, so a
   child does not read the end mark as the length). Source: reports/reader-c4-ch06-t01.md Pass 6 C.

## Proof
- Tests in `tests/r8-d41-templates.test.mjs` (parameters in range and refused out of range; the drawing's parts; the
  second view; the checker's figure rules on a script that uses it).
- Screenshots of each new drawing, light and dark, at phone width, taken with the pre-installed Playwright against the
  client's renderer (the repository's own visual tests show how), saved under `docs/design/round7/rounds/d41/ST/shots/`.
- No live or staged script changes; existing boards draw exactly as before (the visual or snapshot tests that pin
  them pass); `npx tsc -b`, `npx vite build`, every test file that imports `templates.js` or `board-first.js`.
- Report `docs/design/round7/rounds/d41/ST/REPORT.md`: each template as built, its parameters, its second view, the
  shots, and how a script author writes it (a line for `LESSON-SCRIPTS-SPEC.md`, which you add).
