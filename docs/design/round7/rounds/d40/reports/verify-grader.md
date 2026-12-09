# d40: an attempt to refute the grader diagnosis (2026-12-09)

(A second agent, who did not do the diagnosis, was asked to REFUTE `diagnosis-grader.md` and to attack its proposed
cures. Its text, written into the repo by main. Read-only.)

Diagnosis: family 1 holds and is wider than stated; family 2 holds in part (on the staged scripts, barely on the live
path); family 3 holds; the false credits hold and are far wider than two.

Production (8354c98): same. The one classify.js line that differs only adds `wrongAnswers` to the closing-question
card. `server/grading/` (`canon`, `statedResults`, `corroborate`) has no diff. The live scripts differ only in prompt
wording on the cards used; keys and accept lists are the same.

What the child hears after a code "incorrect" on a right answer: "Nahi, yeh theek nahi hai. Tile ke kinaare par ungli
ghumao: chaar bhujayein hain, aur har ek 11 cm ki. 11 cm bhuja wali square tile ka parimap kitna hai?" (c6-ch06-t01 s2
c3, key 44 cm; she said "chaar guna 44").

False credits today: 16 found (the 2 named, plus 14 more on 6 cards).

## 1. The path
- **Code's "incorrect" is final.** `classifyRead` returns `fast.result` as is; `distressCheck` only adds flags
  (classify.js:1180-1183).
- **Nothing later softens it.** The UNDERSTAND note runs only when code decided nothing (perceive.js:81), and
  `withAnswerMods` never changes the outcome.
- **The one softening sits on the model path.** `applyNote` with a ROUTE_AWAY intent turns a model-path grade other
  than "correct" into no evidence. It never touches a code grade.
- **Code overrides a model's "correct".** After the model labels, numericMismatch, unitMismatch, bareDecisive,
  corroborate and signMismatch all run (1221-1246).
- **Her words, from offline walks with `--drive`:**
  - "dugna karke 28" at s1 c2 (key 28 cm): "Nahi, yeh theek nahi hai. …"
  - The false credit "28 ko 2 se guna karke 56": "Bilkul sahi: … kul 28 cm."
  - "32 mein 2 jodo toh 34": "Haan, bilkul theek …"
- The Director is the default lane (agent/flags.js).

## 2. Reproduction
Eight cards (six live, two staged yes/no cards), 12 replies each: 96 replies through the real `classifyFast`, plus the
post-model lines replayed on a supposed model "correct" and "incorrect".

Of 49 right answers:

| what happens | count |
|---|---|
| credited in code | 14 |
| a model could credit | 3 |
| marked wrong by code | 5 (all at the staged yes/no cards) |
| marked wrong whatever the model says | 3 (at key 44 cm) |
| re-asked by code | 7 |
| re-asked whatever the model says | 11 |
| re-asked at best, wrong if the model says wrong | 6 |

Of 45 wrong answers, 3 are credited in code and no model credit survives the post-model lines. Two replies were
ambiguous.

- **Correction to the diagnosis:** longer method replies are "told wrong" only where `corroborate` finds the reply not
  key-like. At key 44 cm, "4 se guna karke 44" ends "incorrect" both ways. At keys 4 and 9 ("1 ko 4 se guna karke 4",
  "3 se guna karke 9") `keylike_incorrect` turns the override into a re-ask. She is never credited, but she is not told
  she is wrong either.
- **Line 1092 is a plain bug:** it sets numericMismatch without comparing `last` to the key. For "4 se guna karke 44",
  `last` is 44.

## 3. False credits
Both named ones reproduce. The same shape credits:
- "4 ko 3 se guna karke 12" (key 4); "5 ko 3 se guna karke 15" (key 5); "9 ko 3 se guna karke 27" (key 9)
- "28 ko 2 se guna karke 56" (key 28 cm); "32 ko 2 se guna karke 64" (key 32 m); "44 ko 4 se guna karke 176" (key 44 cm)
- "28 mein se 12 ghatao toh 16"; "32 mein 2 jodo toh 34"; "5 mein 3 jodo toh 8"; "4 aur 3 jod ke 7"; "4 ko 4 se guna
  karke 16"
- With no result at all: "6 ko 2 se guna karo", "4 ko 3 se guna karo", "44 cm ko 4 se guna kiya"

`statedResults` counts the first of two numbers before an operator as a stated result, and `workingTrue` cannot parse
"A ko B se guna". All of these are credited at `number_working`. No model labels them (only the distress read runs), so
a model "incorrect" never gets the chance to stand.

## 4. The cures under attack

**Family 1: safe only with conditions.**
- **Model credits on false working.** With numericMismatch removed, `corroborate` lets a model "correct" stand on false
  working that ends on the key: "12 ka dugna 6" and "dugna karke 6" (the key 6 is 12 ka aadha); "4 ka dugna 6", "4
  jodke 6"; "12 mein 6 jodo toh 6", "dugna karke 44". Part (c) sends exactly the short ones to the model.
- **Part (a) creates a code credit:** "11 ko 3 se guna karke 44" gets a stated result of 44, and `workingTrue` stays
  null.
- **Part (a), read literally, breaks a pinned wall:** "24 cm hoga… 6 times 4" must stay correct
  (`tests/r5-spoken-numbers.test.mjs`:53).
- **Conditions that would stop these:**
  - An operand is a number joined to the operator by "ko … se", "mein (se)" or "aur", not just any first number.
  - `workingTrue` parses those word orders and reads "karke/toh" as "=". False working is never correct, whether code
    or a model credits it.
  - Working that cannot be checked (dugna, aadha, "N se guna" with no operand) is credited only when applying it to a
    number in the prompt gives the key. Otherwise it is re-asked, never sent to the model.
  - A "ya" or a RISK word keeps numericMismatch.

**Family 2: safe with conditions, and better fixed in the script.**
- **Attacks:** question read back ("sahi hai kya"; and "kya yeh sahi hai", which goes to the model today, where
  `corroborate` already lets a credit stand); not an answer ("mera jawab sahi hai", "theek hai", "ok"); wrong reason
  ("haan sahi hai, 14 odd hai"); negated ("sahi nahi hai").
- **Conditions:** the key is yes/no; the whole reply matches; no "kya", "?", nahi, galat or ya appears; "theek" is
  never included; the prompt's last sentence asks about a claim.
- **Missed by the diagnosis:** the No-side mirror ("galat hai" and "woh galat hai" are right at a No card and never
  credited: the `missing_number` veto); "haan sahi hai" is marked wrong at a card that accepts both "haan" and "sahi
  hai".
- **Live path:** the narrow rule would never fire. The only live yes card asks "Kya woh mark 4/5 ke barabar hai?" and
  already accepts "sahi hai". This is a staged-script fault.

**Family 3: safe with conditions.**
- **The relaxed veto may accept Y only when:** Y is the key's form, not just another number on the card (attack: "8/3
  nahi, 3"); Y is the last clause, with no denial or "ya" after it ("40 nahi, 28 nahi"; "40 nahi, 28 ya 40"); the unit
  is checked (the script path's `toModel` sets no unitMismatch, so "40 nahi, 28 m" rests on `corroborate` alone); the
  sign is checked.
- **"Y hai" at a yes card ("14 even hai"):** handing it to the model stops the wrong verdict but can never credit it,
  because `missing_side` turns a model "correct" into a re-ask.

## 5. The walls
Pins an order must keep green:

| file:line | reply | read it pins | behind it |
|---|---|---|---|
| r8-script-cards-hear:250 | every card's right forms; near-wrongs including "B ko A se …" | rights never wrong; near-wrongs never correct | G4 |
| :428 | "30" at key 25; "saat hisse" | incorrect | K2 / 050 W2 |
| :440 | "X nahi", "nahi X", "X nahi hai", over every card | never correct | G7 |
| :511 | "35 - 18 = 4" | neither correct nor incorrect | 050 working |
| :511 | "35 mein se 31 gaye, 4 bache"; "-4" | not correct | 050 working; sign rule |
| :632 | "12 mein se 10" / "12 mein se 9" | correct / not correct | "N mein se M" |
| :420, :422 | "3 se guna" / "haan, ok, achha" | incorrect / not incorrect | 050 W3 |
| r5-spoken-numbers:33, :53 | working aloud, answer last and answer first | correct on the stated result | sim lab p08 |
| round2-truth-corroborate:19 | "10/15 and 9/15" | foreign_number veto | round 2 truth |

Walls with no test: any of the 16 false credits; the October battery's "-180" and "15 ya 150" (they live only in
`evals/grading-truth/run.mjs`); "theek hai/ok" at a yes card; "kya yeh sahi hai" read back.

## 6. Gaps and the script route
- **Accept lists in the script are the honest cure for family 2,** and for "X nahi, Y" at the 14 cards that quote a
  friend's claim, where the wrong value is known. G4 then pins every added form.
- **They cannot cure family 1:** the ways to say a method are unbounded.
- **They cannot cure the false credits:** code credits before any list is read.
- **Not verified:** how a real model labels any of these replies, and whether an accepted "40 nahi, 28" survives the
  denial (`R.neg`) branch.
