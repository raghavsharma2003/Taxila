# Round d40, builder B: the goodbye reply by kind (056 B1 to B3)

## What I built
- **B1.** When the walk reads her answer to the closing question as liking, turn two of the wrap opens on a `wrap.ackLiked` form. When it reads her answer as hard, turn two opens on a `wrap.ackHard` form. Every other answer, and any script without the field, works as before.
  - The rule lives in `state.js` `wrapAckForms`, which uses `wrapReplyKind` and `ackFitsKind`. `ackFits` is unchanged in behaviour.
  - The checker has a new `ackByKindErrors`. It applies every `wrap.ack` rule to the new fields, and adds these: no form may repeat a `wrap.ack` form; each form must fit its kind; an `ackLiked` form must be glad or thank her; an `ackHard` form must not say it should not have been hard, must not brush it off, and must promise nothing. The promise check uses the joints' existing `promiseRe`.
  - Both fields are documented in LESSON-SCRIPTS-SPEC.md.
- **B2.** Turn one reads `wrapAckForms(w, { first: true })`, which returns `wrap.ack` forms only.
- **B3.** `wrapAckPool`, `wrapAckAfter` and `sameAck` (with or without "Hmm"): where the only form left is the one turn one said, turn two opens on no reply form.
- **Script.** Only c6-maths-ch06-t01 gets the new fields:
  - `ackLiked`: "Yeh sunkar mujhe sach mein khushi hui." and "Tumhare saath padhne mein mujhe maza aaya."
  - `ackHard`: "Achha, toh aaj kuch sawaal mushkil lage." and "Haan, aaj kuch baatein sach mein bhaari thi."
  - `check --all` passes.
- **Predicates.** `wrapTwoTurns`, `wrapAckFirst` and `wrapAckTwice` now read the new fields through those same walk functions. `wrapAckTwice` also catches a form that turn two repeats without its "Hmm".
- **Harness.** `--drive` now takes `seek: "wrap"`, `seed` and `closing`.

## Tests
`tests/r8-d40-056b.test.mjs` has 7 tests and all pass.
- **Walks.** 48 driven walks: eight replies ("maza aaya", "sawaal achhe the", "thoda mushkil tha", "samajh nahi aaya", "theek tha", "haan", "bore ho gaya", silence), on c6-maths-ch06-t01 (with the fields) and c5-maths-ch02-t01 (without), at seeds 7, 3 and 4.
- **What they check.**
  - Every gated predicate is 0.
  - Turn one opens on the seed's `wrap.ack` form.
  - Turn two opens on a form of her answer's kind.
  - On the script without the fields, turn two matches today's choice, copied from 20f35272d. The B3 case is the only exception.
- **B3 case.** c5-maths-ch02-t01, seed 4, with a liking: turn one said the only form that fits, so turn two now says no form. Before this change that form was said twice.
- **Failing examples.** One for each predicate and one for each checker rule.
- **Other test files.** 83 files that name a changed piece, run four at a time, all pass. `npx tsc -b` passes.

## Tests I changed
- **Re-pinned:** `tests/r8-director25-l2-predicates.test.mjs` line 83, "wrapTwoTurns: …".
  - Old pin: on the live c6 script, "samajh nahi aaya" followed by a `wrap.ack` form read as clean.
  - New pin: an `ackHard` form reads as clean, and a `wrap.ack` form there is flagged.
  - It still protects the same thing: her answer gets turn two opening on a reply form.
- **No test pinned 053 C3's "said again".** In `r8-d35-053b` "four replies", turn one follows a right answer and has no form, so B3 cannot arise there. I added a comment saying so and changed no assert.

## Matrix
- matrix rc=0 and check rc=0.
- Every gated predicate is 0, and check.txt is identical to the before-walk run.
- One row changed: steady-c6-ch06-t01 row 102. The row before it is "sawaal achhe the".
  - Before: "Tumhare saath yeh paath poora hua, shukriya. …"
  - After: "Yeh sunkar mujhe sach mein khushi hui. …"
  - `held` is the same (the board is cleared). This is what B1 asks for.
- No B3 case occurs in the matrix.

## As heard on c6-maths-ch06-t01, seed 7
Turn one, after "haan" to the told key's check-in: "Tumhare saath yeh paath poora hua, shukriya. Parimap kinaare ki saari bhujaon ka jod hota hai. … Aaj ka paath kaisa laga?"

Turn two, then "Aaj ke parimap wale paath mein tumne 70 cm ki dori se ulta chalkar rectangle ki chaudai nikali. Aaj ke liye itna hi, phir milte hain.":

| Her reply | Turn two opens on |
|---|---|
| maza aaya, sawaal achhe the | "Tumhare saath padhne mein mujhe maza aaya." |
| thoda mushkil tha, samajh nahi aaya | "Haan, aaj kuch baatein sach mein bhaari thi." |
| theek tha, haan, bore ho gaya | "Achha, sun liya; ab paath samette hain." |
| silence | no form |

At seed 4, turn one opens on "Theek hai, samajh gayi, batane ka shukriya.". Turn two:
- a liking: "Yeh sunkar mujhe sach mein khushi hui."
- hard: "Achha, toh aaj kuch sawaal mushkil lage."
- the other three: "Tumhare saath yeh paath poora hua, shukriya."

## What I am least sure of
- "bore ho gaya" is thanked at seed 4. This is unchanged by B, because any other answer still gets `wrap.ack`.
- "Haan, …" as the answer to "samajh nahi aaya".
- The checker's word lists.

## For main
My drives first answered "haan" at the closing question. That fired `cardWholeAfterTryOrYes` and `waitSecondNotReask` there. On c5-maths-ch02-t02, "7/10" fired `teachbackKeyBoard`, because its help names 7/12. Both are on builder A's paths. My drives answer wrong instead ("36", "7/9").

## Commits
cedb05f81 to-brain 056 B1-B3: the goodbye reply by kind of answer
