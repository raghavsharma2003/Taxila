# SK notes (round d41, the checker rules of ORDER-checker.md)

Session SK, branch `claude/r8-d41-checker` from `claude/r8-d41-base` (186ddcdd). Running log; newest last.

## 2026-12-09
- Branch made and pushed; `npm ci` ok. Read CLAUDE.md, d41 README, RULES, ORDER-checker, d39 RULINGS and the named reports.
- Baseline: the checker on all 34 scripts (live `--all`; staged plain, `--standard`, `--d36`), outputs kept in the session
  scratch (`base/`). Live `--all` exits 0; the three worked staged scripts (c4-ch01-t02, c4-ch06-t01, c6-ch07-t03) exit 0
  in all three modes; of the 25 batch scripts, 15 fail plain and all 25 fail `--standard`.
- Plan: one `check.mjs` file, so no two agents edit it; I build the rules myself and start one agent at the end for the
  cold review (it builds nothing). Each new rule is a function `…Hits(s)` beside its source rule, collected in one
  `d41Errors(s)` with a row-level list (`D41_SEEN`) for findings on live and worked scripts, so CI stays green and the
  rule stays on for every other row.
- Readings so far:
  - Rule 1: `remediationKeyErrors` already refuses a later card's key in say/simpler, but skips the own then-card
    (`a.card === r.then`), reads no prompt fraction, no `sayAlt` and no board. Routing: compile.js `remedy` lookup
    (`findIndex(x => x.targets === target)` within the skill).
  - Rule 4: `scriptBoardSpoken` (server/stagecraft/board-first.js, SC2) is the walk's; it returns true for any line when the
    board writes no number (unlabelled bars).
  - Rule 5: `viewOf` calls `pictureTurn`; for c6-ch07-t01 s1 e2's `wholes@1 as:bar` board (titles "A: 4, 4, 4 cm", "B: 6, 3, 3
    cm") `pictureTurn` returns no view because `splitBoard` refuses the layout (`heldStats().splitRefused`), while `altCall`
    gives `wholes@1` circles, the view say.js `viewCaptionOf` holds a caption against (`viewKindOf(altCall(board))`).
  - Rule 6: the simpler-givens rule is v22Errors' `items` loop (`numbers … are not in its givens or key`), digits only.
- Built (one pass, all in `scripts/lesson-scripts/check.mjs`, section "Round d41" above the CLI block — consts after the CLI
  block are in TDZ when it runs): rule 1 `remediationCardValueHits`, 2 `wrongIsNextKeyHits`, 3 `answerLabelHits`, 4
  `remediationBarsUnsaidHits` (SC2's reading exported from board-first.js as `scriptLineSays`, `scriptBoardSpoken` now calls it),
  5 `captionViewOf` (d30 A.1 reads it), 6 `remediationWordNumberHits`, 7 `askingNumberHits`; gate `d41Errors` in
  structureErrorsV2's v2.3 list, `D41_SEEN` (20 rows on live/worked scripts), `--d41` prints them as N41 lines.
- Each rule checked on its source row from git history (b49c1daf, 444ccd26, ee70e8f7, 34d1d7af, 4912d742; the c5-t01 row is
  still live). Refinements after measuring on 34 scripts are in the functions' comments (rule 1: two counts only when said
  together; taught prompt fractions; then-key a fraction or >10, its compared fractions in lowest terms. Rule 2: numbers only,
  units, asked steps unread. Rule 4: "ek", "aadhi", the uncoloured count. Rule 6: ordinals on the givens' side, "the two".
  Rule 7: reason ∩ board writes, or the sum; scales, place-value, numeral-reading cards, step results, enumerated names out).
- Checker: live `--all` output byte-identical to baseline; three worked staged scripts identical in all three modes; batch:
  c4-ch07-t01 (rule 6) and c6-ch07-t05 (rule 2) gain errors; rule 7 fires on c5-ch13-t01 and c7-ch05-t02 (batch).
- `tests/r8-d41-checker.test.mjs` 13/13; `npx tsc -b` 0; the 58 files that import check.mjs or board-first.js: first run on
  the pre-rule-7 tree all passing so far (rerun at the end).
- Rule 5: Q1 was raised and main answered it (the view the walk would hold, plus dead-text info lines). Q2 was raised and main
  answered it (018 A.1 and A.3 refusals stay, dead text in addition). See QUESTIONS.md.
- Cold review (agent ac6ffe6a, opus, high effort, built nothing): `review-cold.md`. Fixed: A1 (D41_SEEN keyed by value), B1 (a wrong
  answer's unit), B2 (R10 constants only from relations before the asking, 12 off the unit facts, a TAUGHT bug), B3 (labels at a
  common denominator), and the C items listed in REPORT.md.
- Final: the checker gates as in REPORT.md; 59 test files, 681 pass, 0 fail; tsc 0. Done: REPORT.md.
- 11:10 UTC, after the usage stop: nothing was uncommitted (0b15a9c4 was pushed before it). Main's M7 (MAIN-RULINGS on claude/r8-d40,
  ff445810b) is built: read-aloud and place-value cards are measured, and their misses are R41 info lines, never errors. Gates:
  `--all` byte-identical; the worked scripts the same in every mode; tsc 0; the d41, director29, d10 and d36 test files 40/40.
- 11:45 UTC: main's S5 Q5 order. Merged origin/claude/r8-d41-tools (fast-forward d8edfeb0). (1) `ungroupDigits`, the checker's
  existing Indian-aware reading named once, now used by statedValues, drawnValues and the d41 readers. `--all` is byte-identical,
  the worked scripts are the same in all modes, and only batch c5-ch01-t01's d35/d36 lines change. (2) Investigated in a scratch
  copy of S5's script: the live own steps use `yourStep.answerBoard`; place-value@1 there is refused by director10 cause #2 (same
  figure); proposal in REPORT.md.
- 12:20 UTC: M11 built (the director10 cause #2 exception: own step, compare@1 posing, place-value@1 answer = key). Condition proved on
  a scratch worktree with S5's script: dry.sh with four children and three driven lessons, all gated 0, rows true of the held chart
  (REPORT.md). The worktree is removed. 60 test files: 703 pass; tsc 0.
- 12:40 UTC: M12 built (`filledSlotFigure`, the "?" slot filled is the same compare@1 figure). Condition proved on a scratch worktree
  with S4's script (33ddd5745), s3 c1 on "?": the drives are gated 0; the children's s3 c1 rows are gated 0; two gated flags at steering
  row 16 also fire on S4's own branch unchanged (S4's, not M12's). The rows are true of the held pages. Worktrees removed.
- 12:50 UTC: main read M12 from the branch (86975764), merged it into claude/r8-d41-tools and relayed it to S4. From here on, results
  go to REPORT.md and NOTES.md and are pushed; send_message only for a question that blocks work. Nothing further is asked. Last
  commit after this note: the report typo fix 708775a1 and this log line.
- 13:10 UTC: S5 Q6 investigated (nothing built): the refusal is script.js's validator (T-schema 450890c4b), not a grader guard. No wrong
  list grades right (classifyFast and the offline walk, scratch worktree removed). wrongAnswers can hold the list (no remediation);
  smallest change proposed in REPORT.md "After the stop: S5 Q6".
- 14:50 UTC: M19 and M20 built (REPORT.md sections). M19 reads "what the grader would credit" instead of "any order": "any order"
  broke three live ordering cards (documented). M19's walk condition is proved on S5's script; M20's rule (2) is narrowed to the
  label-letter collapse, with the broad echo as info lines.

## Stopped 14:56 UTC (owner's stop, relayed by main)
No agent was running. The background test run (120 test files, 4 at a time) was stopped at 29 of 30 batches: 1587 pass, 0 fail so
far. Nothing is uncommitted, the branch is pushed, and no scratch worktree is left.
- **M19, list keys in `server/director/script.js` (`wrongIsKey`, both validators): built, committed and pushed (5366eca77,
  ba7d44c0f).**
  - Tests: `d41 M19`, in tests/r8-d41-checker.test.mjs at 23/23.
  - `--all` is byte-identical to the merged baseline fb0998684.
  - The walk condition is proved on S5's c5-maths-ch13-t02 (scratch, drives in `m19-drives.json`).
  - It departs from the ruling's "any order": it reads what the grader would credit (the key or an accept form), because "any
    order" broke three live ordering cards. REPORT.md "MAIN-RULINGS M19" has the rows. **Main to confirm the departure.**
- **M20, rules 8 (empty canon) and 9 (label letter dropped): built, committed and pushed.** The broad echo is info only
  (`--d41-echo`).
  - One live row is listed in D41_SEEN: c5-ch02-t03 s3 c2 "bilkul".
  - The batch hits (six scripts) are in REPORT.md "MAIN-RULINGS M20".
  - The last code change was rule 8's message wording (ba7d44c0f), made after `npx tsc -b` last ran.
- **Next step on resume:**
  1. Rerun the full test set to completion (the 120-file list: the checker's test files plus those importing
     `server/director/script.js` or `grading/script-answer`).
  2. Rerun `npx tsc -b`.
  3. Confirm `--all` against base-all.
  4. Record the result in REPORT.md "Gates run".
  5. Then wait for main's word on M19's departure.
