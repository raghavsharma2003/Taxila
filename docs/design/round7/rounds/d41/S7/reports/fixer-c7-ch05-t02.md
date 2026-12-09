# Fixer report, d41 S7: c7-ch05-t02 (first pass: the cold read and main's M9)

Old → new is under "Fixer" in `../changes/c7-ch05-t02.md`. The walk is at `/tmp/claude-0/s/312180774066/scratchpad/s7/fixer-c7-ch05-t02/walk3/`.

## The reader's rows
| row | done | now heard |
|---|---|---|
| A1 | Fixed. s2 c3 draws two rectangles, "seedha frame" and "tirchha frame" (copy 2 turned). The answer board adds the tester, turned with the frame. The picture shows the tester on the straight frame. | steady 60, offtopic 74 |
| A2 | Fixed. "Is 20 cm chaude page par bhi yeh do lines…" → "Ek 20 cm chaude page par do seedhi lines kahin nahi milti." | steady 14, stuck 16, offtopic 10 |
| B1 | Fixed. "l se 90° par khadi hain" → "l se 90° par milti hain". | steady 80 |
| B2 | Fixed. The whyShort is now "seedhi crease ka 180° do barabar hisson mein nahi bata". | steady 66 |
| B3 | Fixed. The whyShort is now "doori daayein taraf ghat rahi hai, 5 se 4.6 cm". | (not reached) |
| B4 | Fixed. The close's why is "baayein ki doori daayein se zyada hai, yaani doori badli, toh m parallel nahi". The answer is "m, l ke parallel nahi hai; parallel ke liye doori dono jagah barabar chahiye". | steady 74 |
| B5 | Fixed. s2 e1: the straight line minus 90° (pointAlt and simpler). s2 e3: count on from 86° to 90°, with a set-square pointAlt. s1 e3: 10 cm for each 1 cm of gap. s1 e1: the ladder rungs pointAlt, plus a `wrongAnswers` entry for "3 cm". | stuck 64; offtopic and steering 54; stuck 26; stuck 6, offtopic 4 |
| B6 | Fixed. "…kya badalta hai aur kya wahi rehta hai; parallel wahi batata hai jo wahi rehta hai". | stuck 32 |
| B7 | Fixed. The s1 remediation[0] sayAlt is a gap opening 5 cm to 6 cm; its simpler is new. s3 remediation[0] and [1] and s2 remediation[1] have new simplers. | stuck 40, 42 |
| B8 | Fixed. asidePark[2] is now "{aside} ki baat maine sambhaal ke rakhi hai…". | offtopic 38 |

**C fixed:**
- One spelling: tirchha, tirchhi, tirchhe.
- "ruler" for "scale".
- s1 c2 now names the wrong answer "6 cm".
- The s1 e3 and s3 e3 pictures no longer do the card.

**C left:**
- s2 c2 still says "perpendicular se alag". "nahi" would print the key.
- EF is a line in one card and a segment in another.
- The s1 worked example is like e2.
- The good-fold picture on s3 e1.
- The s2 close's 120 (now drawn by a mark on the own step's answer board).

## Main's M9 (40 rows)
- **Pictures (21): all fixed.** Each card got a pictureBoard and a caption:
  - compare@1 `scale` bars;
  - `angle@1` with the tester;
  - `shape@1` with the tester (straight, or turned);
  - `lines@1` parallel.

  None draws its key. No card is listed for main.
- **Hindi forms (12): fixed.** They are reworded with "lakeer", "faasla" and "antar".
- **Values over boards (3): fixed.**
  - The clock's own step now sits on an angle@1 board, and its answer board marks 120°.
  - "3:00" is now "3 baje".
- **Point turns over 62 (2): fixed.** The s3 e2 and e3 points are cut.
- **Teach-back reask (1): fixed.** It now names both options.

## Keys solved again
40 cm, koi nahi, 120°, 95°, 8 cm, nahi (s3 own step), parallel. None changed.

## Checks
- `s7-member-check.mjs`, all seven modes: 0. The member checker without the pictures list also gives 0.
- Real `--standard`: 0.
- `--all`: exit 0.
- Walk: matrix rc 0, check rc 1. Only steering 16/18 is left (M4 kind (a)).
- Tests: the brief's four test files, 58 of 58 passed.

## Hear first
1. s2 c3's two frames (steady 60, offtopic 74–78).
2. The s3 close (steady 74).
3. The s2 e3 and s1 e3 help (offtopic 54, stuck 26).
4. The clock's own step on its angle board (steady 50–52).
5. The new pictures, especially s3 c1: a straight tester that does not fit the turned square.
