# Third fixer: c5-maths-ch02-t02 (from the third read)

Every B fixed; none left. "f3-": `drives/c5-ch02-t02-fixer-3.json`.

| Row | Old → new | Heard (before / it / after) |
|---|---|---|
| B1 yourStep `why` | "…Raju ne sirf 3 khaye jabki Meena ne 5" → "Hisse sab barabar hain, aur Raju ke 3 hisse Meena ke 5 se kam, isliye kam Raju ne khaya." | f2-s2ys-mis 36 "…jo pehle ruk gaya, usne kam khaya…" / 38 (28w) / 40 next card. s2ys-pn 34 / 36 (23w) / 38 `whyAlt` "…khaana barabar nahi" |
| B2a s3 e1 point `simpler` | "Pehli patti 3/5 hai; doosri mein rangeen utne hi, par kul hisse badal gaye…" → "Patti ke ek hisse par ungli rakho: woh 1/5 hai. Socho, 8 hisson wali patti ka ek hissa kitna, aur aise 3 kitne." | s3e1-pn 44 health bar (`pointAlt`) / 46 (39w; held: only `fraction-parts@1` 5/3, the bars come at the card) / 48 "Rangeen wahi 3, par hisse ab 8…". t-s3e1-chk2 44 / 46 (42w) / 48. f3-s3e1-wa 44, 46 / 48 / 50 |
| B2b s1 c3 `simpler` | "Socho is mark par kaunsa number aayega…" → "Line ko roti socho; 1/5 ka hissa 0 se kahan tak jayega, dhoondo." | s1c3-wa-mark_par 18 "…yaani 1/3…" / 20 (21w) / 22 told reason. offtopic 34 `whyAlt` "…socho 5 gap kaise honge" / 36 (45w) / 38. Also s1c3-pn 18, s1c3-ask 18, s1c2-pn 22, f3-s1c3-mark-pn 20 |

**Checks on each:** it says what was asked; the answer comes after its reason (B1); each second help is another way in (B2a: one part as a unit, not the count of coloured/all that the `pointAlt` and the card's `simpler` give; B2b: the roti, not the mark's number or the 5 gaps); none is the next turn's sentence; none gives the answer.

On the way, the checker turned down three drafts: one asked a question, one used "kadam" (the lesson's word is "gap") and a bare "5", and one had "ungli se" (read as counting below the class). One more: "cake" in B1 pointed at a round whole over a line.

**C fixed:** steady 110 → "Imran ke hisse Anjali walon se dugne, isliye…" (44w; "do guna bade hain" made it 47). **Left:** the 54-word returns (the walk's); "kyunki…isliye"; r-s1c1-pic.

**Keys re-solved:** s2 yourStep (3/8 < 5/8 → Raju), s3 e1 (3/8), s1 c3 (1/5 < 1/3 → mark se pehle), s3 c2 (5/6 > 5/12 → Imran). No key, accept list or board changed.

**Checks:** checker plain, `--standard`, `--d36` exit 0, output identical to before; `--all` exit 0. Walk exit 0, `check-run` exit 0, the same as before. Every earlier drive file's `check-run` lines are unchanged except the changed text. Every changed row is 45 words or fewer. Tests (the brief's four): 57 pass, 1 fail. The failure is the old pin `r8-picture-turn` P6 `wholes@1` 27/27, which the second fixer also reported. f3-s2ys-barabar never reaches B1, because "barabar" routes to remediation.

**Commits:** 3f9a9503b, and this report.

**A fourth reader first:** offtopic 36; s1c3-wa-mark_par 20; s3e1-pn 46; f3-s3e1-wa 48; f2-s2ys-mis 38; steady 110.
