# M17 third sample: c5-maths-ch13-t01 (after 31e8430a1)

Fresh replies (not samples A or D). Graded with `classifyFast`, cards as G4's `grade()` builds them, teachback as
`targetFor`. All 28 keyed cards. Scratch: `/tmp/claude-0/s/045955851473/scratchpad/d41/m17e/`.

## Hindi forms, driven ("Hindi mein bolo")
- **s1 e3** (held: hops of 5 from 50): "Jo 5-5 karke aage badhta jaaye, kya woh ek din bilkul 100 par girega, haan ya
  nahi?" True of the board and asks the same question in other words. But it invites "haan, ek din girega", which grades
  incorrect ("ek" is read as 1). **A.** "haan, girega" grades correct.
- **s1 c2** (held: "3 ke multiples 3, 6, 9, 12", "300 ke baad ?"): "Teen-teen wali ginti 3, 6, 9, 12 mein 300 se aage
  jaakar bhi naye number aate rehte hain ya nahi?" True and in other words. "aate rehte hain", "haan" and "nahi" grade
  right. "naye number aate rehte hain" goes to the model. C: a slightly stiff wording.

## Sample: 467 replies (237 right, 230 wrong)
- Right: correct 189, model 27, no_evidence 1, incorrect 20, misconception 0.
- Wrong: incorrect 148, misconception 51, model 26, correct 5 (the grader's, below).

**Misses: 20, all right answers graded incorrect (limit 2).**

Reply forms (8):
- s1 e3: "haan, ek din girega", "ek din girega", "ek din pahunchega" (the Hindi form's "ek din");
- s1 e3: "haan aayega", "100 par aayega" (the reask's verb);
- s1 c2: "chalti rehti hai" (the help's words), "rehte hain", "aate rahenge".

Spellings (12):
- s1 step0 "artalees"; s1 c3 "beesh";
- s1 then:finite-multiples "chhiyaasat", "chiyasath";
- s2 e1 "athaara", "athrah"; s2 step0 "atharaa";
- s2 own step "chobees"; s2 c3 "chattis" (the teachback lists it); s2 then:product-only "byaalis";
- s3 e1 "chobis" (s2's own step lists it);
- teachback "chhatis".

Per-card lists keep missing spellings that a sibling card already lists.

Unit-blind passes, the grader's (listed, not counted): s3 c1 "30 minute"; teachback "36 hafte", "36 mahine"; s3 step0
"20 minute"; s2 c1 "30 dibbe".

Bare corrections ("48 nahi, 24" and the like) go to the model. "pahunchega" and "chalti rahegi" were accepted for Hindi
forms that the same commit rewrote, so nothing invites them now. They are harmless.

## Accept forms a wrong-answer child could say (M18)
- **s2 c2, bare "2 factor hai" (key No):** a child who mixes up factor and multiple can give it as her reason for
  "haan". Still accepted (sample D flagged it too).
- **s3 own step, "21 tareekh":** a child who means 21 July can say exactly this.
- s1 own step, "beech mein hai": safe. A wrong-answer child says "nishaan par hai", which grades incorrect.
