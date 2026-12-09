# M17 third sample: c5-maths-ch13-t01 (after 31e8430a1)

Fresh replies, not drawn from samples A or D. Graded with `classifyFast`, cards from the `script.js` builders with
`fillFriendDeep` (as in the G4 test's `grade()`), and the teachback as `targetFor` builds it. All 28 keyed cards.
Scratch: `/tmp/claude-0/s/045955851473/scratchpad/d41/m17e/`.

## The two Hindi forms, driven ("Hindi mein bolo", dry drive)
- **s1 e3** (held: number-line-hop from 50, hops 5, 5): "Jo 5-5 karke aage badhta jaaye, kya woh ek din bilkul 100 par
  girega, haan ya nahi?" It is true of the board and asks the card's question in other plain words. It invites an answer
  the card refuses: "haan, ek din girega" and "ek din girega" grade incorrect, because "ek" is read as 1. **A.**
  "haan, girega" and "haan, bilkul girega" grade correct.
- **s1 c2** (held: compare, "3 ke multiples 3, 6, 9, 12" and "300 ke baad ?"): "Teen-teen wali ginti 3, 6, 9, 12 mein 300 se
  aage jaakar bhi naye number aate rehte hain ya nahi?" It is true of the board and asks the same question in other
  plain words. "aate rehte hain", "haan" and "nahi" are read right. "naye number aate rehte hain" goes to the model. C:
  "ginti 3, 6, 9, 12 mein … 300 se aage" is a little stiff.

## Sample
467 replies: 237 right, 230 wrong.
- Right: correct 189, model 27, no_evidence 1, incorrect 20, misconception 0.
- Wrong: incorrect 148, misconception 51, model 26, correct 5 (all five are the grader's, below).

**Misses: 20, all right answers graded incorrect.** This is over M17's limit of 2.

Reply forms (8):
- s1 e3 (Yes): "haan, ek din girega", "ek din girega" and "ek din pahunchega". "ek din" comes from the Hindi form.
- s1 e3 (Yes): "haan aayega" and "100 par aayega". These use the reask's verb; only "aayega" and "haan, 100 par aayega" are listed.
- s1 c2 (Yes): "chalti rehti hai" (the help's own words), "rehte hain" and "aate rahenge".

Spellings the reader's table lacks (12):
- s1 step0 "artalees"; s1 c3 "beesh";
- s1 then:finite-multiples "chhiyaasat", "chiyasath";
- s2 e1 "athaara", "athrah"; s2 step0 "atharaa";
- s2 own step "chobees"; s2 c3 "chattis" (the teachback lists it); s2 then:product-only "byaalis";
- s3 e1 "chobis" (s2's own step lists it);
- teachback "chhatis".

A per-card accept list keeps missing spellings that a sibling card already lists.

Wrong graded correct, the grader's (unit-blind; listed, not counted as misses):
- s3 c1 "30 minute";
- teachback "36 hafte", "36 mahine";
- s3 step0 "20 minute";
- s2 c1 "30 dibbe".

Bare corrections ("48 nahi, 24", "108 nahi, 36" and the like) go to the model on every card.

Stale forms: "pahunchega" and "chalti rahegi" were accepted for the old Hindi forms, which the same commit rewrote. They are harmless.

## Accept forms a wrong-answer child could say (M18)
- **s2 c2, bare "2 factor hai" (key No):** a child who mixes up factor and multiple can give it as her reason for
  "haan". It is still accepted. Sample D flagged it too.
- **s3 own step, "21 tareekh" (key 21 June):** a child who means 21 July can say exactly this. "21 July" itself goes to the model.
- **s1 own step, "beech mein hai":** a wrong-answer child says "nishaan par hai", which grades incorrect. Safe.
- None else.
