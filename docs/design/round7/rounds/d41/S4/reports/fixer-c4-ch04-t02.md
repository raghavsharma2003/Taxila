# Fixer: c4-ch04-t02 (c4-maths-ch04-t02, staged), round d41 S4, first pass

On `reader-c4-ch04-t02.md` (script at 51eead0ca). Walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch04-t02/walk2/`; reader's drives
re-run, plus mine, in `…/f-c4-ch04-t02/drv/`.

| # | fixed | heard |
|---|---|---|
| A1 | s3 worked moved to the 4000-5000 line. Step asked without "is line"; both steps' `resultBoard` and the own step's `board` are the line (step 100, marks 4300, 4800) | steady 74-82 |
| A2 | s3 remediation has its own board (0-4000, middle 2000), its `say` on that line; the follow-up keeps 0-6000. | drive m3 46-50 |
| B1 | s2 e2 board: the four numbers with their "sau, dahaai". | steady 52 |
| B2 | Asked step's picture: another line, 0 to 50 in 10 jumps of 5. | drive steps |
| B3 | s2 c2 posed "Numbers ‖ Kram: bade se chhote". | steady 64 |
| B4 | "ank kamaaye" → "points jode"; "Bada khazana" → "Badi rakam"; "Bhara hua" → "motiyaan zyada". | drive hin |
| B5 | s3 e2 `targets` removed; `whyAlt` (both distances, no option named) with `whyAltAsHelp`. | drive m5 40 |
| B6 | s2 remediation: its own example (5710 / 5170) and board; `sayAlt` money ("sau ke note") instead of e2's line of children. | offtopic 66-70 |
| B7 | s1 own-step `simpler`: whole tens (648 vs 642); worked `simpler`: place by place from the left, true at the problem too. s3 worked `simpler` ends on 4800 → 5000 only. | offtopic 36, steady 80 |
| B8 | Hindi forms keep the card's options and nouns; s3 e1 keeps "0 ke baad". Invited words added to accept lists. | drive acc: all correct but "jis roz 3104 aaye" (the form now says "din") and "aathvan" (now truly wrong) |

Main's addition: every option card's wrong pick hears a verdict and her mistake. The cards with a remediation keep it. Cards without one take `whyAltAsHelp` with a reason naming no option (both s1 follow-ups, the s3 follow-up, the teach-back, s3 e2). Heard: drives m1 8, m2 6, m3 48. The false "pichhle sawaal par wapas" (w14t) is gone with B5.

C fixed: C2 (span labels "7 chhalaang", "2 chhalaang" under M13), C3 (wrap names ordering), C4 (s3 c1 `whyAlt`), C5 (`problemAlt` says 10 barabar chhalaang), C7 (`asideReturn[0]`). Left: C1 (S4-R7), C6 (not wrong).

Keys re-solved: s3 asked step 100, own step 2, answer 4800 (line 4000-5000); s2 follow-up 8053, 8305, 8350 over its new say; s3 follow-up "0 ke paas" over 0-6000. Unchanged otherwise.

Checks: plain, --standard, --d36/--d32/--d33/--d34/--d35 --standard: 0 errors; `--all` 0. `dry.sh`: matrix 0, check 0, gated 0 (pending: pointNoFit 9, thenHelpOtherBoard 4, ownStepWorkedHelp 1, returnColdAfterVerdict 1). Tests r8-script-cards-hear, r8-learning-d32-lists, r8-picture-turn, r7-board-ref: 58 pass, 0 fail. No M8a rows.

Second reader, hear first: steady 74-82 (s3 worked on the drawn line); drive m3 44-50 (s3 remediation and follow-up); offtopic 64-70 (s2 remediation); drive m5 38-42 (1800); steady 52 and 64 (B1, B3 boards); drive acc.

## Second pass (on reread-c4-ch04-t02.md)

Walk `/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch04-t02/walk3/`; inventory drives `…/f-c4-ch04-t02/inv/` (one file per card, `eval.py`).

| # | fixed | heard |
|---|---|---|
| A1 | s1 c3 takes "4310 bada hai", "4287 chhota hai" and the "nahi, …" forms. | inv s1c3 |
| B5 | By inventory, on all 15 option and yes/no cards (s1 e1-e3, asked step, own step, c1-c3, both follow-ups; s3 e2, c1, c2, follow-up; teach-back): right-side replies (short, long, with "haan"/"nahi", the bare correction, the Hindi form's and reask's words) in `accept`; the wrong side named as `wrongIfMis` forms, none holding a right reply's content words; bare numbers the board writes left out (W9). One drive per card sent every form, plain and after the Hindi form: 590 lessons, every right form correct, every wrong form a verdict and its reason (the card's remediation, or its `whyAltAsHelp` reason). The asked step names three forms: more were unheard there. | inv s1c3, s3c2, tb … |
| B1 | 4600 left only in step 2's `result`; `told`: "…4300 teesra nishaan hai, aur 4800 aathvaan."; own-step `why` names 4600 as a mark passed ("…4300 ko 4600 aur 4800 paar karke poori 7…": W4 needs it under that answer board). | steady 76 |
| B2 | Own-step picture: the 4800-5000 stretch braced "?" under the line. | rr ys3p |
| B3 | s2 remediation `say` and `simpler`: "chhote se bade ke kram mein 5170 pehle aata hai". | rr rm2 |
| B4 | Own-step Hindi form "…6482 aur 6428 mein bada score kiska hai, Sohan ya Pooja?"; c2 form keeps "kiske paas"; Gopi form keeps "Sana ya Gopi"; teach-back form says "kitaabon ki ginti", not "dher". Accept lists take each form's words (inventory above). | inv y1, r1, tb |

C fixed: C1 (the s3 remediation's line is 0-1000, middle 500), C2 ("Baayein"), C3 (one "shuru ke paas", "theek beech"), C4 (c2 `why` says the order and why 2980 is last), C5 (own-step `simpler` back to the tens). Left: s1 e1's "dibba/motiyaan" (a plainer form shares over half the card's words).

Checks: seven modes 0 errors, `--all` 0, `dry.sh` gated 0 (pending as before), tests 58 pass.

Second reader, hear first: inv drives for s1 c3 and s3 c2; steady 76-82; rr rm2 and ys3p.

## Second pass, part 2 (inventory of the remaining cards, S4-R9 / M16)

Drives `/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch04-t02/inv2/` (one file per card; 286 lessons, plain and after the Hindi form); walk `…/walk5/`.

| Card | Done |
|---|---|
| s2 e1-e3, own step, c1, c2, follow-up (order cards) | accept: the key with "hai"/"hoga", spaces, "… aur …", and the point's own phrasing "pehle A, phir B, (aur aakhir mein) C". All taken. |
| s2 e1 | the reversed and the as-said orders named in `wrongAnswers`, each with its reason (a marked `whyAlt` there left stuck 74 unhelped after the key: plainNoUnhelped). |
| s3 e1 | asked two questions ("…kahan aayega? 0 ke baad kaunsa nishaan, batao."): now one. Accept: "7 hai/hoga", "saatvaan nishaan", "saatvein par", the Hindi form's "…banega". Wrong "8", "aathvaan", "70" named with a reason. |
| s3 asked step | accept "100 hai/hoga", "sau ki", "100 lambi" (Hindi form). "1000", "10" hear the told step. |
| s3 own step | accept "2 hai/hoga", "do hain", "do lagti hain", "2 lagengi" (reask, Hindi form). Wrong "8", "aath", "4" named, with a reason that does not say 2. |
| s2 asked step | accept "sau hai/hoga", "sau se", "sau ki jagah se" (Hindi form). |

Every right form taken; every named wrong form hears a verdict and its reason. No Hindi form ends on its card's question; no reason is repeated by the next confirm. No accept form is a given or a bare "haan".

Cannot be added: s2 asked step's "dahaai", "ekai" — the walk reads no named wrong answer at an asked step (re-asked, no verdict); listed, not bent.

Replies the grader marks wrong (Q7): none found inside S4-R9's (a) and (b). Method and several-number replies ("hazaar dekh kar 1890 pehle…", "0 se gino toh saat") were not chased.

Checks: seven modes 0, `--all` 0, `dry.sh` gated 0, tests 58 pass.
