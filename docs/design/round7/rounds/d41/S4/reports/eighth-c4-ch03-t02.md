# Eighth read: c4-maths-ch03-t02 (d41 S4, staged)

Heard: the diff 737f7b99f..2f1c322f9 (b50fadfc4). Files: `/tmp/claude-0/s/270297527662/scratchpad/d41/r8-c4-ch03-t02/`.
- **Checker:** six modes exit 0. `--d32 --standard` gives only the two M8a rows. `--all` exits 0.
- **Walk:** rc 0. Only steering 16 (M4) is gated.
- **Drives** (`all/`, `steps/`, `pics/`): 960 runs over every answered card, plain and after the Hindi form. 624 of 744 right forms are taken; 212 of 216 wrong forms hear a verdict.

## A
- **A1. Code marks a right answer wrong when she says it with its method.** She hears "Nahi, yeh theek nahi hai":
  - "dugna karke 32" (s2 e2), "dugna karke 80" (s3 then-card)
  - "5 jodke 15" (s2 e3), "5 jodke 22" (s2 then-card), "7 jodke 29" (s2 c3)
  - "aadha karke 6" (s2 own step), "do se bhaag" (s2 step)
  - "54 mein se 9 ghatao toh 45" (teach-back)
  - Cause: the grader reads "dugna"/"aadha" as numbers, and calls any reply of three words or fewer whose numbers match no form wrong.
  - The script's cure: list these forms. Or main changes the grader.

## B
- **B1. Forms a Hindi form or reask invites are still not taken.** Each gets a bare reask, and after Hindi a false "lautte hain":
  - s1 c2: "teesra mel nahi khata" (only "teesra kadam mel nahi khata" is listed).
  - Yes/no cards (s1 then-card, s3 c3): "nahi, hamesha 6 nahi judta (raha)", "nahi, hamesha nahi", "nahi, aisa nahi hai", "nahi, aakhri mein 7", "nahi, dugna ho raha hai". Both Hindi forms ask "hamesha … judta".
  - Steps: "har baar 8 badhti hai" (the s1 step's Hindi form), "har number aadha hai".
- **B2. Bare corrections and the asked item's own words are not taken:**
  - s1 e2: "18 ki jagah 17", "18 nahi, 17", "nahi, 17 aayega".
  - s1 e1: "doosra 19 hoga".
  - s1 c1: "A mein hi", "B nahi, A".
- **B3. s3 still repeats one pair of dates.**
  - The own step's picture says "Sunday 11 aur 25".
  - Three turns later the c2 picture says "Wednesday 25 tareekh se … 11 tareekh" (`pics/picS3`).
  - The e2 point also named 11 and 25 as Mondays.
  - The other s3 pictures are now distinct.

## C
- Spoken reasons with other numbers ("24 se 7 kam, 17", "16 ka dugna 32") go to the model. That is fine live.
- s1 c2's picture (+5, +4, +4) puts its odd step first.
- The new B reason and the new chautha reason do not come back in the next confirmation.
- No Hindi form ends on its card's own question.

## Seventh reader's rows
| Row | Verdict |
|---|---|
| B1 | Cured: the options are drawn alike. |
| B2 | Not cured: my B3. |
| B3 | Cured for the forms listed. Not cured by inventory: my B1 and B2. |

## For the walk order (not the script's)
- **Steering 16 (M4):** noPictureThenBoard, pictureDrawn.
- **M13 (057 A3):** skillRemediation and whyAltNoMiss fire on driven rows at s1 c1 B and at s1 c2 doosra and chautha. The verdict and its reason are heard, so the predicate is at fault.
- **After Hindi:**
  - A wrong pick ends "Ab tum batao, main sun rahi hoon" with the question unsaid (R4).
  - An unread reply hears a false "Ab us sawaal par lautte hain" (reaskReturn, 48 driven rows).
  - After a then-card the return is true.
- **Teach-back:**
  - hindiNoFormNoLine and requestHelped: its Hindi form is said, so the predicate is at fault.
  - waitSecondNotReask is the walk's.
  - cardWholeAfterTryOrYes comes from the drive's bare "haan" at the teach-back (walk).
- **"pehla" at s1 c2:** a bare reask (walk).

## Questions for main
A1: should the grader read "<method word> karke N" as N, or should scripts list such forms card by card? I would cure them in the script now, and ask main about the grader.

Ready for a judged run: no. A1, B1, B2 and B3 stand in the way.
