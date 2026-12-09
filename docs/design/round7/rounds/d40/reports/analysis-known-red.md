# d40 analysis: the 52 known-red rows by cause

(The analyst's text, written into the repo by main: the analyst's file tool refused the path. Diagnosis only; nothing
was changed on disk.)

Walked at ff445810b: all 52 reproduce (c5-maths-ch02-t03 32, c6-maths-ch06-t01 20). **In all 52 the child's line is one
of the card's OTHER named wrong answers (`wrongAnswers[k]`, order 053 F), never `wrongIfMis`.** I found no walk fault and
no script fault. Three checks read these turns with readings older than 053 F and 054 C2.

I corrected the three readings in memory only (a loader hook, nothing on disk):
- **Both topics:** 52 → 0.
- **The reviewer's full matrix of 06:04** (36 children's walks, 46 driven): exactly these 52 flags go; no other flag,
  gated or pending, moves.
- **Tests:** 11 files that pin these or neighbouring checks pass (249 tests); `r8-d37-054c` and `r8-d38-055gate` are
  among them.

| # | Kind, rows | Wrong side | Rule after the fix | Function | Checks and tests on the same turns |
|---|---|---|---|---|---|
| 1 | helpLadder 25 (1-3, 5, 7, 10, 14-22, 24, 26, 29, 34, 36, 39, 42, 46, 48, 51); helpNotOwn 4 (8, 27, 37, 49) | PREDICATE | A card's marked `whyAlt` is owed as help only after that card's `wrongIfMis` answer; after another named answer, that answer's own reason is the first rung. | `ownReasonDue` (help-predicates.mjs:255) calls the walk's `ownReasonFits` (help.js:483). The child row must record the grader's `wrongNamed`; until then d35b's `namedOfText`. | `whyAltNoMiss` (053 F; forbids curing this in the walk); `capBeforeOwnReason`, `questionFiveTimes` (054 C3); `keyBeforeHint` (052 A1); `keyWithWordingUnsaid` (055 C1); `questionThreeRunning` (049 B4); `requestHelped` (d27:317, 333 call `ownReasonDue`: its reading moves); pending `thenHelpOtherBoard` (rows 2, 3, 15, 16, 18, 19, 21, 22). Test r8-d35-053b:264. |
| 2 | skillRemediation 21 (4, 6, 9, 11, 13, 23, 25, 28, 30, 32, 33, 35, 38, 40, 41, 43-45, 47, 50, 52) | PREDICATE | A remediation is owed only for an answer that carries the card's mix-up; another named answer is its own mistake. | Cause 1's reader (`lastAnswerAt`, help-predicates.mjs:232), called by `skillRemediation` (d26:121). | r8-d35-053b:268-287 pins "not the card's remediation"; 055 as built (a named mix-up always gets its remediation: still true of `wrongIfMis`); `columnOfRead` (do not cure by renaming the column); `orderRemediation`, `missRemediationJoint`; r8-director26-predicates:59. |
| 3 | keyAfterFive 2 (12, 31) | PREDICATE | The fifth wrong answer is met by the told answer in whichever form the walk tells it; a key said as its `why` alone (054 C2) is a key. | One `keySeam` reader (d38a:132), as d26:65 and d27:331 already read it (RULING-E2 item 3). | `keyValueTwice` (054 C2: forbids adding "Iska jawab hai 3"); `keyWithWordingUnsaid`; r8-director28-044:302, r8-d38-055a:215, r8-d38-055p4:60. |

## Evidence

**1.** third-1/e3four. Row 22 poses "…2/4 is line par 0 ke baad kaunse mark par aayega?" (key 3, `wrongIfMis` 2,
`wrongAnswers[0]` 4).
- Child "4". Row 24: "4 sahi nahi hai. Chauthe mark par 2/3 aata hai, aur 2/4 woh nahi hai; …", which is
  `wrongAnswers[0].why`.
- Child "4". Row 26, flagged: "Nahi, 4 theek nahi. Socho, chaar hisson wali ek patti … Ab tum batao.", the card's
  `simpler`. Board: `held.unit` s2:e3 kept, fraction-line (den 6, mark 1/3); `pageParts` close, simpler, yourTurn;
  `held.layout` split false.
- The check wants the `whyAlt` ("…2/4 us mark par nahi jahan 1/3 hai"), written to the child who said 2. `lastAnswerAt`
  (line 249) calls any `misconception` read at a card with `targets` "named". The grader (classify.js:859) gives a
  `wrongAnswers` answer no mix-up id, and `ownReasonFits` (help.js:488) refuses it.
- Rule held: 052 A1, and 049 B3 as ruled 2026-11-23 (own reason first, only after the card's named answer). Must still
  fire: a `wrongIfMis` answer met with the `simpler` while the `whyAlt` is unsaid.

**2.** reread-1/s3c2-750. Row 48 poses the ₹15 fence card; child "750".
- Row 50: "750 sahi nahi hai. Yeh sirf aadhe chakkar ka daam hai; …" and the re-ask, over measured rect 30 × 20, kept,
  split false.
- The predicate (d26:129, order 040 R1) takes column `misconception` plus the card's `targets` as the mix-up shown.
- 053 F and director34 item 2 ("a joining error gets the cutting remediation") say otherwise; `walkRemedy`
  (state.js:1309) skips on `wrongNamed > 0`. Must still fire: c5-t02 steady 118.

**3.** e3four row 32, after the fifth "4" (row 30 was help and the re-ask).
- "Abhi yeh sahi nahi hai. 2/4 = 1/2 = 3/6, yaani 0 ke baad 3 gap; 1/3 sirf 2 gap par hai. Yahan tak theek hai?" Seams
  missVerdict, key, checkin; `keyWhy`; `held.unit` e3#help, answer board (mark "2/4 = 1/2").
- `keyLine` (help.js:388) says the why alone because it names 3. The predicate (d29:252, 044 Small) knows only "jawab"
  words and `keyFact`. Must still fire: c5-t02 offtopic 20.

## Also

- **KNOWN-RED's `item` text is wrong on all 52.** None is "a second named-reason turn" or "at four hearings", and every
  skill has the remediation. Those two carried items are reproduced by none of the 52. The entries leave the list in the
  fix's commit, because a stale entry fails check-run.
- **Batch rows** (`noPictureThenBoard`, `returnLed`, `replyPointCardNext`, `boardOfSaidPart`, `orderParts`, `partOnce`):
  not the same cause. All 52 turns answer a graded answer; none is a picture request or a return. Those six bodies call
  none of `ownReasonDue`, `lastAnswerAt`, `KEY_WORDS`.

## Least sure

1. `requestHelped` moves with `ownReasonDue`, and the record labels another named answer's reason `whyAlt`. No walked
   lesson has a request turn saying one: drive it (a `wrongAnswers` answer, then "pata nahi") before merging.
2. A `wrongAnswers` entry cannot name a mix-up. "750" (s3 c2) and "30 m" (s3 e2) look like the l-plus-b mix-up, which s3
   remediates and this child never hears. That is right by 053 F; it is a judge's or Learning's question.
3. The full-matrix diff used the reviewer's matrix; I re-walked only the two topics.
4. Three check-side copies of "which named answer" exist (`lastAnswerAt`, d35b `namedOfText`, d37c `namedReason`). I
   corrected one in memory, not merged them.
