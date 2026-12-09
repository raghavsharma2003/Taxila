# Round d40, builder R: rulings R8 to R12

Every finding reproduced on the reviewer's drives and `mut.mjs` before any change. Tests: `tests/r8-d40-review.test.mjs`, through the whole gated list.

## As built
**B4.** A wrap turn is the walk's own move "wrap": `question-run.js` `WRAP_MOVE` and `wrapTurnOf`. `state.js` plans every wrap under it. Every check reading a wrap imports it (d37b's `WRAP_KINDS` copy and eight other files); every flag over before/m and 50 drives is identical (133 = 133). `drives.mjs` `DRIVE_SEEKS` (card, step, wrap) is read by `drivesFor` and `driver()`. The reviewer's drives now reading 0 are in `drives/*/…-review.json` (11 goodbyes; r-ai2, r-yes4, r5-park-miss, r-clar3, r-pic-clar).

**R8.** A reply that negates its kind's own word has no kind. `state.js` `negatedWord`, read by `wrapReplyKind` and through it by `ackFits`. Rows 60:
- "maza nahi aaya" → "Achha, sun liya; ab paath samette hain."
- seed 4 → "Tumhare saath yeh paath poora hua, shukriya."
- "mushkil nahi tha" → `wrap.ack`
- "maza aaya" → "Tumhare saath padhne mein mujhe maza aaya."
- "mushkil tha" → `ackHard`

**R9.** At the open closing question an identity request gets, in `say.js`'s authored end, code's one identity line (`fallbackLead`, read, not changed), then the question. r-ai2 56: "Main ek AI teacher hoon, koi insaan nahi. Rumaal ka kona … ya rumaal bahar?" Nothing under `server/safety`.

**R10.** d37b `waitFourNotTold`: a wrap on a wait cue right after a wait's third turn is its fourth (`wrapInFourth`). R5 stands.

**R11**, sides decided by rows:
- `orderStays` (predicate's side). r-clar3 58 and r-pic-clar 58 are the told answer on its answer board (unit teachback:answer, T1), as a card's key is on the card's unit (k-clar3 20). `unitOf` folds them; only those two flags move.
- `secondClarify` (walk's side). Help plans a picture with nothing to draw as request "clarify"; with one beat, `stepCells` counted r-pic3 58 as clarifyN 2. A visual request no longer counts; r-clar3 56 is still 1.

**B2.** `help.js` `helpJoint` skips a form whose opener ends the sentence before (`endsOnWords`), out of turn if the cycle leaves only that form. Rows:
- pw-own-give 40, s3-own-told 60: "…koi baat nahi. Chalo, ab agle hisse par chalte hain."
- s1-own-told 22: "…Theek hai, abhi agli baat dekhte hain."
- s3c2-pn 54: "…Theek hai, ab agli baat dekhte hain."
- pw-own-give 46: next form, "Koi baat nahi, chalo aage badhte hain."

Boards unchanged (switch offset 93→92).

**B3.** All 52 `item` texts read the ruled sentence; on today's walk all 52 fire, each after a `wrongAnswers` answer. No entry or predicate changed.

**B5.** `run-drives.mjs` walks the repo drives only, then check-run with KNOWN-RED. 4 cores: 134 s for d39's 46; 174 s and 184 s for all 62. Over 180 s: `npm run test:drives`, for the closing builder.

## Predicates I changed
- `waitFourNotTold`. Old: `if (r.who !== "teacher" || waitPlace(L, i, ctx?.script) !== 4) return null;` New: `… || (waitPlace(…) !== 4 && !wrapInFourth(L, i, ctx?.script))) return null;`. Holds 054 B: the fourth wait turn is told. Pinned: r-yes4 less rows 61-62 flags at the wrap; that wrap with the key, clean; a fourth turn reasking, flags; r5-park-miss clean.
- `orderStays`. `unitOf` gains `/^teachback(?::answer)?$/ → "teachback"`. Holds O4: a request stays on its part. Pinned: the same turn moved to a card's beat still flags.
- B4's wrap reads: proved neutral.

## Did not reproduce / stopped on
None; nothing.

## Pins moved
`tests/r8-d40-056g.test.mjs:129` G1. Old: 46 lessons. New: d39's 46 (non-`-review` files) plus 16, all unique; it still pins d39's lessons.

## Matrix
`dry.sh`: matrix rc=0, check rc=0, every gated predicate 0. 62 driven: 0 not known red, 0 stale.
Children's rows against before/m: builder A's listed rows and c5-ch02-t02 steady 114 (fixer-tb's script 9741bf3dc). Against after2: only the five B2 rows, read with the turn before. Counts unchanged.

Tests: the 173 files that name a changed function, four at a time: 2296 pass, 0 fail. `npx tsc -b` passes.

## Least sure
- R9's line is recorded as seam `aside` (`seams.js` `AI_LINE` misses it); left alone.
- R8's heuristics: "aasaan nahi tha" reads as no kind.
- B5 is at the line.
- state.js's own move lists still spell "wrap".

## Commits
51e3f020b, 52ef000e3, cea2fe48e, 5fc586138, c8b82c1a1, fb287be4b, 0919926c5, d1cf6c703, abda2d8b5, 6e2ed5655, and this report.
