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
