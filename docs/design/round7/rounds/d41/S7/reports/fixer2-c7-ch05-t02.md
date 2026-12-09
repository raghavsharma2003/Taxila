# Fixer, second pass, d41 S7: c7-ch05-t02 (the second reader's rows)

Old → new is under "Fixer, second pass" in `../changes/c7-ch05-t02.md`. The walk is at `/tmp/claude-0/s/312180774066/scratchpad/s7/fixer2-c7-ch05-t02/walk2/`.

| row | fixed | heard at |
|---|---|---|
| A1 | The s3 c2 Hindi form now says "baayein taraf 5 cm aur daayein taraf 4.6 cm … baayein, daayein, ya kahin nahi?" | drives only (s3c1-hindi) |
| B1 | The s1 e1 card now says both gaps: "AB se CD 3 cm, aur CD se 2 cm neeche…". Its Hindi form says 3 cm, 2 cm and "neeche". The point was cut so the first turn fits (58/60). | stuck 10, steering 8 |
| B2 | The clock's asked step says 12: "Ghadi ke 12 nishaanon mein…". Its Hindi form: "Ghadi ka gol 12 barabar hisson mein bata hai…" | drives only |
| B3 | The two then-card Hindi forms name A and B ("Jodi A… jodi B", "Jagah A… jagah B"). | drives only |
| B4 | No equal lengths are drawn. s1 c1 shows bars for EF's length and the gap to GH. The s1 worked step shows bars for the gap and the two lengths. | offtopic 26, steady 18 |
| B5 | Listed under M8. The picture is removed. | — |
| B6 | Listed under M8. The picture is removed. | — |
| B7 | The why ends on its reason: "Dono taraf doori barabar hoti tabhi m parallel hoti; yahan baayein ki doori daayein se zyada hai." The answer is "m, l ke parallel nahi hai". | steady 74 |
| B8 | The s1 e1 pointAlt stays on what parallel is: "Seedhi ke do paaydaan… kahin paas nahi aate." | stuck 6, offtopic 4, steering 6 |
| B9 | The s2 e1 pointAlt is the wall and floor at 90°. The neighbour's working is left to the simpler. | stuck 62, steering 42 |
| B10 | New simplers: s1 remediation[0] (rails); s3 remediation[0] (a tilted book, the set-square's corner); s3 remediation[1] (a leaning rail). | stuck 42 |

**C fixed:**
- s1 e3 point: "do seedhi lines hain, jo page par nahi milti".
- s3 e3 point: "pichhli ke parallel" is back.
- s1 e3 picture: columns in reading order.
- s2 e3 picture: no "?" on 86°.
- Hindi forms: "seedhi" (s1 c2), "rectangle" (s2 c3), "ek ke neeche ek" (s3 e3).

**C left:**
- "tester" (a drawn thing in the captions) beside "set-square".
- The s2 own-step why ("ek hissa aur"). "4 hisse" trips W8 over a two-angle board.
- The s3 worked-step picture.

## Cards listed under M8 (no picture; no PICTURE_NONE entry added)
- **s2 remediation[0].then:** an honest drawing puts B's tilted 90° beside A's 85°, which is the key. angle@1 draws B upright, which is the trap's look.
- **s3 c1:** the turned set-square fitting is the key, and the unturned one not fitting is the trap.
- **s2 c2:** any drawing of the turned X shows its 90°, which is the key.
- **s3 e3:** five lines 2 cm apart show the 4 gaps, which is the key's route.

## Checks
- `s7-member-check.mjs`, all seven modes: the only rows left are the four "no second view" rows of these M8 cards.
- Real `--standard`: 0. `--all`: exit 0.
- Walk: matrix rc 0, check rc 1. The only gated rows are steering 16/18 (M4).
- Keys solved again: s1 e1 is 5 cm and the clock's step is 30°. Both unchanged.

## Hear first
1. The s1 e1 opening turn and its help (steady 4, stuck 6–10).
2. The s3 close (steady 74).
3. s2 e1's help in order: pointAlt, then simpler (stuck 62–64).
4. The new Hindi forms, heard through drives (s3 c2, the clock's step, the two then-cards).
