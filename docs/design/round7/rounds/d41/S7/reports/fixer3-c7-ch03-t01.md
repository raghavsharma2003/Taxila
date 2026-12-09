# Fixer, third pass: c7-ch03-t01 (round d41 S7)

Input: `third-c7-ch03-t01.md`. The fields are in `../changes/c7-ch03-t01.md` under "Fixer, third pass". My walk is in scratchpad `s7/fixer3-c7-ch03-t01/walk`.

All fixed except B1, which is listed under M8.

| Row | Fixed or listed |
|---|---|
| A1 | Fixed. The s3 close now reads "…isliye tenths ki jagah zero aata hai" (steady 80). |
| B1 | **Listed under M8:** s2 e2, the 0.62 card. Any drawing of 0.62 to 0.7 in hundredths leaves the 8 hundredths countable, and fraction-parts labels the parts as tenths. I removed the pictureBoard and added no PICTURE_NONE entry. |
| B2 | Fixed. Each s1 picture now shows another number by the same method. The s1 e2 picture is `number-line-zoom` 4.8, the eighth mark after 4. The s1 asked step's picture is 7/10 cm shaded (stuck 18). |
| B3 | Fixed. The 0.07 card's picture is now ₹0.5 and ₹0.05 in paise, to scale. |
| B4 | Fixed. The gullak point's `simpler` is now another way in: a rupee line, with big marks for tenths and small marks for hundredths. |

C findings:
- C1: fixed. The bill picture's caption now names only the dot.
- C2: fixed. The Hindi forms keep each thing's own name (rassi, ribbon, pauda, toffee, mez, kapda, keeda). The bookish words are gone. Each form stays under 50% overlap by rewording around the noun.
- C5: fixed. The gullak card accepts "0.36", and the 0.23 Hindi form no longer says "kitne hisson".
- C3 and C4: left, because they come from the templates.

Keys: none changed. All are re-solved and unchanged.

Checks:
- Member (seven modes): 1 error line in each mode, the listed s2 e2 picture.
- Without the pictures list: 0 in six modes; `--d32` shows only that row.
- Real `--standard`: 0.
- `--all`: exits 0.
- Walk: matrix 0, check 0, with 18 pending rows, all the walk's.

Rows for a fourth reader: steady 80; stuck 18; and picture requests at s1 e2, s2 c1 and the s1 asked step (drives).
