# Fixer report: c7-ch03-t01, round d41 S7 (first pass)

The fields are listed under "Fixer" in `../changes/c7-ch03-t01.md`. My walk is in scratchpad `s7/fixer-c7-ch03-t01/walk3/`.

## A and B
| # | Fixed |
|---|---|
| A1 | The same-digit say now speaks of places and paise, and works from all three cards: "Point ke theek baad wali jagah tenths ginti hai, aur har tenth das hundredths ke barabar hai. Wahan 0 ho toh ek bhi tenth nahi: ₹0.05 mein sirf 5 paise." Heard at stuck 60 (gullak), offtopic 76 and steady 54 (ribbon). The sayAlt is now the grid, which is pictured, not pointed at. |
| B1 | No sentence points at a grid (S5). The rangoli and the 0.06 card are worded as "Socho…". The worked board is `fraction-parts` with 10 parts, one per row, and 4 are shaded on the result and own-step boards. The 0.06 card has a pictureBoard, `number-line-zoom` 0.06. |
| B2 | I worked out every caption with `pictureTurn`. The scale views are now "…naap ke hisaab se do pattiyon mein bane hain". The neeli view is "Daayein neeli rassi ka aadha metre ek patti par bana hai…" (steering 14). The round views no longer call a metre round. The s2 e1 and s2 e3 beat boards are now scale-view compares. s3 e4 has no template view, so its caption names what is written. |
| B3 | The s1 worked board is a ruler 0–5 with a mark at 3. The own step's answer board is `number-line-zoom` 3.4. Its pictureBoard is one full cm plus a cm with 4 of 10 shaded (steady 18). |
| B4 (R7) | The gullak card has new numbers and its own board, with no paise written: ₹0.4 − ₹0.04 = **36 paise**. I rewrote the accept list, whyShort, whyAlt, Hindi form and reask. Heard at steady 34–38. |
| B5 | "Ek 6 cm ki dori…" |
| B6 (R7) | The teach-back uses mez 0.68 m: 150 − 68 = **82 cm**. Accept takes "0.82 m". Heard at steady 94–98. |
| B7 | The ribbon board is "1 m: 100 hundredths \| ribbon: 3 tenths", so it no longer does both steps. The why now uses the prompt's own given. |
| B8 | Each remediation's simpler and sayAlt is now another way in: coins, reading the decimal aloud in tenths, centimetres, ₹2.4 = ₹2.40. |
| B9 | "ek metre ya centimetre ke 10 barabar hisson" |
| B10 | The bridge's easier wording, second sentence: "Aage metre ke centimetre jaise aur chhote naap bhi point ke saath likhenge." |
| B11 | The s2 e1 pointAlt now uses paise, not a rangoli. |
| B12 | The rem[1] sayAlt now ends on khaane. |
| B13 | The s3 close says its reason: "…2.07 m oonchi hai, kyunki 7 cm das se kam hai, isliye tenths ki jagah 0" (steady 80). |

I left no A or B.

C1 to C6 are all fixed:
- C1: "Ek bel ki lambai metre ka 9/10 hai"
- C2: denominator throughout
- C3: the second pencil is now a kitaab
- C4: the accept lists no longer take cm
- C5: the s3 e1 answer board stays the posing zoom, because an answer board must be its posing board
- C6: the mm card uses the point's board

## Membership: asked steps (M2)
- s1: step 0 asks "3 cm ke aage ke 4 chhote hisse centimetre ka kaunsa fraction hain?" (**4/10 cm**), then the own step 3.4 cm.
- s2: step 0 asks "47 khaanon se kitni poori rows ban jaati hain?" (**4 rows**), then a told step, then the own step 0.47.
- s3: step 0 asks "7 cm metre ka kitna hissa hai, decimal mein?" (**0.07 m**), then the own step 2.07 m.

## M7
The bill card still says 3.08 aloud. Saying it does not say "₹3 aur 8 paise", and the card's trap is the 80-paise reading. With the number taken off the prompt, the board gate failed: W4 "invented 3.08", and W10. Question 1.

## Keys solved again
36 paise; 82 cm; 4/10 cm; 4 rows; 0.07 m; kitaab; 6 khaane. All the other keys are unchanged.

## Checks
- Member check, all three modes: 0.
- Real check.mjs `--standard`: 0.
- Real plain and `--d36`: only the 9 `quick` lines that membership removes.
- `--all`: 0.
- Walk: matrix 0, check 0. offtopic 28 replyPointCardNext no longer fires.
- Pending predicates: 17 at the author's commit, 18 now. They are pointNoFit 7, thenHelpOtherBoard 8, returnColdAfterVerdict 2 and ownStepWorkedHelp 1, and all are the walk's.
- The four brief tests: 58 pass.
- `git diff scripts/lesson-scripts/check.mjs` is empty.

## Questions for main
1. **M7 and W4 at s3 e4.** Is a bill card a read-aloud card? If it is, the board gate's W4 needs a held-number exception. I would keep it spoken.

## Rows a second reader should hear first
- Asked steps: steady 14–20, stuck 16–22, offtopic 62–66, steady 76–80.
- A1: stuck 60, offtopic 76.
- The gullak: steady 34–38.
- The teach-back: steady 94–98.
- Captions: offtopic 26, steering 14.
