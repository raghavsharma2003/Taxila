# Ninth read: c4-maths-ch03-t02 (d41 S4, staged)

Heard: 2f1c322f9..874a43af8 (script 87463c881). Files: `/tmp/claude-0/s/270297527662/scratchpad/d41/r9-c4-ch03-t02/`.
- **Checker:** six modes 0; `--d32` only the two M8a rows; `--all` 0.
- **Walk:** only steering 16 gated (M4).
- **Drives:** 980 card drives and 98 step drives, plain and after Hindi, plus three picture drives.
- **G4 wall:** the test passes 24/24, but this topic is not on its STAGED list. A scratch copy run on this script holds: 434 right forms (1 to the model), 957 near-wrongs, none read correct. It never tries "B, A nahi".
- **M17 sample (distinct forms):**
  - Right side: 361 forms, 0 misses.
  - Wrong side: 148 forms. 1 is read right (A1); 8 hear no verdict (B1).

## A
- **A1. s1 c1: the wrong pick "B, A nahi" hears "Sahi jawab. A ka har kadam 4 ka hai…"** (plain and after Hindi).
  - Cause: this pass's "B nahi, A" and "A, B nahi". Code reads all three replies as the same words.
  - A `classifyFast` probe:
    - at 2f1c322f9, "B, A nahi" went to the model;
    - with either new form kept, it reads correct;
    - with both removed, it goes to the model.
  - Remove both and list them as grader rows (M16 caution, M17 (1)).

## B
- **B1. Wrong picks in the frames this pass accepts for the right one hear a bare reask.** After Hindi, a false "lautte hain" or "Ab tum batao".
  - s1 c1: "B mein hi", "haan B", "B mein har baar 4 judta hai".
  - s1 c2: "chautha kadam alag hai", "chautha mel nahi khata", "doosra kadam mel nahi khata". "teesra kadam alag hai" is taken.
  - s1 then-card and s3 c3: "haan, aisa hi hai".
  - None holds a right reply's words, so each can be named.

## C
- The c2 picture's 26 is s2 c1's key, far off (S4-R8). The picture is true as held and draws no near key.

## Eighth reader's rows
- **A1:** the grader's (M16); the fixer listed it.
- **B1:** cured.
- **B2:** cured; at s1 c1, cured by something worse (my A1).
- **B3:** cured.

## Grader table
- Every row is the grader's: method-phrased, long, or several numbers.
- Add these safe reasks:
  - "16 ka aadha 8", "12 ka dugna 24", "32 + 4 = 36", "40 + 5 = 45".
  - "17 nahi, 18", "A nahi, B", "teesra nahi, chautha".

## For the walk order
- Steering 16 (M4).
- M13: skillRemediation (14) and whyAltNoMiss (6) on named wrong picks at s1 c1 and c2.
- After Hindi:
  - 88 wrong picks end "Ab tum batao" with the question unsaid.
  - 26 hear a false "lautte hain".
- The s3 step's named "3" is not read.

## Questions for main
- Do B1's unheard wrong picks count as M17 misses? If yes: 9 misses. If not: 1 (A1, cured by removing two forms).

Ready for a judged run: no. A1 stands (and B1, if counted).
