# Author report, d39: c6-maths-ch07-t03 (staged)

Full old → new list: `docs/design/round7/rounds/d39/changes/c6-ch07-t03.md`.

## Part 1 (blocking rows)
| Old → new | Row |
|---|---|
| s3 `remediation[0].say` → "Upar 48 ÷ 2 = 24 hua, aur neeche 66 ÷ 2 = 33. Ek bhaag ke baad bhi 1 se bada common factor bacha ho sakta hai; jab tak bache, aur bhaag do."; its card → "Ab 24/33 ko lowest terms mein likho." | s1 row 1. The sentence now speaks the board. I kept the board because it shows the first division the child carries on from. |
| s1 c1: Pooja 5/6 → ?/12 (key 10) → 3/5 → ?/10 (key "6 hisse"; accept, boards, why, simpler rewritten) | s1 row 2 |
| teachback answerBoard added (21/27 and 28/36 divided down to 7/9) | s1 row 3; steady 82 holds it |
| s1 `remediation[0].simpler` → "Rangeen hisse bhi patti ke hi hisse hain. Jab har hissa kata, toh rangeen hisse bhi kate." | s1a; now said (stuck 42, steering 22) |

## Part 2
- The told returns now keep what the child told (`asideReturn[1]`, `[2]`; `[2]` opens on a back-to word).
- stuck 72's simpler now names 14 and 35 itself.
- The Hindi form no longer repeats the hint.
- `pointAlt` uses a chocolate instead of the strip.
- The offtopic 26 caption no longer recites the givens.
- The offtopic 58 and stuck 62 `whyAlt` lines are rewritten.
- The frames "Kaatne par" and "Tumhari baari:" are gone.
- The park line no longer says "kaam", and `afterAside[0]` is rewritten.
- "jud" for joining parts is now "mil".
- s2's worked reason is rewritten. Two longer versions were dropped by the walk; the one kept is said.

## Part 3
- s2 e1 has an answer board (the 3/4 strip labelled 15/20).
- s1 c1 is 6 words shorter.
- Not done: answer boards for the s3 cards. The checker's figure rule refuses them, and 4.13 says that rule is written first. 4.5 has no script field to write into.

## Part 4
- 148 of 169 help wordings name a figure, a number or a pointer word. I read each one against the board it is said over.
- Changed: two "Dekho …" simplers that point at a number their board does not draw (s2 e1, s2 c2), and four near-copies that the walk would treat as already said and skip.
- No screen to check against: s3 remediation[0] (no child reaches it; only the SC2 rule checks it) and the s3 e1 card (it has no board of its own).
- Left as is: s2 step 2 accepts "7 se guna" and its confirm says only the method. Its result is the answer to the child's own step, so saying it would give that away.

Re-solved: s1 c1 (6). The s3 remediation card (8/11) and the teachback (7/9) keep their keys.

## Live-only rules
I copied nothing into `data/lesson-scripts`. In my scratch folder I made two folders of symlinks: one with the six live scripts plus this staged script, one with the six alone. I ran the 40 tests that read `data/lesson-scripts` from the working folder against each.
- Before the fix, SC2 refused this script.
- After it: 560 pass and 2 fail. The same 2 fail without this script: `tests/r8-d37-054c.test.mjs:482` (pins c5-maths-ch02-t02's words) and `tests/r8-picture-turn.test.mjs` P6 (the `measured@1` count).
- Could not be checked without moving the file: code that finds the live folder by its own module path, and `tests/r7-dry-matrix.test.mjs`.

## Gates
- Checker plain, `--standard` and `--d36`: ok. `--all`: exit 0.
- Offline walk: exit 0, every gated predicate 0.
- Done-means tests: 57 pass, 1 fail. The failure is P6 (`measured@1`). It is not from this script, which has no measured board.

## Commits
6bcc8e2ac, 153853fc1, 5ebe3daf4, 34d1d7af6, plus the report commit.

## Least sure (hear first)
1. stuck 42 and steering 22: the new simpler said over the 5/6 card's two strips.
2. steady 38 and offtopic 44: "Jaisa kaha tha, ab cricket ki baat sunti hoon: usmein tumhare saath aur kya hua?" said after a side-topic the child liked rather than told.
3. stuck 6: the chocolate pointAlt said over the strips.
4. steady 26: whether 3/5 → 6/10 is far enough from the 5/6 → 10/12 follow-up card.
