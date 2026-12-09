# Third fixer: c5-maths-ch02-t02

Every B fixed. "f3-" rows: `drives/c5-ch02-t02-fixer-3.json`.

| Row | Old → new | Heard (before / it / after) |
|---|---|---|
| B1 yourStep `why` | "…Raju ne sirf 3 khaye jabki Meena ne 5" → "…aur Raju ke 3 hisse Meena ke 5 se kam, isliye kam Raju ne khaya." | f2-s2ys-mis 36 "…jo pehle ruk gaya, usne kam khaya" / 38 / next card. s2ys-pn 34 / 36 / `whyAlt` "…khaana barabar nahi" |
| B2a s3 e1 point `simpler` | "Pehli patti 3/5 hai; doosri mein rangeen utne hi…" → "Patti ke ek hisse par ungli rakho: woh 1/5 hai. Socho, 8 hisson wali patti ka ek hissa kitna, aur aise 3 kitne." | s3e1-pn 44 health bar / 46 (held: only the 5-part strip) / "Rangeen wahi 3, par hisse ab 8…". Same at t-s3e1-chk2 46 and f3-s3e1-wa 48 |
| B2b s1 c3 `simpler` | "Socho is mark par kaunsa number aayega…" → "Line ko roti socho; 1/5 ka hissa 0 se kahan tak jayega, dhoondo." | s1c3-wa-mark_par 18 "…yaani 1/3…" / 20 / told reason. offtopic 34 "…socho 5 gap kaise honge" / 36 / 38. Also s1c3-pn 18, f3-s1c3-mark-pn 20 |

**Checks:** each says what was asked. In B1 the answer comes after its reason. Each second help is a new way in: B2a takes one part as a unit, and B2b uses the roti rather than the mark's number or the gaps. None is the next turn's sentence, and none gives the answer. The checker turned down drafts that had a "?", "kadam", a bare "5", "ungli se" (counting below the class) and "cake" over a line.

**C fixed:** steady 110 now says "Imran ke hisse Anjali walon se dugne, isliye…" at 44 words ("do guna bade hain" made it 47). **Left:** the 54-word returns (the walk's) and r-s1c1-pic.

**Keys re-solved:** Raju (3/8 < 5/8); 3/8; mark se pehle (1/5 < 1/3); Imran (5/6 > 5/12). No key, accept list or board changed.

**Results:**
- Checker plain, `--standard` and `--d36`: output identical to before; `--all` exit 0.
- Walk and `check-run`: exit 0, unchanged.
- Earlier drives' `check-run` lines: unchanged apart from the new text.
- Every changed row is 45 words or fewer.
- The brief's four tests: 57 pass, 1 fail. The failure is the old pin `r8-picture-turn` P6 `wholes@1` 27/27.
- f3-s2ys-barabar goes to remediation and never reaches B1.

**Commits:** 3f9a9503b, 165737eaa, and this trim.

**Fourth reader first:** offtopic 36; s1c3-wa-mark_par 20; s3e1-pn 46; f3-s3e1-wa 48; f2-s2ys-mis 38; steady 110.
