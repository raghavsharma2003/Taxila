# Rewrite c6-maths-ch06-t01 (class 6 perimeter) to "what a 4 sounds like": report

Commits: 0a5be079b (skill 1), cd2db40c9 (skill 2), 6651987fc (skill 3, teach-back, wrap), cb7699c2f (reason joins), plus this
report and `changes/rewrite-c6-ch06-t01.md` (budget, what moved, 134 fields old → new).

## Measures (offline walk; BEFORE = my walk of HEAD b3092a6ca)

| Child | Turns | Median words | Longest | >45 | >60 | >2 things | Check-in endings | Parts taught (beats / cards) |
|---|---|---|---|---|---|---|---|---|
| steady | 52 → 52 | 46 → 39 | 66 → 45 | 27 → 0 | 5 → 0 | 7 → 0 | 5 → 5 | 25/25 → 25/25 |
| stuck | 37 → 37 | 45 → 39 | 65 → 45 | 17 → 0 | 5 → 0 | 2 → 0 | 3 → 3 | 9/10 → 9/10 |
| offtopic | 44 → 44 | 44.5 → 37.5 | 65 → 45 | 21 → 0 | 6 → 0 | 4 → 0 | 4 → 4 | 14/17 → 14/17 |
| steering | 26 → 26 | 46.5 → 39 | 64 → 45 | 13 → 0 | 4 → 0 | 3 → 1 | 2 → 2 | 7/8 → 7/8 |

Things: verdict with reason 1; a point or told step of 20 words or fewer with its card 1; problem with first step 1;
remediation, help, reply, park, caption, bridge 1 each (script `measure.mjs` in my scratch). Steering's one: the walk's
"no picture" line, help, card.

Gates: checker plain, `--standard`, `--d36`, `--all` exit 0; walk exit 0; `check-run` exit 0, gated predicates all 0;
pending pointNoFit 7 → 7, thenHelpOtherBoard 4 → 4, repeatedAuthored 2 → 0. Tests: 56 pass, 2 fail on board counts I did not
move (no board changed): `tests/r8-picture-turn.test.mjs:126` (`"measured@1": "21/22"`, the previous author's own-step board;
compare@1, shade-grid@1 from other scripts) and its Studio 014 test (`:344`, angle@1/shape@1/compare@1).

## Keys
No key, accept list or board changed. Every rewritten card re-solved from its new words and board: s1 15, 30, 20 cm, 4 m,
26 m, 28 cm, 29 m, 104 cm; s2 32 m, 34 m, 24 cm, 84 cm, 130 m, neela (52 against 50), 44 cm, 54 m, 30 cm; s3 15 m, 10 m,
₹380, 480 m, 21 m, ₹1500, 15 cm, 17 m, ₹600; teach-back 72 cm.

## What the checker or the walk made me keep against the description
1. Cards must speak their givens (checker: "numbers 9, 6, 7, 4 are not in its givens"), so cards stay 13 to 21 words.
2. A told step may not state a number the worked board does not draw (Learning 023 rule 1): s1's told step says no number.
3. `why` ≤ 22 words, `whyShort` ≤ 10: the reasons that now carry each idea are capped.
4. `mustSay` must be said in the point's turn (state.js `walkBeatTurn`): s2 e1 and s3 e2 still state a fact before asking.
5. The walk: a reply or park turn ends on the point's check-in with the card next (`replyPoint`), and a point after "pata
   nahi" at the greeting is split from its card (state.js 6105). So check-in endings did not fall.
6. The step confirm, told step and own step stay one turn (30 to 33 words; every step is told).
7. Verdict openers, "Toh poora jawab:", joint stacking, check-in forms.

## Turns to hear first
- s1 first turn: "Parimap ke liye, …" names the word before the child traces; the card no longer says the sides.
- s1 rem0 card "Board par khet PQRST hai: …": its numbers are on the board only (the re-ask says them).
- s2 e2 card said alone after the reply-point turn: "Poora chakkar, yaani 2 × (lambai + chaudai), kitne metre hai?" asks the formula before it is explained.
- Reasons opening on the child's number after "kyunki" ("kyunki 15 cm mein teeno bhujayein judi hain").
- s3 e3 point "neeche ki bhuja ke 2 m gate par taar nahi." (no verb); s2 c2 "16 cm aur 9 cm ka".
- s1 rem1 "guna toh andar ke chhote square ginta hai" over a board with no squares (carried claim).

The steady child's skill 1, before and after side by side, is the appendix of this file (not in the 700 words).

## After the cold read (fixer of my own rewrite; reader-c6-ch06-t01.md, RULINGS R1, R3, R4, R6)

Script commit a64c73770. Checker plain, `--standard`, `--d36`, `--all` exit 0; walk exit 0; `check-run` exit 0, gated all 0
(pending pointNoFit 7, thenHelpOtherBoard 4). Tests: the same two board-count failures as above, not mine. No key, accept list
or board changed; one `mustSay` changed (s2 e2, see row 4) and one routing field removed (row 9).

| Child | Turns | Median | Longest | >45 | >60 | >2 things | Check-ins | Beats / cards | "<n> mein" before / rewrite / now |
|---|---|---|---|---|---|---|---|---|---|
| steady | 52 | 38.5 | 45 | 0 | 0 | 1 | 5 | 25/25 | 3 / 15 / 3 |
| stuck | 41 | 38 | 45 | 0 | 0 | 0 | 3 | 12/12 (was 9/10) | 2 / 7 / 2 |
| offtopic | 44 | 37.5 | 45 | 0 | 0 | 0 | 4 | 14/17 | 3 / 13 / 3 |
| steering | 26 | 39 | 45 | 0 | 0 | 1 | 2 | 7/8 | 1 / 5 / 2 |

Steady's one turn with three things is 74: main's two-sentence gate point (21 words) plus its reason. No two reasons running on
the steady path now open the same way.

| # | Finding | Fixed: old → new (walk row) |
|---|---|---|
| 1 A | s1 rem0 over the plain pentagon | `say` "…har bhuja ka naap zor se bolo…" → "Is khet ke kone se ungli chalao: paanch bhujayein paar karke ungli usi kone par lautti hai." (steady 4); `simpler` → "Paanch bhujayein, paanch ungliyan: sawaal ka har naap jodte hi ek ungli band karo…" (steering 22); `sayAlt` → "Khet ke paanch kone hain, toh paanch bhujayein bhi; sawaal ke paanchon naap…" (steering 18) |
| 2 B | s2 rem1 "card" not on screen | → "Is square ke kinaare par pen chalao: uska raasta chaaron bhujaon ka jod hai; guna andar ki jagah naapta." (steady 50) |
| 3 B | s2 rem0 ant moved, "ghar" | → "Socho, cheenti kone se ek lambai aur ek chaudai chali: yeh aadha chakkar hai, shuru wala kona do bhujayein door." (steady 44) |
| 4 B | s2 e2 formula in the card | card → "Baaki aadha bhi utna hi; poora chakkar kitne metre?" (steady 42); `mustSay[1]` "2 × (lambai + chaudai)" → "baaki aadha" (the card must carry a mustSay); reason → "34 m do aadhe chakkar hain, har ek 12 + 5; yahi 2 × (lambai + chaudai)" (steady 48); reask, hindi, simpler, pointAlt, the 29 m reason lose the formula |
| 5 B | s3 rem0 then `whyAlt`, two methods | → "62 m abhi ek lambai aur dono chaudai hai; pehle 90 ka aadha lo, phir usmein se lambai hatao." (steady 88); its `why` → "90 ka aadha 45 m hai, usmein se lambai 28 m hatao…" (steady 92) |
| 6 B | the "<n> mein" frame | 15 reasons rewritten as the thing counted, then the sum ("P se P tak paanchon bhujayein judti hain, … = 29 m", steady 10), what it is made of ("26 m chaaron bhujaon se bana hai", 30), what it rules out ("65 m sirf aadha chakkar tha…", 64); steady 20 back to the plain "kinaare par 14 + 9 + 14 + 9 = 46 cm lagega, toh 150 − 46 = 104 cm bachega" |
| 7 B | s1 c2 `why` = its `whyAlt` | → "card ke kinaare par chalne mein 10, 4, 10 aur 4 aate hain, kul 28 cm" (steady 32, stuck 58) |
| 8 B | `teachback.why` told | → "Aadha chakkar 27 + 9 = 36 cm hai, toh poori taar 2 × 36 = 72 cm ki chahiye." (steady 98) |
| 9 B | "18 m" routed to the pentagon (R6) | yourStep `targets` removed; walked: stuck 35 "18 m" → stuck 36 "18 m sahi nahi hai. Sirf 8 aur 9 ghatane se 18 m aata hai; 14 m wali bhuja par bhi baad lagti hai. …" The B's other half, "9 cm" at s1 e1 reaching a `say` that does not name 9: **left**. That remediation is the shared one of four misconception answers; 9 is named by the miss verdict and, at a second miss, by e1's `whyAlt` (offtopic 8). Main's direction named 18 m only: main to rule. |
| 10 B | R3 help to refused answers | s2 rem0 then `simpler` → "…chaaron jodo, wahi uski poori doori hai." (stuck 66); s3 e2 `ask.simpler` → "…usmein se lambai hatao, jo bache wahi chaudai hai."; s3 c2 `simpler` → "…phir har metre ke ₹15 lagao; wahi poora kharcha hai." (statements: the checker refuses a question in help) |
| 11 B | clipped notes | s3 e3 point → "Plot ka kinaara 40 m hai, taar ₹10 per metre. Neeche ki bhuja ke 2 m gate par taar nahi lagegi." (steady 74); s2 c2 prompt → "Laal card 16 cm lamba aur 9 cm chauda hai, neela 20 cm lamba aur 6 cm chauda. …" (steady 64), reask likewise (offtopic 76); `wrap.covered` → "Parimap kinaare ki saari bhujaon ka jod hota hai. Rectangle aur square ke iske chhote tareeke hain, aur parimap se ulta bhuja bhi nikalti hai." (steady 100) |
| 12 B | `wrap.ack[0]` (R1) | "Achha, sun liya; mushkil lagna bhi theek hai." → "Achha, sun liya; jaisa bhi laga, theek hai." (noting word, no thanks; [1] both, [2] thanks) |

C fixed: s2 c2 `pictureCaption` "Golden border" → "Border"; `workedExample.simpler` (s1) shortened to the lace on every side.
C left: "andar ke chhote square" over ungridded rectangles; s1 step 1 `simpler`'s tie back to the kyari (no words to spare at stuck 32);
s3's told step without 160; the wrap's two formulas by name; s1 e1 `simpler` near the point.

Keys solved again for every changed card: s2 e2 2 × 17 = 34 m; s2 c2 neela (52 against 50); s3 e3 (40 − 2) × 10 = ₹380;
s2 rem0 card 54 m; s1 c1 reask 26 m; teach-back 72 cm.

### For the walk order (R4)
- The points that tell before they ask because `mustSay` must be in the point's turn: s2 e1 (steady 34), s2 e3 (48), s3 e2 (72).
- Check-in endings (reply-point turns: steady 34, 40; the split after "pata nahi" at the greeting: stuck 4, steering 4).
- Verdict openers and "Toh poora jawab:"; "Ab tum batao." with the question unsaid (steady 8, stuck 26).
- A goodbye reply that hears "mushkil" by name (forms by kind).
- The remediation's plain board back under its help at the follow-up card (thenHelpOtherBoard: stuck 42, 44; steering 18, 22).

## After the second read (reread-c6-ch06-t01.md)

Script commits 3fb8941ab, f736dc178. Checker plain, `--standard`, `--d36`, `--all` exit 0; walk exit 0; `check-run` exit 0, gated all
0 (pending unchanged). Tests: the same two board counts, not mine. The reader's ten driven lessons walked again with `--drive`
(its `d1.json`) at 3fb8941ab: every driven turn 45 words or fewer. No key, accept list or board changed. Main ruled "9 cm" stays with the pentagon
remediation.

Words now count signs ("+", "−", "=", "×" are said). "Same clause": two neighbouring reason turns (verdict, miss or step confirm)
sharing a two-word run after the verdict form.

| Child | Turns | Median | Longest | >45 | >60 | "<n> mein" | Same clause | | before rewrite: median / longest / >45 / same clause | first fix (a64c73770): >45 / same clause |
|---|---|---|---|---|---|---|---|---|---|---|
| steady | 52 | 38 | 45 | 0 | 0 | 2 | 0 | | 48 / 66 / 31 / 5 | 2 / 1 |
| stuck | 41 | 39 | 45 | 0 | 0 | 1 | 0 | | 45 / 66 / 18 / 0 | 4 / 1 |
| offtopic | 44 | 38 | 45 | 0 | 0 | 1 | 0 | | 46.5 / 65 / 23 / 1 | 4 / 2 |
| steering | 26 | 39 | 45 | 0 | 0 | 1 | 0 | | 48.5 / 66 / 16 / 1 | 2 / 2 |

| B | Old → new (row) |
|---|---|
| B1 s2 e2 help | `simpler` "Saamne wale kone se shuru wale kone tak lautte hue bhi ek lambai aur ek chaudai aati hai." → "Board ke rectangle par ungli chalao aur chaaron bhujaon ke naap bolte jao: 12, 5, 12, 5; inka jod hi poora chakkar hai." (drv e2-nahi 22, e2-29 24); `pointAlt` "Chaar bhujaon ko do jodiyon mein baanto, … doosri baaki aadha." → "Socho, kinaare ki rassi beech se mod di: dono tukde barabar, har ek mein ek lambai aur ek chaudai." (drv e2-nahi 24, e2-29 26: 45 words) |
| B2 card alone | point → "Is rectangle mein kone se saamne wale kone tak chalo."; card "Baaki aadha bhi utna hi; poora chakkar kitne metre?" → "12 m lambai aur 5 m chaudai aadha chakkar hain; baaki aadha bhi utna hi, toh poora chakkar kitne metre?" (offtopic 50, steady 42; with the point, stuck 70: 44 words); `hindi` rewritten for its numbers |
| B3 to "130 m" | "65 m sirf aadha chakkar tha; poora uska do guna, 130 m" → "130 m chaaron bhujaon ka jod hai: 40 + 25 + 40 + 25" (steady 64); the c1 `whyAlt` before it → "65 m sirf ek lambai aur ek chaudai hai, yaani chakkar ka aadha hi." (62) |
| B4 62 m | `whyAlt` "…pehle 90 ka aadha lo, phir usmein se lambai hatao." → "62 m abhi ek lambai aur dono chaudai hai, yaani chaudai do baar aa gayi." (steady 88; the method stays in 90 and 92) |
| B5 s3 e2 | `ask.simpler` → "Ulta jaanch kar socho: 20 + chaudai + 20 + chaudai milkar 60 hona chahiye; wahi chaudai jawab hai." (drv s3e2-pn 40, s3e2-30 42; then the rope 42/44, the half 44/46) |
| B6 s2 c2 picture | caption "Yeh laal card hai: 16 cm lamba, 9 cm chauda. …" → "Yeh laal card hai; border iske chaaron kinaaron par ghoomti hai, do lambi aur do chhoti bhujaon par." (drv s2c2-pic 32); reask with its verbs "Laal card 16 cm lamba aur 9 cm chauda hai, neela 20 cm lamba aur 6 cm chauda: kiski border lambi hogi, ya dono barabar?" (offtopic 76) |

Main's additions:
- Same clause at steady 10, 12, 14: 10 → "P se chalkar P par lautne tak paanchon naap judkar 29 m hote hain"; 14 → "Likhi hui bhuja ke saath bina label wali paanch bhi aati hain: 6 × 5 = 30 cm"; offtopic 8 / steering 26 (`whyAlt`) → "9 cm sirf do bhujaon ka jod hai…". Also steady 78-80 (the s3 worked `why` → "park ka parimap 160 m hai, toh 3 × 160"), offtopic 76-78 (c2 `simpler` → "Har card ke kinaare ka raasta alag se jodo…"), steering 18-22 (s1 rem0 `simpler` → "Har bhuja ke liye ek ungli kholo…").
- Over 45 with signs: s1 rem1 `then.why` → "kinaare par 46 cm lagega, toh 150 − 46 = 104 cm bachega" (steady 20: 38); s1 e3 `why` → "20 cm sirf kinaare ki chaar bhujayein hain" (steady 22: 43); s1 rem0 `then.why` as above (stuck 52: 45); s2 e3 `why` → "24 cm kinaare ki lambai hai, square cm nahi; 4 × 6" (offtopic 62: 44); s2 e1 `why` → "10 aur 6 dono do-do baar aate hain, toh 32 m"; s3 c2's ₹750 reason shortened (drv s3c2-750 50: 45).
- C: `wrap.ack[0]` → "Achha, sun liya; ab paath samette hain." (noting word, no thanks, true of any reply).

Keys solved again: s2 e2 12 + 5 = 17, twice 34 m; s2 c1 40 + 25 + 40 + 25 = 130 m; s2 c2 neela (52 against 50); s3 e2
20 + 10 + 20 + 10 = 60, so 10 m; s1 rem0 card 29 m; s3 c2 ₹1500 (₹750 is half the round).

For the walk order (unchanged): pointNoFit (steady 34, 40); thenHelpOtherBoard (steering 18, 22); ownStepWorkedHelp (stuck 40);
the `mustSay` points (s2 e1, s2 e3, s3 e2); check-in endings; verdict openers; a goodbye that hears "mushkil".

## After the third read (third-c6-ch06-t01.md; s2 e2 by main's shape)

Script commit 4912d7421. Checker plain, `--standard`, `--d36`, `--all` exit 0; walk exit 0; `check-run` exit 0, gated all 0.
Tests: the same two board counts, not mine. The ten driven lessons walked again with `--drive`: longest driven turn 45. No key,
accept list or board changed.

Words count signs and "₹" ("₹10" is two words).

| Child | Turns | Median | Longest | >45 | >60 | "<n> mein" | Same clause |
|---|---|---|---|---|---|---|---|
| steady | 52 | 38 | 45 | 0 | 0 | 2 | 0 |
| stuck | 41 | 38 | 45 | 0 | 0 | 1 | 0 |
| offtopic | 44 | 38 | 45 | 0 | 0 | 1 | 0 |
| steering | 26 | 39 | 45 | 0 | 0 | 1 | 0 |

| B | Old → new (row) |
|---|---|
| B1 `simpler` gave the sum | "Board ke rectangle par ungli chalao aur chaaron bhujaon ke naap bolte jao: 12, 5, 12, 5; inka jod hi poora chakkar hai." → "Ungli ko aage chalao, jab tak woh pehle kone par na laut aaye; board par dekho, raaste mein kaun si bhujayein aayin." No number: the sides and the adding are hers (drv e2-29 24, e2-nahi 22, e2-hindi 24, e2-pic 24; stuck 74) |
| B2 help says the card's half again | `whyAlt` → "17 m par tum saamne wala kona chhookar ruk gaye; ghoomkar shuru tak lautna abhi baaki hai." (stuck 72); the ant → "Socho, cheenti saamne wale kone par ruki hai; shuru wala kona abhi do bhujayein door hai, woh raasta bhi chalna hai." (steady 44); the rope (`pointAlt`) kept, ending on its own words (drv e2-29 26) |
| B3 bare instruction | point → "Kone se ek lambai aur ek chaudai chalkar saamne wala kona aata hai: aadha chakkar." (one fact, no numbers; steady 40, offtopic 46); card → "Is rectangle ka aadha chakkar 12 m aur 5 m hai; baaki aadha utna hi, poora kitne metre?" (alone at steady 42, offtopic 50; with the point, drv 20 and stuck 70: 45 words) |
| B4 c2 one rule twice | `simpler` → "Pehle sirf laal card ke kinaare par ungli ghumao aur uski chaaron bhujayein jodo; phir neele ke saath yahi karo." (offtopic 78) |

C fixed: steady 62 says "65 m" once in the script's part (`whyAlt` → "Yeh sirf ek lambai aur ek chaudai hai, yaani chakkar ka aadha
hi."); steering 18 to 24 and stuck 52 (`sayAlt` → "…ek bhi chhooti toh jod adhoora rahega."; then `why` → "P se chalkar wapas P
tak ka poora kinaara 29 m ka hai"); steady 24 (`ask.right` → "Haan, kyari ka parimap chahiye, teeno bhujaon ka jod: 8 + 9 + 14 =
31 m."); steady 74 and 76 to 45 (s3 e2 `why` without "toh"; s3 step prompt "Teen chakkar se pehle kaunsi doori chahiye?").

Solved again cold: s2 e2, a 12 m by 5 m rectangle, half round 12 + 5 = 17 m, whole 2 × 17 = 34 m (key 34 m; "17 m" is the half,
a real miss); s2 c2, red 2 × (16 + 9) = 50 cm, blue 2 × (20 + 6) = 52 cm, so neela (key "neela card"; "laal" the area answer,
16 × 9 = 144 against 120).

The driven help at e2-29: 22 the 29 m reason, 24 the finger (no number), 26 the rope, 28 the two ways round; none is the key or
gives the sum, each is true of the 12 by 5 board.

Steady, rows 38 to 50 (walk at 4912d7421):

- steady 38 (21): Sahi jawab. 10 aur 6 do-do baar, toh 32 m. Ab cricket ki baat karte hain: usmein sabse mazedaar kya hai?
- steady 39 child: chauka
- steady 40 (33): Achha, toh tumhe chauka pasand hai! Ab wahin wapas aate hain jahan hum the. Kone se ek lambai aur ek chaudai chalkar saamne wala kona aata hai: aadha chakkar. Yahan tak saaf hai?
- steady 41 child: haan, samajh aaya
- steady 42 (18): Is rectangle ka aadha chakkar 12 m aur 5 m hai; baaki aadha utna hi, poora kitne metre?
- steady 43 child: 17 m
- steady 44 (45): 17 m sahi nahi hai. Isko ek naye dhang se dekhein. Socho, cheenti saamne wale kone par ruki hai; shuru wala kona abhi do bhujayein door hai, woh raasta bhi chalna hai. 19 m lambe, 8 m chaude khet ka poora chakkar cheenti kitna chali?
- steady 45 child: mujhe lagta hai 54 m
- steady 46 (38): Bilkul sahi: do lambai aur do chaudai judi, 19 + 8 + 19 + 8 = 54 m. Ab pehle wala sawaal phir dekhte hain. 12 m lambe, 5 m chaude rectangle ka poora chakkar kitne metre hai?
- steady 47 child: 34 m hai na
- steady 48 (39): Haan, bilkul theek, kyunki 34 m do aadhe chakkar hain, har ek 12 + 5; yahi 2 × (lambai + chaudai). Yeh square hai: chaaron bhujayein barabar, har ek 6 cm. 4 × bhuja se iska parimap kitna hai?
- steady 49 child: 36 cm
- steady 50 (44): Nahi, 36 cm theek nahi. Ise alag tareeke se dekhte hain. Is square ke kinaare par pen chalao: uska raasta chaaron bhujaon ka jod hai; guna andar ki jagah naapta. Ek bookmark 12 cm lamba, 3 cm chauda hai. Uska parimap kitne centimetre hai?

Driven e2-29, rows 20 to 30:

- e2-29 20 (45): Haan, bilkul theek, kyunki 10 aur 6 do-do baar, toh 32 m. Kone se ek lambai aur ek chaudai chalkar saamne wala kona aata hai: aadha chakkar. Is rectangle ka aadha chakkar 12 m aur 5 m hai; baaki aadha utna hi, poora kitne metre?
- e2-29 21 child: 29 m
- e2-29 22 (39): 29 m sahi nahi hai. Lautte hue 12 m ke saath 5 m wali bhuja bhi aati hai; 29 m mein 5 sirf ek baar juda. 12 m lambe, 5 m chaude rectangle ka poora chakkar kitne metre hai?
- e2-29 23 child: 29 m
- e2-29 24 (30): Nahi, 29 m theek nahi. Ungli ko aage chalao, jab tak woh pehle kone par na laut aaye; board par dekho, raaste mein kaun si bhujayein aayin. Ab tum batao.
- e2-29 25 child: 29 m
- e2-29 26 (43): 29 m se baat nahi bani. Socho, kinaare ki rassi beech se mod di: dono tukde barabar, har ek mein ek lambai aur ek chaudai. Is rectangle ka aadha chakkar 12 m aur 5 m hai; baaki aadha utna hi, poora kitne metre?
- e2-29 27 child: 29 m
- e2-29 28 (40): 29 m sahi nahi hai. Kone se saamne wale kone tak do raaste hain, upar se aur neeche se; dono mein ek lambai aur ek chaudai hai. 12 m lambe, 5 m chaude rectangle ka poora chakkar kitne metre hai?
- e2-29 29 child: 34 m
- e2-29 30 (38): Haan, sahi hai. 34 m do aadhe chakkar hain, har ek 12 + 5; yahi 2 × (lambai + chaudai). Yeh square hai: chaaron bhujayein barabar, har ek 6 cm. 4 × bhuja se iska parimap kitna hai?

## After the closing test set (R10, 016 C)

Script commit 2dac0ac95. Results, each run here:
- `CI=1 DATABASE_URL= TEST_DATABASE_URL= node --test tests/r7-learning-d10.test.mjs`: 4 pass, 0 fail (D10, /8 m, 9 m aur 14 m/ as written).
- `tests/r8-learning-director27.test.mjs` (holds "016 C"): 8 pass, 0 fail.
- The four tests of the author brief: 58 pass, 0 fail.
- Checker plain, `--standard`, `--d36`, `--all`: exit 0. Walk exit 0; `check-run` exit 0, gated all 0.
- The ten driven lessons (`--drive`): exit 0, longest driven turn 45 words.
No key, accept list or board changed; no test edited.

Measures (signs and "₹" counted): steady 52 turns, median 38, longest 45; stuck 41, 38, 45; offtopic 44, 38, 45; steering 26,
39, 45. No turn over 45 on any child's path or driven path, so no turn had to pass 45 for its numbers. "<n> mein": 2 / 1 / 1 / 1;
same clause: 0 on every path.

R10 fixes (numbers spoken in the turn that asks), each with the words cut to keep 45:
- s1 e1: card → "Is triangle ki bhujayein 4, 5 aur 6 cm hain; ungli wapas aane tak kul kitne cm chali?" (steady 2, 45 words; the
  point lost "is triangle"; `hindi` carries 4, 5, 6; e1 `why` no longer recites 4 + 5 + 6, `whyAlt` shortened).
- s1 e2: point → "Is hexagon ki chhah bhujayein hain, har bhuja barabar, par label sirf ek par hai: 5 cm." (steady 12).
- s1 e3: card → "6 cm lambe, 4 cm chaude is rectangle par kitna dhaaga lagega?" (steady 14, 43); reask reworded; the view caption
  no longer reads the four numbers; e3 `why` "20 cm sirf kinaara hai".
- s1 `remediation[0].then`: card → "Khet PQRST ki bhujayein 8, 5, 7, 6 aur 3 m hain; iska parimap kitne metre hai?" (steady 4, 45).
- s1 worked `problem` → "Maali ki 35 m baad kyari ke kinaare par lagegi; kyari ki bhujayein 8 m, 9 m aur 14 m hain." (steady 22,
  43; step prompt "Kitni baad bachegi, isse pehle kya nikaalna hoga?").
- s1 own step → "Toh maali ki 35 m baad mein se kitni bachegi?" (steady 24: 31 m in the confirm, 35 m in the question).
- s2 e1: card → "10 m aur 6 m wale is rectangle ka ek poora chakkar kitne metre ka hua?" (it is said alone after the reply-point
  turn and as the Hindi form, steady 36); `hindi` and reask carry 10 and 6.
016 C: `skills[2].remediation[0].say` → "Socho, kone se saamne wale kone tak chalo: wahan tak aadha chakkar hai, ek lambai aur ek
chaudai." (no board of its own: an imagined telling; steady 86).

Every changed asking solved again: 4 + 5 + 6 = 15 cm; 6 × 5 = 30 cm; 2 × (6 + 4) = 20 cm; 8 + 5 + 7 + 6 + 3 = 29 m;
8 + 9 + 14 = 31, 35 − 31 = 4 m; 2 × (10 + 6) = 32 m.

Every asking of the lesson, and where the numbers its answer needs are said (from the script; on every walked and driven path the
point and its card are one turn, or the card carries its numbers itself). Words, not digits, carry: s1 e2's six sides ("chhah"),
s3's three rounds ("teen chakkar"), s2 e3's four sides ("4 × bhuja", "chaaron"); s1's own step hears 31 m in the confirm before it.
Five cards carry no number of their own and lean on their point in the same turn: s1 e2, s2 e3, s3 e1, s3 e2, s3 e3. No walked or
driven path splits them; if a side-topic reply split one from its point (the walk's reply-point turn), its card would be said
without them: main to rule whether those cards take their numbers too.

| Asking | Numbers said where (in the turn that asks) |
|---|---|
| s1 e1 (point + card) | card: 4, 5, 6; re-ask: 4, 5, 6 |
| s1 e2 (point + card) | point/problem/told: 5; re-ask: 5 |
| s1 e3 (point + card) | card: 6, 4; re-ask: 6, 4 |
| s1 worked problem + step | point/problem/told: 35, 8, 9, 14 |
| s1 own step (after the told step) | card: 35; re-ask: 8, 9, 14, 35 |
| s1 c1 | card: 9, 6, 7, 4; re-ask: 9, 6, 7, 4 |
| s1 c2 | card: 10, 4, 10, 4, 40; re-ask: 10, 4 |
| s1 rem0 then-card | card: 8, 5, 7, 6, 3; re-ask: 8, 5, 7, 6, 3 |
| s1 rem1 then-card | card: 14, 9, 150; re-ask: 14, 9, 150 |
| s2 e1 (point + card) | point/problem/told: 10, 6; card: 10, 6; re-ask: 10, 6 |
| s2 e2 (point + card) | card: 12, 5; re-ask: 12, 5 |
| s2 e3 (point + card) | point/problem/told: 6; card: 4; re-ask: 6 |
| s2 worked problem + step | point/problem/told: 24, 18; card: 24, 18 |
| s2 own step (after the told step) | point/problem/told: 24, 18, 42; re-ask: 42 |
| s2 c1 | card: 40, 25, 65; re-ask: 40, 25, 65 |
| s2 c2 | card: 16, 9, 20, 6; re-ask: 16, 9, 20, 6 |
| s2 c3 | card: 11; re-ask: 11 |
| s2 rem0 then-card | card: 19, 8; re-ask: 19, 8 |
| s2 rem1 then-card | card: 12, 3; re-ask: 12, 3 |
| s3 e1 (point + card) | point/problem/told: 60; re-ask: 60 |
| s3 e2 (point + card) | point/problem/told: 60, 20; re-ask: 60, 20 |
| s3 e3 (point + card) | point/problem/told: 40, ₹10, 2; re-ask: 12, 8, 2, ₹10 |
| s3 worked problem + step | point/problem/told: 50, 30 |
| s3 own step (after the told step) | point/problem/told: 50, 30, 50, 30; re-ask: 50, 30 |
| s3 c1 | card: 84; re-ask: 84 |
| s3 c2 | card: 30, 20, ₹15; re-ask: ₹15, 30, 20 |
| s3 c3 | card: 70, 20; re-ask: 70, 20 |
| s3 rem0 then-card | card: 90, 28; re-ask: 28, 90 |
| s3 rem1 then-card | card: 9, 6, ₹20, ₹1080; re-ask: 9, 6, ₹20 |
| teach-back | card: 27, 9; re-ask: 27, 9 |

The steady child, rows 2 to 26 as now heard:

- steady 2 (45): Cricket ground ke kinaare-kinaare chalkar wahin lauto jahan se chale. Parimap ke liye ek kone se ungli har bhuja par chalao aur wapas usi kone par lao. Is triangle ki bhujayein 4, 5 aur 6 cm hain; ungli wapas aane tak kul kitne cm chali?
- steady 3 child: 9 cm
- steady 4 (45): 9 cm sahi nahi hai. Ise alag tareeke se dekhte hain. Is khet ke kone se ungli chalao: paanch bhujayein paar karke ungli usi kone par lautti hai. Khet PQRST ki bhujayein 8, 5, 7, 6 aur 3 m hain; iska parimap kitne metre hai?
- steady 5 child: 26 m
- steady 6 (43): Nahi, 26 m theek nahi. Tumhare jod mein ek bhuja chhoot gayi; P se chalkar woh bhuja dhoondo jo jod mein nahi aayi. 8 m, 5 m, 7 m, 6 m aur 3 m bhujaon wale khet PQRST ka parimap kitne metre hai?
- steady 7 child: pata nahi
- steady 8 (21): Pehle PQ, QR aur RS jodo, phir ST aur TP alag se jodo; aakhir mein dono jod milao. Ab tum batao.
- steady 9 child: untees metre
- steady 10 (38): Bilkul sahi: P se chalkar wapas P tak ka poora kinaara 29 m ka hai. Ab wapas usi sawaal par chalte hain. Is triangle ki bhujayein 4 cm, 5 cm aur 6 cm hain; iska parimap kitna hai?
- steady 11 child: fifteen
- steady 12 (39): Haan, bilkul theek, kyunki 15 cm mein teeno bhujayein judi hain; yahi poora chakkar parimap hai. Is hexagon ki chhah bhujayein hain, har bhuja barabar, par label sirf ek par hai: 5 cm. Poore hexagon ka parimap kitna hua?
- steady 13 child: thirty centimetres
- steady 14 (43): Sahi jawab. Bina label wali paanch bhujayein bhi aati hain, 6 × 5 = 30 cm. Is rectangle ke andar ki jagah area hai; dhaaga sirf uske kinaare par lapetna hai. 6 cm lambe, 4 cm chaude is rectangle par kitna dhaaga lagega?
- steady 15 child: 24 cm
- steady 16 (45): 24 cm sahi nahi hai. Ek doosri tarah se samajhte hain. Kinaare par ungli chalao, chaar bhujayein milengi; guna toh andar ke chhote square ginta hai. 14 cm lambe, 9 cm chaude sticker ke kinaare par ribbon lagana hai; 150 cm mein se kitna bachega?
- steady 17 child: picture dikhao
- steady 18 (36): Sticker ka kinaara ek seedhi line mein khul gaya hai; ribbon isi line ke barabar lagega. 14 cm lambe, 9 cm chaude sticker ke kinaare par lagane ke baad 150 cm ribbon mein se kitna bachega?
- steady 19 child: 104 cm hai na
- steady 20 (41): Bilkul sahi: kinaare par 46 cm lagega, toh 150 − 46 = 104 cm bachega. Chalo, pichhle sawaal par lautte hain. Jis rectangle ki lambai 6 cm aur chaudai 4 cm hai, uske kinaare par ek chakkar dhaaga kitna lamba hoga?
- steady 21 child: 20 centimetres
- steady 22 (43): Haan, bilkul theek, kyunki 20 cm sirf kinaara hai. Agla sawaal hum milkar karenge. Maali ki 35 m baad kyari ke kinaare par lagegi; kyari ki bhujayein 8 m, 9 m aur 14 m hain. Kitni baad bachegi, isse pehle kya nikaalna hoga?
- steady 23 child: 31 metre
- steady 24 (37): Haan, kyari ka parimap chahiye, teeno bhujaon ka jod: 8 + 9 + 14 = 31 m. Yeh parimap ab maali ki baad mein se ghatana hai. Toh maali ki 35 m baad mein se kitni bachegi?
- steady 25 child: four metres
- steady 26 (43): Sahi jawab. Kyari ne 31 m baad le li. Toh poora jawab: maali ke paas 4 m baad bachegi. Ab agla sawaal tumhare liye. 9 m, 6 m, 7 m aur 4 m bhujaon wale park ka ek chakkar kitne metre ka hai?

## Appendix: steady child, skill 1, before | after (rows 2 to 32; words in brackets)

| Row | Before (HEAD b3092a6ca) | After |
|---|---|---|
| 2 | (54) Cricket ground ke kinaare-kinaare chalkar wahin lauto jahan se chale. Is triangle ki bhujayein 4 cm, 5 cm aur 6 cm hain. Ungli ek kone se har bhuja par chalakar wapas usi kone par lao. Ungli jitna chali, wahi parimap hai. Ungli kone se chal ke wapas usi kone tak kul kitne cm chali? | (38) Cricket ground ke kinaare-kinaare chalkar wahin lauto jahan se chale. Parimap ke liye, is triangle ke ek kone se ungli har bhuja par chalao aur wapas usi kone par lao. Ungli wapas aane tak kul kitne cm chali? |
| 3 | child: 9 cm | child: 9 cm |
| 4 | (60) 9 cm sahi nahi hai. Ise alag tareeke se dekhte hain. Khet ke kisi ek kone par ungli rakho, aur har bhuja par rukkar uska naap jodo. Jod tab poora, jab ungli wapas usi kone par ho. Khet PQRST: PQ 8 m, QR 5 m, RS 7 m, ST 6 m, TP 3 m. Khet ka parimap kitne metre hai? | (43) 9 cm sahi nahi hai. Ise alag tareeke se dekhte hain. Ungli ek kone se chalao, har bhuja ka naap zor se bolo, aur wahin lautkar ruko. Board par khet PQRST hai: P se chalkar wapas P tak, iska parimap kitne metre hai? |
| 5 | child: 26 m | child: 26 m |
| 6 | (49) Nahi, 26 m theek nahi. Tumhare jod mein khet ki ek bhuja chhoot gayi hai; P se chalkar board par woh bhuja dhoondo jiska number jod mein nahi aaya. 8 m, 5 m, 7 m, 6 m aur 3 m bhujaon wale khet PQRST ka parimap kitne metre hai? | (43) Nahi, 26 m theek nahi. Tumhare jod mein ek bhuja chhoot gayi; P se chalkar woh bhuja dhoondo jo jod mein nahi aayi. 8 m, 5 m, 7 m, 6 m aur 3 m bhujaon wale khet PQRST ka parimap kitne metre hai? |
| 7 | child: pata nahi | child: pata nahi |
| 8 | (21) Pehle PQ, QR aur RS jodo, phir ST aur TP alag se jodo; aakhir mein dono jod milao. Ab tum batao. | (21) the same |
| 9 | child: untees metre | child: untees metre |
| 10 | (41) Bilkul sahi: P se wapas P tak paanchon bhujayein: 8 + 5 + 7 + 6 + 3 = 29 m. Theek hai, ab wapas usi sawaal par chalte hain. Is triangle ki bhujayein 4 cm, 5 cm aur 6 cm hain; iska parimap kitna hai? | (41) Bilkul sahi: 29 m mein P se wapas P tak paanchon bhujayein judi, 8 + 5 + 7 + 6 + 3. Ab wapas usi sawaal par chalte hain. Is triangle ki bhujayein 4 cm, 5 cm aur 6 cm hain; iska parimap kitna hai? |
| 11 | child: fifteen | child: fifteen |
| 12 | (62) Haan, bilkul theek, kyunki 4 + 5 + 6 = 15 cm, teeno bhujayein judi, koi nahi chhooti. Yeh hexagon hai, chhah bhujaon wala. Sab bhujayein barabar hain, par label sirf ek par hai: 5 cm. Baaki par kuch likha nahi, phir bhi woh kinaare mein aati hain. Parimap mein har bhuja aati hai, likhi ho ya na ho. Poore hexagon ka parimap kitna hua? | (43) Haan, bilkul theek, kyunki 15 cm mein teeno bhujayein judi hain, 4 + 5 + 6; ungli ka yeh poora chakkar hi parimap hai. Is hexagon ki har bhuja barabar hai, par label sirf ek par hai: 5 cm. Poore hexagon ka parimap kitna hua? |
| 13 | child: thirty centimetres | child: thirty centimetres |
| 14 | (63) Sahi jawab. 6 bhujayein, har ek 5 cm: 6 × 5 = 30 cm. Ab yeh rectangle dekho, 6 cm lamba aur 4 cm chauda. Parimap ek dhaaga hai jo kinaare par chalta hai: pehle 6, phir bagal ki bhuja 4, phir 6, phir 4. Andar ki jagah area hai, woh bilkul alag cheez hai. Kinaare par ek baar dhaaga lapetna hai. Kitna dhaaga lagega? | (41) Sahi jawab. 30 cm mein chhahon bhujayein aayin, likhi hui bhi aur bina label wali bhi: 6 × 5. Is rectangle ke andar ki jagah area hai; dhaaga sirf uske kinaare par lapetna hai. Ek baar poora lapetne mein kitna dhaaga lagega? |
| 15 | child: 24 cm | child: 24 cm |
| 16 | (58) 24 cm sahi nahi hai. Ek doosri tarah se samajhte hain. Kinaare par chaar bhujayein hain, aur parimap chaaron ka jod hai. Lambai guna chaudai mein sirf do bhujayein aati hain; usse andar bichhe chhote square milte hain. 14 cm lambe, 9 cm chaude sticker ke kinaare-kinaare ribbon lagana hai. Tumhare 150 cm ribbon mein se kitna bachega? | (45) 24 cm sahi nahi hai. Ek doosri tarah se samajhte hain. Kinaare par ungli chalao, chaar bhujayein milengi; guna toh andar ke chhote square ginta hai. 14 cm lambe, 9 cm chaude sticker ke kinaare par ribbon lagana hai; 150 cm mein se kitna bachega? |
| 17 | child: picture dikhao | child: picture dikhao |
| 18 | (43) Sticker ka kinaara line par khula hai: 14 cm, 9 cm, 14 cm, 9 cm. Ribbon isi line ke barabar lagega. 150 cm ribbon mein se 14 cm lambe, 9 cm chaude sticker ke kinaare-kinaare ek baar lagaane ke baad kitna ribbon bachega? | (36) Sticker ka kinaara ek seedhi line mein khul gaya hai; ribbon isi line ke barabar lagega. 14 cm lambe, 9 cm chaude sticker ke kinaare par lagane ke baad 150 cm ribbon mein se kitna bachega? |
| 19 | child: 104 cm hai na | child: 104 cm hai na |
| 20 | (35) Bilkul sahi: kinaare par 14 + 9 + 14 + 9 = 46 cm lagega, toh 150 − 46 = 104 cm bachega. Chalo, ab pichhle sawaal par wapas chalte hain. Kinaare par ek baar dhaaga lapetna hai. Kitna dhaaga lagega? | (41) Bilkul sahi: 104 cm tab bachta hai jab 150 mein se kinaare ke 46 cm ghat jaate hain. Chalo, pichhle sawaal par lautte hain. 6 cm lambe, 4 cm chaude rectangle ke kinaare par ek baar lapetne mein kitna dhaaga lagega? |
| 21 | child: 20 centimetres | child: 20 centimetres |
| 22 | (61) Haan, bilkul theek, kyunki dhaaga sirf kinaare par chalta hai: 6 + 4 + 6 + 4 = 20 cm. Ab ek sawaal milkar, kadam-kadam hal karte hain. Maali ke paas 35 m baad hai. Phoolon ki kyari triangle jaisi hai, bhujayein 8 m, 9 m aur 14 m. Kinaare-kinaare ek baar baad lagani hai. Kitni baad bachegi, yeh jaanne se pehle kya nikaalna hoga? | (44) Haan, bilkul theek, kyunki 20 cm sirf kinaara hai, 6 + 4 + 6 + 4. Agla sawaal hum milkar karenge. Maali ke paas 35 m baad hai, jo phoolon ki is kyari ke kinaare par lagegi. Kitni baad bachegi, yeh jaanne se pehle kya nikaalna hoga? |
| 23 | child: 31 metre | child: 31 metre |
| 24 | (43) Haan, kyari ka parimap, yaani teeno bhujaon ka jod: 8 + 9 + 14 = 31 m. Parimap mil jaaye, toh use maali ke paas wali baad mein se ghatayenge; jo bache, wahi jawab hai. Tumhari baari: maali ki 35 m baad mein se kitni bachegi? | (31) Haan, kyari ka parimap, yaani teeno bhujaon ka jod: 8 + 9 + 14 = 31 m. Yeh parimap ab maali ki baad mein se ghatana hai. Toh maali ke paas kitni baad bachegi? |
| 25 | child: four metres | child: four metres |
| 26 | (60) Sahi jawab. 35 m mein se 31 m baad kyari ke kinaare par lag gayi. Toh poora jawab: maali ke paas 4 m baad bachegi. Ab agla sawaal tumhare liye. Ek park ki chaar bhujayein alag-alag naap ki hain: 9 m, 6 m, 7 m aur 4 m. Park ke chaaron taraf ek baar ghoomne mein kitne metre chalne padenge? | (43) Sahi jawab. 31 m baad kyari par lag gayi. Toh poora jawab: maali ke paas 4 m baad bachegi. Ab agla sawaal tumhare liye. 9 m, 6 m, 7 m aur 4 m bhujaon wale park ka ek chakkar kitne metre ka hai? |
| 27 | child: pehle main try karun? | child: pehle main try karun? |
| 28 | (5) Haan, pehle tum try karo. | (5) the same |
| 29 | child: chhabbees | child: chhabbees |
| 30 | (33) Bilkul sahi: chaaron bhujayein judti hain: 9 + 6 + 7 + 4 = 26 m. Zoya ne 10 cm lambe, 4 cm chaude card ka parimap 10 × 4 = 40 cm nikala. Sahi parimap kitne centimetre hai? | (33) Bilkul sahi: 26 m mein park ki chaaron bhujayein judi, 9 + 6 + 7 + 4. Zoya ne 10 cm lambe, 4 cm chaude card ka parimap 10 × 4 = 40 cm nikala. Sahi kitna hai? |
| 31 | child: 28 cm | child: 28 cm |
| 32 | (52) Haan, bilkul theek, kyunki kinaare mein do lambai aur do chaudai: 10 + 4 + 10 + 4 = 28 cm. Seedhi bhujaon wali har shape mein har bhuja jodna chalta hai. Ab ek rectangle socho: iski bhujayein jodiyon mein aati hain, aur isse jodne ka ek jaldi wala tareeka milta hai. Yeh hissa saaf hua? | (40) Haan, bilkul theek, kyunki 28 cm poora kinaara hai, 10 + 4 + 10 + 4; 10 × 4 toh andar ki jagah naapta hai. Ab rectangle ki bhujaon ko dhyaan se dekhenge: unmein jodiyon wali ek baat chhupi hai. Yeh hissa saaf hua? |
