# Fixer: c5-maths-ch05-t01, after the cold read (d41 S5)

My walk is in `…/a-c5-ch05-t01/fx1/`. Every row I name is from it.

## A and B findings
| finding | what was done (old → new) | heard at |
|---|---|---|
| A1 s2 e2 point over the 2000 line | Cut "Rekha par poore km pehle aate hain, phir bache metre." Added "jaise 2 km 50 m = 2000 + 50 = 2050 m". The board gets a second mark at 2050 "2050 m" (R5). pointAlt now uses 5 km 7 m → 5007 m, so it no longer repeats the point's example. | steady 42, offtopic 54/56 |
| B1 boards' examples never said | One clause each: s1 e3 "jaise 3 km = 3000 m"; s2 e1 "jaise 4 km = 4 × 1000 = 4000 m"; s2 e3 "jaise 4500 m = 4 km 500 m". | steady 14, 36, 46 |
| B2 s2 yourStep caption | "…raasta usse thoda aage jaata hai" → "Board par 0 se 5000 m tak nishaan hain, aur 4000 m par ek nishaan bana hai." | (not requested in the walks) |
| B3 cm answers sent to the km remediation (R6) | s1 e2 and s1 c2: `wrongIfMis` "2000 cm" / "3000 cm" removed. Each now has a `wrongAnswers` entry with its own reason: "2000 cm toh 20 m ho jaate. Metre se cm mein 100 ka guna hota hai; 1000 wali jodi km aur metre ki hai." (3000 cm: "…Ek metre mein sirf 100 cm…"). s2 e3 now targets mixed-concat, with wrongIfMis "6 km 2 m". | Walked by hand, not in the four walks. "2000 cm" at e2 is now graded as named answer 1 (no misconception id), so the walk's help is that reason, then the re-ask "2 m kitne cm hote hain?" (help.js namedReasonOf). "6 km 2 m" at s2 e3 now goes to s2 remediation[1] (6 km 30 m = 6030 m), then "1 km 5 m". |
| B4 e1 pointAlt ended on 1000 strides | → "Ek lambi sadak socho jo theek 1 km, yaani 1000 m, ki hai. Us par 100 m wali daud ek ke peeche ek lagti jaayein, jab tak sadak khatam na ho." | stuck 6, offtopic 8, steering 6 |
| B5 e1 simpler was the point again | → "Har daud 100 m jodti hai; ek-ek daud jodte jao jab tak kul 1000 m na ho jaaye, aur dekho kitni daud lagi." | stuck 8, steering 8 |
| B6 bridge simplers | s1: "1 km mein 1000 m aur 1 m mein 100 cm hote hain. Agla kaam: do unit mein likhi doori ko ek hi unit mein likhna." s2: "Km aur metre wali doori metre mein likhte waqt sau ki khaali jagah par 0 aata hai. Agla kaam: …" | (not requested in the walks) |
| B7 s1 asked step said its own answer | → "1 km ko pehle kis unit mein badlenge?". The hindi form was rewritten to match. C (s2 step): → "Inmein se kise metre mein badalna hai, 4 km ko ya 85 m ko?" | steady 22, stuck 30/32, steady 48 |
| B8 s1 yourStep simpler | → "Board par 250 m ke barabar nishaan bane hain; 1000 m tak jitne nishaan aate hain, utne chakkar lagenge." | stuck 36 |
| B9 told answers that never say the answer | e1: "10 daud lagti hain: 10 × 100 m = 1000 m, jo 1 km hai". e3: "…, isliye sadak 8 km lambi hai" | stuck 12, steady 22 |
| Steering 16 jointRotation | Every card on `noPictureCards` now has a `pictureBoard` (compare) and a `pictureCaption`, except two: 1 km : 1000 m \| 9 km : ? and the like; none draws a key. | steering 14 (no second no-picture line), steady 18, stuck 18, offtopic 26 |

Two cards keep no picture, listed for main's PICTURE_NONE: the asked steps of the s1 and s2 worked examples. Their answers are a unit ("metre") and "4 km". Any honest drawing of the givens shows "m" or "4 km", so it draws the answer.

## C findings
- **Fixed:**
  - captions "kapda", "ghar 0 par" and "1 km ke neeche";
  - pitch is now "lamba" throughout;
  - teachback.why no longer says "isliye 730 nahi".
- **Left:**
  - "kuch kadam" for a 20 m pitch: 20 does not fit the told step's 10 words, and the checker refuses 20 in the simpler;
  - s1 e1's answerBoard;
  - the s3 worked board.

## Keys
No key changed. These were re-solved: e2 and c2 (wrong answers only), s2 e3 (routing), and both asked steps (prompt only).

## Checks
| check | result |
|---|---|
| --standard | 0 |
| plain, --d36 | Only the 8 quick-question errors (passes under S5-4). |
| `--all` | 0 |
| Walk | Matrix rc=0, check rc=0, every gated predicate 0. Offtopic 24/26 do not occur on this walk's paths; they are on main's walk list (M2). |
| Pending | 23 → 20 |
| Tests | The brief's four files: 58 of 58 pass. |

## Hear first
- steady 42
- offtopic 54–56
- steering 14
- stuck 30–36
- steady 18
