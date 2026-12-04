# Author report: c6-maths-ch06-t01 (live, class 6 perimeter), round d39

Full old → new list: `docs/design/round7/rounds/d39/changes/c6-ch06-t01.md`.

## Part 1 (section 1a, last row; section 1 has none)
| Old → new | Row |
|---|---|
| `asidePark[2]` "Mazedaar, {aside} ki baat hum zaroor karenge, bas thodi der mein." → "Mazedaar, {aside} ki baat maine yaad rakh li hai, thodi der mein zaroor karenge." | pair run d38a offtopic 40. The walk now says it at offtopic 40 in place of "maine likh li hai". It is also true as a first park. |

## Part 2 (section 2)
| Old → new | Row |
|---|---|
| step 1 confirm "…teeno bhujaon ka jod." → "…jod: 8 + 9 + 14 = 31 m." + a new `resultBoard` (the unrolled 8-9-14 line, total 31) + the own step's own `board` (the worked triangle, which the checker requires once a result board exists) | steady 23-24 (drops "31 metre"). Walked over the line: steady 24, offtopic 18, steering 36 |
| PQRST `then.simpler` "Board par paanch naap…" → "Pehle PQ, QR aur RS jodo, phir ST aur TP alag se jodo; aakhir mein dono jod milao." | steady 8, stuck 44 (said at steady 8, stuck 40, steering 16) |
| park `checks[0].simpler` → four ropes tied end to end; sticker `then.simpler` → "Yeh do kadam ka sawaal hai: …" | offtopic 36, 46 (not reached today) |
| "Yahan kitaab ki jagah kyari hai." → "Kyari wala sawaal bhi bilkul aisa hi hai." | stuck 32 |
| greetSimpler "chaaron taraf ka poora kinaara naapenge" → "naapenge ki kisi shape ka poora kinaara kitna lamba hai" | clause 14 |
| a side's "lambai" → "naap" (5 fields of skill 1, park prompt); skill 3's one "baad" card (84 m garden) → "taar" | two words for one thing |

Left: parimap / kinaara / chakkar. Each one names its own thing, and the cited sentences tie them together on purpose. Changing them is a rewrite of the whole lesson.

## Part 3 (section 4)
`wrap.ack` (4.5, steady 100). The forms are now "Achha, sun liya; mushkil lagna bhi theek hai." (hard), "Theek hai, samajh gayi, batane ka shukriya." (neutral) and "Tumhare saath yeh paath poora hua, shukriya." (liked). I checked them with the walk's `ackFitting`: "thoda mushkil tha", "aasaan laga" and a neutral answer each get their own form. The closing question already has an answer board. 4.2 and 4.6 are in the shared `lesson-aside-replies.json` (not mine). I made no change for K1 (4.14).

## Part 4
I checked 144 wordings that name a figure, number or board (155 help fields in all) and listed each one in the changes file. Six changes: rem s1[1].sayAlt said "1 m wale square" over cm rectangles; rem s3[1].say named a "plot" over the khet card; s1 step 2's `simpler` and rem s3[0].`simpler` repeated their own why/say (dead text); s3 e2's `why`/`whyShort` now name the breadth. I found no wording I could not see a screen for. A shape@1 board with no side has no second view, so those captions describe the board itself.

Re-solved (key and accept untouched): s1 c1 26 m, s3 c1 21 m, s3 e2 10 m, s1 worked 31 → 4 m.

## Gates
The checker passes plain, --standard and --d36 as before. Its only F-line difference is the remediation word counts: s1[1] sayAlt + card 57 → 55, s3[1] say 23 → 22. `--all` exits 1 on c5-maths-ch02-t03 (another author's script in flight), not on mine. The offline walk exits 0 with every gated predicate 0. The 13 pending flags are the same as before.

Tests: 57 pass, 1 fails. `tests/r8-picture-turn.test.mjs:126` pins `"measured@1": "21/22"` and now gets 22/23. That is my script's new own-step board: with ac2d83007's file it passes. I did not edit the test.

## Commits
6d1d374c7 (part 1), 9c4283e17 (part 2), 541c5fa89 (part 3), 62c59e76c (part 4), and this report.

## Least sure (hear first)
1. steady 24 / offtopic 18: the confirm now says 31 m, so the own step is a subtraction. The checker made me add the result board and the own-step board, and that changes what is on screen through the worked example.
2. offtopic 40: "Mazedaar, …yaad rakh li hai…" is said to a child repeating herself.
3. steady 100/102: the wrap's two replies. The liked form thanks the child and does not repeat back what she liked.
4. rem s3[0].simpler (two pairs) re-uses skill 2's point image; it was not reached in the walk.
