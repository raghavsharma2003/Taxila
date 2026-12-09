# Read of the M9 pass: c6-maths-ch07-t04, round d41 S6

Heard: `git diff 7bcef086 ac02f7e4`. Walk at `m9-c6-ch07-t04/walk`: matrix rc 0, check rc 1. The only gated rows are steering 16 `noPictureThenBoard` and `noPictureAfterView` (M2, unchanged). Boards were expanded with `expand()`; options were run through `classifyFast`.

**Checker:**
- plain, `--standard`, `--d33`: 0.
- `--d36`: 0 (info: s1 e1 at 60/60).
- `--d34`: 0 (N lines on reused names).
- `--d35`: 0 (F6 and D lines are info).
- `--d32`: structure 4, the four PICTURE steps (M8).

## Findings
No A.

- **B1.** The s2 own step's `hindi` form (not reached) is "5/6 aur 4/5, dono 30 ki ginti par aa gaye: ab kaun si bhinn aage nikalti hai?" "Dono 30 ki ginti par aa gaye" sounds like both came to 30. That leans to the named wrong answer, "dono barabar". The form must say "parts of 30" in the lesson's words and ask which is bigger.
- **B2.** The s3 c1 `hindi` form (not reached) offers "aadhe se adhik, aadhe se thoda, ya theek aadha". "Aadhe se thoda" is not "less than half". Its own "theek aadha" is not in `accept`, so the fast path hands it to the model. The form must name the options plainly, with "kam".
- **C1.** Other new forms (none reached) are stiff or rename things:
  - s1 rem[0]: "thoda paani … bacha" stands for "kam".
  - s2 rem[1]: "sabse thoda safed" is said of two strips; the card says "khaali".
  - s3 c2 adds "doodh".
  - s3 c3: "Ek poora 1 litre beech mein rakho".
  - teach-back: "bachi mithai adhik".
  - s1 c2 offers "5/6 par", and "5/6" is not in `accept`.
- **C2.** At steady 36 the simpler ("pahade … jo dono mein pehle aaye") is followed by the new form ("ginti aage badhao: … pehli baar…"). The same direction is said twice, with two names for one thing.
- **C3.** At steady 30 and stuck 56, "2/3 chaar gap tak jaata hai" no longer says why that is further. The held line does show 3/6 at 3.
- **C4.** The s2 close (steady 40, stuck 72, offtopic 64) opens "Dono ab tees-tees hisson mein hain", which repeats the prompt. "Paanch bata chhah" is spelled out only to escape the checker's drawn-number test. That writes around a check: listed for main.
- **C5.** The s3 e4 picture is a quarter line, 0–2, with only 3/4 marked. It gives 9/8 no place; eighths would fit the template (16 ≤ 24). The s2 step-0 hop line also shows a stray end label, "27".

## The changed rows, heard
- **Steady 34–40, stuck 62–72, offtopic 60–64:** the s2 worked example is sound.
  - "Haan, 30…" is said over the 30/30 board.
  - The told step "…25 aur 30; doosri ke 6 se: 24 aur 30" is said over the four-product board.
  - The asking says 5/6, 4/5 and 30.
  - Stuck's "pehli bhinn" is accepted and tied to 5/6 (72).
  - The close's reason is said in all three children.
- **Pictures:** none draws its key, and each caption is true.
- **The s1 answer board** is true at steady 16, stuck 22, offtopic 16 and steering 32.
- **Help wordings:**
  - The s2 e1 simpler (stuck 48, offtopic 28) ends on the card's ask.
  - The s2 rem[0] whyAlt (stuck 52, offtopic 36) still hears "Isha".

## The PICTURE list (M8)
I agree with all four:
- s1 step 0: three cakes in 11, 9 and 7 parts show it.
- s1 own step: the order shows.
- s2 own step: thirtieths are beyond the templates (12 at most), and 6ths beside 5ths show it.
- s3 own step: thirteenths are beyond the templates, and 7/13 drawn is past half.

## Earlier rows
The third read had no A or B.
- **Its C1 is cured:** the own-step simpler gives a new way in.
- **C2** (the F6 frame) and **C3** stand.

For the walk order: steering 16 (M2).

**Ready for a judged run: no.** B1 (the s2 own-step `hindi`) and B2 (the s3 c1 `hindi`) stand in the way. One-line fixes.
