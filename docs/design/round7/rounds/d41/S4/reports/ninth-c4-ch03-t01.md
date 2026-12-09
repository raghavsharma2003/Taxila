# Ninth read: c4-ch03-t01 (d41 S4, M17 closing test)

Diff 771297290..652e6f359. Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r9-c4-ch03-t01/` (`drv/`: 227 driven lessons). Row = child row.

**Walk:** check rc 1, only steering 16 (M4). **Modes:** six rc 0; `--d32` the three M8a rows; `--all` 0.

## (a) Outside reply forms
**B1. s1 e3 says the same sentence twice running** (steady 49, stuck 60, offtopic 58, steering 64): "Doosri plate khaali hai, usme 0 laddoo. Board ki khaali plate mein 0 laddoo hain." The turn must say this once.

s3 e2 solved (13 is odd, 12 is even: No). Its reasons, simpler, boards, picture and Hindi form are all true.

## (b) Sample: 220 in-scope forms
171 right (102 plain, 69 after Hindi), 49 wrong. **31 misses**, all right forms not taken. **0** wrong forms read correct.
- **A1. Marked WRONG (5):** s1 e1 "haan, ek rahega"; after Hindi s1 e1 "reh jaayega", "haan, ek bachcha reh jaayega" and s1 rem1.then "haan, lag jaayenge"; s3 c1 "kul even hain".
- **A2. No verdict (26).** After Hindi:
  - "kahenge" (8): s1 e2, s1 yourStep, s2 e3, s2 yourStep, each "odd/even kahenge", "N ko … kahenge".
  - "reh jaayegi/jaayega" (4): s1 c3 and s3 rem0.then "koi (chappal/laddoo) nahi reh jaayegi/jaayega".
  - "yeh … hai" (5): s1 rem1.then "haan, yeh sahi hai"; s1 rem0.then "(nahi,) yeh theek nahi hai"; s2 c1 "yeh theek nahi hai"; s3 c1 "haan, yeh sach hai".
  - s1 e1 "koi bachcha akela reh jaayega"; s2 rem0.then "poora 54 even hai"; s3 e1 "koi dot nahi raha"; s3 e2 "12 sahi nahi hai".

  Plain:
  - s3 c1 "haan, baat sach hai", "haan, kul even hai", "haan, uski baat sach hai".
  - Bare corrections (S4-R11): s3 e2 "12 nahi, 13"; s3 c2 "6 nahi, 7".

Wrong replies with no verdict (S4-R10, not misses):
- s1 e1 "nahi, koi nahi rahega/reh jaayega".
- s1 e2 "even kahenge".
- s1 rem1.then "nahi, poori nahi banengi", "nahi, yeh sahi nahi hai".
- s2 c1 "haan, yeh theek hai".
- s3 e2 "haan, aisa ho sakta hai".
- s3 c1 "nahi, kul odd hai", "nahi, jhooth hai", "nahi, yeh sach nahi hai".

## (c) G4 wall
I ran it on the scratch copy with the topic added to `STAGED`. The test's own `STAGED.length` pin then fails on growth alone (4 !== 3). With that pin set to 4: **24 pass, 0 fail**. G4 holds.

## Eighth reader's rows
- A1, A2: their forms cured (`p8/o-mine`); the kind not (above).
- A3: cured ("13 hoga" taken, steady 251).
- B1: cured by a repeat (B1).
- C1: "sau" is named, but asked steps do not read it (`scriptStepAskItem`).

## For the walk order
- Steering 16 (M4).
- M13 predicates read 0.
- Asked steps' named picks ("sau", "odd") are not read.
- After a Hindi form, an unread reply hears "Ab tum batao" with the question unsaid (s1rem1-hr, s3c1-hr), or "pichhle sawaal par wapas".

Grader rows: none sampled.

Ready for a judged run: no (B1; 31 misses, more than M17 allows; A1, A2)
