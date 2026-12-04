# Author report: c6-maths-ch06-t01 (live, class 6 perimeter), round d39

Old → new in full: `changes/c6-ch06-t01.md`.

## Part 1 (section 1a, last row; section 1 has none)
| Old → new | Row |
|---|---|
| `asidePark[2]` "…hum zaroor karenge, bas thodi der mein." → "Mazedaar, {aside} ki baat maine yaad rakh li hai, thodi der mein zaroor karenge." | pair run d38a offtopic 40. Said at offtopic 40 instead of "maine likh li hai"; true as a first park too. |

## Part 2 (section 2)
| Old → new | Row |
|---|---|
| step 1 confirm "…teeno bhujaon ka jod." → "…jod: 8 + 9 + 14 = 31 m.", over a new `resultBoard` (unrolled 8-9-14, total 31); the own step gets the worked triangle as its `board` (checker rule) | steady 23-24 (drops "31 metre"); walked steady 24, offtopic 18, steering 36 |
| PQRST `then.simpler` "Board par paanch naap…" → "Pehle PQ, QR aur RS jodo, phir ST aur TP alag se jodo; aakhir mein dono jod milao." | steady 8, stuck 44; walked steady 8, stuck 40, steering 16 |
| park `checks[0].simpler` → four ropes tied end to end; sticker `then.simpler` → "Yeh do kadam ka sawaal hai: …" | offtopic 36, 46 (not reached today) |
| "Yahan kitaab ki jagah kyari hai." → "Kyari wala sawaal bhi bilkul aisa hi hai." | stuck 32 |
| greetSimpler "chaaron taraf ka poora kinaara naapenge" → "naapenge ki kisi shape ka poora kinaara kitna lamba hai" | clause 14 |
| side's "lambai" → "naap" (skill 1, 6 fields); skill 3's one "baad" card → "taar" | two words for one thing |

Left: parimap / kinaara / chakkar (each names its own thing; renaming is the whole-lesson rewrite).

## Part 3 (section 4)
`wrap.ack` (4.5, steady 100). The forms are now "Achha, sun liya; mushkil lagna bhi theek hai." (hard), "Theek hai, samajh gayi, batane ka shukriya." (neutral) and "Tumhare saath yeh paath poora hua, shukriya." (liked). Checked with the walk's `ackFitting`: hard, liked and neutral answers each get their own form. Teachback answer board already there; 4.2/4.6 are the shared replies file.

## Part 4
144 of 155 help wordings name a figure, number or board; each is listed in the changes file. Six changed: rem s1[1].sayAlt said "1 m wale square" over cm rectangles; rem s3[1].say named a "plot" over the khet card; s1 step 2's `simpler` and rem s3[0].`simpler` repeated their own why/say (dead text); s3 e2's `why`/`whyShort` now name the breadth. None lacked a screen.

Re-solved (key and accept untouched): s1 c1 26 m, s3 c1 21 m, s3 e2 10 m, s1 worked 31 → 4 m.

## Gates
Checker plain/--standard/--d36 pass as before (F lines differ only in remediation word counts). `--all` exits 1 on c5-maths-ch02-t03 (another author's), not mine. Offline walk exit 0, gated predicates 0; the 13 pending flags unchanged.

Tests: 57 pass, 1 fails: `tests/r8-picture-turn.test.mjs:126` pins `"measured@1": "21/22"`, now 22/23 from my new own-step board (passes with ac2d83007's file). Not edited.

## Commits
6d1d374c7 (part 1), 9c4283e17 (part 2), 541c5fa89 (part 3), 62c59e76c (part 4), and this report.

## Least sure (hear first)
1. steady 24 / offtopic 18: the confirm now says 31 m, so the own step is a subtraction. The two boards the checker required change the worked example's screens.
2. offtopic 40: "Mazedaar, …yaad rakh li hai…" is said to a child repeating herself.
3. steady 100/102: the wrap's replies; the liked form thanks, it does not echo what she liked.
4. rem s3[0].simpler re-uses skill 2's two-pairs image (not walked).
