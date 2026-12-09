# Third read: c6-maths-ch07-t04, round d41 S6

Heard: `git diff 69c622be 7bcef086`, the fixer's second pass. It changed ten `hi` fields and no board, key, accept list
or routing. Walk (`S6/r3-c6-ch07-t04/walk`): matrix rc 0, check rc 1. The only gated rows are steering 16
`noPictureThenBoard` and `noPictureAfterView`, unchanged (M2). Checker: `--standard` 0; plain and `--d36` give only the
9 M1 rows; `--all` 0. Lines no child reaches were heard on driven lessons (`drv`, `drv2`).

## Findings
No A. No B.
- **C1.** In driven `own2-barabar-b` the child says "dono barabar" again after the remediation:
  - Row 30 is the new s2 own-step whyAlt. It hears her line and gives the ×5, ×6 way in.
  - At a third "dono barabar", row 32 is the unchanged `simpler` ("…aise number se guna karo ki neeche 30 bane…"). It
    is the same step in vaguer words.
  
  Only a driven child reaches this. If the simpler is touched, it should give another way in.
- **C2.** The whyAlt opens like s2 e3's whyAlt ("Do-do hisse peeche hona barabar nahi banata", offtopic 58). No walked
  child hears both.
- **C3.** s3 worked `problemAlt` speaks of "aadhe ke nishaan"; only "ko"/"ki" changed. The held compare table draws no
  such mark.
- Sound: s2 e2 `pointAlt`; the s2 e3 and c2 `did` lines in all three frames; `didFrames[2]` with every `did` (no walk
  picks it). `wrap.ack` is unchanged.

## The second reader's rows
| Row | Verdict |
|---|---|
| A1 | Cured. At steady 70 the child said "3/10" and hears "…kam ho toh bhinn aadhe se kam, zyada ho toh aadhe se zyada." The exact half is no longer misdescribed. It names nothing on the held board. |
| B1 | Cured. Steady 16, offtopic 16, stuck 22 and steering 32 say "sabne 4-4 hisse khaye, toh jiske hisse bade the, usne zyada cake khaya". It names the 4 parts and who ate more, and stands alone where it comes first. It is true of the held cake table. |
| B2 | Cured. Driven `own2-barabar-b` 30: it is said to a second "dono barabar" and gives a way in, not the key. "4/5" never gets it (`own2-45` 26–28). See C1. |
| B3 | Cured. Driven `s3e2-hindi` 38: "…aadhe yaani 1/2 ke saath tulna karo: 2/7 kam padta hai ya zyada?" It is said over the held 7-gap line and asks in the card's words (key "kam"). |
| C rows | "tulna" is no longer said twice. The "ko … tulna" lines now say "ki". `vpcWhole` (steady 30, stuck 56) is pending and is the walk's. |

For the walk order: steering 16 (M2).

**Ready for a judged run: yes**
