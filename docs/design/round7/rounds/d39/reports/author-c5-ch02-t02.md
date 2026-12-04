# Author report: c5-maths-ch02-t02 (round d39)

Full old → new list: `docs/design/round7/rounds/d39/changes/c5-ch02-t02.md`.

**Part 1 (1a, blocks).** `s1 c3 why`: "…pehla gap chhota hota, aur is mark se pehle khatam hota" → "yeh mark 1/3 hai; 3 se zyada gap hon toh har gap chhota hota, isliye 1/5 is mark se pehle aata hai" (offtopic 36; also §2 steady 38). I changed the sentence, not the board: the 1/3 answer board stays. Heard once each: steady 38, stuck 58, offtopic 36, steering 48. `--d36` prints one new P note (a K1 note: "1/5" is not drawn).

**Part 2 (§2).**
| Row | Old → new |
|---|---|
| steady 114, "12/7" | teachback `simpler` → "Jawab in do mein se hi ek hai, 7/10 ya 7/12: dono se 7 hisse liye, isliye dono mein upar 7 hai. …" |
| stuck 76 | rem[0].then `simpler` "…Neha ke 3, Gopi ke 6." → "Dono ribbon 7 hisson mein kate hain, toh sirf hisse ek size ke hain; ribbon barabar tab hote jab dono ne utne hi hisse liye hote." |
| steady 2 | hook "Roti ke 4 hisse karo…" → "Cake ki patti ke 4 hisse karo, doosri ke 8." The point loses "ki", so the first turn stays at 60 words |
| stuck 44 / 4.9 | own step `simpler` (was its `whyAlt` again) → "Aadhi chocolate socho: …" |
| steering 8 / 4.11 | e1 `hindi` → "Agar isi patti ko 8 hisson mein baantein, …" |
| stuck 46-48 | own step `why` → "…isliye bada hissa Sana ko mila" |
| stuck 50 | `helpSpent[1]`, `[2]` no longer end on "koi baat nahi" |

Left: a named "12/7" with its own reason. The walk's teachback grade carries no `wrongAnswers` (`classify.js` scriptCheck), so that is the walk's to add.

**Part 3 (§4).** `asidePark[2]` → "Haan, {aside} ki baat maine sambhaal ke rakhi hai; …". It now replaces "likh li hai" at offtopic 40. `wrap.ack[1]` → "Theek hai, samajh gayi; tumne poori koshish ki." (steady 120, said to "thoda mushkil tha"). I tried an ack that named "mushkil" and took it out: ack forms also open wrap turn one, before her own "aasaan ya mushkil?" question. 4.14 K1: the s3 e4 point board now marks 1/4 and 2/8, and its answer board also marks 4/8 (steady 94, 96). Left: steady 98, the worked board's 1/3 and 1/7. Marking them would draw the told step's result before it is told.

**Part 4.** I checked 175 help wordings. 40 are reached in the walk and were read against `held`; the other 135 were read against their own board. Captions were read against the views they describe: no renderer view was looked at. Ten changed:
- Four said "khaali" or "rangeen" over unshaded posing boards: s2 c3, s2 rem[2].then, s2 rem[1].then, s3 rem[0].then.
- s3 e3 `simpler`: "do-do hisse hain" was untrue of the board.
- s3 rem[2].then `simpler` was its `whyAlt` again.
- Four told reasons now place the answer: s2 e3 (Mona), s2 rem[2].then (9/10), s3 c3 (8/9, heard steady 112), s3 rem[2].then (5/6).

Confirms and worked answers were checked and left as they were.

**Re-solved:** s1 c3, s1 e1, s1 own step, s2 rem[0].then, the teachback, s3 e4 with its answer board, and the six part-4 cards. Each was solved from its words and its board; no key or accept list changed.

**Checks.** The checker passes plain, `--standard` and `--d36`, all exit 0. The only differences are the one P note above and "W6 left to turn time on 45" (it was 44). `--all` exits 1, from other authors' in-flight scripts: c4-ch05-t01, c5-t03, c6-ch06-t01, c6-ch07-t01; mine is ok. Offline walk: exit 0, check-run exit 0, every gated predicate 0. Tests: 57 pass, 1 fail. The failure is `tests/r8-picture-turn.test.mjs:46` (P6): the `measured@1` count went 21/22 → 22/23. My script has no `measured@1`, so another author's script moved it. No test pins my old words.

**Commits:** a99f31810 (part 1), 0eb73f5e1 (part 2), 4382de366 (part 3), b3fd009bb (part 4), plus this report.

**Least sure. Please hear these first:**
- steady 2: is the cake hook a cooking image a child pictures? It is "cake ki patti", then "Yeh patti".
- steady 120: is "tumne poori koshish ki" heard as hearing "thoda mushkil tha"?
- steady 114: does the teachback `simpler` meet the reversed fraction?
- stuck 38: the "aadhi chocolate" own-step wording.
- stuck 10 and steering 8: the Hindi form.
- offtopic 36: the told reason.
