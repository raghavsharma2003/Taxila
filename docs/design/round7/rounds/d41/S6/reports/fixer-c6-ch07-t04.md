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
