# Round d40, builder R (taxila-d39, main/d40): rulings R8 to R12

Every finding of the review reproduced on the reviewer's drives and `tools/mut.mjs` before any change. Tests: `tests/r8-d40-review.test.mjs`, driven through the whole gated list.

## As built
**B4.** A wrap turn is the walk's own move "wrap": `question-run.js` `WRAP_MOVE` and `wrapTurnOf`. `state.js` plans every wrap under it. Every check that read a wrap now imports it (d37b's `WRAP_KINDS` copy, d26, d27, d28, d30, d35a, d37a, d37d, dry-predicates, proxies-v64). Over the before-walk matrix and 50 driven lessons, every flag is identical (133 = 133). `drives.mjs` `DRIVE_SEEKS` (card, step, wrap) is read by `drivesFor` and `driver()`. The reviewer's drives that now read 0 are in `drives/*/…-review.json` (11 goodbyes, plus r-ai2, r-yes4, r5-park-miss, r-clar3, r-pic-clar).

**R8.** A reply that negates its kind's own word has no kind. `state.js` `negatedWord` is the one reader of negation; `wrapReplyKind` uses it, and `ackFits` reads through `wrapReplyKind`. Rows at 60:
- "maza nahi aaya" → "Achha, sun liya; ab paath samette hain."
- seed 4 → "Tumhare saath yeh paath poora hua, shukriya."
- "mushkil nahi tha" → `wrap.ack`
- "maza aaya" → "Tumhare saath padhne mein mujhe maza aaya."
- "mushkil tha" → `ackHard`

**R9.** At the open closing question, an identity request makes `say.js` (authored end) say code's one identity line, `fallbackLead` (`conversation/fallback-lead.js`, read, not changed), then the question. r-ai2 56: "Main ek AI teacher hoon, koi insaan nahi. Rumaal ka kona … ya rumaal bahar?" Also covered: robot, kaun, after a miss, inside a wait. Nothing under `server/safety`.

**R10.** In d37b `waitFourNotTold`, a wrap turn on a wait cue right after a wait's third turn stands in its fourth place (`wrapInFourth`). R5 stands.

**R11**, sides decided by rows:
- `orderStays` (predicate's side). r-clar3 58 and r-pic-clar 58 are the told answer over the answer board, unit teachback:answer. That is the authored end's T1 rule, as a card's key sits on the card's unit (k-clar3 20). `unitOf` now folds them together. Only those two flags move.
- `secondClarify` (walk's side). Help plans a picture with nothing to draw as request "clarify". The closing question keeps one beat, so `stepCells` counted r-pic3 58 as clarifyN 2. A visual request now does not count. r-pic3 58 has no clarifyN; r-clar3 56 is still 1.

**B2.** `help.js` `helpJoint` skips a form whose opener ends the sentence before (`endsOnWords`), out of turn if the cycle leaves only that form. Rows:
- pw-own-give 40, s3-own-told 60: "…koi baat nahi. Chalo, ab agle hisse par chalte hain."
- s1-own-told 22: "…Theek hai, abhi agli baat dekhte hain."
- s3c2-pn 54: "…Theek hai, ab agli baat dekhte hain."
- pw-own-give 46: the rotation's next form, "Koi baat nahi, chalo aage badhte hain."

Boards are unchanged; only switch offsets move (93→92).

**B3.** All 52 `item` texts now read the ruled sentence. Checked on today's walk: all 52 are known red, none stale, and every flagged row follows a `wrongAnswers` answer, never `wrongIfMis`. No entry or predicate changed.

**B5.** `evals/hybrid-side-by-side/run-drives.mjs` walks the repo drives only (children skipped) and runs check-run with KNOWN-RED. Measured on 4 cores: 134 s for d39's 46; 174 s and 184 s for all 62. That is over 180 s, so it is `npm run test:drives` for the closing builder, not a test file.

## Predicates I changed
- `waitFourNotTold`. Old: `if (r.who !== "teacher" || waitPlace(L, i, ctx?.script) !== 4) return null;` New: `… || (waitPlace(…) !== 4 && !wrapInFourth(L, i, ctx?.script))) return null;`. Holds 054 B: the fourth wait turn is told. Pinned: r-yes4 with rows 61 and 62 removed flags at the wrap; the same wrap carrying the key is clean; a fourth turn saying the reask still flags; r5-park-miss is clean.
- `orderStays`. `unitOf` gains `/^teachback(?::answer)?$/ → "teachback"`. Holds O4: a request stays on its part. Pinned: the same turn moved to a card's beat still flags.
- B4's wrap reads: proved neutral.

## Did not reproduce / stopped on
All reproduced. Nothing stopped.

## Pins moved
`tests/r8-d40-056g.test.mjs:129` G1. Old: `all.length === 46`. New: the 46 of d39 (non-`-review` files), plus 16 review drives, all unique. It pins the folder's d39 lessons, and still does.

## Matrix
`dry.sh`: matrix rc=0, check rc=0, every gated predicate 0. 62 driven: 0 not known red, 0 stale.
- Against before/m, children changed only where builder A listed, plus c5-ch02-t02 steady 114 (fixer-tb's script 9741bf3dc).
- Against builder A's after2, the only changes are the five B2 rows, read with the turn before.
- Children's counts are identical to after2.

Tests: the 173 files that name a changed function, four at a time: 2296 pass, 0 fail. `npx tsc -b` passes.

## Least sure
- R9's line is recorded as seam `aside`, because `seams.js` `AI_LINE` misses "main ek AI teacher hoon". I left `seams.js` alone.
- R8's heuristics: "aasaan nahi tha" reads as no kind.
- B5 is at the line.
- state.js's internal move lists still spell "wrap".

## Commits
51e3f020b, 52ef000e3, cea2fe48e, 5fc586138, c8b82c1a1, fb287be4b, 0919926c5, d1cf6c703, abda2d8b5, 6e2ed5655, and this report.
