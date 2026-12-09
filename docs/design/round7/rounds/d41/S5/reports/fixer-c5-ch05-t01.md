# Fixer: c5-maths-ch05-t01, after the cold read (d41 S5)

Every A and B the reader found is fixed, and the walk gate now passes. Rows are from my walk, scratch `…/a-c5-ch05-t01/fx1/`. Field diffs: `../changes/c5-ch05-t01.md`, section "Fixer pass".

## A and B findings: all fixed
| finding | fix | heard at |
|---|---|---|
| A1 | s2 e2 point: cut "Rekha par poore km…". Added "jaise 2 km 50 m = 2000 + 50 = 2050 m" and a mark at 2050 (R5). pointAlt now uses 5 km 7 m = 5007 m. | steady 42, offtopic 54–56 |
| B1 | One clause per point: "jaise 3 km = 3000 m", "jaise 4 km = 4 × 1000 = 4000 m", "jaise 4500 m = 4 km 500 m". | steady 14, 36, 46 |
| B2 | s2 yourStep caption now only names the marks drawn (0 to 5000 m, one at 4000 m). | not reached in the walks |
| B3 (R6) | s1 e2 and c2: "2000 cm" / "3000 cm" moved from `wrongIfMis` to `wrongAnswers`, each with its own reason ("2000 cm toh 20 m ho jaate. Metre se cm mein 100 ka guna hota hai; 1000 wali jodi km aur metre ki hai."). s2 e3 now targets mixed-concat, wrongIfMis "6 km 2 m". | by hand, see below |
| B4 | e1 pointAlt now ends on the races: "…100 m wali daud ek ke peeche ek lagti jaayein, jab tak sadak khatam na ho." | stuck 6, steering 6 |
| B5 | e1 simpler: "Har daud 100 m jodti hai; ek-ek daud jodte jao jab tak kul 1000 m na ho jaaye, aur dekho kitni daud lagi." | stuck 8, steering 8 |
| B6 | Bridge simplers open on a present fact, then "Agla kaam: …". | not reached in the walks |
| B7 | s1 asked step: "1 km ko pehle kis unit mein badlenge?". s2 asked step (C): "Inmein se kise metre mein badalna hai, 4 km ko ya 85 m ko?" | steady 22, 48; stuck 32 |
| B8 | s1 yourStep simpler: "Board par 250 m ke barabar nishaan bane hain; 1000 m tak jitne nishaan aate hain, utne chakkar lagenge." | stuck 36 |
| B9 | "10 daud lagti hain: …" and "…, isliye sadak 8 km lambi hai". | stuck 12, steady 22 |
| steering 16 | Every listed card now has a compare `pictureBoard` with a `pictureCaption`, e.g. "1 km: 1000 m \| 9 km: ?". None draws a key. | steering 14 (row 16 gone), steady 18, stuck 18, offtopic 26 |

**B3 by hand (not walked):**
- "2000 cm" at s1 e2 is now graded as named wrong answer 1. Its reason is said as help, then the reask "2 m kitne cm hote hain?". c2's "3000 cm" goes the same way.
- "6 km 2 m" at s2 e3 now goes to s2 remediation[1] (6 km 30 m = 6030 m), then its card "1 km 5 m".

**Left for main's PICTURE_NONE list:** the asked steps of the s1 and s2 worked examples. Their answers are "metre" and "4 km", and any honest picture of the givens draws them.

## C findings
- **Fixed:** captions "kapda", "ghar 0 par" and "1 km ke neeche"; "lamba" for the pitch everywhere; teachback.why no longer says "730 nahi".
- **Left:**
  - "kuch kadam" for the 20 m pitch: the told step is capped at 10 words, and a "20" in the simpler is refused because it is not among the problem's numbers.
  - s1 e1's answerBoard.
  - The s3 worked board.

## Keys
No key changed. Re-solved: s1 e2 and c2 (wrong answers), s2 e3 (routing), and both asked steps (prompt only).

## Checks
| check | result |
|---|---|
| --standard | 0 |
| plain, --d36 | 8 each, all "quick question" (a pass under S5-4) |
| `--all` | 0 |
| walk | matrix rc=0, check rc=0, every gated predicate 0. Offtopic 24/26 do not occur on these paths (main lists them: M2). |
| pending | 23 → 20 |
| tests | 58 of 58 pass (r8-script-cards-hear, r8-learning-d32-lists, r8-picture-turn, r7-board-ref) |

## Hear first
- steady 42
- offtopic 54–56
- steering 14
- stuck 30–36
- steady 18
