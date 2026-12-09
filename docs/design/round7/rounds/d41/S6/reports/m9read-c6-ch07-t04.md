# Read of the M9 pass: c6-maths-ch07-t04, round d41 S6

What I heard: `git diff 7bcef086 ac02f7e4`, which changed 16 `hindi` forms, four help wordings, one short reason, three new pictures, the s1 own step's answer board and the s2 worked example. Walk at `m9-c6-ch07-t04/walk`: matrix rc 0, check rc 1. The only gated rows are steering 16 `noPictureThenBoard` and `noPictureAfterView`, unchanged (M2). The new boards were expanded with `expand()`. The hindi-form options were run through `classifyFast`.

## Checker
| Mode | Result |
|---|---|
| plain | ok, structure 0 |
| `--standard` | ok, 0 |
| `--d36` | ok, 0 (info: s1 e1 at 60/60) |
| `--d32` | FAIL, structure 4: the four PICTURE steps (M8) |
| `--d33` | ok, 0 |
| `--d34` | ok, 0 (N lines: Isha, Sana, Rahul name more than one person) |
| `--d35` | ok, 0 (F6 and D lines are info) |

## Findings
No A.

- **B1.** The s2 own step's `hindi` form (no walked child reaches it) is "5/6 aur 4/5, dono 30 ki ginti par aa gaye: ab kaun si bhinn aage nikalti hai?" It would be said over the products board after the simpler. "Dono 30 ki ginti par aa gaye" sounds like both came to 30. That leans to the step's named wrong answer, "dono barabar". It also gives "30 ke hisson" a second name. The form must say both are in parts of 30 in the lesson's own words and ask which is bigger.
- **B2.** The s3 c1 `hindi` form (not reached) offers "aadhe se adhik, aadhe se thoda, ya theek aadha". "Aadhe se thoda" does not mean "less than half": the option is garbled. Its own "theek aadha" is not in `accept`, so the fast path hands it to the model. The form must name the three options plainly, with "kam".
- **C1.** Other new forms are stiff or rename things (none is reached). s1 rem[0] asks "thoda paani kaunse mein bacha hai" for "kam". s2 rem[1] asks "sabse thoda safed bacha hai" of two strips, though the card says "khaali". s3 c2 adds "doodh". s3 c3 says "Ek poora 1 litre beech mein rakho". The teach-back has "kaun si bachi mithai adhik hai". s1 c2 offers "5/6 par …", and "5/6" is not in `accept`, so the model decides it.
- **C2.** At steady 36 the child said "thoda hindi mein samjhao". The simpler ("pahade saath-saath bolo, jo dono mein pehle aaye") is followed by the new form ("6 ki ginti aur 5 ki ginti aage badhao: dono mein ek saath pehli baar…"). That is the same direction twice, with "pahade" and "ginti" for one thing.
- **C3.** Steady 30 and stuck 56 (child "2/3"): "2/3 chaar gap tak jaata hai" is true, and the held line shows 3/6 at 3. But the reason no longer says why that is further.
- **C4.** The s2 close (steady 40, stuck 72, offtopic 64) begins "Dono ab tees-tees hisson mein hain", which is the own-step prompt again. The reason is then said in every child. "Paanch bata chhah" is spelled out only so the checker does not read "5/6" over a board that does not draw it. That is written around a check: listed for main.
- **C5.** The s3 e4 picture is a 0–2 line in quarters, labelled 0, 1, 2 and 3/4. It gives 9/8 no mark. A line in eighths would also fit (8 × 2 ≤ 24) and still draw no key. The s2 step-0 hop line also shows a stray end label, "27".

## The changed rows, heard
- **Steady 34–40, stuck 62–72, offtopic 60–64:** the s2 worked example holds up.
  - "Haan, 30: 6 × 5 bhi 30 hai…" is said over the 30/30 board.
  - The told step "Pehli bhinn ke upar-neeche 5 se guna: 25 aur 30; doosri ke 6 se: 24 aur 30" is said over the four-product board.
  - The asking says 5/6, 4/5 and 30.
  - Stuck's "pehli bhinn" is accepted and tied to 5/6 at 72.
  - Stuck's "dono barabar" goes to m-gap (66–68) and comes back (70).
  - The close's reason is said in all three children.
- **New pictures:**
  - s2 step 0 shows hops 6–24, not 30.
  - s3 worked step 0 marks only half (6/12).
  - s3 e4 marks only 3/4.
  - None draws its key and each caption is true. The s1 own-step answer board, "Ravi 4/11, Neha 4/9, Imran 4/7", is true of the close at steady 16, stuck 22, offtopic 16 and steering 32.
- **Help wordings:**
  - s2 e1 simpler (stuck 48, offtopic 28) ends on the card's ask.
  - s2 rem[0] whyAlt without "Isha" (stuck 52, offtopic 36) still hears her "Isha".
  - s3 e1 whyAlt is true.

## The PICTURE list (M8)
| Step | Agree? |
|---|---|
| s1 step 0 (whose part is smallest) | Yes: three cakes in 11, 9 and 7 parts show it. |
| s1 own step (order) | Yes. |
| s2 own step (25/30 vs 24/30) | Yes: thirtieths are beyond every template (12 at most), and 6ths beside 5ths show it. |
| s3 own step (5/12 vs 7/13) | Yes: thirteenths are beyond the templates, and 7/13 drawn is past half. |

## Earlier rows
The third read had no A or B.
- **Its C1 is cured:** the own-step simpler now gives another way in ("ab sirf upar ke numbers ki tulna karo").
- **C2** (the F6 frame "peeche hona barabar nahi banata") stands.
- **C3** stands.

For the walk order: steering 16 (M2).

**Ready for a judged run: no.** B1 (the s2 own step's `hindi` form) and B2 (the s3 c1 `hindi` form) stand in the way. Both are one-line fixes, and the C1 forms can be fixed in the same pass.
