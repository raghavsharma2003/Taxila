# Second read, round d39: c5-maths-ch02-t03 (live)

My walk: `/tmp/claude-0/s/024893540977/scratchpad/d39/rr-c5-ch02-t03/dry`. The walk exits 0 and check-run exits 0, with every
gated predicate at 0 and the same pending counts as before. The two regenerated files were put back. The checker exits 0 in
plain, `--standard` and `--d36`. I heard the fixer's diff (`001ab72cd`, `ee70e8f7f`), which has 33 changed `hi` fields and
two boards.

## Findings

**A1. `s2.explain[2].ask.simpler` gives away the answer (steady 36 to 37, steering 56 to 57).**
- Steering's child says "2" three times. She then hears "2/4 yaani 4 mein se 2, theek aadha. Ab is line par aadha kahan
  aata hai, woh mark 0 se gino."
- She answers "aadhe par" and is told "Haan, sahi hai."
- At steady 36 this is the first help after "Hindi mein bolo". That child answers "beech mein", which is also accepted.
- The accept list takes "aadhe par", "jahan 1/2 hai" and "beech mein". So naming half hands her an accepted answer.
- The fix cured a repeat (the reader's B) and created something worse.
- The sentence must let her find where 2/4 falls on this 6-gap line without saying what 2/4 equals. It must be a different
  way in from the `whyAlt` said just before it, and end on the mark.

**B1. `s3.remediation[1].then.answerBoard` (steady 84, the child said "neeche 14").**
- I solved the card cold: 2/7 = 4/?, so 2 × 2 = 4 and 7 × 2 = 14. The key is right.
- The named wrong answers reach their own reasons:
  - "9" or "4/9" reaches `whyAlt`: "jodkar bana 4/9 barabar nahi". It is true over the posing board of 7 parts with 2
    coloured.
  - "7" or "4/7" reaches `wrongAnswers[0].why`: "neeche wahi 7 raha".
- The close "Upar 2 × 2 = 4 hua, toh neeche bhi 7 × 2 = 14" is arithmetic. It is true, and it claims nothing about the
  board.
- The board is the problem. It draws one strip of 7 parts with 2 coloured and writes "2/7 = 4/14" over it.
  - The lesson teaches that the bottom number counts the equal parts of the strip in front of her, and that equal
    fractions are the same colour cut finer.
  - This title names 14 parts and 4 coloured that are not drawn, and it does not show the cutting in two that the reason
    speaks of.
  - It confuses in a small way and teaches nothing new. `answerViewCaption` has the same fault ("aur yahi 4/14 bhi hai").
- The board must draw what its title names, as every other answer board in the lesson does. At 14 parts no template can,
  because `wholes@1`, `fraction-bars@1` and `fraction-line@1` all stop at 12. Two ways out:
  - numbers whose answer has at most 12 parts and are not already said in the lesson (almost every such pair is said:
    main's call);
  - or a title that names only what is drawn.

**B2. `s3.remediation[0].then.simpler` (not reached; said at the follow-up card after a miss, over the card's three strips).**
- The line is "neeche teen se baarah chaar ke guna se bana, par upar ek se paanch nahi".
- It is hard to follow in one breath, and it never says that 3 and 1 are 1/3's numbers.
- It must name 1/3 and say the multiplying in the lesson's own words, as the new `then.why` does.

**C1.** That card's `wrongAnswers[0].why` (for "3") still checks "neeche wala upar ka theek teen guna". A child who says "teen"
hears that check, then the multiplier check in `simpler`. The reader's row is only partly cured.

**C2.** `s1.remediation[0].sayAlt` (stuck 42) ends "Jagah ek hai, toh rang bhi ek jitna hai". A number line has no colour; the
colour is on the strips under it. Otherwise this is a new way in, true of the 2-part and 4-part strips that are back on the
screen.

**C3.** `s3.remediation[1].sayAlt` calls 3/4 "lagbhag poori patti". That overstates it. "Teesri patti" holds only over the
remediation's two strips, which the walk brings back (as at stuck 42).

**C4.** In `s1.explain[1].pointAlt` (the rope), the first sentence is the point's two folds told with another object. The second
sentence ("Hisse jitne chhote…") is the only new idea.

**Heard and sound:**
- `s1 e1 pointAlt`, the apple (steady 8, stuck 6, steering 6).
- `s1 rem[0].then.simpler`, which ends on the comparison (stuck 40), and `simpler`, laying one colour on the other (stuck 44).
- `s2 e2 pointAlt`, the coins, which comes back to "rang utna hi" (steering 46).
- `s2 rem[1].say` (steady 46, stuck 72, steering 50).
- The worked `why` (steady 72), the `hindi` form (offtopic 36) and both captions (stuck 18, steering 14).
- Not reached but true, each a new way in and true over its board:
  - `s1 e2 ask.simpler`, which ends on a count the card takes;
  - `s2 rem[0].simpler`;
  - `s3 rem[0].simpler`, joining parts two by two;
  - `s3 e1 pointAlt`;
  - `s3 c3` `simpler`, `why` and 3/7 reason.

**`asidePark[0]`:**
- At a first park, "Cricket wali baat maine yaad rakh li hai, is kaam ke baad wahin lautenge." is true.
- At a later park it is the walk's kept form (`KEPT_PARK` matches "yaad rakh") and is still true.
- It is the only kept form. If it was said in her last four turns, the said-again line falls back to the walk's "likh li
  hai". That is the walk's (R4).

**`wrap.ack` (R1), by `ackFits`:**
- "theek tha", "haan" and "bore ho gaya" can reach all three forms.
- "maza aaya" reaches only "Achha, batane ke liye shukriya."
- "thoda mushkil tha" reaches "Theek hai, maine sun liya." and "Hmm, theek hai, samajh gayi."
- Each form is true of any reply, with no praise and no promise.

## The first reader's rows

| Row | Now |
|---|---|
| s3 c3 help by doubling (B) | cured (half; taken and left), not reached |
| s3 rem[0].then "teen guna" (B) | cured in `why` and `simpler`; left in the "3" reason (C1) |
| s3 rem[1].then same numbers (B) | cured (2/7, key 14); new board fault B1 |
| s1 rem[0] follow-up, one idea five times (B) | cured, stuck 40 to 44 |
| s2 rem[1].say opens on a denial (B) | cured, steady 46, stuck 72, steering 50 |
| help repeats (B): s1 e2, s2 e2, s2 rem[0], s3 rem[0] | cured |
| help repeat (B): s2 e3 `ask.simpler` | cured by something worse (A1) |
| roti images (B, 4.7) | cured (apple, rope, third strip, two strips); C3, C4 |
| s3 c3 told reason (B) | cured |
| worked `why` (B) | cured, steady 72 |
| `wrap.ack` (B) | cured |
| C rows: caption, rangin, `hindi`, `asidePark` | cured |

**Ready for a judged run: no.** A1 (`s2.explain[2].ask.simpler`) stands in the way. B1 needs main's call on the numbers or
the title.
