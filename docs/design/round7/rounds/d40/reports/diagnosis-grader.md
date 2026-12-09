# Diagnosis: the grader marks right answers wrong in three families, and two wrong answers right (2026-12-09)

(A read-only diagnosis at e6934aa4a, written into the repo by main from the agent's text. Nothing was built. Raised by
session S4's reads of the class 4 staged lessons, about 2,000 driven replies: S4 Q7, main's ruling M16.)

Live path: a child CAN be told a right answer is wrong in family 1: code decides short method replies wrong with no
model read ("dugna karke 6", "aadha karke 6", "1 ghatake 11"). Longer ones go to the model, but code's
`numericMismatch` override turns the model's "correct" into "incorrect" ("2 se guna karke 6").

Live path: a child CAN be told a right answer is wrong in family 2: code marks "yeh sahi hai", "usne sahi likha/kaha"
and "haan sahi" (at staged c4-ch09) wrong at a yes card, and no model reads them.

Live path: a child CAN be told a right answer is wrong in family 3, in two ways. Code marks a value given in place of a
yes/no at an "is it right?" card wrong ("2614 hai"). An "X nahi, Y" correction does go to a model, but no read can ever
credit it: at best it is a re-ask, and a model "incorrect" stands.

## 1. The grading path
- **Code reads first.** `classify()` (classify.js:1170) runs `classifyFast`. If code returns a result, `classifyRead`
  returns it as is (1180-1181). The model then only does a distress read, which adds flags and never changes the grade
  (1182-1183).
- **A model is asked only when code has no result** (1200, `classifyModel`).
- **Code still has the last word over a model's grade.** After the model labels, these run (1221-1246): the
  `numericMismatch`, `unitMismatch` and `bareDecisive` overrides, then `corroborate` (which can lower "correct" to "no
  evidence"), then `signMismatch`.
- **So a model can never override code's "wrong", and code can override a model's "correct".**
- **The separate meaning read ("UNDERSTAND note") changes nothing here.** It runs only when code decided nothing
  (perceive.js:82) and never makes a reply correct (policy.js:105-107).
- **The deciding line for script cards** is 1037-1050. A reply with one number, or three words or fewer, that matches
  no form is marked wrong at a number or yes/no key.
- **The offline harness uses the same `classifyFast`** (hybrid-side-by-side.mjs:197-213, with `typed: true`). Where
  code has no result, it reads "no evidence" (dry-reader.mjs), and the post-model lines never run. So offline and live
  agree wherever code decides.
- **Not determined:** how a real model labels the replies that reach it. For those the post-model lines were replayed
  on a supposed "correct" and a supposed "incorrect" label.

## 2. Offline reproduction (real cards)

| card (key) | reply | read | right? |
|---|---|---|---|
| c5-t03 s2 c2 (6) | dugna karke 6 | code: incorrect (line 1050) | **NO** |
| | 2 se guna karke 6; 3 ko 2 se guna kiya toh 6 | model, flagged `numericMismatch`: a model "correct" becomes "incorrect" | **NO** |
| | 3 ka dugna 6 | no evidence (`number_hedge`, 1106) | re-ask |
| | 7 nahi, 6 | model; "correct" becomes no evidence (`foreign_number`); "incorrect" stands | never credited |
| | 6 hai; mera jawab 6 hai; upar 6 | correct | yes |
| c4 s2 ask:e1 (6) | aadha karke 6 | code: incorrect | **NO** |
| | 12 ka aadha 6 | no evidence | re-ask |
| c4 s1 c2 (11) | 1 ghatake 11 | code: incorrect | **NO** |
| | 12 mein se 1 ghatao toh 11 | model, `numericMismatch`, then no evidence | re-ask |
| | 12 minus 1 toh 11; 12 nahi balki 11; nahi nahi, 11 | correct | yes |
| c6 s2 e1 (32 m) | 10 aur 6 jodke 16, dugna karke 32 | no evidence | re-ask |
| c5-t03 s3 c2 (yes) | yeh sahi hai; usne sahi likha | code: incorrect | **NO** |
| c4 s1 ask:e2 (No) | yeh sahi hai | incorrect | yes (it is the wrong side) |
| c4 s1 c3 (kam, option) | barabar nahi, kam | model; "correct" becomes no evidence | never credited |
| staged c4-ch09 s2 c2 (Yes) | haan sahi; dono barabar hain | code: incorrect | **NO** |
| staged c4-ch04 s1 c3 (No) | 2614 hai | code: incorrect | **NO** (the "8614 hai" shape) |

**Why these reads happen:**
- The reply parser (`canon`) reads "dugna" as "2 ×" and "aadha" as "1/2", so these replies hold two numbers.
- "N mein se M" is read as the fraction M/N, so "12 mein se 1 ghatao" becomes 1/12.
- `statedResults` treats the number after an operation word as an operand, even after "karke" or "toh".
- Line 1092 sets `numericMismatch` whenever no stated result equals the key, even when the reply's last number IS the
  key.

**Two wrong answers marked right today** (the `number_working` path, line 1090): "6 ko 2 se guna karke 12" at key 6,
and "11 mein se 1 ghatao toh 10" at key 11. In both, the key is the first operand and is read as a stated result.

## 3. What makes the grader strict, and why
- **Line 1050:** "an answer not in accept is graded wrong". This is rule K2 (judgements/director5; commit 83de90939).
- **Order 050 W2** kept that rule for number keys ("one readable number that differs is wrong"). As written, though, it
  marks wrong any unmatched reply of three words or fewer, whatever numbers it holds.
- **The October grading-truth battery** (comment at 1053; `context/measurements.md` `v1-m-grading-truth-2026-10-05`):
  the model credited "-180" for 180 and "15 ya 150" for 15. That gave `numericMismatch`, `number_hedge`, and the "risky
  words" list for "3 ya 4" and "25 se kam" (963-970).
- **Order 050 and rule G7:** a denial is never correct in code (line 1001). The walls in
  `tests/r8-script-cards-hear.test.mjs` hold "X nahi", "nahi X" and "X nahi hai" never correct, on every card.
- **`corroborate`'s veto on numbers that are not the key's** (`foreign_number`, `taken_back_negated`) is what also
  blocks "18 nahi, 17".
- **The yes/no reading** (998, 1036): "haan", "ok" and the like count as an answer only at a yes/no card.

**Wrong answers a naive loosening would start marking right:**
- **Family 1:** "4 ka dugna 6" (false working that ends on the key; `corroborate` would support a model credit); "6 ko
  2 se guna karke 12"; "3 ya 6".
- **Family 2:** "yeh sahi hai" at a No card (c4 s1 e2), which is the misconception; "sahi" in a prompt like "Sahi kitna
  hai?", where it is not a yes; a child reading the claim back ("dono barabar hain?").
- **Family 3:** "17 nahi, 18" (same shape, wrong final value); "6 nahi, 2"; "2614 hai" where the friend's own reading
  has the same digits.

## 4. The smallest safe change per family (proposed; nothing built)
- **Family 1** (three parts, which together also remove the two false credits above):
  - In `statedResults` (spoken-number.js), a number after a result word ("toh", "karke", "barabar", "=") is a stated
    result, and the first number before an operation is an operand.
  - Line 1092: set `numericMismatch` only when the last stated number differs from the key.
  - Line 1050: at a number key, a reply showing an operation word or two or more numbers goes to the model when its
    last number equals the key, and stays wrong when it differs.
  - Could clash with `tests/r8-script-cards-hear.test.mjs` (the G4 wall, 050 W2, "050 working", the d32 shape rule, the
    "N mein se M" fraction test), `tests/r5-spoken-numbers.test.mjs`, `tests/r145-reason-head.test.mjs`,
    `tests/round3-truth.test.mjs`, `tests/round3-fix.test.mjs`, `tests/r7-brain-step-check.test.mjs`.
- **Family 2:** no general rule for "sahi" is safe. Narrow rule: only where the prompt asks a yes/no about correctness
  ("…sahi hai?", "theek tha?"), read "(yeh/usne) sahi (hai/likha/kaha)" as "haan" and "galat" as "nahi", in the
  `yesSaid` step (line 838, beside `BARE_YES`). Everything else goes to the model, never to "wrong". Could clash with
  the G4 near-wrongs wall and the 050 denial wall.
- **Family 3:** there is no safe code rule: "6 nahi, 2" shows the same words can carry either answer. The honest answer
  on the live path is the model's read, but `corroborate`'s veto must then accept the form that follows an explicit "X
  nahi," marker (in `wholeTakesBack` / `reasonHead`); today no read of it can be credited. "Y hai" at a yes/no
  correctness card should go to the model, not to line 1050.

## 5. How often
- **Live scripts:** 184 keyed items: 126 have a number key, 2 a yes/no key, 37 an option key and 19 a key in words.
  42 number or option cards show a method in the prompt or in the point said just before; 14 cards quote a friend's
  claim, which invites a correction; neither live yes/no card asks "sahi hai?".
- **The staged class 4 scripts:** 222 keyed items, 32 with a yes/no key; 14 of those 32 ask "Kya yeh sahi hai?".

## Main's reading
This is the most serious finding of the day: on the live path a child who says a right answer with its method can be
told she is wrong, and two wrong answers are credited. It is not acted on from one diagnosis. The strict rules are
judged (K2, 050 W2, G7, the grading-truth battery), so a second agent is asked to refute this account and to say whether
production (release 63, 8354c98) carries the same lines; then an order of its own (to-brain 058), built with the walls
of section 3 pinned first.
