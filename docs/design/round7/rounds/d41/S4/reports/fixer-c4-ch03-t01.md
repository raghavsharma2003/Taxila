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

## Third pass (after `third-c4-ch03-t01.md` and M9)

Walk: scratch `f-c4-ch03-t01/walk8/`. Drives re-run: the third reader's `s1`, `s2`, `s3`, `s3b`, in `f-c4-ch03-t01/drv3-*`.

| row | kind | fixed (heard at) |
|---|---|---|
| B1 | R3 | s3 step simpler "…jo aam akela rahe use alag rakhte jao." → "16 aam ko do-do karke rakho, aur jitne akele bachen, unse 16 ka naam batao." (drives s3-koinahi, s3-zero; the "Ab tum batao" after it is the walk's) |
| M9 d32 r1 (11) | hindi forms over 50% the card's | all 11 rewritten in other words (e.g. s1 c1 "8, 6, 4, 2 se peeche chalte jao. 2 ke turant baad kaunsi ginti milegi?") |
| M9 d32 r5 (3) | cards ending alike | s2 rem1.then "Kya {friend} ki baat theek hai?", s2 c1 "Kya {friend} ka yeh kehna sahi hai?", s3 c1 "Kya {friend} ki baat sach hai?" |
| M9 d32 r6 + d34 (3 + 3) | turn lengths | whyShort on s1 e1, s2 e1 and s3 e1; s2 e2 point cut to 32 words; s3 e2 card cut to its givens ("Tokriyon mein 9 aur 6 aam hain. {friend} ne kul 14 gine. Kya 14 sahi ho sakta hai?") |
| M9 d32 r7 (25) | pictures | 16 keyless pictures of the card's own numbers (heaps, ones-digit heaps, the hop line 8 back to 2, the 7 + 2 dots, pairs and lone parts); 6 by another example (S4-R6, caption "Ek aur misaal / Ek aur number dekho: …"): s1 c2 (6 and 7), s1 worked step (8 in 4 pairs), s2 e3 (34), s2 rem1.then (52), s2 c1 (76), s2 c3 (48); 3 left (M8a, below) |
| M9 d32 r9 (3) | whyAlt as help naming the wrong option | s2 e1, s2 e3 and s3 c2 reworded without "odd" or "6" |
| M9 d32 r10 (1) | reask naming the answer | s1 c2 reask without "pehla" |
| M9 d35 (7) | numbers over boards that do not draw them | s1 and s3 step `told` and `right` without the pair counts; s1, s3 worked answers and s2 own-step why without 5, 25, 3 |

C fixed:
- stepMiss form 2 → "Yeh jawab theek nahi." (forms 1 and 2 differed by one word).
- The hop caption says "kadam" (chapter word).

## M8a: cards left without a picture (`--d32` rule 7)
- `s1/e3` (0 odd, even or neither): a drawing of 0 things is empty, and another number's pairing is the very reason asked.
- `s1/remediation[0].then` (the tray's 0 cups): the same reason.
- `s2/workedExample.steps[0].ask` (which digit decides): any drawing of the method marks the ones place, which is the key.

## Modes (error lines, before → after)
| mode | before | after |
|---|---|---|
| plain | 0 | 0 |
| --standard | 0 | 0 |
| --d36 | 0 | 0 |
| --d32 --standard | 45 | 3 (the M8a rows above) |
| --d33 --standard | 0 | 0 |
| --d34 --standard | 3 | 0 |
| --d35 --standard | 7 | 0 |

## Other checks
- `--all` exits 0.
- Walk: matrix rc 0, check rc 1. The only gated row is steering 16 (M4). Pending: 15.
- Drives s1, s2, s3 and s3b: rc 0.
- Four tests: 58 pass, 0 fail.
- The script now has 25 cards with re-solved hindi forms. The keys are unchanged, and so are the three steps' keys.

## A reader should hear first
- s3 step simpler (drive s3b).
- s3 e2 turn (steady).
- The S4-R6 pictures on a picture request (s1 worked step, offtopic).

## Fourth pass (after `fourth-c4-ch03-t01.md` and S4-R7)

Walk: scratch `f-c4-ch03-t01/walk9/`. The reader's drives `hindi`, `pics` and `steps` were re-run into `f-c4-ch03-t01/drv4-*` (hindi again into `drv4b-hindi`).

| # | fixed (old → new; heard at) |
|---|---|
| A1 | s1 c1 picture: hop line from 8 (labelled 0) → another example under S4-R6, "Ek aur misaal dekho: 20 se peeche 2-2 ke kadam, 20, 18, 16, 14 tak." Copying it gives 12, not 0 (pc04) |
| A2 | s2 c2 hindi now places the houses: "563 baayein taraf likha hai aur 536 daayein taraf. Even kaunsa hai, baayein wala ya daayein wala?" Accept adds "seedhe haath wala", "daayein taraf wala"; "seedhe haath wala" is now taken (hc12) |
| B1 | s3 step simpler "…unse 16 ka naam batao." → "16 aam ko do-do karke rakho; jab koi akela na bache, toh us number ko kya kehte hain, yaad karo." (s3-solah) |
| B2 | s1 c2: no other-example picture passes condition 1 (one in the card's order copies the key; any other order or parity leans to a wrong option). Picture removed; the card goes on the M8a list (pc05 hears the no-picture line and the help) |
| B3 | s3 e1, c1 and rem0.then pictures → the card's own numbers as two unpaired heaps, `sizes [3,5]`, `[5,9]`, `[9,3]`, caption "…alag-alag…; abhi koi jodi nahi bani." Also s3 e2 `[8,1,6]` → `[9,6]` (the fourth reader's lean) (pc14, pc17) |
| B4 | s1 c1 hindi keeps "even" and "2 kam": "8, 6, 4, 2 even hain, aur har agla pichhle se 2 chhota hai. Is silsile mein 2 ke baad kaunsa even aata hai?" (hc04) |
| B5 | Hindi forms keep the board's nouns: group (not toli), cup (not pyaale), bus and seats (not gaadi, kursiyan), laddoo (not mithai), aam (not phal), dots (not bindiyan); the verbs carry the difference |

C fixed: the own-step picture caption names the lone bangle ("…aur ek chudi alag."). C left: the four s2 other-number pictures are even like their keys, which condition 1 allows; s2 e3's picture shows only 34's ones.

## M8a list (`--d32` rule 7), now four
- `s1/e3` (0 odd, even or neither): a drawing of 0 things is empty, and pairing another number is the reason asked.
- `s1/remediation[0].then` (the tray's 0 cups): the same reason.
- `s1/c2` (14 or 15 even): an other-example pair in the card's order copies the key; any other order or parity leans to a wrong option; 14 and 15 do not fit `equal-groups@1` sizes.
- `s2/workedExample.steps[0].ask` (which digit decides): any drawing of the method marks the ones place, the key.

## Checks
- Modes, error lines before → after: plain 0 → 0; `--standard` 0 → 0; `--d36` 0 → 0; `--d32 --standard` 3 → 4 (the M8a rows); `--d33`, `--d34`, `--d35` 0 → 0.
- `--all` exits 0.
- Walk: matrix rc 0, check rc 1. The only gated row is steering 16 (M4); pending 15.
- Drives hindi, pics and steps: rc 0.
- Four tests: 58 pass, 0 fail.
- Keys unchanged; s2 c2 accept widened by two true wordings.

## A reader should hear first
- pc04, pc05, pc14, pc17.
- hc04, hc12.
- s3-solah.

## Fifth pass (after `fifth-c4-ch03-t01.md`)

Walk: scratch `f-c4-ch03-t01/walk10/`. The reader's drives `c2`, `hindi`, `pics` and `other` were re-run into `f-c4-ch03-t01/drv5-*`.

| # | fixed (heard at) |
|---|---|
| A1 | Both option cards now name their other option as a wrong answer (`wrongAnswers`, R6), in the prompt's and the Hindi form's words. The reason hears her pick and names no option word to the other (d35 rule 2). s1 c2: "doosre ki" (with "doosra", "15 wala", "15 waala group", …) → "15 bachchon ki 7 jodiyan banti hain aur 1 bachcha akela reh jaata hai, isliye doosre group ki sankhya odd hai". s2 c2: "baayein wala" (with "ulte haath wala", "563", …) → "563 ka aakhri ank 3 hai, aur 3 ki jodi banane par 1 akela bachta hai, isliye 563 odd hai". Each wrong pick now hears "Nahi, yeh jawab nahi hai." and that reason, with no bare reask and no false return: drives c1s1-doosre, c1s1-15, c2-baayein, c2-563, hc12-ulte, hc12c. Neither named answer is the next card's key (c3: 0; s2 c3: Even). |
| B1 | s1 c2 gets a heap of another number under S4-R6: `equal-groups@1 {heap: 10}`, caption "Ek aur misaal dekho: 10 bachche ek dher mein; inki jodiyan khud banao." It draws neither group, so copying it answers nothing (pc05). s1/c2 is off the M8a list. |
| C | s3 e1 picture caption: "Yahan dono dher mein dots hain, ek chhota aur ek bada; abhi koi jodi nahi bani." (pc14) |

C left: the s3 own-number pictures redraw the addends in another layout (true, keyless).

## M8a list, now three
- s1/e3.
- s1/remediation[0].then.
- s2/workedExample.steps[0].ask.

The reasons are as in the fourth pass.

## Checks
- Modes: plain, `--standard`, `--d36`, `--d33`, `--d34` and `--d35` 0. `--d32 --standard` 3 (the M8a rows; it was 4).
- `--all` exits 0.
- Walk: matrix rc 0, check rc 1. The only gated row is steering 16 (M4); pending 15.
- Drives: all rc 0.
- Four tests: 58 pass, 0 fail.
- Keys unchanged.

For the walk order: after a Hindi form, a wrong pick's reason ends on "Ab tum batao, main sun rahi hoon." with the question unsaid (hc12-ulte, c1s1-15).

## Sixth pass (after `sixth-c4-ch03-t01.md` and S4-R8)

Walk: scratch `f-c4-ch03-t01/walk11/`. The reader's drives `more`, `opt`, `right`, `three` and `yn` were re-run into `f-c4-ch03-t01/drv6-*` (`yn` again into `drv6b-yn`).

| # | fixed (heard at) |
|---|---|
| A1 | s1 c2: the wrong forms are now short and distinct ("doosre ki", "doosra", "doosra group", "doosre group ki", "doosre ka", "15", "the second", "second group"), with no number-plus-word form that holds a right reply's words. Accept adds "14 waala group", "14 bachchon wala", "14 bachchon wale", "14 waala", "14 waale". Every right form is taken, plain and after the Hindi form (r1-*, s1h-14) |
| A2 | s1 c2: the Hindi form now asks "Kis group mein har bachche ko saathi milega, ya kisi mein nahi?". `wrongIfMis` takes "kisi ki nahi", "koi nahi", "kisi ka nahi", "koi bhi nahi", "kisi mein nahi", "neither" and routes to the remediation, plain and after the Hindi form (s1-koinahi, s1h-koi_nahi, s1h-koibhinahi). s1 e3 and s2 c3 take "koi nahi", "koi bhi nahi", "in mein se koi nahi" as Neither (s2h-koinahi) |
| A3 | Named wrong answers with a reason that hears the pick, and no option word: s1 e2 "even" ("Naye 2 bachche aapas mein saathi ban jaate hain, par 7 wala ek bachcha phir bhi bina saathi ke rehta hai"); s1 e3 "odd"; s2 c3 "odd"; and, by S4-R8, s2 e2 "even" and s3 e2 "haan". Each pick hears "Nahi, yeh jawab nahi hai." and its reason (s1e2-even, e3-odd, c3s2-odd, c3s2h-odd, s2e2-even, s3e2-haan) |

C1 left: dropping the other option from the confirms (s1 c2 "doosre ke 15…", s2 c2 "563 ka 3") makes the named wrong forms "15" and "563" numbers that no truth states (W4.numbers_from_truth). I kept the reasons.

For the walk order:
- After a Hindi form, a wrong pick's reason ends "Ab tum batao, main sun rahi hoon." with the question unsaid (c3s2h-odd, s1h-15_waala_group).
- The second same wrong pick gets the card's help, not its reason again (s1-twice, s2-twice). That is true but generic.

## Checks
- Modes: six 0; `--d32 --standard` 3 (the M8a rows).
- `--all` exits 0.
- Walk: matrix rc 0, check rc 1. The only gated row is steering 16 (M4); pending 15.
- Drives: all rc 0.
- Four tests: 58 pass, 0 fail.
- Keys unchanged; at most one named wrong answer per card (cap 3).

## Seventh pass (after `seventh-c4-ch03-t01.md`, S4-R9)

Inventory drives cover all 25 answered cards plus the three asked steps, the five then-cards and the teach-back: 458 lessons, plain and after the Hindi form. They are built from the reader's `mk.py` plus my additions, in scratch `f-c4-ch03-t01/inv/` (`an.py` checks each reply). Walk: `walk12/`.

| # | fixed |
|---|---|
| A1, A2 | Accept lists by inventory on every card (S4-R9): bare value, "N hai/hoga", correction ("50 even hai", "9 odd hai"), denial ("galat hai", "nahi ho sakta", "theek nahi hai"), restatement ("haan, rahega", "sab jodi mein hain", "nahi raha"), and the Hindi forms' and reasks' own words. wrongIfMis became lists of the wrong side's forms on the yes/no and odd/even cards and the teach-back. Every right form is taken except the three below |
| A3 | Named wrong answers: the three own steps ("even") and the s3 asked step ("odd"). s1 e3 and s2 c3 route "in mein se koi bhi nahi" and "dono nahi" as Neither |
| B1 | The Hindi forms of s1 e2, s2 e3 and both own steps end "…ko odd kahenge ya even?", not on the card's question. The s3 c1 form ends "kya yeh sach hai?" and its reask "kya {friend} ki baat maan lein?", so a bare "theek hai" is taken |
| B2 | s3 e2's confirm is now "odd + even ka jod hamesha odd hota hai, aur 14 even hai…". The s2 c3 and s2 e2 wrong-pick reasons are reworded away from their confirms |

No wrong form holds every content word of a right one, and each card has at most one `wrongAnswers` entry.

## Forms that still fail, and why
- s3 e2 "15 hoga" and "nahi, 15 hoga": the checker refuses 15 in the accept list ("its key 15 is already said, with its prompt's 14, in s1/c2"). "15 hoga" gets the card's wrong path; "nahi, 15 hoga" gets a bare reask, and after the Hindi form a false return (reaskReturn).
- Asked steps: a named wrong pick ("sau" at s2's step, "odd" at s3's) gets a bare reask. The walk reads no named wrong answer at an asked step (as the ch04 fixer found). This is the walk's.

## For the walk order (drive rows)
- `skillRemediation` ×24 and `whyAltNoMiss` ×2 at named picks (M13).
- Teach-back after a Hindi request: hindiNoFormNoLine, requestHelped, teachbackKeyBoard (tb-hr-even). The teach-back has a `hindi` form, which the walk does not read.
- A teach-back miss ends on "Yahan tak saaf hai?" (waitSecondNotReask).

## For the grader (Q7)
None chased: method-phrased replies ("6 aur 9 jodke 15", "do-do karke 8 jodiyan").

## Checks
- Modes: six 0; `--d32 --standard` 3 (the M8a rows).
- `--all` 0.
- Walk: matrix rc 0, check rc 1. The only gated row is steering 16 (M4); pending 15.
- Four tests: 58 pass, 0 fail.
- Keys unchanged.

## Eighth pass (after `eighth-c4-ch03-t01.md`, M16 to M18)

Drives: the reader's `d`, `d2` and my `p8/mine.json` (89 lessons on every changed card, plain and after the Hindi form), in scratch `f-c4-ch03-t01/p8/`. Walk: `walk13/`.

| # | fixed (heard at) |
|---|---|
| A1 | Each yes/no card's forms are built from its own predicate, with and without haan/nahi. s1 e1 "haan, ek bachcha akela rahega", "akela rahega"; s3 e1 "nahi bacha", "koi nahi bacha", "koi bhi nahi raha", "nahi, ek bhi dot nahi raha"; s3 e2 "sahi nahi hai", "nahi, sahi nahi ho sakta"; s1 rem1.then "poori banengi", "theek hai"; s1 rem0.then "nahi, sahi nahi hai"; s1 c3 and s3 rem0.then "koi nahi bachegi/bachega"; s2 c1 "nahi, 50 odd nahi hai". The s1 rem1.then Hindi form now ends "kya yeh sahi hai?" (the card's own word). s3 c1's reask is "kya {friend} ki baat sach hai?", so it no longer invites "maan lein". All are taken (mine, d, d2) |
| A2 | Wrong forms named (wrongIfMis lists): s1 e1 "nahi rahega", "koi akela nahi rahega"; s3 c1 "nahi, theek nahi hai", "sach nahi hai", "nahi, even nahi hai"; s3 e2 "haan, sahi ho sakta hai", "ho sakta hai". Each gets "Nahi, yeh jawab nahi hai." and its reason |
| A3 | s3 e2 on new numbers (R7): "Tokriyon mein 5 aur 8 aam hain. {friend} ne kul 12 gine. Kya 12 sahi ho sakta hai?". Key unchanged (No); accept takes "13 hoga" and "nahi, 13 hoga"; why, whyAlt, simpler, board, answer board (now drawn, 13), picture `[5,8]` and Hindi form are all rewritten. Blind solve: by the session |
| B1 | s1 e3 asks one question: "Board ki khaali plate mein 0 laddoo hain. 0 odd hai, even hai, ya dono mein se koi nahi?" ("koi nahi bachega" is taken; a bare "koi nahi" is the named Neither) |
| C1 | The s2 asked step names "sau". The walk does not read it at an asked step (`scriptStepAskItem`) |

M17: 56 accept forms were added in this pass (3 removed: the old 14 forms). I checked each new form against the wrong side by hand; none is a form the wrong answer is said with. The G4 wall `tests/r8-script-cards-hear.test.mjs` was run on a scratch copy of `tests/`, `scripts/`, `server/`, `shared/`, `src/` and `data/` with c4-maths-ch03-t01 added to its STAGED list (M18): 24 pass, 0 fail.

## Still failing, and why
- Asked steps: named picks ("sau", "odd") get a bare reask. This is the walk's.
- Old-number forms from the reader's drives ("15 hoga", "14 nahi, 15") are now wrong answers.

## Checks
- Modes: six 0; `--d32 --standard` 3 (the M8a rows).
- `--all` 0.
- Walk: matrix rc 0, check rc 1. The only gated row is steering 16 (M4); pending 15.
- Four tests: 58 pass, 0 fail.

# Ninth pass (stopped early on main's STOP order)

## Done
- B1: s1 e3's card now says the plate sentence once ("Toh 0 odd hai, even hai, ya dono mein se koi nahi?").
- Generated inventories (opener × subject × predicate in every tense), with "12 nahi, 13" and "6 nahi, 7" added. Double-negative wrong forms ("nahi nahi …") were removed.
- **Prompt budget found.** The full cross product broke the compile. Each card's accept list goes into the prompt's "also accept" line. s1 e1 (109 forms) and s2 c1 (112 forms) went over the lesson-section cap. The compile threw a BudgetError, and `instructionsAfter` skipped the card. The lesson then opened at s1 e2 with no hook and no e1, and the checker did not catch it. The fix:
  - Generated forms the fast classifier already reads correct are not listed.
  - The reader's forms are listed first, then the shortest forms.
  - Each card's accept text is capped at 1200 characters, about half the measured threshold of ~2600.
  - 87 ungrammatical crosses were dropped (for example "uski baat 50 even hai" and "saare laddoo sach hai").
  - About 170 forms that are right but did not fit are left to the grader (M16).
- s1 e1's Hindi form now reads "…Kya ab koi akela rahega?". This lets "reh jaayega" and "koi bachcha akela reh jaayega" be accepted. Before, they read incorrect or unverdicted.
- Accept forms in the ninth pass: 436 added, 0 removed (compared with 652e6f359).

## Checks
- Modes: six exit 0; `--d32 --standard` fails only on the 3 M8a rows. `--all` exits 0.
- Classifier check on each card: no wrong form reads correct, and every listed form reads correct.
- Reader's 219 drives, plain and after the Hindi form: 0 misses and no budget skips. The 6 `tb-*` entries in s.json never reach the wrap; this was already so before this pass. tb.json: all 8 drives read as intended.
- My 387 generated drives, before the junk trim: no budget skips. The only misses are the s3 asked step's wrong forms (no_evidence), the known scriptStepAskItem row.

## Left
- Re-run the generated drives after the junk trim. This run was stopped by the STOP order.
- Run dry.sh, the four tests and G4 on this script version. G4 passed 24/0 on bee4e032c; it has not been re-run on this version.
- Count forms added and removed over passes 6–9.
- Raise with main: the checker should catch an accept list that overflows the compile budget.
