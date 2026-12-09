# M17 reply-form sample A: c5-ch01-t01, c5-ch13-t01, c5-ch13-t02

Scripts as at 3488d527. Cards built as the walk builds them (script.js item builders, fillFriendDeep; the teach-back as
targetFor's `script:end:teachback`), graded with classifyFast as the G4 test's `grade()`. In scope (M16): key, accept,
option, Hindi-form, reask and help-ending wordings, number words (Hindi, Devanagari, English), short yes/no with and
without haan/nahi, bare corrections; wrong side: named wrong answers, other options, near numbers. Every card sampled.
Scratch: `/tmp/claude-0/s/045955851473/scratchpad/d41/m17a/`.

## c5-maths-ch01-t01: 315 replies (182 right, 133 wrong), 27/27 cards
- Right: correct 170, model 10, incorrect 2, misconception 0.
- Wrong: correct 0, misconception 48, incorrect 57, model 28.
- **Misses: 2** (one form, the bare correction; at M17's limit):
  - s1/then:m-zero-placeholder, "fifty thousand six hundred" → incorrect
  - s1/then:m-zero-placeholder, "pachaas hazaar chhah sau" → incorrect ("50,600" also incorrect; only "nahi, fifty thousand six hundred" is listed)

## c5-maths-ch13-t01: 353 replies (203 right, 150 wrong), 28/28 cards
- Right: correct 186, model 14, incorrect 3, misconception 0.
- Wrong: correct 0, misconception 38, incorrect 104, model 7, no_evidence 1.
- **Misses: 3** (over the limit):
  - s1/explain:e3 (key Yes), "100 par girega" → incorrect (yes-side reply with no haan; "girega" and "haan, 100 par girega" are listed)
  - s1/c2 (key Yes), "aate rehte hain" → incorrect ("aate hain" also incorrect; only the haan- forms are listed)
  - s2/c2 (key No), "2 factor hai" → incorrect (bare correction; "nahi, 2 factor hai" is listed)

## c5-maths-ch13-t02: 376 replies (209 right, 167 wrong), 30/30 cards
- Right: correct 197, model 8, incorrect 4, misconception 0.
- Wrong: correct 0, misconception 47, incorrect 82, model 37, no_evidence 1.
- **Misses: 4 replies, 3 forms** (over the limit):
  - s1/c1 (key yes), "sahi hai" → incorrect; "yeh sahi hai" → incorrect (yes-side with no haan)
  - s3/explain:e3 (key 48), "artaalees" → incorrect (the number reader knows "adtalis"; ch13-t01 s1/step0 lists "artaalees" as an accept form)
  - s1/yourStep (key 1, 2, 4, 8, 16), "ek, do, chaar, aath, solah" → incorrect (the same words without commas: correct)

## Outside the sample (not counted)
- ch01 s3/explain:e2: "doosra", "doosra wala", "second" → incorrect. e1 lists these forms; e2's prompt names its options only as numbers.
- ch13-t01 s3/yourStep (key "21 June"): "21 July" and "21 May" → correct, through the accept form "21" (with the key alone, "21 July" goes to the model).

## Accept forms a child with the WRONG answer could say
- **ch01 s1/step0 (key 0): "khaali", "khaali hai", "khaali rahega".** The child with the zero-placeholder mistake (writes 1740 or
  17,040 for ek lakh saat hazaar chaalees) means exactly this: the place stays empty and nothing is written there. "0, khaali hai" is safe.
- ch13-t01 s3/yourStep "21": a wrong-answer child would not say it as it stands, but it lets the wrong month through (above).
- None else: every other form names the right option or value, or adds a reason only the right answer has.

No sampled wrong reply graded correct on any of the three topics.
