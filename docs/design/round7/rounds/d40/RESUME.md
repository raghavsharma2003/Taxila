# Stopped 2026-12-09 14:57 UTC, on the owner's word ("Stop for some time, save all progress and resume when I say so")

Everything below is committed and pushed. Nothing is running locally; the cloud sessions were told to stop and write a
"Stopped" section in their own NOTES.md. The hourly watchdog (`trig_01ERYykPrdCTxRTxhee19spn`) is DISABLED (not
deleted): enable and re-arm it on resume. Production is release 63 (8354c98; rollback 96007c2). The project's keys are
still missing: everything here is proved offline only; nothing was released.

## Branch tips at the stop
| what | branch | tip |
|---|---|---|
| round d40 (the walk round) + rulings, orders 057 and 058, d41 rulings M1 to M21 | `claude/r8-d40` (local main/d40, /home/user/taxila-d39) | c7aa63958 + this file |
| order 058, the grader (NOT reviewed, NOT merged) | `claude/r8-d42-grader` (main/d42-grader, /home/user/taxila-d40g) | b92625fac |
| the rewrite of c5-maths-ch02-t02 (READY after six reads; not merged) | `claude/r8-rw2` (main/rw2, /home/user/taxila-rw2) | 3abd00317 |
| checker rules + five boards + M11, M12, M13 (merged by main; not yet with SK's M19, M20) | `claude/r8-d41-tools` (main/d41-tools, /home/user/taxila-d40b) | d88328786 |
| SK (M19 list keys in script.js, M20 empty-canon rule: built, its full test rerun pending) | `claude/r8-d41-checker` | c048a2248 |
| ST | `claude/r8-d41-templates` | d88328786 |
| S4 class 4 (one topic ready, six stopped mid-way) | `claude/r8-d41-c4` | 52774bca6 |
| S5 class 5 (five closed, one in its tail) | `claude/r8-d41-c5` | be858362d |
| S6 class 6 (two done, others in reads; was still stopping at 14:57) | `claude/r8-d41-c6` | 819eb9233 or later |
| S7 class 7 (four ready; G4 wall 24/24 after the M20 relabel) | `claude/r8-d41-c7` | 5a2687af9 |
| origin int/r6 (unchanged: round d39) | `int/r6` | 20f35272d |

Session ids: S4 session_01Uk49c1xnKZx6MG1yazW8oX, S5 session_01Uk49c34XNw23jYFyV27eND, S6
session_01Uk49c3UEf5PgHrENvbjPKV, S7 session_01Uk49bxxjGSdPA1YpUJY7zt, SK session_01Uk49c2U6CCvWaWS3q6dq3Y, ST
session_01Uk49c1Fe4ZzXEiNR2v3yAM. Resume each with one send_message ("resume from the Stopped section of your
NOTES.md"). Their send_message calls are often held at a permission prompt: read the pending text with list_events
(kinds control_request).

## 1. Round d40: where it is
Merged on main/d40: builders A, B, G, fixer R4, fixer-tb, builder R (R8 to R12), builder K (order 057 Part A), and
builder R2's six finished items. Two cold reviews said NOT ready; R2 was fixing the second (`reports/review-2.md`,
rulings R13 to R18) and was stopped mid-way (`reports/builder-r2.md` is its stop note):
- built and proved: R14 (84a420deb), R15 (e92677330), R16 (72901b2a2), R13 (aff76a001), R18 B2 (db7adb730), R18 B3
  (a8fcfee9b);
- UNFINISHED, committed: R18 C (f2cb65ae2): `keyValueWithUnit`, `keyToldAsWhy(r, script, lang)`; pins pass; not
  re-checked on the matrix, the test files naming `keyToldAsWhy`, `keyAfterFive`, `lessonFlags` not run; risk: a key
  told in Hindi number words with a unit no longer counts as told;
- STOPPED, not committed, each needs main's ruling first (the diffs are kept in `stopped/`):
  - R17 (the AI line on the wrap's turns): trips the gated `wrapAckFirst` and `wrapTwoTurns` (the wrap's turn must
    open on an acknowledgement), and the acknowledgement first would break `orderAnswerFirst` once B1 is in;
  - R18 B1 (one matcher of her AI line): makes one gated flag, r-ai2 60 `readerAsideColumn`, which does not know the
    closing question (as R3's check did not);
- for main to rule as well: R16's two rightful untold ends that leave no record on the row (the lesson window ending,
  `pastBrief(hardStopAt)`; the Hint sheet's skip at the closing question); and, after the closing key's check-in,
  "samajh nahi aaya" gets the wrap "Achha, theek hai." and "pata nahi" gets "Tumhare saath yeh paath poora hua,
  shukriya." (drives in `stopped/x3-drives/`).
**The final proof of R2's pass was NOT run:** the after-matrix against its before-run, `npm run test:drives`, the
remaining grep'd test files, `npx tsc -b`. Do not treat main/d40 as proved at its tip: the last tree main itself
verified was the merge 5ed0e6651 (six round test files 46 pass; `test:drives` 62 lessons, 0 flags).

**Next, in order:** rule on R17, B1 and R16's two ends (hold each against the gated check FIRST); a builder finishes
R18 C, builds the ruled items, and runs the whole final proof; a THIRD cold reviewer of only R2's and that builder's
diff, hunting loosened checks; then the closing builder (matrix with drives, counts baseline, pins, the whole test set
four files at a time, tsc, vite build, prompt budget), a candidate push, CI, the leak check ALONE on a quiet machine,
`int/r6`, records (context inbox, OWNER.md, HANDOFF.md).

## 2. The grader (order to-brain 058): built, not proved to the end, NOT reviewed
The finding (`reports/diagnosis-grader.md`, `reports/verify-grader.md`): on the live path and in PRODUCTION, code
credits wrong answers that carry their working (16 found; "28 ko 2 se guna karke 56" at key 28 cm hears "Bilkul
sahi") and tells right method-answers wrong ("chaar guna 44" at key 44 cm hears "Nahi, yeh theek nahi hai").
Builder GR built Parts A to F on main/d42-grader, pins first (`reports/builder-gr.md` on that branch is its stop
note; its before/after table of 186 replies is in `stopped-gr/` there). Its counts, before → after: wrong replies
credited 24 → 1; right answers marked incorrect 20 → 7 (all seven at the two staged yes/no cards, left to the scripts'
accept lists by Part D2); right answers asked again 32 → 13. Every wall stayed green; two went red on the way and the
code was changed, not the test.
**Still owed:** the after-matrix of nine topics and `npm run test:drives` (stopped part-way, no result); reading every
row whose read changed. **Then, before any merge:** an adversarial reviewer who attacks it with wrong answers (and
looks hard at three things GR named: A4 makes a bare "haan?" no evidence where it was an exact match; Part A now
credits sums code checks true in Hinglish word orders; B3's prompt-number rule on prompts with many numbers; and the
three "ambiguous truth" replies now credited). It merges after d40 closes. It cannot reach production without a
release, which needs the keys; `evals/grading-truth/run.mjs` needs a model.

## 3. The rewrite of c5-maths-ch02-t02: ready, unmerged
Six reads, five fixer passes; the sixth reader: no A, no B (`rounds/d39b/reports/sixth-c5-ch02-t02.md`). Main's
ruling: skill 1 c3's `simpler` stands; the reader's C1 is carried to the judged run. It merges in the live-script fix
pass after d40 closes (its file replaces main/d40's). Re-pin there, each checked as a true re-pin:
`tests/r7-learning-d9.test.mjs:17`, `tests/r8-picture-turn` P6.

## 4. Round d41 (the 25 staged lessons): where it is
Reported ready or closed: S7 four (c7 ch02-t01, ch03-t01, ch05-t01, ch05-t02); S5 five (ch01-t01, ch03-t01, ch03-t02,
ch05-t01, ch13-t02) and ch13-t01 in its tail; S6 two (ch07-t04, ch07-t05), others in reads; S4 one (ch03-t02), six
stopped mid-way. Each session's NOTES.md has its own "Stopped" section. Rulings M1 to M21 are in
`rounds/d41/MAIN-RULINGS.md`. Not yet done by main: re-merge SK's c048a2248 into the tools branch and verify it
(check --all, the two d41 test files, SK's own pending full rerun), then relay M19 to S5.
**At the merge of the batches (after d40 closes and the tools branch is merged):** the union of the ready lists; re-pin
the tests that pin those lists (M14); add every merged topic to the G4 wall's `STAGED` list (M18) and send back any
that fails; read each PICTURE_NONE card before entering it (M8; S5's ch01-t01 lists 19); run S4's six
`skillRemediation` drives and the sessions' other listed rows against order 057 as built.

## 5. Also owed, not started
- The live-script fix pass: SK's listed findings on live and worked scripts; c4-maths-ch05-t01 `stepMiss[1]` →
  "Yeh jawab nahi hai." plus a checker rule (`reports/diagnosis-stepmiss.md`); the c4-ch05 pencil example (ST's note);
  SK's M20 hits on the live scripts.
- Order 057 Part B: ten walk items named for diagnosis, first the throw at a second picture request at the closing
  question (`server/director/propose.js:746`).
- Context records for the day (decisions with reversal conditions, measurements, rejections) into `context/inbox/`:
  NOT yet written for 9 December. The sources are this file, d40 NOTES.md and RULINGS.md, d41 MAIN-RULINGS.md, orders
  057 and 058.

## Waiting on the owner
The project keys in the cloud environment "Taxila" (names in `docs/handoff/ENV-KEYS.md`): without them no judged run
and no release 64, so the grader fix stays off production. The grant's Business Verification date (due by
mid-December). OWNER.md row 8. The private artifact from 4 December (only the owner can ask for its deletion).
