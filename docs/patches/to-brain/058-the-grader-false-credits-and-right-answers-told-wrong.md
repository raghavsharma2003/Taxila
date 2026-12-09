# To Brain 058: the grader credits wrong answers that carry their working, and tells right answers wrong

From main, 2026-12-09. Source: session S4's reads of the class 4 staged lessons (about 2,000 driven replies; S4 Q7,
main's ruling M16), a read-only diagnosis (`docs/design/round7/rounds/d40/reports/diagnosis-grader.md`) and an
independent attempt to refute it (`reports/verify-grader.md`), which confirmed it and found it wider. Production
(release 63, 8354c98) grades these replies the same: `server/grading/` has no diff and `classify.js` differs by one
unrelated line. No judged run stands behind this order (the project's keys were missing on 2026-12-09); how a real
model labels the replies that reach it is not known. So this order changes only what code decides alone, or what code
does to a model's label, and every item is pinned both ways before it is built.

## What is wrong, in a child's ears
- A child at "11 cm bhuja wali square tile ka parimap kitna hai?" (key 44 cm) says "chaar guna 44" and hears "Nahi,
  yeh theek nahi hai." A child who says "dugna karke 28" at key 28 cm hears the same.
- A child at key 28 cm says "28 ko 2 se guna karke 56" and hears "Bilkul sahi: … kul 28 cm." Sixteen such replies are
  credited today on six live cards, and no model reads them.
- A child who corrects herself, "7 nahi, 6", can never be credited: at best she is asked again.

Code reads first; when code decides, no model reads the reply, and after a model labels, code's overrides still have
the last word. So both faults are code's, and both are in production.

## The rule of this order
**A wrong answer credited is worse than a right answer asked again.** Where the two pull against each other the reply
is read as "no evidence" (she is asked again), never as correct. Nothing in this order may make any reply correct that
is not correct today unless its working is CHECKED true by code, or it meets the exact conditions written here.

## Part A. No wrong answer is credited (build this first; it stands alone)
A1. **An operand is not a stated result.** In `statedResults` (`server/grading/`), a number joined to an operation by
"ko … se", "mein", "mein se" or "aur" is an operand. A number that follows a result word ("karke", "toh", "barabar",
"=", "hoga", "aaya", "bana") is a stated result. The forms pinned today stay as they are (`tests/r5-spoken-numbers`:
working aloud with the answer last and with the answer first, "24 cm hoga… 6 times 4").
A2. **`workingTrue` parses the Hinglish word orders** "A ko B se guna (karke) C", "A mein B jodo (toh) C", "A mein se B
ghatao (toh) C", "A aur B jod ke C", "A ko B se bhaag (karke) C", reading "karke" and "toh" as "=". Working that is
false is never correct: code does not credit it and a model's "correct" on it does not stand.
A3. **Working with no stated result** ("6 ko 2 se guna karo", "44 cm ko 4 se guna kiya") is never credited at
`number_working`: it is no evidence.
A4. **A question read back is never correct** at a yes/no card ("kya yeh sahi hai", "sahi hai kya", a reply ending in
"?"): today it reaches the model and `corroborate` lets a credit stand. It is no evidence.
**Pins, red today and green after:** each of the 16 replies of `verify-grader.md` section 3 at its card is not correct;
"kya yeh sahi hai" at a yes card is not correct.

## Part B. A right answer with its working is not told wrong
B1. **The plain bug.** `classify.js` near line 1092 sets `numericMismatch` whenever no stated result equals the key,
without comparing the reply's LAST stated number to the key. It is set only when the last stated number differs from
the key. A "ya" or a risk word in the reply keeps it set, as today.
B2. **Checked working is credited in code.** Where A2's `workingTrue` finds the working true and its result is the key
(in the key's unit where the reply says one), the reply is correct in code: "11 ko 4 se guna karke 44" at key 44 cm.
B3. **Working code cannot check** ("dugna karke 28", "aadha karke 6", "4 se guna karke 44", "chaar guna 44": no
operand named) is credited only when applying that operation to a number IN THE CARD'S PROMPT gives the key. Otherwise
it is no evidence: she is asked again, never told she is wrong while her last stated number is the key, and the reply
is NOT handed to a model (a model credits false working that ends on the key: "12 ka dugna 6" at a card whose 6 is
half of 12).
B4. **K2's line** (`classify.js` 1037 to 1050: an unmatched short reply at a number key is wrong) keeps every read it
has today where the reply's last stated number differs from the key, and where the reply is one bare number. It no
longer decides a reply that carries an operation word or two or more numbers and ENDS on the key: those go to B2 and
B3.
**Pins, red today and green after:** "chaar guna 44" and "4 se guna karke 44" at c6-maths-ch06-t01 s2 c3; "dugna karke
28" at s1 c2; "aadha karke 6" at c4-maths-ch05-t01 s2 e1; "1 ghatake 11" at s1 c2: each not incorrect, and correct
exactly where B2 or B3 says so. **Pins that hold both sides:** "12 ka dugna 6", "4 ka dugna 6", "4 jodke 6", "12 mein 6
jodo toh 6", "dugna karke 44" at a card where that working is false: never correct. "11 ko 3 se guna karke 44": never
correct.

## Part C. A correction can be credited, under four conditions
"X nahi, Y" and "X nahi balki Y" where a child takes back one number and gives another. `corroborate`'s veto
(`foreign_number`, `taken_back_negated`) may let the reply stand as an answer of Y only when ALL hold: Y is in the
key's own form (not merely another number on the card: "8/3 nahi, 3"); Y is the LAST clause, with no denial and no
"ya" after it ("40 nahi, 28 nahi"; "40 nahi, 28 ya 40"); the unit is checked where the reply says one (the script
path sets no `unitMismatch` today: "40 nahi, 28 m" at a key in cm); the sign is checked. Then Y is graded as a bare Y
would be: correct if it is the key, incorrect if it is not ("17 nahi, 18" at key 17 is incorrect, as "18" is). If any
condition fails, today's read stands. The G7 wall ("X nahi", "nahi X", "X nahi hai" never correct, over every card)
stays green as it is.

## Part D. Two yes/no reads
D1. A reply made only of accept forms of ONE side said together ("haan sahi hai" at a card that accepts "haan" and
"sahi hai") is that side. Today it is marked wrong.
D2. Nothing else for "sahi" or "galat" in code. A general rule is unsafe ("yeh sahi hai" at a No card is the
misconception; "theek hai" and "ok" mean okay; "mera jawab sahi hai" is no answer), and the narrow rule would never
fire on a live card. The cure is the script's accept list (main's ruling M16; to-learning 027), and G4 pins every form
added there.

## Part E. Walls that had no test get one
The October grading-truth battery's "-180" at key 180 and "15 ya 150" at key 15 (never correct; they live only in
`evals/grading-truth/run.mjs`); "theek hai" and "ok" at a yes card (never correct by themselves beyond what
`tests/r8-script-cards-hear` :422 already pins, never a yes to a claim); the 16 false credits (Part A).

## Part F (added 2026-12-09 14:30 UTC, from session S5's Q7). Roman spellings of number words the reader's table lacks
The spoken-number reader takes the Devanagari forms but lacks common Roman spellings a child types or a transcript
gives: athara / athrah (18), chobis / chobees (24), chattis (36), beyalis / byaalis (42), artalees (48), chhiyasat /
chiyasath (66), beesh (20), tetis (33), pandra (15). A right answer in such a spelling is read as no number. The table
gains the common Roman spellings of the number words 11 to 99 that it lacks, under three conditions: (1) no added
spelling equals or is one edit away from the table's spelling of a DIFFERENT number (saat 7 and saath 60; chhe and
chha; untees and unchaas families: list every near pair you find and leave out any that can be heard both ways);
(2) no added spelling is a common Hinglish word that is not a number ("do", "saath" as "with", "nau" is a number but
"na" is not); (3) each added spelling is tested both ways (it reads as its number; its nearest different number's
spelling still reads as that number). One table, the reader's own; no second list. S5's nine are the first cases.

## Must stay green, unchanged
Every row of `verify-grader.md` section 5: `tests/r8-script-cards-hear.test.mjs` (G4 at :250, K2 / 050 W2 at :428, G7
at :440, 050 working at :511, "N mein se M" at :632, 050 W3 at :420 and :422), `tests/r5-spoken-numbers.test.mjs` :33
and :53, `tests/round2-truth-corroborate.test.mjs` :19, and `tests/r145-reason-head.test.mjs`,
`tests/round3-truth.test.mjs`, `tests/round3-fix.test.mjs`, `tests/r7-brain-step-check.test.mjs`. A test that fails is
a finding: stop on it and report; do not edit it.

## How it is proved
- The pins first, in `tests/r8-058-grader.test.mjs`: the walls above run as they are; the new pins written and shown
  red or green on today's code as this order says, before any change.
- After each part: every test file that names a function touched (grep), four at a time; `npx tsc -b`.
- A table for the report: for each of the 96 replies of `verify-grader.md` section 2 (the verifier's probe is in
  scratch `d40/grader-verify/`) and each of its attack replies, the read before and after, and whether the read after
  is right of what the child said. No reply that is wrong may be correct after; no reply that is right may be
  incorrect after; the count of right answers asked again is reported, not hidden.
- The offline matrix of nine topics with drives: every gated predicate 0, and every row whose READ changed listed and
  read (the four rule-based children say keys and named wrong answers, so few should).
- Not provable offline, said so in the report: how a model labels what reaches it. `evals/grading-truth/run.mjs` needs
  a model and is main's to run when the keys are back.

## Not in this order
Accept lists in scripts (Learning's, M16); any change to what a model is asked; anything under `server/safety/**`.
