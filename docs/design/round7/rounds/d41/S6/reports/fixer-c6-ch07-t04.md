# Fixer report: c6-maths-ch07-t04 (c6-ch07-t04), round d41 S6

Reader `reports/reader-c6-ch07-t04.md` (4 A, 10 B). Rulings applied: M1, M2, M6 (asked steps back, supersedes S1), S2
("tulna" for compare). Walk: scratch `S6/fixer-c6-ch07-t04/w2`.

| # | Result |
|---|---|
| A1 | Fixed. The s2 e3 caption now says what the view draws, which is a 4-part and a 6-part bar: "ek 4 barabar hisson mein 3 rangeen, doosri 6 mein 5 rangeen". I tried the labels "9/12 = 3/4": the view went away and W2 found the labels overlapping. The caption also no longer names "5/6", the later own step's key. |
| A2 | Left, with the held record. `viewOf` gives no second view for the s3 worked board. Under M3 the caption is an info line, and it is true of the held table, so the original caption is restored. The reader's "one bar" view is not the one pictureTurn draws. |
| A3 | Fixed. 1/2 is no longer called a mark. The point says "1/2, 3/7 aur 4/7 ke theek beech mein padta hai"; the help and hindi say "beech ki jagah". Heard at steady 66. |
| A4 | Fixed. The board and caption of s3 remediation[0] are removed. The board-ref loops run on the staged file find 9 boards, 0 misses, and no remediation boards. |
| B1 | Fixed. The teach-back caption names both bars. |
| B2 | Fixed (S2). There are 52 "milao/milakar/milaya" → "tulna" edits: greetSimpler, problems, prompts, `did`, covered, wrap. "do-do mila kar" (merging) is kept. Heard at stuck 2, steady 34 and 58. |
| B3 | Fixed. "aadhe se upar/neeche" → "aadhe se zyada/kam" in s3 e3 (mustSay, point, simpler, whyShort), c1 hindi, c2 whyShort and whyAlt, c3 why, rem[1] say and whyShort, and the own step's why. Heard at steady 68. |
| B4 | Fixed. s1 why: "sabne utne hi hisse khaye, toh bade hisson wale ka cake zyada". The c1 prompt was cut to 19 words so the close fits; it is now said at steady 16, stuck 22, offtopic 16 and steering 32. s3 why: "Bina ki 7/13 aadhe ke paar hai, par Anil ki 5/12 aadhe tak bhi nahi pahunchti"; it is said at steady 80. |
| B5 | Fixed under R6. c3's "Anjali" is now `wrongAnswers[0]` (whyAlt moved into it; no `wrongIfMis`). Walked by hand: "Anjali" → named answer 1, no misconception id → help is its own reason ("11/12 poora 1 litre bhi nahi…") then the reask. The half remediation is no longer reached. |
| B6 | Fixed. "chahe dono ka ek-ek hissa bacha ho" → "chahe dono ke utne hi hisse bache hon". |
| B7 | Fixed. The s1 e1 simpler now leads into the gaps between: "7/9 tak ke gap mein se woh gap chhod do jo 2/9 tak pehle hi aa gaye…". |
| B8 | Fixed. The s2 own step's whyAlt now points at thirtieths: "5/6 aur 4/5 ko 30 ke hisson mein likho, tab farak gin kar dikhega." |
| B9 | Fixed. Told step: "Ravi ka cake sabse zyada hisson mein kata, 11 mein…". The problem again says ": 4/11, 4/9 aur 4/7". Heard at steady 12. |
| B10 | Fixed. "40, 8 ke pahade mein bhi aata hai aur 5 ke bhi; 3/8 ke upar aur neeche ko 5 se guna karo, toh 15/40." Heard at steady 30, stuck 56 and offtopic 44. |

**M6.** Each worked example has an asked first step again:
- s1: "Kiske cake ka ek hissa sabse chhota hai…" (key Ravi).
- s2: "6 aur 5, dono ke pahade mein sabse pehle kaunsa number aata hai?" (key 30). The s2 worked board is now the two bottom numbers, so it no longer shows the 30.
- s3: "12 ka aadha 6 hai. Toh 5/12 aadhe se zyada hai ya kam?" (key kam).

`afterKeyReturn` and `tiredBye` are back. The steps are heard at steady 12–14, 34–38 and 76–78.

**C findings.**
- Fixed: s1 e1 no longer accepts "5/9"; "dheron" removed; "upar ke 1" → "1/2 ke 1"; s2 e1 "Ab 2/6 aur 5/6…"; the teach-back is now a fraction of a box of laddoos.
- Left: the names reused across stories; the third telling at the s1 step (steering 26–30).

**Keys solved again.** All unchanged and all hold: s1 c1 Farhan; the asked steps Ravi, 30, kam; s2 e2 Sana; s2 e3 4/6; s3 e2 kam; s3 c3 Gopi; teach-back doosre.

**Checks.**
- `--standard` 0.
- plain and `--d36`: 9 rows each, all the M1 quick-question rows (they clear when the topic is in STANDARD_STAGED).
- Walk: matrix rc 0, check rc 1. The only gated rows are steering 16 (noPictureThenBoard, noPictureAfterView), accepted as the walk's under M2.
- The four tests: 58 pass, 0 fail.

**Second reader, hear first:** steady 12–16, 30, 34–40, 66–70, 76–80; stuck 2, 16–22; offtopic 44.

## Second pass (reread `reports/reread-c6-ch07-t04.md`: 1 A, 3 B)
| # | Result |
|---|---|
| A1 | Fixed. s3 rem[1] say: "…kam ho toh bhinn aadhe se kam, **warna zyada**" → "…kam ho toh bhinn aadhe se kam, **zyada ho toh aadhe se zyada**." The exact-half case is no longer misdescribed. "Bhinn ek maatra hai." was dropped so the say and its card fit 49. Heard at steady 70. |
| B1 | Fixed. s1 worked why → "sabne 4-4 hisse khaye, toh jiske hisse bade the, usne zyada cake khaya". It says the 4 parts and who ate more, and needs nothing said before it. Said at steady 16, stuck 22, offtopic 16 and steering 32. |
| B2 | Fixed. s2 own-step whyAlt → "Ek-ek hissa peeche hona barabar nahi banata. 5/6 ke upar aur neeche ko 5 se guna karo, aur 4/5 ke dono ko 6 se; phir upar ke number dekho." This is the way in (×5, ×6), not the card's instruction again. No child reaches it. |
| B3 | Fixed. s3 e2 hindi → "Saat gap wali is line par, aadhe yaani 1/2 ke saath tulna karo: 2/7 kam padta hai ya zyada?" It asks in the card's accepted words (kam/zyada). No child reaches it. |
| C | Fixed. didFrames[2] → "Aaj ke bhinn wale paath mein tumne {did}." so "tulna" is not said twice. "ko" → "ki tulna" in s2 e2 pointAlt ("3 aur 2 ki seedhi tulna…"), s3 worked problemAlt, s2 e3 did and c2 did. Left: the 68-word turns at steady 30 and stuck 56 (vpcWhole, pending). |

Keys: all unchanged; s3 e2 solved again (2 < 3.5: kam).

Checks:
- `--standard` 0; plain and `--d36` show only the 9 M1 quick rows; `--all` 0.
- Walk `S6/fixer-c6-ch07-t04/w3`: matrix rc 0. Gated: only steering 16 (M2).
- Four tests: 58 pass, 0 fail.

Third reader, hear first: steady 16 and 70; stuck 22; steering 32; offtopic 16.

## Third pass (M9): the d32–d35 rows
Before this pass: `--d32` 28, `--d34` 2, `--d35` 6.

Now: plain 0, `--standard` 0, `--d36` 0, `--d33` 0, `--d34` 0, `--d35` 0, and `--d32` 4. The 4 are the PICTURE list below, left for main under M8. `--all` 0. The four tests: 58 pass, 0 fail. The board-ref loops on this file: 9 boards, 0 misses.

Walk `S6/fixer-c6-ch07-t04/w6`: matrix rc 0. The only gated rows are steering 16 (M2). The s2 worked close now says its reason in all four children (steady, offtopic, stuck, steering); before this fix it was dropped at steady 40 and offtopic 64.

### Changed fields by card (for the blind re-solve). Keys are unchanged.
- **Hindi forms in other words (020 rule 1):**
  - s1: c2, remediation[0].then, workedExample.steps[0].ask
  - s2: e2.ask, c1, c2, c3, remediation[0].then, remediation[1].then, workedExample.steps[0].ask, workedExample.yourStep
  - s3: c1, c2, c3, workedExample.yourStep
  - teachback
- **whyAltAsHelp removed (022 rule 4):** s1 e1.ask, s3 e4.ask.
- **Help wordings (020 rules 9, 10):**
  - s2 e1.ask.simpler now names both 2/3 and 3/6.
  - s2 remediation[0].then.whyAlt no longer names Isha.
  - s3 e1.ask.whyAlt no longer says "pehle aata hai".
  - s3 remediation[0].then.whyAlt.en no longer says "Do"; "do" is an accepted form of "2".
- **Fit (020 rule 6):** s2 e1.ask.whyShort is now "2/3 chaar gap tak jaata hai". The s2 e2 turn is 60 words, within 62.
- **Said over a board that draws it (023 rule 1):**
  - s1 workedExample.yourStep.answerBoard: the right column is now "Ravi 4/11, Neha 4/9, Imran 4/7".
  - s2 workedExample is restructured:
    - steps[0] (asked, key 30) gains resultBoard "6 × 5 = 30 / 5 × 6 = 30" and a pictureBoard (number-line-hop 6, 12, 18, 24, which does not reach 30).
    - A new told steps[1] says "Pehli bhinn ke upar-neeche 5 se guna: 25 aur 30; doosri ke 6 se: 24 aur 30", over a resultBoard showing the four products.
    - yourStep now has that board as its own and its answerBoard (marked left). Its prompt is "Ab dono 30 ke hisson mein hain. Kaunsa bada hai: 5/6 ya 4/5?".
    - yourStep.accept drops "25/30" and adds "pehli bhinn" and "pehli". Its why and simpler are reworded.
    - answer: "Paanch bata chhah bada hai, chaar bata paanch se thoda sa zyada." (in words: the key cannot be drawn on an unmarked compare board, and a compare answer board does not add its key, M8).
    - why: "dono ab tees-tees hisson mein hain, aur pehli ke paas ek hissa zyada hai" (other words than the told step, so the walk says it).
- **Pictures that do not draw the key (020 rule 7):**
  - s3 e4.ask: a 0–2 line in quarters with 3/4 marked only.
  - s3 workedExample.steps[0].ask: a 12-gap line with 6/12 = 1/2 marked only.

Re-solved by hand: the s2 own step (25 parts of 30 against 24 → 5/6); all other keys stand.

### PICTURE list (M8: every honest drawing shows the key; no PICTURE_NONE entry added)
- s1 workedExample.steps[0].ask ("Kiske cake ka ek hissa sabse chhota hai"): any drawing of the three cakes shows Ravi's 11 parts as the smallest.
- s1 workedExample.yourStep (order 4/11, 4/9, 4/7): drawing the three fractions shows their order.
- s2 workedExample.yourStep (5/6 or 4/5 in thirtieths): a to-scale drawing shows 25 of 30 past 24 of 30.
- s3 workedExample.yourStep (Anil 5/12 or Bina 7/13): drawing 7/13 shows it past half; thirteenths also go beyond the templates' 12 parts.

Rows a reader should hear first:
- steady 34–40 (s2 worked, with its new told step and close)
- steady 36 (new hindi)
- steady 30 / stuck 56 (the shorter short reason)
- stuck 62–72
- offtopic 60–64

## Fourth pass (read `reports/m9read-c6-ch07-t04.md`: 0 A, 2 B)
| # | Result |
|---|---|
| B1 | Fixed. s2 workedExample.yourStep.hindi → "30 ke hisson mein 5/6 ke kitne aur 4/5 ke kitne bante hain; inmein badi bhinn kaun si hai?" It now says "parts of 30" and asks which is bigger. No child reaches it. |
| B2 | Fixed. s3 c1.hindi → "Socho, 8 khaanon mein se 4 khaanon tak tel pahuncha hai: yeh maatra aadhe se kam, zyada, ya bilkul aadha?" The options are now kam, zyada and bilkul aadha, all said in the card and accepted. No child reaches it. |
| C1 | Fixed: s1 remediation[0].then.hindi ("kaunsa khaali hone ke zyada paas hai?", no "thoda"); s2 remediation[1].then.hindi ("khaali", not "safed"); s3 c2.hindi (no "doodh": "kaun aadhe ke paar hai?"); s3 c3.hindi ("1 litre ko beech ki lakeer maano…"); teachback.hindi ("3/8 aur 5/12 mein se kaun si bhinn badi hai?"). s1 c2.hindi now asks about the fractions, and "5/6" is added to s1 c2.accept. |
| C2 | Fixed. s2 workedExample.steps[0].ask.hindi → "Aisi kaun si sabse chhoti sankhya hai jo 6 se bhi poori bat jaaye aur 5 se bhi?" This is another way in than the simpler; heard at steady 36. |
| C5 | Fixed. The s3 e4.ask pictureBoard is now a 0–2 line in eighths with only 6/8 = 3/4 marked, so 9/8 has a place. Its caption says 6/8. It does not draw the key. |
| C4 | Left as instructed (listed for main). The stray "27" on the s2 step-0 hop picture is also left. |

Changed cards: s1 c2 (hindi, accept), s1 remediation[0].then (hindi), s2 workedExample.steps[0].ask (hindi), s2 workedExample.yourStep (hindi), s2 remediation[1].then (hindi), s3 e4.ask (pictureBoard, pictureCaption), s3 c1, c2, c3 (hindi), teachback (hindi). Keys unchanged; each form leads to its card's key.

Checks:
- plain, `--standard`, `--d36`, `--d33`, `--d34`, `--d35`: 0.
- `--d32`: 4 (the PICTURE list).
- `--all`: 0.
- The four tests: 58 pass, 0 fail.
- Walk `S6/fixer-c6-ch07-t04/w7`: matrix rc 0. The only gated rows are steering 16 (M2).

## Fifth pass (read `reports/r4-c6-ch07-t04.md`: 1 A, 3 B): hindi forms and routing
Every option a changed form offers was tested with driven lessons, using the reader's drive file reworked (`S6/fixer-c6-ch07-t04/drive/d.json`, `out/`).

| # | Change | Each offered option, as classified by the walk |
|---|---|---|
| A1 | s2 workedExample.yourStep.hindi → "30 wale hisson mein likhne par 5/6 aur 4/5 mein se badi bhinn kaun si nikalti hai?" It asks only which is bigger. | "5/6": correct (s2your2). "4/5": incorrect, the card's own other option (s2your). |
| B1, B3 | s1 c2.hindi → "5/6, 5/12 aur 5/8 mein se kis bhinn mein rang ka hissa sabse bada banega?" It no longer says the colour can be seen. s1 c2.wrongIfMis → ["doosri", "5/12", "5/12 wali", "doosri patti"]. | "5/12": misconception, so the remediation (s1c2). "5/6": correct (s1c2b). "5/8": incorrect, as "teesri" is on the card. |
| B2 | s2 remediation[1].then.hindi → "2/3 rang wali aur 8/9 rang wali, in do pattiyon mein se poori bharne ke kareeb kaun hai, ya dono barabar?" "sabse" is gone; the last option is the named "dono barabar". | "dono barabar": misconception, then its whyAlt (s2then). "8/9 wali" and "8/9 rang wali": correct. "2/3 wali": incorrect, as on the card (s2thenb). |
| C1 | s3 c2.hindi → "1/2 ko beech ki lakeer maan kar socho: … kiske hisse mein adhik paani hai?" s3 c3.hindi → "Gopi ke 7/6 aur Anjali ke 11/12 litre mein se kaun sa 1 se upar hai, aur isliye adhik kisne piya?" They are no longer one frame, and each asks the card's question. | s3 c2: "Sana ka" is misconception, so the remediation (s3c2). s3 c3: "Anjali ne" is named wrong, so its own reason; "Gopi ne" is correct (s3c3). |
| C2 | s2 workedExample.steps[0].ask.hindi now says "number", like the simpler: "Aisa kaun sa sabse chhota number hai jo 6 se bhi poora bat jaaye aur 5 se bhi?" | Heard at steady 36 (walk w8); "30" is correct. |
| C3 | s3 e4.ask.pictureCaption → "Yahan sirf 3/4 ka nishaan hai, 6/8 par; 1 tak abhi 2 gap baaki hain." It no longer repeats the point. | Driven (s3e4pic): picture, then "9/8" is correct. |

Left as stiff but sound (C1): s3 c1 "tel/khaanon" (each option is taken, as the reader found) and s1 rem[0] "khaali hone ke zyada paas" (the card's own earlier wording).

Checks:
- plain, `--standard`, `--d36`, `--d33`, `--d34`, `--d35`: 0.
- `--d32`: 4 (PICTURE list).
- `--all`: 0.
- The four tests: 58 pass, 0 fail.
- Walk `w8`: matrix rc 0. The only gated rows are steering 16 (M2).

## Sixth pass (read `reports/r5-c6-ch07-t04.md`: A1)
- **A1, s2 workedExample.yourStep.**
  - **hindi** → "30 wale hisson mein likhne par kaun si bhinn badi nikalti hai: 5/6 ya 4/5?" It ends on the card's two names.
  - **accept** adds "25/30 wali", "25/30 hai", "25 by 30" and "pachchees bata tees". The bare string "25/30" is not in the list; Learning 019 B and d35 make it impossible:
    - Learning 019 B: a bare "25/30" makes the why name "25/30".
    - d35: that why must then be drawn on the answer board.
    - The answer board must be the posing board, marked.
    - W9: "25/30" on the posing board reveals an accepted form. Tried; W9 fired.
  - The walk's classifier still takes a bare "25/30" as correct, through the forms above (driven lesson `out6/y2530`).
  - **why** → "30 ke hisson mein pehli bhinn ke 25 hain, doosri ke 24; yeh 25 tees-hisse hi pehli bhinn hain".
  - **workedExample.why** (the close) → "dono ab tees-tees hisson mein hain, aur pehli bhinn ke pachchees hisse doosri se ek zyada hain". With the answer "Paanch bata chhah bada hai…" it ties 25 thirtieths to 5/6 when she said "25/30". It is said at steady, stuck and offtopic in walk w9, and after "25/30" in out6b.
  - The own-step board, step 1's resultBoard and the answerBoard keep the four products ("5 × 5 = 25" …).
- **C1.** s3 c2.hindi now ends "…inmein kiske jug mein adhik paani hai?"
- **C2.** s2 remediation[1].then.hindi now says "poori rangne ke kareeb".

Classifier (driven lessons, `S6/fixer-c6-ch07-t04/drive/out6`):

| Card | Option | Result |
|---|---|---|
| s2 own step | "25/30" | correct |
| s2 own step | "25/30 wali" | correct |
| s2 own step | "5/6" | correct |
| s2 own step | "4/5" | incorrect (the card's other option) |
| s3 c2 | "Rahul ka" | correct |
| s3 c2 | "Sana ka" | misconception, then the remediation |
| s2 rem[1].then | "dono barabar" | misconception, then the whyAlt |
| s2 rem[1].then | "8/9 wali" | correct |

Checks:
- plain, `--standard`, `--d36`, `--d33`, `--d34`, `--d35`: 0.
- `--d32`: 4 (PICTURE list).
- `--all`: 0.
- The four tests: 58 pass, 0 fail.
- Walk `w9`: the only gated rows are steering 16 (M2).

## Seventh pass (read `reports/r6-c6-ch07-t04.md`: B1, C1)
- **B1, s2 workedExample.yourStep.simpler** → "Neeche dono taraf 30 hai, toh hisse ek size ke hain, aur jiske upar ke hisse zyada, wahi bhinn badi hai. Ab dono bhinn ke naam se batao ki badi kaun si hai."
  - It ends on the card's ask: a fraction, by its name.
  - It cannot name "5/6 ya 4/5" itself, because the checker refuses a simpler that states its key ("states its key 5/6"; tried).
  - The walk then says the reask, which carries the two names ("…5/6 aur 4/5 mein kaunsa bada hai?").
  - accept is not widened.
- **The second help at the own step** is the worked example's `simpler` (R4's `ownStepWorkedHelp`). It said "Pehle dono ko ek jaise hisson mein likhna hai", which is false once they are written. It is now true on both paths (R4's exception): "5/6 aur 4/5 alag hisson mein the: chhathe aur paanchwe. Dono ko ek jaise hisson mein likh kar hi unki tulna hoti hai, aur tab badi bhinn ka upar wala number bada hota hai."
- **C1, yourStep.why** → "…yeh 30 ke 25 hisse hi pehli bhinn hain" ("tees-hisse" is gone).

Drives (`S6/fixer-c6-ch07-t04/drive/out7b`). Each starts at the s2 own step with "pata nahi", so the simpler is said first, then the child's answer:

| Answer | Graded | What she hears |
|---|---|---|
| "25" | incorrect | the true line above ("…alag hisson mein the… tab badi bhinn ka upar wala number bada hota hai"), then the walk's "Ab tum batao" |
| "25 bada hai" | incorrect | the same |
| "5/6" | correct | the close with its reason |
| "4/5" | incorrect | the same true line |

Checks:
- plain, `--standard`, `--d36`, `--d33`, `--d34`, `--d35`: 0.
- `--d32`: 4 (PICTURE list).
- `--all`: 0.
- The four tests: 58 pass, 0 fail.
- Walk `w10`: the only gated rows are steering 16 (M2).

## Eighth pass (read `reports/r7-c6-ch07-t04.md`: B1, B2, C2)
- **B1 and C2, s2 workedExample.yourStep.simpler** → "Neeche dono taraf 30 hai, toh hisse ek size ke hain, aur jiska upar ka number bada, wahi bhinn badi hai. Jawab bhinn ke naam se do, upar ke number se nahi."
  - It ends on a statement of the answer's form, not a question.
  - It says "upar ka number", not "upar ke hisse".
- **B2** is not cured, by the orchestrator's decision (R4's `ownStepWorkedHelp`). The worked `simpler` stays as it is.

Drives (`S6/fixer-c6-ch07-t04/drive/out8`), at the s2 own step:

| Child says | What she hears |
|---|---|
| "pata nahi" | the simpler, then the walk's reask once ("…5/6 aur 4/5 mein kaunsa bada hai?") |
| "samajh nahi aaya" | the same |
| "4/5" | the verdict, the simpler, then the reask once |
| "25" | the same |
| "pata nahi", then "25" | the second help is the worked simpler (true), then "Ab tum batao" |
| "5/6" after any of these | the close with its reason |

Each turn asks the question once, and every line is true.

Checks:
- plain, `--standard`, `--d36`, `--d33`, `--d34`, `--d35`: 0.
- `--d32`: 4 (PICTURE list).
- `--all`: 0.
- The four tests: 58 pass, 0 fail.
- Walk `w11`: the only gated rows are steering 16 (M2).

### For the walk order (added)
`ownStepWorkedHelp`, the worked simpler said as the second help at the s2 own step. Reader r7's drives: pn3 28, pn_25_pn 28, m45_25 28, m45_25b 28. Also my drive out8 pn25.

## Ninth pass (M17): one accept form
- **Removed** "Ravi, Neha, Imran" from s1 workedExample.yourStep.accept. With it, any order of the three names was read as correct. No other card has a name-order form.

`classifyFast` after the change (the sampler's `probe.mjs`):

| Child says | Read as |
|---|---|
| "4/11, 4/9, 4/7" | correct |
| "4/11 < 4/9 < 4/7" | correct |
| "4/11 phir 4/9 phir 4/7" | correct |
| "pehle 4/11, phir 4/9, phir 4/7" | correct |
| "4/7, 4/9, 4/11" | misconception (named wrong) |
| "4/7 < 4/9 < 4/11" | misconception (named wrong) |
| "4/9, 4/11, 4/7" | incorrect |
| "4/11, 4/7, 4/9" | incorrect |
| "4/9 phir 4/11 phir 4/7" | incorrect |
| "Ravi, Neha, Imran", "Imran, Neha, Ravi", "Neha, Ravi, Imran" | no fast verdict (the model's); no wrong order is read as correct |

The fraction-order forms stay: no wrong order is read correct. The close after a right answer is unchanged and true ("…sabne 4-4 hisse khaye…; Toh poora jawab: Kram hai 4/11, 4/9, 4/7: Ravi ne sabse kam…").

Checks:
- plain, `--standard`, `--d36`, `--d33`, `--d34`, `--d35`: 0.
- `--d32`: 4 (PICTURE list).
- `--all`: 0.
- g4: ok (scripts 7, cards 206).
- The four tests: 57 pass, 1 fail. The failure is not from this script: `r8-learning-d32-lists` "D32_READY and D32_PICTURES_READY hold the same nine topics" fails because D32_READY in check.mjs now also lists c6-maths-ch02-t02, c6-maths-ch05-t01 and c6-maths-ch07-t05 (the orchestrator's membership commits). The test is not edited.
