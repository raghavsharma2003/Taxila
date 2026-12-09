# Fixer report: c4-maths-ch03-t01 (c4-ch03-t01), round d41 S4, first pass

Reader: `S4/reports/reader-c4-ch03-t01.md` (at 1ab3c11bd). My walk: scratch `f-c4-ch03-t01/walk5/`. Rows are teacher rows there.

| # | fixed (old → new; heard at) |
|---|---|
| A1 | s3 e2 point now says the board's sums: "4 + 6 = 10: dono even, aur sab jodi mein rehte hain… 3 + 4 = 7: 3 ka ek akela akela hi rehta hai…" (steady 84). pointAlt "dots" → "cheezein" |
| B1 | e1 card posed over the point's 4 × 2 (its own board, caption "naya bachcha abhi board par nahi hai"); the [2,2,2,2,1] answer board removed: the checker refuses an answer board of another figure (steady 4) |
| B2 | s3 e1 point board gets hideResult; caption "jod abhi chhupa hai"; card drops "dono akele dots bhi" (steady 80) |
| B3 | "Board pe 36 ke 3 dahaai toh jodi mein lag gaye…" → "36 ke 3 dahaai, yaani 30, poori jodiyan banate hain…" (steady 44) |
| B4 | e1 picture: the list of givens → shade-grid 3 × 3, "har khaana ek bachcha; inhe do-do karke gino" (steering 14) |
| B5 | "Yeh 7 akela 7 nahi" → "Yeh 7 sirf 7 nahi" (steady 54); "9 akela odd hai" → "9 ka ank khud odd hai" (steady 62) |
| B6 | asidePark "sam-visham wala kaam" → "jodiyon wala kaam" ("odd-even" fails the twins rule while terms hold sam/visham) (offtopic 6) |
| B7 | s3 own step: "25" off accept |
| B8 | s2 worked why "uska ekai…" → "247 ka ekai ka ank 7 hai…" (steady 68) |
| B9 | "5 aur 3 kahin aur hon…" → "aage ke ank se farak nahi padta" (steady 72) |
| B10 | e1 whyAltAsHelp, with wrongIfMis "No" so the walk reads it: a "no" hears "naye bachche ke liye kisi jodi mein jagah nahi bachti" (steady 6) |
| B11 | e3 whyAlt another way in: odd and even take turns, 1 odd, 2 even…, "1 se theek pehle wala number" (stuck 36) |
| B12 | s1 bridge simpler: "Jodi banakar dekhna hi test hai… Ab bade numbers ke liye poori ginti ke bina kaam chalega." |
| B13 | reask on every card (14 added) and on the three asked steps |

C fixed: "ekai ka 0 koi kami nahi" reworded. C left: "ekai ka ank, yaani aakhri ank" (it pushed s2 e2 over 61); s1 c1 and s3 c2 answer boards (`mark.add` is a new parameter there).

Main's M2: each worked example asks its first step (key, accept, reask, hindi, did, right, simpler): s1 "11 chudiyon ki jodiyan banao: kitni chudiyan akeli bachengi?" (1; steady 22); s2 "Iske liye 247 ka kaunsa ek ank dekhna kaafi hai?" (ekai ka ank; steady 66); s3 "Pehli tokri ke 16 aam odd hain ya even?" (even; steady 88). s1's worked board is now a list (the pairs drew the step's key). `afterKeyReturn` and `tiredBye` added. Round d41 rule 6: s2 rem1 simpler's "do-do" out.

Keys re-solved: the three asked steps; all others unchanged (s3 own step accept only).

## Checks
Checker 0 in all three modes, with SK's rules; `--all` 0. Walk: matrix rc 0, check rc 1. The only gated lines are steering 16 (orderStays, partOnce, boardOfSaidPart, captionPart): the walk's row under M4. Pending: 14. Four tests: 58 pass, 0 fail. Words per turn (steady/stuck/offtopic/steering): mean 41.9/37.9/36.2/32.6, >60: 8/3/3/2, longest 67.

## Gated rows that are the walk's
steering 16: a second picture request after e1's key and picture is answered with e2's card caption and card; e2's point is unsaid. The reader tried two script fields; I tried a different picture board. None cured it.

## For the walk order
steering 10: whyAlt help ends on "Ab tum batao, main sun rahi hoon." with the question unsaid.

## A second reader should hear first
steady 6, 22, 44, 66, 84, 88; stuck 36; steering 14.

Commits: see the final message.

## Second pass (after `reread-c4-ch03-t01.md`)

My walk: scratch `f-c4-ch03-t01/walk6/`; drives re-run in `f-c4-ch03-t01/drv-*`.

| # | fixed (old → new; heard at) |
|---|---|
| A1 | s1 problem "…Kitni jodiyan bani, kitni chudi akeli bachi, aur 11 odd hai ya even?" → "Ek dibbe mein 11 chudiyan hain, aur har jodi mein 2 chudiyan jaati hain. Jodiyan banakar dekhna hai ki 11 odd hai ya even." The step is now the turn's only question (steady problem turn; drive s1-step-5: "5" hears "Nahi, aisa nahi hai. 5 jodiyon mein 10 chudiyan lagi, aur 1 akeli bachi.") |
| B1 | s3 problem "Jode bina batao, kul aam odd honge ya even?" → "Jode bina dekhna hai ki kul aam odd honge ya even." It is followed only by the step (drive s3-step-odd) |
| B2 | Step simplers end on the doing: s1 "…jo chudi bina jodi ke rahe, use alag rakh do." (heard before its reask); s2 "Unhe chhod do, aur jo ank bacha use dekho."; s3 "…aur jo aam akela rahe use alag rakhte jao." |
| B3 | stepMiss form 2 "Sahi jawab nahi hai." → "Nahi, aisa nahi hai." (drives s1-step-5, s2-step-2: no throw, the form is said) |

C fixed:
- s1 worked board → `equal-groups@1 {heap: 11, title: "11 chudiyan"}`, viewCaption "Board par 11 chudiyan ek dher mein rakhi hain."
- e1 pictureBoard → `{heap: 9}`, caption "Yahan saare bachche ek jhund mein hain; inhe do-do karke gino." (steering 14).

C left:
- e1's answer board, and the s1 c1 and s3 c2 answer boards: the reader found no honest drawing for them.
- reasonTwiceAuthored (pending): steady 66, 88.

Keys re-solved: s1 step (1: 11 = 5 pairs + 1), s2 step (ekai ka ank), s3 step (even: 16 = 8 pairs). All unchanged.

## Checks (second pass)
- Checker: 0 in all three modes; `--all` exits 0.
- Drives s1-step-5, s2-step-2, s3-step-odd: rc 0, no throw.
- Walk: matrix rc 0, check rc 1. The only gated row is steering 16 (orderStays, partOnce, boardOfSaidPart, captionPart), the walk's under M4. Pending: 14.
- Four tests: 58 pass, 0 fail.

A second reader should hear first: the s1 and s3 problem turns; the s1 step simpler with its reask (offtopic); steering 14.
