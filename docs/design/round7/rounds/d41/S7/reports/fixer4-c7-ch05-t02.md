# Fixer, fourth pass, d41 S7: c7-ch05-t02 (S7 ruling S11 only)

Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/fixer4-c7-ch05-t02/walk/`. The fourth reader's drives were re-run in `.../fixer4-c7-ch05-t02/drive{,2}/`.

| S11 | done |
|---|---|
| (a) | The s2 e1 pointAlt is unchanged. Its check-in row is listed for the walk order. |
| (b) | s3 remediation[0].simpler now uses the halves of the straight line (see `../changes/`). Heard at drive s3rem0-miss, where the walk follows it with the card's "Kya crossing ka angle 60° hai, haan ya nahi?". |
| (c) | s3 remediation[1].simpler now counts the difference in millimetres, then says it in cm. Heard at drive s3rem1-miss, followed by the card's question. |
| (d) | The clock's Hindi form says 12: "Ghadi ka gol 12 barabar hisson mein bata hai…". Heard at drive s2st0-hindi. |

## Two deviations from the ruling's words, both forced by the checker
1. **No digits and no question in the two simplers.**
   - A remediation `simpler` may state no number outside its say (v22 and round d41 rule 6). That rules out 180°, 90°, 0.1, 6.8 and 7.
   - It also may ask no question (rule: "a question outside a card").
   - So (b) says "seedhi line ka theek aadha" and (c) says "centimetre ka har dasvaan hissa ek mm".
   - Each ends on what the card asks. The walk then says the card's own question, so the turn ends on it.
2. **12 is in the asked step's card too.** A Hindi form carries exactly its card's numbers, so for the form to say 12 the card must say it. 12 is now heard twice in the clock's opening turn (steady 46, the third reader's C), as before the third pass.

## Keys
No key changed: s3 remediation[0].then is nahi, s3 remediation[1].then is 0.2 cm, the clock's step is 30°.

## Checks
- `s7-member-check.mjs`, seven modes: only the four M8 cards' "no second view" rows.
- Real `--standard`: 0. `--all`: exit 0.
- Walk: only steering 16/18 is gated (M4).
