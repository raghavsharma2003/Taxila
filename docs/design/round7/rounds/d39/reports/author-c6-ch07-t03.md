# Author report, d39: c6-maths-ch07-t03 (staged)

Full old → new list: `docs/design/round7/rounds/d39/changes/c6-ch07-t03.md`.

## Part 1 (blocking rows)
| Old → new | Row |
|---|---|
| s3 `remediation[0].say` "Ek baar bhaag dene ke baad bhi…" → "Upar 48 ÷ 2 = 24 hua, aur neeche 66 ÷ 2 = 33. Ek bhaag ke baad bhi 1 se bada common factor bacha ho sakta hai; jab tak bache, aur bhaag do."; its card "48/66 ko 2 se bhaag diya toh 24/33 aaya. …" → "Ab 24/33 ko lowest terms mein likho." | s1 row 1. The say speaks its board; the board stays (it shows the division the child continues). |
| s1 c1 Pooja 5/6 → ?/12 (key 10) → 3/5 → ?/10 (key "6 hisse"; accept, board, answerBoard, why, simpler re-authored) | s1 row 2 |
| teachback: answerBoard added (21 ÷ 3, 27 ÷ 3 = 7/9; 28 ÷ 4, 36 ÷ 4 = 7/9) | s1 row 3; steady 82 now holds it |
| s1 `remediation[0].simpler` → "Rangeen hisse bhi patti ke hi hisse hain. Jab har hissa kata, toh rangeen hisse bhi kate." | s1a row 2; now said (stuck 42, steering 22) |

## Part 2
Told returns keep what was told (`asideReturn[1]`, `[2]`, the second on a back-to opener); stuck 72's simpler names 14 and 35 itself; Hindi form not the hint again; `pointAlt` a chocolate, not the strip; offtopic 26 caption no longer recites givens; offtopic 58 and stuck 62 whyAlts rewritten; "Kaatne (ya milane) par" and "Tumhari baari:" frames gone; park without "kaam", afterAside[0] "Achha, ab bhinn par lautte hain."; "jud" for joining parts → "mil"; s2 worked why "teen hisse hain, aur har ek mein 56 ÷ 8 = 7 page: 3 × 7 = 21" (two longer forms were dropped by the walk at steady 60; this one is said).

## Part 3
s2 e1 card answerBoard (3/4 strip labelled 15/20; 4.13/4.14). s1 c1 is 6 words shorter (4.1). Left: compare answer boards for the s3 cards — the checker's figure rule refuses them (order 4.13: rule first); 4.5 has no script form; `asidePark[2]` is already the kept form.

## Part 4
169 help wordings; 148 name a figure, number or pointer; each read against its own board, or the follow-up card's board for remediation wordings, and, in the walk, the held screen where a child reaches it. Changed: two "Dekho …" simplers over boards without that number (s2 e1, s2 c2); four near-copies the walk would skip as said (s1 e3 simpler, s2 rem1 simpler, s3 rem0.then simpler, teachback simpler). No screen seen: s3 remediation[0] (no child reaches it; checked by the SC2 rule only); s3 e1 card has no board of its own. Left: s2 worked step 2 accepts "7 se guna" and confirms the method only (its result is the own step's answer).

Also: s2 e2 `pointAlt` hi changed "judte" → "milte"; its en already said "join" and was left. Re-solved: s1 c1 (3/5 = 6/10 → 6); s3 rem0 card (24/33 → 8/11, unchanged); teachback (7/9, unchanged).

## Live-only rules
Nothing copied into `data/lesson-scripts`. A symlink mirror in my scratch folder (`mirror-with`: the six live scripts plus a link to this staged file; `mirror-base`: the six) ran the 40 tests that read `data/lesson-scripts` from the working directory. Before the fix SC2 (`tests/r7-board-ref.test.mjs`) refused the script ("c6-maths-ch07-t03-m-stop-early"); after it: 560 pass, 2 fail, and the same 2 fail in `mirror-base` without this script (`tests/r8-d37-054c.test.mjs:482`, pins c5-maths-ch02-t02's words; `tests/r8-picture-turn.test.mjs` P6, the `measured@1` count). So nothing live-only fails for this script.
Not checkable without moving: anything that reads the live folder by module path, and `tests/r7-dry-matrix.test.mjs` (counts baseline; the closing builder's).

## Gates
Checker plain, `--standard`, `--d36`: ok (as before). `--all`: exit 0 (one mid-round run failed on c5-maths-ch02-t03, another author's uncommitted work). Offline walk: exit 0, every gated predicate 0. Done-means tests: 57 pass, 1 fail, `tests/r8-picture-turn.test.mjs` P6 — `measured@1` 21/22 → 22/23, not my script (it has no measured board).

## Commits
6bcc8e2ac, 153853fc1, 5ebe3daf4, 34d1d7af6; this report in the commit after.

## Least sure (hear first)
1. stuck 42 / steering 22: the new one-side simpler said over the 5/6 card's two strips.
2. steady 38 and offtopic 44: "Jaisa kaha tha, ab cricket ki baat sunti hoon: usmein tumhare saath aur kya hua?" after a liked (not told) side-topic.
3. stuck 6: the chocolate pointAlt said over the two-strip board, then the 3/4 card.
4. s1 c1 (steady 26): is 3/5 → 6/10 far enough from the 5/6 → 10/12 follow-up card (both cut each part in 2)?
