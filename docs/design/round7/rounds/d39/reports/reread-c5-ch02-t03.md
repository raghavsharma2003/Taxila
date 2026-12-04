# Second read, round d39: c5-maths-ch02-t03 (live)

Walk: `/tmp/claude-0/s/024893540977/scratchpad/d39/rr-c5-ch02-t03/dry`. Walk and check-run exit 0, gated predicates 0, and
the regenerated files were put back. The checker exits 0 in plain, `--standard` and `--d36`. I heard the fixer's commits
`001ab72cd` and `ee70e8f7f`.

## Findings

**A1. `s2.explain[2].ask.simpler` gives the answer away (steering 56 to 57, steady 36 to 37).**
- After three "2"s she hears "2/4 yaani 4 mein se 2, theek aadha. Ab is line par aadha kahan aata hai…". She says
  "aadhe par" and is told "Haan, sahi hai."
- At steady 36 this is the first help after a Hindi request, and that child's "beech mein" is accepted too.
- The accept list takes "aadhe par", "jahan 1/2 hai" and "beech mein". The fix cured a repeat with something worse.
- It must not say what 2/4 equals. It must be a way in other than the `whyAlt` before it, and end on the mark.

**B1. `s3.remediation[1].then.answerBoard` (steady 84, after "neeche 14").**
- Solved cold: 2 × 2 = 4, 7 × 2 = 14. "9" reaches its `whyAlt` and "7" its own reason. Both hear the child's mistake
  and are true over the 7-part posing strip.
- The close is arithmetic: true, and it claims nothing about the board.
- The board draws seven parts with 2 coloured and is titled "2/7 = 4/14". The lesson teaches that the bottom number counts
  the strip's equal parts, so the title names 14 parts that are not drawn. It never shows the cut in two that the reason
  speaks of. It confuses a little and teaches nothing; `answerViewCaption` has the same fault.
- It must draw what it names, as every other answer board does. Templates stop at 12 parts, so either:
  - numbers whose answer fits in 12 parts and is not yet said (few such pairs are left, so this is main's call);
  - or a title that names only what is drawn.

**B2. `s3.remediation[0].then.simpler` (not reached; follow-up card, three strips up).**
- "neeche teen se baarah chaar ke guna se bana, par upar ek se paanch nahi" is hard to follow in one breath.
- It never says the 3 and 1 are 1/3's. It must name 1/3 and say the multiplying as `then.why` now does.

**C1.** That card's reason for "3" still checks "theek teen guna", and the `simpler` after it uses the multiplier check: two
checks in a row.

**C2.** `s1 rem[0].sayAlt` (stuck 42): "toh rang bhi ek jitna hai" ends a number-line image on colour. The line has none. It
is otherwise new and true over the 2-part and 4-part strips.

**C3.** `s3 rem[1].sayAlt` calls 3/4 "lagbhag poori patti", which overstates it.

**C4.** The rope `pointAlt` (`s1 e2`) is the point's two folds in another object. Only its last sentence is new.

**Sound:**
- Heard: apple (steady 8, stuck 6), heaps (stuck 40), laying one colour on the other (stuck 44), coins (steering 46),
  `s2 rem[1].say` (steady 46, stuck 72, steering 50), worked `why` (steady 72), `hindi` (offtopic 36), captions (stuck 18,
  steering 14).
- Unreached but true over their boards: `s1 e2 simpler`, `s2 rem[0].simpler`, joining two by two, `s3 e1 pointAlt`,
  `s3 c3` help and reasons.

**`asidePark[0]`:**
- True at a first park ("Cricket wali baat maine yaad rakh li hai…").
- At a later park it is the kept form the walk picks (`KEPT_PARK` matches "yaad rakh").
- It is the only kept form, so within four turns of being used the walk falls back to its own "likh li hai". That is the
  walk's (R4).

**`wrap.ack` (R1, `ackFits`):**
- "theek tha", "haan" and "bore ho gaya" reach all three forms.
- "maza aaya" reaches only the thanks form.
- "thoda mushkil tha" reaches the two forms without thanks.
- Every form is true of any reply.

## First reader's rows

| Row | Now |
|---|---|
| s3 c3 help by doubling | cured, not reached |
| s3 rem[0].then "teen guna" | cured in `why` and `simpler`; left in the reason for "3" (C1) |
| s3 rem[1].then same numbers | cured; new B1 |
| s1 rem[0] one idea five times | cured, stuck 40 to 44 |
| s2 rem[1].say denial | cured, steady 46 |
| help repeats in s1 e2, s2 e2, s2 rem[0], s3 rem[0] | cured |
| help repeat in s2 e3 `ask.simpler` | cured by worse (A1) |
| roti images | cured (C3, C4) |
| s3 c3 told reason | cured |
| worked `why` | cured, steady 72 |
| `wrap.ack` | cured |
| C rows (caption, rangin, `hindi`, `asidePark`) | cured |

**Ready for a judged run: no.** A1 stands in the way, and B1 waits on main's call.
