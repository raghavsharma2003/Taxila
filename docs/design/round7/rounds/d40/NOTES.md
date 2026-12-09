# Round d40: main's running notes

- 2026-12-04 11:30 UTC: opened from 20f35272d (round d39 closed offline; CI and the leak check on that commit were
  running). Order: `docs/patches/to-brain/056-d39-closing-question-goodbye-driven-lessons.md`. No keys on the machine:
  the round is built and proved offline. Three build streams in three worktrees, so that they do not edit one file
  under each other; main merges them:
  - `/home/user/taxila-d40a`, branch `main/d40a`: items A (the closing question), C (the close after a told own step),
    D (a follow-up card over its own board; the no-picture line ends on the question).
  - `/home/user/taxila-d40b`, branch `main/d40b`: item B (the goodbye reply by kind).
  - `/home/user/taxila-d40g`, branch `main/d40g`: item G (driven lessons in the gate).
  Then: merge the three into `main/d40` in `/home/user/taxila-d39`, a reviewer who did not build, the matrix with the
  driven lessons, a closing builder, CI, the leak check, int/r6.
- 2026-12-04 11:35 UTC: three builders launched (medium effort; each brief is its task line plus `RULES.md` and the
  order): builder A a173b893bbea87936 (taxila-d40a: A1 to A3, C1, D1, D2; tests `tests/r8-d40-056a.test.mjs`);
  builder B aa0932780652a9dd3 (taxila-d40b: B1 to B3, the checker's two new fields, the fields added to
  c6-maths-ch06-t01 only; `tests/r8-d40-056b.test.mjs`); builder G a05a9d91e5177e0b1 (taxila-d40g: drives under
  `evals/hybrid-side-by-side/drives/<topic>/`, walked by the matrix, checked by `check-run`, a KNOWN-RED list that
  fails when stale; `tests/r8-d40-056g.test.mjs`). Each leaves `reports/builder-<x>.md`. The round's before-walk:
  scratch `d40/before/m` (the d39 closing matrix). Merge order when they report: G first (harness only), then A, then
  B; KNOWN-RED emptied against A's fixes; then a reviewer who built none of it.
- 2026-12-04 to 2026-12-08: the three builders reported (reports/builder-a.md, builder-b.md, builder-g.md); the owner
  stopped work for the usage limit on 2026-12-04; branches pushed for safekeeping as claude/r8-d40a, -d40b, -d40g and
  claude/r8-rw2 on 2026-12-08. The leak check on the script round (20f35272d) failed 2 of 4 processes, both on timing
  (an adversarial-matrix walk over its 140 s spawn limit; a speed ratio in round2-content), with four builders loading
  the machine.
- 2026-12-09 04:37 UTC: the owner said to continue. Keys still missing (2 of 89 names set). The leak check rerun with
  the same seed on the quiet machine. Rulings on builder A's five stops written (`RULINGS.md`): C1 and D2 withdrawn,
  because each asked for what a judged gated check forbids (main's own order-writing mistake, the kind
  `rj-r8-ruling-from-one-walk` records); R3 the closing question is a live question for `pictureCaption`; R4 a
  script finding (c4-maths-ch05-t01 s2's two whys); R5 find which side is wrong at park-miss-wrap; R6 adds A4, the
  wait at the closing question. G, A and B merged into main/d40 (one conflict in the harness's `driver()`, both
  additions kept; 21e13836e).
- 2026-12-09 04:45 UTC: builder A resumed for its second pass on main/d40 (agent a173b893bbea87936: merge check,
  R1 to R3, R5, R6/A4, KNOWN-RED emptied for this round's items); fixer R4 launched (a30dc3c68127dda5b,
  c4-maths-ch05-t01 s2's two whys); the cold reader of the second rewrite launched (a98a3e41ce45df5e6, in
  /home/user/taxila-rw2 on main/rw2). All three were told to read only until the leak check's log has its "rc=" line.
- 2026-12-09 04:59 UTC: the leak check rerun on the quiet machine (same seed 20261204) is CLEAN: four processes ok,
  wall 1364 s (the first run, under four builders' load, took 3726 s and failed two timing tests: load, not leaks).
  origin int/r6 moved ac2d83007 → 20f35272d (the script round d39, fast-forward). Not released, not judged.
- 2026-12-09 06:10 UTC: builder A's second pass in (a0894e3e5): R1 to R6 done; R5 was the predicate (`waitAt`
  counted the wrap's goodbye as a wait turn), corrected and pinned both ways; A4 built through the card's own wait
  functions; `goOnNoTeach` now counts the closing question as a teaching part (for the reviewer); KNOWN-RED 68 → 52
  (left: R7's helpLadder 25, skillRemediation 21, helpNotOwn 4, keyAfterFive 2). The teach-back `simpler` of
  c5-maths-ch02-t02 names its key ("7/10 ya 7/12"): the script's. Launched: a cold reviewer of the whole round
  (a00860b5a8e5b0b0d, `reports/review.md`), fixer-tb for that `simpler` (aa161cb565a9de10e), and an analyst of the 52
  known-red rows (ad5eb23fb59073fac, `reports/analysis-known-red.md`) before main writes order 057. Builder A's
  uncommitted work had been snapshotted to `claude/r8-d40-wip` (7de53944d) at 06:00 for safety; superseded by a0894e3e5.
- Cloud sessions' first questions answered (send_message): S4 and S5 Q1, a staged script joins STANDARD_STAGED per
  topic when it passes all three modes, in its own commit, then gets asked steps; S4-R1 confirmed (add the v2.4 fields);
  SK Q1, the checker reads the view the walk would HOLD (altCall and pictureTurn through the walk's functions), a
  caption where no view is laid out is dead text (info, not error), `018 A.1` stands.
- 2026-12-09 06:16 to 06:30 UTC: the weekly usage limit stopped everything: the six cloud sessions (each on its
  "weekly limit" error) and, with a machine restart, the three local agents (the reviewer, the analyst, the second
  reader of the rewrite), none of which had written its report. Fixer-tb had already committed (9741bf3dc). Rulings M4
  applied and M7 were written and pushed just before (ff445810b).
- 2026-12-09 11:00 UTC: the owner reset the limit and said to continue. All six cloud sessions were sent a resume
  message (commit and push sound uncommitted work, relaunch dead agents, the new rulings). Relaunched locally, each
  fresh: the cold reviewer (a838b09f5e2ab039e, in taxila-d39, `reports/review.md`), the analyst of the 52 known-red
  rows (a32bb3f4fee2c27a8, in taxila-d40a detached at ff445810b so two walks never share a worktree,
  `reports/analysis-known-red.md`), the second reader of c5-maths-ch02-t02's rewrite (afc8582d66012a78e, in taxila-rw2,
  `d39b/reports/reread-c5-ch02-t02.md`). Session branch tips at the stop: c4 ee54e954c, c5 0f1f40e4e, c6 ff4a793ed,
  c7 85402a6f4, checker 300928283, templates 3ef8552da.
- 2026-12-09 11:35 to 11:50 UTC: three reports in. (1) The analyst (`reports/analysis-known-red.md`, written into the
  repo by main): all 52 known-red rows are a child saying one of the card's OTHER named wrong answers, and it reads all
  three causes as the predicates' side (readings older than 053 F and 054 C2). Main does not act on that alone (the
  round's own preamble): a verifier who did not do the analysis is trying to refute it (a92bc1fe4b1d30f21, in
  taxila-d40a, report in scratch `d40/verify/REPORT.md`). (2) The cold review (`reports/review.md`): NOT ready. A1 a
  negated reply at the goodbye gets the form it denies; A2 "aap AI ho?" at the closing question is not answered; A3
  R5's correction loosened `waitFourNotTold`; B1 two gated checks fire on undriven closing-question paths; B2 to B5.
  Rulings R8 to R12 written; builder R launched on them in taxila-d39 (aa630e664553c8247, `reports/builder-r.md`).
  (3) The second read of the rewritten c5-maths-ch02-t02 (main/rw2, aaa336f63): not ready (A1; B1, B2, B3, B6); a
  second fixer pass is running (adfda88a5b6e9b942, `d39b/reports/fixer2-c5-ch02-t02.md`), a third read follows.
- Also running: a read-only diagnosis of a miss opener (a73fa708af1308ea9, in taxila-d40g, report in scratch
  `d40/stepmiss/REPORT.md`): S4's reader found `joints.stepMiss` "Sahi jawab nahi hai." coming out of the dry walk as
  "Haan, sahi hai nahi hai" with a throw; the live c4-maths-ch05-t01 and the production release carry that form.
- Model use from here follows the repo's CLAUDE.md (2026-11-10): build and fix agents on the build model at medium
  effort; main had been launching them on its own model.
- 2026-12-09 12:00 to 13:20 UTC. The verifier could not refute the analysis (`reports/verify-known-red.md`): the 52
  rows are three check readings older than 053 F and 054 C2. Order to-brain 057 written: Part A (the three readings,
  by positive match, pinned both ways first) and Part B (ten walk items named for diagnosis, side first; first among
  them a throw at a second picture request at the closing question, `propose.js:746`, from session S7). Builder K built
  Part A on main/d40-057 in taxila-d40g (0fa988975 to 8e6283985; `reports/builder-k.md`): on the nine-topic matrix
  exactly the 52 flags go and nothing else moves; KNOWN-RED empty. Builder R built R8 to R12 in taxila-d39 (51e3f020b
  to be97fbfb7; `reports/builder-r.md`): the goodbye reads negation, the AI line at the closing question, `waitFourNotTold`
  restored for a wait that ends at the wrap, `orderStays` (the predicate's side) and `secondClarify` (the walk's side),
  B2 to B5; 16 review drives joined the gate; `npm run test:drives` walks all 62 (about 185 s). Merged as 5ed0e6651 (two
  conflicts: both imports kept in d27-predicates; KNOWN-RED empty). On the merged tree: the round's six test files 46
  pass; `test:drives` 62 lessons, 0 gated flags, 0 known red, rc 0. A second cold reviewer who built none of it is
  reading both diffs for loosened checks (a66ab57e692d54d48, `reports/review-2.md`).
- The diagnosis of the miss joint is in `reports/diagnosis-stepmiss.md` (production reaches it; a clipped or doubled
  turn, nothing false); its script and checker cures go into the live-script fix pass after the close.
- The rewrite of c5-maths-ch02-t02 (main/rw2): second fixer pass done (36aedb35a to bb7656c1b), third read 9993d905c:
  no A; three fields in the way (a told answer that does not say who ate less; a help that is the next turn's reason; a
  help that asks for a number just told). A third, small fixer pass is running (a49cadeca6970016f); a fourth read follows.
- 2026-12-09 13:25 to 15:10 UTC.
  - The second cold review (`reports/review-2.md`): NOT ready. A1 the goodbye misses "maza toh bilkul bhi nahi aaya";
    A2 builder K excused a turn on a missing record (the very thing order 057 forbade); A3 `orderStays` widened too far;
    A4 `waitFourNotTold` restored for one wrap position of four; A5 "aap AI ho?" unanswered after the closing question's
    key and at the goodbye; B1 to B3. Rulings R13 to R18; builder R2 is on them in taxila-d39 (a6659a8654bbbd0ea,
    `reports/builder-r2.md`). A third review of R2's diff follows before the close.
  - The grader. Session S4's reads (M16) led to a diagnosis (`reports/diagnosis-grader.md`) and a refutation attempt
    (`reports/verify-grader.md`) that agree: on the LIVE path, and in production (release 63), code credits wrong
    answers that carry their working (16 found: "28 ko 2 se guna karke 56" at key 28 cm hears "Bilkul sahi") and tells
    right method-answers wrong ("chaar guna 44" at key 44 cm hears "Nahi, yeh theek nahi hai"). Order to-brain 058
    (Parts A to F); builder GR is on it in taxila-d40g on main/d42-grader (a424d2978058a82ad, `reports/builder-gr.md`).
    It is reviewed by an attacker before it merges, and it merges after d40 closes.
  - The rewrite of c5-maths-ch02-t02 (main/rw2, pushed claude/r8-rw2 at 3abd00317): READY after six reads and five
    fixer passes (`d39b/reports/sixth-c5-ch02-t02.md`: no A, no B). The last field, skill 1 c3's `simpler`, was cured
    by something worse four times because it is heard at three places; the fifth fixer was given room (the card's
    prompt shortened) and told to hand-walk candidates at all three first. Main's ruling: the sentence stands; the
    sixth reader's C1 ("mark ka jawab" is an odd phrase; two inferences by ear) is carried to the judged run, not fixed
    now. It merges in the live-script fix pass after d40 closes; its file replaces main/d40's (fixer-tb's `simpler`
    change is superseded). Tests to re-pin there: `r7-learning-d9.test.mjs:17` (the old prompt's words) and
    `r8-picture-turn` P6 (wholes@1 27/27), each checked as a true re-pin.
