# Eighth read: c4-maths-ch03-t02 (d41 S4, staged)

Heard: 737f7b99f..2f1c322f9 (b50fadfc4). Files: `/tmp/claude-0/s/270297527662/scratchpad/d41/r8-c4-ch03-t02/`.
- **Checker:** six modes 0; `--d32` only the two M8a rows; `--all` 0. **Walk:** only steering 16 (M4) gated.
- **Drives:** 960 runs, every answered card, plain and after Hindi. 624 of 744 right forms are taken; 212 of 216 wrong forms hear a verdict.

## A
- **A1. A right answer said with its method is marked wrong in code.** She hears "Nahi, yeh theek nahi hai":
  - "dugna karke 32" (s2 e2) and "dugna karke 80" (s3 then-card)
  - "5 jodke 15" (s2 e3), "5 jodke 22" (s2 then-card), "7 jodke 29" (s2 c3)
  - "aadha karke 6" (s2 own step), "do se bhaag" (s2 step)
  - "54 mein se 9 ghatao toh 45" (teach-back)
  - The grader reads "dugna"/"aadha" as numbers and calls a short reply with unmatched numbers wrong. Cure: list the forms (or main fixes the grader).

## B
- **B1. Invited forms are not taken.** Each gets a bare reask; after Hindi, also a false "lautte hain".
  - s1 c2: "teesra mel nahi khata".
  - The yes/no cards (s1 then-card, s3 c3): "nahi, hamesha 6 nahi judta (raha)", "nahi, hamesha nahi", "nahi, aisa nahi hai", "nahi, aakhri mein 7", "nahi, dugna ho raha hai". Both Hindi forms ask "hamesha".
  - Steps: "har baar 8 badhti hai" (the s1 step's Hindi form), "har number aadha hai".
- **B2. Corrections are not taken:**
  - s1 e2: "18 ki jagah 17", "18 nahi, 17", "nahi, 17 aayega".
  - s1 e1: "doosra 19 hoga".
  - s1 c1: "A mein hi", "B nahi, A".
- **B3. One pair of dates still repeats** (`pics/picS3`).
  - The own step's picture: "Sunday 11 aur 25".
  - Three turns later, the c2 picture: "Wednesday 25 … 11".

## C
- Long reasons ("24 se 7 kam, 17") go to the model.
- The s1 c2 picture's odd step comes first.
- The new reasons are not echoed by the next confirm.
- No Hindi form ends on its card's question.

## Seventh reader's rows
- **B1:** cured.
- **B2:** not cured (my B3).
- **B3:** cured as listed; not cured by inventory (my B1 and B2).

## For the walk order
- **Steering 16 (M4).**
- **M13:** skillRemediation and whyAltNoMiss fire on named wrong picks at s1 c1 and c2. The reason is heard, so the predicate is at fault.
- **After Hindi:**
  - A wrong pick ends "Ab tum batao" with the question unsaid (R4).
  - An unread reply hears a false "lautte hain" (reaskReturn, 48 driven rows). The return after a then-card is true.
- **Teach-back:**
  - hindiNoFormNoLine and requestHelped: its Hindi form is said, so the predicate is at fault.
  - waitSecondNotReask, and cardWholeAfterTryOrYes after the drive's bare "haan": the walk's.

## Questions for main
- A1: should the grader read "<method> karke N" as N?

Ready for a judged run: no. A1, B1, B2 and B3 stand in the way.
