# Ninth read: c4-maths-ch03-t02 (d41 S4, staged)

Heard: 2f1c322f9..874a43af8 (script change 87463c881). Files: `/tmp/claude-0/s/270297527662/scratchpad/d41/r9-c4-ch03-t02/`.
- **Checker:** six modes exit 0. `--d32` gives only the two M8a rows (s1 then-card, s3 c3). `--all` exits 0.
- **Walk:** only steering 16 is gated (noPictureThenBoard, pictureDrawn; M4). 13 rows pending.
- **Drives:** 980 card drives and 98 step drives, plain and after Hindi, plus three picture drives.
- **G4 wall:** `tests/r8-script-cards-hear.test.mjs` passes 24/24, but its STAGED list does not hold this topic. The same wall, run from a scratch copy on this script: 26 cards; 434 right forms (433 correct, 1 to the model); 957 near-wrongs, none read correct. It holds, but its near-wrong generator never tries "B, A nahi".
- **M17 sample (distinct forms):**
  - Right side: 361 in-scope forms, 0 misses.
  - Wrong side: 148 in-scope forms. 1 is read as right (A1) and 8 hear no verdict (B1).

## A
- **A1. s1 c1: the wrong pick "B, A nahi" hears "Sahi jawab. A ka har kadam 4 ka hai…"** This happens plain and after Hindi (s1c1W10p/h).
  - The cause is this pass's "B nahi, A" and "A, B nahi". Code reads "B, A nahi" as the same words as these forms.
  - A probe of `classifyFast` confirms it. At 2f1c322f9 the reply went to the model. With either new form kept it reads correct; with both removed it goes to the model.
  - A child with the wrong answer says exactly this (M16, M17 (1)). Both forms come out and go to "Replies the grader marks wrong". "A mein hi" stays.

## B
- **B1. Wrong picks said in the frames this pass now accepts for the right answer hear a bare reask.** After Hindi they also hear a false "lautte hain" or "Ab tum batao".
  - s1 c1: "B mein hi", "haan B", "B mein har baar 4 judta hai".
  - s1 c2: "chautha kadam alag hai", "chautha mel nahi khata", "doosra kadam mel nahi khata". The prompt asks "kaunsa kadam … alag hai", and "teesra kadam alag hai" is taken.
  - s1 then-card and s3 c3: "haan, aisa hi hai".
  - None of these holds a right reply's content words, so each can be named under its wrong option.

## C
- The c2 picture's 26 is the key of s2 c1, far off and in another relation (S4-R8: C).
- The new picture is true as held. It draws neither 7 nor a near key. Copying it gives an impossible date.

## Eighth reader's rows
| Row | Verdict |
|---|---|
| A1 | The grader's (M16). The fixer listed it. |
| B1 | Cured: every listed form is taken. |
| B2 | Cured. At s1 c1 it is cured by something worse (my A1). |
| B3 | Cured: c2's picture is now 26 → 5, which no other picture uses. |

## The fixer's "Replies the grader marks wrong"
- Every row is truly the grader's (method-phrased, long reasons, several numbers). My drives found the same 21 right forms and no other.
- Add these safe reasks:
  - Wrong method replies: "16 ka aadha 8", "12 ka dugna 24", "32 + 4 = 36", "40 + 5 = 45".
  - Corrections that hold the right word: "17 nahi, 18", "A nahi, B", "teesra nahi, chautha". These cannot be named.

## For the walk order
- Steering 16 (M4).
- M13: skillRemediation fires 14 times and whyAltNoMiss 6, on named wrong picks at s1 c1 and c2. The reason is heard.
- After Hindi:
  - 88 named wrong picks end "Ab tum batao" with the question unsaid (R4).
  - 26 unread replies hear a false "lautte hain" (reaskReturn).
- The s3 step's named wrong "3" is not read: the step is told.
- Teach-back after the drive's tail: cardWholeAfterTryOrYes, requestHelped, hindiNoFormNoLine and waitSecondNotReask are the walk's or the predicate's.

## Questions for main
- Under M17, do wrong picks that hear no verdict (B1) count as sample misses? If they do, the count is 9. If only replies graded on the wrong side count, it is 1 (A1, which is fixed by removing two forms).

Ready for a judged run: no. A1 stands (and B1, if main counts it).
