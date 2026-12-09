# Fixer pass 1: c5-maths-ch13-t01 (c5-ch13-t01), d41 S5

I fixed every A and B the reader raised (a9a586d2) and left none. Rows below are from my walk at `…/a-c5-ch13-t01/f1/m`.

## A findings
| # | Fix | Heard at |
|---|---|---|
| A1 | `steps[1].told` now says "…toh gullak mein ₹56 ho jaate hain." `resultBoard` is a 0–56 scale. | steady 20, stuck 37, offtopic 23 |
| A2 | The own step now says "Ab mendhak ki 6 wali aur tidde ki 8 wali list aage badhao. …", and `hindi` carries 6 and 8 too. | offtopic 61, and 67 (way back from 6/14) |
| A3 | Added accepts: s1 e3 "girega" and "haan, 100 par girega"; s1 c2 "haan rehte hain"; s2 c3 "18 aur 36". All now probe correct. | offtopic 20 ("haan, girega") |
| A4 | rem0.then now says "6 ke multiples laal list mein, 14 ke hara list mein. Sabse pehla number kaunsa hai jo dono list mein hai?". The why and `viewCaption` now name the lists. `hindi` names colours with no chart. | offtopic 63–67 |
| A5 | New M10 pictures, each another number named in its caption: s1 own step: day 5, ₹40 (5×8 groups); s1 c3: 7 × 1, 7 × 2; s1 rem0.then: the 6-frog; s2 c2: 3 and 5 lists; s2 rem1.then: the 5-frog. | offtopic 27 |

## B findings
| # | Fix |
|---|---|
| B1 | The point now introduces its frog: "Dekho, ek mendhak 4-4 koodta hai: 4, 8, 12 aur 16 par girta hai. …" T36 is 58 of 60. |
| B2 | s3 e1 now asks "12 minute ke baad, yeh dono ghantiyan agli baar kitne minute par saath bajengi?" `hindi` carries 12. "12" probes incorrect. |
| B3 | rem1.say is now "Ginti mein aakhri number nahi hota: kisi bhi number ke baad agla aa jaata hai. …". `sayAlt` is now 7 × 50 = 350, then 357. A say must not name numbers its then-board lacks, which ruled out 1000/1001. |
| B4 | The rem1.then why is now "60 + 6 = 66, toh list 60 ke aage bhi chalti hai". |
| B5 | e2.simpler now says the lists go on past 50 and to carry both on. No 100, and no undrawn numbers (checker). |
| B6 | The s2 own-step simpler is now true of its 6-tick board: "Board par mendhak ke 6-6 wale nishaan hain. Har nishaan ko dekho ki woh 8 ki ginti mein bhi aata hai ya nahi; …" |
| B7 | Two `hindi` forms change "2 wala nishaan" and "3 wale nishaan" to "theek 2/3 par". |
| B8 | s3 c1 now says "lights", c3 says "ghantiyan", and "agla mel" is now "dobara ek saath" in c1, c2, c3 and rem0.then. |
| B9 | s2 rem0.simpler is now "4 ki ginti aur 6 ki ginti 12 par hi mil jaati hain, 4 × 6 se kaafi pehle." |
| B10 | The s3 own-step simpler now counts the days from 1 June until 20 are done. |
| B11 | Every caption now says "Yeh ek doosra … hai" and names the number: s1 c1 (6), s1 c2 (90), s1 rem1.then (5 × 10, 5 × 11), s2 c1 (boxes of 4 and 6), s2 c3 (2 and 7), s2 rem0.then (2 and 5). |

Question 1: I dropped `targets` and `wrongIfMis` from s3's own step. "11 July" now goes to the model.

C findings: I fixed s1 c2's `viewCaption`. I left "pehla common number" and "common factor", and the D/P lines are the checker's to decide.

## PICTURE_NONE
None. Every picture shows another number. The topic needs no entry.

## Checks
| mode | before | after |
|---|---|---|
| plain | 7 quick | 7 quick |
| --d36 | 7 quick | 7 quick |
| --standard, --d32, --d33, --d34, --d35 | 0 | 0 |

- `--all` exits 0.
- Walk gate: matrix 0 and check 1, with only the five rows that are the walk's (M4): steady 10 keyWithWordingUnsaid, and steering 16/18 orderParts, partOnce, pictureDrawn and orderDisplaced.
- Pending rows: 14 → 12.
- Four tests: 57 pass and 1 fails. The failure is d32-lists "D32_READY and D32_PICTURES_READY hold the same nine topics". It reads the lists in check.mjs, not this script.

## Blind solve
S5 needs to solve these again:
- s2 rem0.then (42), reworded;
- s3 e1 (24), reworded;
- s2's own step (24), reworded;
- s1 rem1's then-card.

## Second reader should hear first
- offtopic 13 (rem1.say)
- offtopic 23 and stuck 37 (₹56)
- offtopic 61–67 (s2's own step and rem0.then)
- offtopic 27 (picture)
- steady s3 e1
- steering 12–18
