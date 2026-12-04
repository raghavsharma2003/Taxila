# Author report: c4-maths-ch01-t02 (staged), round d39

The full old → new list is in `docs/design/round7/rounds/d39/changes/c4-ch01-t02.md`.

**Part 1 (1a, the cake card; the d38 pair judge's 4 contradictions)**
| Old | New |
|---|---|
| `s2 e1 ask.whyAlt`: "…us paar jaati; board par dekho ki woh kahan se jaati hai" | "zyada tab hota jab tester rakhne par doosri bhuja uske doosre seedhe kinaare ke us paar jaati; is nok par man mein tester rakho aur dekho ki doosri bhuja kahan aati hai" |

I changed the sentence and left the board bare. The tester is drawn by the picture request (its tester view). Drawing it on the posing board would leave that picture with nothing new to show, and the card would become reading a drawn tester. In the walk the wording is said once in each of the four children (steady 54, stuck 62, offtopic 56, steering 44), over the bare 50° tip, and it is true there.

**Part 2 (section 2)**
| Old | New | Row |
|---|---|---|
| whyShort "chhoti bhujayein, par 6 cm wala zyada khula hai" | "6 cm wala zyada khula, chahe bhujayein chhoti hon" | steady 64, stuck 74, steering 56 |
| c1 simpler "Har kone par tester rakh kar socho: …" (the e2 point again) | "Teeno ko man mein seedha ghuma kar mez par rakho, jaise roz rakhte ho. Ab socho, kiska kona mez ke kone jaisa bana hai." | steady 36 |
| s3 answer "poori line 100 cm lambi hai" | "…100 cm lambi hai, yaani 1 metre" | steady 101–102 |

Not fixed: steady 38 still gives the key after one miss. The Hindi request uses up the card's one hint, and that order of help comes from the walk, not from a script field.

**Part 3 (section 4)**
- `joints.asidePark[2]` → "{aside} wali baat maine yaad rakhi hai, thodi der mein zaroor karenge." It matches the walk's `KEPT_PARK`. `asideAgainLine` now returns this form instead of "…maine likh li hai". The offline walk never reaches it.
- The closing question already has an answer board.
- 4.5 (the wrap's reply to "thoda mushkil tha"): not fixed. The walk picks a `wrap.ack` by ruling out forms, not by kind. A form that answers "mushkil" would also reach a child who said "theek tha", and turn one's ack is not filtered at all. Fixing it needs something new: a kind mark on each form that the walk can read.

**Part 4**: I checked 140 wordings and changed 4:
- `s2 c1.simpler` (book pages): "Bas yeh dekho ki doosra panna tester ke mukable…" pointed at a tester the board does not draw → "Man mein panno ke kone par tester rakho, aur dekho…"
- `s2 worked steps[0].simpler`: "board par … tester ke mukable" → "man mein P par tester rakho…". At step 1 the screen shows P, Q and R with no tester (steady 66, from the turn's page and part records).
- `s2 yourStep.simpler`: "jo tester se sabse aage" → "Teeno par man mein tester rakh kar…". The own step's board draws no tester.
- `s2 worked answer`: "teeno mein R…" → "teesra kona, R, sabse bada angle hai". The step accepts "teesra"; the word count is the same, so steady 70 stays at 69 words.

I checked the picture boards and their captions on the screen as held: corner indexes against `corners()`, e.g. the kite's corner 1 is the lower one. All are true. No `simpler` repeats its own `say` (the highest overlap is 0.78).

Every wording had a screen to check: either a walked row or the part's own `board`/`pictureBoard`. The three changed simplers are not reached in the walk; I read them against the held pages of the rows where they would be said.

**Re-solved:** the s2 e2 key (6 cm wala, and every accept names it); c1 (kitaab ka kona); the cake card (kam); s3 own step (100 cm = 1 m); s2 own step (R = teesra). No key, accept list or board changed.

**Checks:** the checker passes in plain, `--standard` and `--d36` with output identical to before I started. The walk exits 0 with every gated predicate at 0, and the pending counts are unchanged (pointNoFit 7, thenHelpOtherBoard 3, returnColdAfterVerdict 3). A line-by-line diff of the four lessons against the before-walk shows only the intended rows changed, and no child's path moved. `--all` exits 1 on `c6-maths-ch07-t01`, another author's script that is being edited. Tests: 57 pass and 1 fails, `tests/r8-picture-turn.test.mjs:46` P6, where `measured@1` is 22/23 against 21/22. My script has no `measured@1` board, so that count is another script's. No test pins my old words.

**Commits:** 9d77dc684, facf610d2, fa9f6955d, 7279a8914 (+ this report).

**Least sure — please hear these first:**
1. steady 36: is the new "mez ke kone jaisa" hint new help, or does it give the answer away?
2. steady 64, offtopic 64: does "kyunki 6 cm wala zyada khula, chahe bhujayein chhoti hon" read right without "hai"?
3. steady 102 is now 66 words.
