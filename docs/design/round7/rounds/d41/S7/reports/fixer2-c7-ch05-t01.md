# Fixer, second pass: c7-ch05-t01

Old → new for every field: `../changes/c7-ch05-t01.md`, "Fixer, second pass". Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/fixer-c7-ch05-t01/f2w1/`.

## The second reader's rows
| # | Now | Heard at |
|---|---|---|
| B1 | The s1 worked simpler states the relation only: "Do angle milkar 180° hain, aur bada wala chhote se 30° zyada hai." | offtopic 18 |
| B2 | The s2 worked crossing is redrawn (ends B, A, D, C; 58°), so AOC and COB are angles 1 and 2. The "?" is on COB, the angle asked. The step's resultBoard draws 58°, 122° and the 180° arc | steady 56–58 |
| B3 | The asked steps say their numbers. s1: "180° mein se bade angle ka extra 30° hata dein…". s2: "AOC 58° ka hai, aur AOB seedhi line hai. COB kitna hai?" Both Hindi forms carry them too | steady 14, 56 |
| B4 | sayAlt (book, true over any board) and simpler ("…tabhi hain jab unka jod poora 180° ho…") now say two different things | steering 16–18 |
| B5 | The s2 remediation[0] sayAlt leads to 180° from the given angle | stuck 64 |
| B6 | The remediation now opens on its own move: "X ko kitna bhi ghumao: …" | stuck 60 |
| B7 | afterAside[0]: "Achha, ab wapas apne sawaal par chalte hain." | stuck 52 |
| B8 | asidePark[2]: "…maine yaad rakhi hai…", which KEPT_PARK now takes | offtopic 38 |
| First reader's B3 field | s3 remediation[0].simpler: "Ek bhuja share karne wala…" | — |

- **C fixed:** the told step now says "bache 150° ke dono hisse" (steady 16); "bagal wale sirf 90° par barabar"; the c3 Hindi form says "ek taraf ka angle".
- **C left:** the "Wah" after the go-on line is the walk's; the tester view at the asked step is the walk's.

## M9 rows
| Kind | What was done |
|---|---|
| Worked values not drawn (6) | Fixed. s1 steps get resultBoards: a straight crossing split 30°/150°, and a compare of 150° ÷ 2 = 75°. s2 gets the redrawn crossing. The own-step whys say only what their boards draw |
| A posed step with no resultBoard | Fixed (s2) |
| Hindi overlap over 50% (9) | Fixed: written in other words ("khula hissa", "chauraahe") |
| Cards ending on another card's sentence (4) | Fixed: s3 c2, c3 and remediation[1] and [2] cards end on their own sentence |
| Hint leaves one option (s2 c3) | Fixed |
| Picture rows (26) | 25 fixed with an authored pictureBoard and caption. Most draw the given angle beside the straight angle it shares; the naming cards get the X redrawn flatter or at another slant; s2 c2 and the remediation[1] card name the equal pair "x"; s3 e2 gets two half turns |
| Picture row s1 c3 | Listed for main (M8): two equal angles on a straight line always draw a right angle, which is the key. No PICTURE_NONE entry |

New side rows were fixed as well: the remediation fit (s3 remediation[1] card shortened to 48), the "angle/kon" twin, and W2 on the s2 crossing.

## Keys re-solved
- s1 asked step: 150°.
- s2 asked step: COB 122°, own step BOD 58° (the redrawn board was checked against the template: at 1 = 58 = AOC, at 2 = 122 = COB, at 3 = 58 = BOD).
- s3 c2: 116°; c3: 55°; remediation[1] card: haan; remediation[2] card: 102°.

## Checks
- **Member checker:**
  - Without the pictures list, plain, `--standard`, `--d36`, `--d33`, `--d34` and `--d35` pass. `--d32` fails one line: s1 c3's picture, because `--d32` turns the picture rule on.
  - On the full six lists, all seven modes give that one line and nothing else.
- **Real checker:** `--standard` passes. `--all` exits 0. `check.mjs` is untouched.
- **Walk:** matrix rc 0, check rc 0, no gated row, 16 pending.

## Third reader, hear first
1. The redrawn s2 crossing: steady 56–58, stuck 78, offtopic 60.
2. The s1 asked step and its told step: steady 14–18, stuck 20.
3. The picture turns: steady 18; offtopic 26; steering 14–16.
4. The new Hindi forms ("khula hissa"); no child reaches them.
5. s2 remediation[0] at the 140° card: stuck 60–64.
