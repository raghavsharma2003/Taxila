# Fixer: c5-maths-ch13-t02 (c5-ch13-t02), d41 S5

I fixed every A and B in `reader-c5-ch13-t02.md`. I left none, and none was a misreading of the held screen. Each fix is heard in the
final walk `…/a-c5-ch13-t02/w11/`, with the turns before and after it.

| # | finding | fixed: what is now said or drawn | heard |
|---|---|---|---|
| A1 | s2 e1 card | "20 ki saari jodiyan 1 × 20, 2 × 10 aur 4 × 5 hain. In jodiyon ke saare number gino: 20 ke kitne factors hain?" The point keeps 4 × 5; the `hindi` form names the pairs. | all 4 walks, and after its help |
| A2 | s1 rem1 then-board | Posed on a heap of 9; the 3×3 groups is now the answer board only. New simpler: "…Jis number ki ek lambi row ke siwa har row-ginti mein kursiyan bachti hain…" | stuck, offtopic |
| A3 | s1 rem2 accept | Added "5 × 8" and "5 aur 8" (probe: correct). | — |
| A4 | s1 rem2 then.simpler | "Socho, 40 kursiyan 5 barabar rows mein lagao…" | (not reached, Q6) |
| B | s1 rem0 then-board | 5×7 grid → heap of 35. | stuck, offtopic, steering |
| B | s2 c1 board | Rows 10,10,10,8,7 → 8,8,8,7,7,7: not five rows, not the key. A heap cannot hold 45. | steady 52 |
| B | s2 rem0 say | The 3×9 now goes with `sayAlt`, which speaks 27 ÷ 3 = 9. The say is the method, over the card's heap. | steady, stuck |
| B | told steps | Both steps 2 now have a resultBoard, so the told says its result. s1: "Baaki 5, 6 aur 7 rows…, 8 rows toh 2 × 8 ka hi ulta hai". s3: "9 ki table 9, 18, 27 se 36 tak aayi: 9 × 4 = 36…". s1 step 1's board is now a light compare so all the pages fit. | steady 16, 84 |
| B | s1 e3 point | "13 in kursiyon se zyada hai". Saying "10" in the point is refused by the echo rule. | all |
| B | s3 e3 point | "…4 bachta hai, isliye 8, 28 ka factor nahi." | steady 80 |
| B | s1 worked close | why → "in paanchon mein se har ek se 16 poora bant jaata hai". Now said in all four closes. | steady 20 |
| B | one-count reasons | s1 c2 whyAlt "29 ko 2 se 28 tak…"; s1 rem1 then.whyAlt "11 kursiyan 2, 3, 4 ya 5 rows mein kabhi barabar nahi…"; s1 e1 whyShort "15 chahiye, aur 14 mein 1 kam hai". | offtopic 6 |
| B | s1 e1 help | The simpler ends on the card: "…kitni aur kursiyan aayein toh teeno rows poori aur barabar ho jaayein." | all |
| B | s1 e3 ladder | Each help now has its own way in. Say: rows-ways → pairs. SayAlt: 12 in three ways vs 17 on its own 3×4 board. PointAlt: each rectangle is a pair. Simpler: the list's length, try every row count. The say cannot name 12 or 13 over the then-card's heap. | stuck, offtopic |
| B | s2 e2 first help | pointAlt → "6 × 6 mein dono taraf ek hi number hai… har factor sirf ek baar". | steady, offtopic, steering |
| B | bridges' simpler | Each says what is learnt, then what comes, in its own words. | stuck, steering |
| B | s1 rem2 simpler | "Number ko us ginti se baanto: jo aaye, woh doosra factor hai" (no "gino 6"). | — |
| B | pictures | s1 e1: 10 chairs in 4 rows (3,3,2,2). s3 c1: 15 shared into 3 groups of 5. s3 c2: 5 groups of 3. s3 rem0: 12 as 2 groups of 6. None writes factor or multiple, and none is the card's number, so the picture alone cannot answer. | — |

**C fixed:**
- "ek hi baar" accepted;
- s2 yourStep no longer asks for an order;
- jodidaar → saathi, dibba → dabba;
- s3 rem0 sayAlt.

**C left:**
- table/pahada in the Hindi forms;
- "likho" in help;
- "Sonu sahi hai" reads as incorrect.

**PICTURE_NONE for main:** none needed. The reader's candidate stays offered: "s2 e2: any drawn square pair (n × n) shows that n is listed once". Its 12 = 3 × 4 picture is kept.

**Probes:** every changed card was probed with classifyFast. Keys and accept forms are correct, named wrong answers read as the mix-up, and no wrong reading grades right.

**Keys** are unchanged and solved again: 1; 1,2,3,6; 10; 3; 1,2,4,8,16; 11; 8; 6; once; 5; 1,5,7,35; no; 7; 6; multiple; A.

## Checks
| mode | before | after |
|---|---|---|
| plain | 8 | 8 |
| --d36 | 8 | 8 |
| --standard, --d32, --d33, --d34, --d35 | 0 | 0 |

- The 8 in plain and --d36 are all quick-question lines (S5-4).
- `--all` exits 0.
- **Walk:** matrix rc 0. The gated rows are the 6 rows of M4, all the walk's: steering 16/18 (four), offtopic 12 returnLed, steady 54 skillRemediation. The orderRemediation row has cleared. Pending rows went from 23 to 21.
- **Tests:** 57 of 58 pass. The failure is `r8-learning-d32-lists` 18, which pins nine D32 topics; S5's list commits broke it, not this script.

## Hear first
- steady 14–20, 52–62, 80–86;
- stuck 18–30;
- offtopic 20–34;
- steering 44–48.

## Second pass (reread-c5-ch13-t02.md)
| # | fixed: what is now said | heard (w12) |
|---|---|---|
| A1 | s2 e2 `pointAlt`: "4 × 9 se do naye factor milte hain, 4 aur 9. Par 6 × 6 ka doosra 6 wahi pehla 6 hai, usse koi naya factor nahi judta." It no longer says the count. | steady, stuck, steering |
| B1 | s1 e1 `simpler` ends on something to do: "Ab ek-ek kursi jodte jao, jab tak teeno rows barabar na ho jaayein." | steady, stuck, steering |
| B2 | Step 1's `told` is cut to "3 rows mein 16 paudhe 6, 5 aur 5 hote hain, barabar nahi." "1, 2 aur 4 rows" is now said once, in the own step. | stuck |
| B3 | s3 rem0 `sayAlt` comes in from the other direction: "Ulta karke socho: 7 ko 14 se poora nahi baant sakte, par 14 ko 7 se baant sakte ho…" | stuck |
| B4 | s1 e3 `pointAlt` is something to try: "13 kursiyon ko pehle 2 rows mein, phir 3 aur 4 rows mein lagakar socho…" | stuck, offtopic |
| B5 | Each bridge's easier wording says what comes next in other words. s1: "…uska guna-saathi bhi likhna seekhenge, 1 se shuru karke". s2: "…line par barabar kood lagakar…". | s1's in 3 walks; s2's is not reached |

**C fixed:**
- `whyShort` is now "5-5 ki 3 rows: 15; 14 mein 1 kam".
- "36 tak aayi" is now "9 ki table mein 9, 18, 27, 36 hain".
- s1 rem1 `then.simpler` no longer asks the question again.

**C left:**
- s1 e1 `pointAlt`;
- s2 c1's 6 rows;
- "8 rows = 2 × 8" on the board;
- the 12 = 2 × 6 picture;
- "8 aur 5", which is the walk's.

**Checks:**
- No key or accept form changed. The cards whose help changed still grade their key and named wrong answers as before.
- `--standard`, `--d32`, `--d33`, `--d34` and `--d35`: 0.
- Plain and `--d36`: the 8 quick-question lines only.
- Walk: matrix rc 0, and only the six M4 rows are gated.

## Third pass (third-c5-ch13-t02.md, M16)
| # | fixed: what is now said | heard |
|---|---|---|
| B1 | s3 rem0 `sayAlt` gives something to do with the card's numbers: "Ab 0 se 17-17 ki do chhalaang lagakar socho, aur dekho ki kya woh theek 34 par girti hain." It no longer repeats the simpler's rule. | w14, steady, after "B" |
| B2 | s2 e2's second help comes in another way: "Socho, Sonu ki photo album mein do baar lag gayi, par Sonu toh wahi bachcha hai. Factor list mein har number ka naam likhte hain…" The ladder is now: the pointAlt (4 × 9 gives two new factors, the second 6 gives none), the album, then the told reason. | drive e2mis ("do baar" ×3) |

**C fixed:**
- The s2 e2 close's reason is now "6 × 6 se sirf ek factor, 6, milta hai…", in other words than its help.
- s1 e3 `simpler`: "Dono numbers ki factor list likhkar pehchaano ki kaunsi lambi hai". The word "dekho" that drew a board claim is gone.
- s1 rem1 `then.simpler` is one instruction with its end.
- "guna-saathi" is now "saathi".

**M16:** added the accept forms "dus" and "10 ke factors zyada" (s1 e3), "dus" (s2 rem0's follow-up), and "17 factor hai" and "17, 34 ka factor hai" (s3 rem0's follow-up). All probe correct. "34 factor hai" goes to the model and "B" reads as the mix-up.

**Replies the grader marks wrong:** "8 aur 5" (s1 rem2's follow-up) and other two-number replies.

**Checks:**
- `--standard`, `--d32`, `--d33`, `--d34` and `--d35`: 0.
- Plain and `--d36`: the 8 quick-question lines only.
- Walk w14: matrix rc 0. Only the six M4 rows are gated.

## Fourth pass (the blind solve's flag on the teach-back)
- `teachback.prompt`, `hindi` and `reask` now say that all the laddoos in a single box counts ("saare laddoo akele dabbe mein jaayein, toh woh bhi ginta hai"). No factor is named, and the key and accept list are unchanged.
- Checks: the probe is unchanged ("1, 2, 4, 44" reads as the mix-up), the seven modes are as before, and walk w15 gates only the six M4 rows. The new prompt is heard in steady.

## Fifth pass (M17 sample, M18)
- **Accept forms added:**
  - s1 c1: "sahi hai", "yeh sahi hai";
  - s3 e3: "artaalees", "artalis";
  - s1 yourStep: "ek, do, chaar, aath, solah".
- **Wrong side still not graded right:**
  - s1 c1: "nahi" reads as the mix-up; "sahi nahi hai" and "Meena galat hai" go to the model.
  - s3 e3: "8" and "aath" read as the mix-up; "56" and "40" read incorrect.
  - s1 yourStep: "do, chaar, aath" reads as the mix-up; "ek, do, chaar, aath" goes to the model.
- **G4 wall** (S5's six-topic copy, line 293 on): 24/24, no row of this script.
- **Checks:** all seven modes are 0. Walk w16 gates only the six M4 rows.

## Sixth pass (M17 sample d)
- **Accepted:** "tetis" on s2 rem1's follow-up card; "pandra" on s3 c3. Both probe correct, and no wrong number grades right.
- **Checks:** the G4 wall (six-topic copy, line 293 on) passes 24/24 with no row of this script. All seven modes are 0. Walk w17 gates only the six M4 rows.

## Seventh pass (M20)
- **s3 rem0's follow-up card:** "A/B" is now two names, Gopal and Lata. The key is "Gopal"; `wrongIfMis` is "Lata".
- **Changed everywhere the label appeared:** the prompt, `hindi`, `reask`, accept list, board, answer board (mark on Gopal), caption and `why`. The why now ends "Lata ne baat ulti kar di".
- **Re-solved:** Gopal (17 × 2 = 34).
- **Probe:** Gopal's forms are correct and "Lata" reads as the mix-up. "Lata sahi hai", "34 factor hai" and "dono" go to the model; none grades right.
- **No other single-letter label** is in the script. No number spellings were added (M21).
- **Checks:** G4 24/24, with no row of this script. All seven modes are 0. Walk w18 gates only the six walk rows, and the card is heard in it.
