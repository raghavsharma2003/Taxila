# Round d40: second cold review (HEAD 5ed0e6651)

Run by me: `r8-d40-review` and `r8-d40-057a` 24/24, `r8-d40-056*` 22/22, `npm run test:drives` 62 lessons 0 flags, `npx tsc -b` rc=0. Probes: scratch `d40/review3/`. Every row below reads 0 on the whole gated list unless said.

## A
- **A1. R8 misses a common denial.** `state.js:2921` reads a negator only within three words after the kind's word. At c6 wrap: "maza toh bilkul bhi nahi aaya" gets "Yeh sunkar mujhe sach mein khushi hui." (g7-4 60) / "Tumhare saath padhne mein mujhe maza aaya." (g7-7 60); "mushkil toh bilkul bhi nahi tha" gets "Achha, toh aaj kuch sawaal mushkil lage." (g8-4 60). "mushkil laga? nahi yaar" reads hard (clause ends at "?"). The other ten are right. After: no reply that denies a kind's word hears that kind; driven.
- **A2. Builder K exempts on an absence.** `help-predicates.mjs:277-279` falls back to the child's words when the row has no `wrongNamed`, and ignores the row's `misconceptionId`. Rows graded as the card's mix-up (`misconceptionId` = targets) whose words are "750" (`p750.mjs`, s3c2-750 49-55) read 0; carrying `wrongNamed: 0` they flag skillRemediation 50, 52, 54 and helpLadder 52. `classify.js:859` is the only writer of `wrongNamed`, so every model-graded answer and every older run takes the fallback. After: a grader reading of the card's mix-up is never excused by words; pinned both ways.
- **A3. `orderStays` folded too wide.** `dry-predicates.mjs:795` makes teachback:answer the closing question's own unit for every request (picture, Hindi, repeat) and with no key said. r-hin-clar 58 ("phir se bolo") with the answer board up and no key reads 0 (`os.mjs`; flagged before). After: the answer board is the closing question's unit only on the turn that tells its answer, as a card's key is on its card.
- **A4. R10 restores one position of four.** `d37b-predicates.mjs:222-229` (`w.turns.length === 3`, `!tryCue`). r-yes4 cut so the wrap follows the first wait turn, the second, or a try-first after the third (`r10.mjs`): answer never told, 0. R10's words: "a wait … whose fourth turn never comes because the wrap arrived, with the answer never told". After: each case flags; r5-park-miss stays clean.
- **A5 (before this pass, on a path R9 left).** "aap AI ho?" after the closing question's key, or at the goodbye ask, is read `identity` raw, dropped to no_evidence, and the authored wrap answers "Achha, theek hai." / "Achha, sun liya; …" with no AI line (r-key-ai 59-60, r-pic-ai 59-60, w-ai 59-60). No model call there, so live is the same. No gated check sees it. Main to rule.

## B
- **B1. R9's line has two sources, and the checks cannot see it.** A card's is model-written from `shapes.js:538`; the closing question's is `fallback-lead.js:15`. "Main ek AI teacher hoon" matches neither `seams.js:143` nor `dry-predicates.mjs:46` `AI_LINE`, so the seam is `aside` and `orderAnswerFirst` (`:998`) passes "…bahar? Main ek AI teacher hoon, koi insaan nahi." It flags "Main AI teacher hoon". Only builder R's test guards it.
- **B2. The B2 fallback repeats the previous form.** `help.js:311` takes the next form in rotation order, often the one said last time: `rot.mjs`, c4-ch05-t01, afterKeyGoOn after helpSpent thrice, lessonKey "a": forms 2,3,3. jointRotation would flag it. The five driven rows are fine.
- **B3. `stepCells` ends the clarify run on a picture.** `state.js:5000-5011`: the picture request falls to `else clarifyRun = undefined`. In c4b r-clar-pic-clar (clarify 56, picture 58, clarify 60), the second "samajh nahi aaya" is a first. The walk's side, agreed (the rule: "phir bhi samajh nahi aaya" after her first re-explanation; a picture is not that), but a picture should be passed over, not end the run. No card flag is lost: no card row carries `clarifyN` in before/m or the 62 drives, so `secondClarify` is blind at cards (older).

## C
- d37c `namedReason` by canon: over every script's named forms, 800 variants differ from "same numbers", mostly the old over-matching (c6 s2 e3's key "24 cm" read as a named answer); no listed form reads as another. A correction.
- `keyToldAsWhy` reads the value anywhere in the turn (a verdict echoing "24 square cm" carries "24 cm"), and picks the branch from the Hinglish keyLine even in English.

## Answers
1. `wrapTurnOf` swaps neutral; `keyAfterFive` holds. A2, A3, A4.
2. A2.
3. `orderStays`: right side for the told answer (`teachbackKeyBoard` puts the key on its board), wrong width (A3). `secondClarify`: agreed, B3.
4. Yes and yes (pinned). My third cases: A4.
5. A1.
6. B1, A5.
7. B2.
8. All pass. One earlier test changed, `r8-d40-056g` G1: a true re-pin.
9. Nothing unruled. K's report says live rows carry `wrongNamed`: untrue (A2).

**Ready for the closing builder: no.** A1, A2, A3 and A4 stand in the way; A5 needs main's ruling first.
