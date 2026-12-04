# Author report: c4-maths-ch01-t02 (staged), round d39

Full old → new list: `docs/design/round7/rounds/d39/changes/c4-ch01-t02.md`.

**Part 1 (1a, the cake card)**
| Old | New |
|---|---|
| `s2 e1 ask.whyAlt` "…board par dekho ki woh kahan se jaati hai" | "zyada tab hota jab tester rakhne par doosri bhuja uske doosre seedhe kinaare ke us paar jaati; is nok par man mein tester rakho aur dekho ki doosri bhuja kahan aati hai" |

I fixed the sentence and left the board bare. The tester is drawn by the picture request. Drawing it on the posing board would leave that picture nothing new to show. It is said once in each child (steady 54, stuck 62, offtopic 56, steering 44), over the bare tip, and it is true there.

**Part 2 (section 2)**
| Old | New | Row |
|---|---|---|
| "chhoti bhujayein, par 6 cm wala zyada khula hai" | "6 cm wala zyada khula, chahe bhujayein chhoti hon" | steady 64 / stuck 74 / steering 56 |
| c1 simpler (the e2 point again) | "Teeno ko man mein seedha ghuma kar mez par rakho, jaise roz rakhte ho. Ab socho, kiska kona mez ke kone jaisa bana hai." | steady 36 |
| "poori line 100 cm lambi hai" | "…, yaani 1 metre" | steady 101–102 |

Not fixed: steady 38 still gives the key after one miss. The Hindi request uses up the card's one hint, and that order of help is the walk's.

**Part 3**
- `asidePark[2]` → "{aside} wali baat maine yaad rakhi hai, thodi der mein zaroor karenge." It matches `KEPT_PARK`, and `asideAgainLine` now returns it. The walk does not reach it.
- The closing question already has an answer board.
- 4.5 (the reply to "thoda mushkil tha"): not fixed. The walk rules forms out rather than picking one by kind, so it needs a kind mark the walk can read. That is a new idea, and the walk's.

**Part 4:** 140 wordings checked, 4 changed:
- s2 c1 simpler, s2 step 1 simpler and s2 own-step simpler each told the child to look at a tester the board does not draw. Each now says "man mein … tester rakho". Steady 66 and 68 confirm the held pages show no tester.
- s2 close: "teeno mein R…" → "teesra kona, R, sabse bada angle hai". The step accepts "teesra", and the word count is unchanged.

Picture captions were checked against their pictures, kite corners included. Every wording had a screen to check against. The three changed simplers are not reached in the walk.

**Re-solved:** the 6 cm card, c1, the cake card, the 100 cm step and the R step. No key, accept list or board changed.

**Checks:**
- The checker passes in plain, `--standard` and `--d36`, with output identical to before I started.
- The walk exits 0 with every gated predicate at 0. Pending counts are unchanged, and only the intended rows differ from the before-walk.
- `--all` exits 1 on `c6-maths-ch07-t01`, another author's script.
- Tests: 57 pass and 1 fails, `tests/r8-picture-turn.test.mjs:46`: `measured@1` is 22/23 where the test expects 21/22. My script has no `measured@1` board, so the change is another script's.
- No test pins my old words.

**Commits:** 9d77dc684, facf610d2, fa9f6955d, 7279a8914, be02f40fc (report), plus this trim.

**Least sure — please hear these first:**
1. steady 36: is the "mez" hint new help, or does it give the answer away?
2. "kyunki 6 cm wala zyada khula, chahe…" (offtopic 64): does it read right without "hai"?
3. steady 102 grew from 63 to 66 words.
