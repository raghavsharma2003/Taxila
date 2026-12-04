# Author report: c5-maths-ch02-t02 (round d39)

Full old → new list: `docs/design/round7/rounds/d39/changes/c5-ch02-t02.md`.

**Part 1 (1a, blocks).** `s1 c3 why` "…pehla gap chhota hota, aur is mark se pehle khatam hota" → "yeh mark 1/3 hai; 3 se zyada gap hon toh har gap chhota hota, isliye 1/5 is mark se pehle aata hai" (offtopic 36; §2 steady 38). Sentence changed, board kept. Heard once each: steady 38, stuck 58, offtopic 36, steering 48. `--d36` adds one K1 P note ("1/5" not drawn).

**Part 2 (§2).**
| Row | Change |
|---|---|
| steady 114 "12/7" | teachback `simpler` → "Jawab in do mein se hi ek hai, 7/10 ya 7/12: … dono mein upar 7 hai. …" |
| stuck 76 | rem[0].then `simpler` drops "Neha ke 3, Gopi ke 6" → "…ribbon barabar tab hote jab dono ne utne hi hisse liye hote." |
| steady 2 | hook "Roti ke 4 hisse…" → "Cake ki patti ke 4 hisse karo, doosri ke 8." (point loses "ki"; first turn stays 60) |
| stuck 44 / 4.9 | own step `simpler` (was its `whyAlt` again) → "Aadhi chocolate socho: …" |
| steering 8 / 4.11 | e1 `hindi` → "Agar isi patti ko 8 hisson mein baantein, …" |
| stuck 46-48 | own step `why` → "…isliye bada hissa Sana ko mila" |
| stuck 50 | `helpSpent[1]`, `[2]` no longer end on "koi baat nahi" |

Left: a named "12/7" with its own reason. The teachback grade carries no `wrongAnswers` (`classify.js`), so it is the walk's to add.

**Part 3 (§4).** `asidePark[2]` → "Haan, {aside} ki baat maine sambhaal ke rakhi hai; …"; it replaces "likh li hai" at offtopic 40. `wrap.ack[1]` → "Theek hai, samajh gayi; tumne poori koshish ki." (steady 120, to "thoda mushkil tha"). An ack naming "mushkil" was tried and removed: ack forms also open wrap turn one, before her own "aasaan ya mushkil?". K1: s3 e4's point board marks 1/4 and 2/8, and its answer board adds 4/8 (steady 94, 96). Left: steady 98. Marking the worked board would draw the told step's result early.

**Part 4.** 175 help wordings checked: 40 reached in the walk (read against `held`), 135 against their own boards. Captions were read against the views they describe; no renderer view was seen. Ten changed:
- Four "khaali"/"rangeen" hints over unshaded boards: s2 c3, s2 rem[1].then, s2 rem[2].then, s3 rem[0].then.
- s3 e3 `simpler` was untrue of its board.
- s3 rem[2].then `simpler` was its `whyAlt` again.
- Four told reasons now place the answer: s2 e3, s2 rem[2].then, s3 c3 (steady 112), s3 rem[2].then.

Confirms and worked answers: checked, left as they were.

**Re-solved:** s1 c3, s1 e1, s1 own step, s2 rem[0].then, the teachback, s3 e4 with its answer board, and the six part-4 cards. No key or accept list changed.

**Checks.** The checker passes plain, `--standard` and `--d36`, all exit 0. The only differences are the P note above and W6 44 → 45. `--all` exits 1 from other authors' in-flight scripts (c4-ch05-t01, c5-t03, c6-ch06-t01, c6-ch07-t01); mine is ok. Walk and check-run: exit 0, gated predicates all 0. Tests: 57 pass, 1 fail. The failure is `tests/r8-picture-turn.test.mjs:46`: the `measured@1` count went 21/22 → 22/23. My script has no `measured@1`, so another author moved it. No test pins my old words.

**Commits:** a99f31810, 0eb73f5e1, 4382de366, b3fd009bb, bef3b066b (report).

**Least sure. Please hear these first:**
- steady 2: the cake hook.
- steady 120: does the ack hear "thoda mushkil tha"?
- steady 114: does the teachback `simpler` meet the reversed fraction?
- stuck 38: the own-step wording.
- stuck 10 and steering 8: the Hindi form.
- offtopic 36: the told reason.
