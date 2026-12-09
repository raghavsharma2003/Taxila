# Round d40: cold review (HEAD ff445810b against 20f35272d)

Run by me: the four `tests/r8-d40-056*.test.mjs`, 22 of 22; the matrix with drives on c6-maths-ch06-t01, staged c4-maths-ch01-t02, c5-maths-ch02-t03 and c4-maths-ch05-t01, each `check rc=0`. My drives, and the round-start predicates run over the same 94 lessons, are in scratch `d40/review2/`. "r-…" is staged c4-maths-ch01-t02, seek card, skip 20, `@key`, then the lines quoted; "w-…" is c6-maths-ch06-t01, seek wrap; "k-…" is the same lines at a card.

## A
- **A1. The goodbye says the opposite of a negated reply (B1).** `state.js:2911 wrapReplyKind` reads "maza nahi aaya", "pasand nahi aaya", "sawaal achhe nahi the" as liking and "mushkil nahi tha" as hard. It once only filtered forms; now it picks one. w-neg-maza (seed 4) 60: "Yeh sunkar mujhe sach mein khushi hui."; w-neg-mushkil 60: "Achha, toh aaj kuch sawaal mushkil lage." Every gated check reads 0. After the fix: a negated reply never gets a form of the kind it denies; these lines driven.
- **A2. "Aap AI ho?" at the closing question is not answered** (A1 names her AI line). r-ai2 56, 58 ("aap AI ho?", "aap insaan ho ya robot?"): the question again, nothing else. `state.js:2558` makes the line a `lead`, `:2468` routes it to `closingAskAgain`, and the authored end (`say.js:1962`, no model call) says only a taste question's line (`:2020`). Test a1-ai (`056a:36`) asks a taste question only. After: her AI line, then the question; driven.
- **A3. R5 loosened `waitFourNotTold`.** `d37b-predicates.mjs:82,114,119`: any wrap turn is no wait turn. r-yes4 ("haan" four times) with rows 61 and 62 taken out, so the wait's fourth turn is the wrap and the answer is never told: the round-start predicates flag it, today's flag nothing. Only `waitSecondNotReask` is pinned both ways (`056a:185`). After: that walk flagged, r5-park-miss 60 to 64 clean, both pinned.

## B
- **B1. Gated checks fire on A1's own paths, undriven.** `orderStays`: r-clar3 58 ("samajh nahi aaya" twice gets the told answer, unit teachback:answer) and r-pic-clar 58; at a card the same turn is clean (k-clar3 20). `secondClarify`: r-pic3 58, the second no-picture turn carries clarifyN 2 (at a card none). Main rules each side; then 0, driven.
- **B2. "…, koi baat nahi. Koi baat nahi, …" in one turn**, from `help.js:330` (the new rotation): pw-own-give 40, s3-own-told 60, s1-own-told 22, s3c2-pn 54.
- **B3. Seven KNOWN-RED labels are untrue.** The five first-hearing `skillRemediation` entries: `d26-predicates.mjs:134` fires only where the skill HAS that remediation; the child said another named answer (`wrongAnswers`: 29 m, ₹750, 30 m, 4), read as the card's mix-up. The two `keyAfterFive`: e3four 32 carries the `key` seam (the why alone); `d29-predicates.mjs:252` reads key words only. R7's wording repeats both; order 057 must not.
- **B4. Two places.** A wrap turn: `d37b:79 WRAP_KINDS` beside the walk's own move "wrap" (`d37a:41`). The drive format: `drives.mjs:37` refuses `seek:"wrap"`, which `driver()` (`hybrid-side-by-side.mjs:224`) takes: no goodbye drive can join the gate.
- **B5. No test walks the repo's drives with the repo's KNOWN-RED.** 32 of the 46, and staleness, are read only by the hand-run matrix.

## C
- `goOnNoTeach` (`d37a:46`): a card's standing, no more. It now passes r-again4 60, 62 ("phir se bolo" four times) and r-park4 60 (three parks), which the round-start check flagged and a card's same turns never did. Stand-ins still teach nothing (r-try2 60).
- Older reds on undriven paths: `jointRotation` on a repeated no-picture line (k-pic4 22, r-pic3 58) and `goOnNoTeach` after two try-firsts (k-try2 22), both at a card too; `returnAlone` (r-park4 66).
- One two-word KNOWN-RED entry excused three rows (`drives.mjs:58`).
- c5-maths-ch02-t02 60 after a picture: "gol", then "patti", in one turn (the script's).

## Answers
1. Each item lives in one function the checks import (`closingOpen` and `closingTurnOf`, `pickHelp`, `wrapAckForms`, `switchFits`, `drives.mjs`), bar A2 and B4.
2. Nothing deleted or skipped: 193 gated before and after, PENDING unchanged. Read differently: `wrapTwoTurns` steady-c6 102 with `r8-director25-l2-predicates:84` (true re-pins), `pictureCaption` tbPic 56 (R3), r5-park-miss 64 (a true correction), C's three rows, A3. The `--no-drives` tests keep their four children.
3. (a) Sound, pinned both ways. (b) A3. (c) C's first row.
4. Yes: `state.js:3852, 4579, 2817, 2758`, `question-run.js:282`, `say.js:1983`. r-yes4: 56 the short ask, 58 the question's own reask alone, 60 help and the question, 62 told.
5. 52, all under R7's four predicate names (but B3), none for a built item. A stale entry added, and one removed, each gave rc=1.
6. Above. Thirty closing and goodbye rows read: true of the held screen, said once, bar A1, A2, B2.
7. c4: the two whys are now one sentence (R4's first branch), heard once in each of 16 walks (steady 72, pw-own-give 38). c5: names neither option; answerable on the unshaded bars (t-give 60).
8. Nothing unruled beyond the harness's `seek:"wrap"`, `seed` and `closing`.

**Ready for the closing builder: no.** A1, A2, A3 and B1 stand in the way.
