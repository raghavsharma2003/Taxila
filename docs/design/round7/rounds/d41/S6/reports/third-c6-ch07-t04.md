# Third read: c6-maths-ch07-t04, round d41 S6

Heard: `git diff 69c622be 7bcef086` (the fixer's second pass: ten `hi` fields, no board, key, accept list or routing
changed). Walk (`S6/r3-c6-ch07-t04/walk`): matrix rc 0, check rc 1. The only gated rows are steering 16
`noPictureThenBoard` and `noPictureAfterView`, the same as before (M2). Checker: `--standard` 0. Plain and `--d36` give
the 9 M1 quick-question rows each. `--all` gives 0. Driven lessons (`S6/r3-c6-ch07-t04/drv`, `drv2`) were used for the
lines no child reaches.

## Findings
No A. No B.
- **C1. s2 own step, the help ladder after the new `whyAlt`** (driven `own2-barabar-b` 29–32: "dono barabar" after
  the m-gap remediation). Row 30 is the new whyAlt: "Ek-ek hissa peeche hona barabar nahi banata. 5/6 ke upar aur
  neeche ko 5 se guna karo, aur 4/5 ke dono ko 6 se…". It hears her line and gives the way in. At a third "dono
  barabar", row 32 is the unchanged `simpler`: "…aise number se guna karo ki neeche 30 bane; phir upar ke numbers ki
  tulna karo." That is the same step in vaguer words. Only a driven child who repeats the answer reaches it. If the
  simpler is touched, it should give another way in.
- **C2.** The new whyAlt's opening echoes s2 e3's whyAlt ("Do-do hisse peeche hona barabar nahi banata", offtopic 58),
  in the same skill, for the same mistake. No walked child hears both.
- **C3.** s3 worked `problemAlt` ("har bottle ki aadhe ke nishaan se tulna karenge"; only "ko" → "ki" changed) speaks
  of a half mark. The held compare table has no such mark.
- The other changed lines are all sound:
  - s2 e2 `pointAlt` ("3 aur 2 ki seedhi tulna").
  - The `did` lines of s2 e3 and c2, tried in all three `didFrames`.
  - `didFrames[2]` ("Aaj ke bhinn wale paath mein tumne {did}."), tried with every `did`. No walk picks it.
  - `wrap.ack` is unchanged.

## The second reader's rows
| Row | Verdict |
|---|---|
| A1 | Cured. At steady 70 the child said "3/10" and hears "…kam ho toh bhinn aadhe se kam, zyada ho toh aadhe se zyada." The exact half is no longer called "more". The line makes no claim about the held board (e3's line, then Rahul/Isha at char 179). |
| B1 | Cured. Steady 16, offtopic 16, stuck 22 and steering 32 say "sabne 4-4 hisse khaye, toh jiske hisse bade the, usne zyada cake khaya". The line names the 4 parts and who ate more, and it stands alone where it comes first (stuck 22, steering 32). The board is the held cake table (Ravi 11, Neha 9, Imran 7 / 4 hisse). |
| B2 | Cured. Driven `own2-barabar-b` 30: said to a second "dono barabar", with the ×5 and ×6 way in, then the reask. "4/5" never gets it (`own2-45` 26–28: simpler, then the point's other wording), as `ownReasonFits` says. The key is not given. See C1. |
| B3 | Cured. Driven `s3e2-hindi` 38: "Saat gap wali is line par, aadhe yaani 1/2 ke saath tulna karo: 2/7 kam padta hai ya zyada?" It is said over the held 7-gap line. It asks in the card's own words (key "kam", `wrongIfMis` "zyada"). |
| C rows | "tulna" is no longer said twice in the frame. The four "ko … tulna" lines now say "ki". The 68-word turns at steady 30 and stuck 56 (`vpcWhole`, pending) are unchanged, and they are the walk's. |

For the walk order: steering 16 (M2), unchanged.

**Ready for a judged run: yes**
