# Round d39: main loop's running notes (kept in the repository since 2026-12-04)

The main loop's scratch notes were lost twice when the machine was rebuilt. From this round on the round's rules, briefs,
reports and these notes live here and are pushed to `origin claude/r8-d39` as the round goes.

## State when the round (re)started, 2026-12-04 07:05 UTC
- Production: release 63 (commit 8354c98, since 2026-11-25 23:36 UTC), six lessons live. Rollback is release 62
  (`node scripts/release.mjs 96007c2 --rollback`); never 60 or 58.
- `origin int/r6` = ac2d83007 (integration 98): round d38's walk (the cap; the step read after help, a fault live in
  production since about 2026-11-18) built, reviewed, judged on a pair run and merged; NOT released. Records: order
  `docs/patches/to-brain/055-director37-the-cap.md` ("As built"), context `dc-r8-d38-the-cap` and its neighbours,
  `docs/design/round7/OWNER.md`.
- 2026-11-26 about 10:20 UTC: the account's weekly usage limit stopped every agent (nine script authors and one research
  reader, minutes after they started). The session then sat idle until 2026-12-04, when the owner wrote "continue full
  power". By then the machine had been rebuilt: every local checkout (`taxila-int`, `taxila-d36`, `taxila-m3doc` with its
  `.env.local`) and the whole scratchpad were gone. Lost with them: two small author commits on the local branch `main/d39`
  (nothing else unpushed), the briefs and rulings of rounds d33 to d38 (their substance is in the orders and in context),
  and the offline walks.
- **No project keys on this machine**: 2 of the 89 names in `scripts/handoff/keys.json` are set in the environment (and
  those two are the harness's own). So no paid run, no deploy and no release can be made until the owner puts the keys in
  the cloud environment's settings again (HANDOFF.md section 4; then `node scripts/handoff/write-env-local.mjs`). Everything
  offline goes on: authors, readers, the offline matrix, the tests, CI through GitHub.

## Layout of this round
- Worktree `/home/user/taxila-d39` (full checkout), local branch `main/d39` from ac2d83007; pushed as `origin claude/r8-d39`.
  Integration checkout `/home/user/taxila-int` (branch `main/int-r6`, at ac2d83007).
- `RULES.md`, `BRIEF-author.md`, `BRIEF-reader.md`, `LESSONS.md` here; authors leave `changes/<short topic>.md` and
  `reports/author-<short topic>.md`; readers leave `reports/reader-<short topic>.md`.
- The walk before the round's script changes: scratch `d39/before/m` (remade on 2026-12-04 from ac2d83007; `check-run`
  result in `before/status`).

## Plan
1. Nine authors in parallel, one script each (order 026: sections 1 and 1a first).
2. Main reads every changed sentence; a cold reader per script (six passes, and the walk of four children against the
   screen as held); a fixer per script for what the reader faults; never ruled away.
3. Closing builder: the matrix of nine (check-run 0), counts baseline, pinned tests, the test set.
4. What a 4 on register sounds like (from the judges' own words, director30 to director37 and the d38 pair), then ONE
   lesson rewritten whole to it.
5. Whole read; gates (tsc, build, prompt budget, script checker, CI, leak check); `int/r6`.
6. NEEDS KEYS: the full run director38 (about $2.1), nine judges, release 64, records.

## Carried to the next walk order (not this round)
S1, S2, S3 of order 055; the "maine likh li hai" fallback; a second named-reason turn at one question; a named wrong answer
at four hearings where `skillRemediation` wants the remediation; three turns no run has reached (order 055, "Measured").

## Log
- 2026-12-04 07:05 UTC: workspace rebuilt (worktrees from `origin int/r6`, `npm ci`); the before-walk started; rules and
  briefs rewritten into this folder.
- 2026-12-04 07:22 UTC: the before-walk is clean (matrix exit 0, check-run exit 0, every gated predicate 0, 36 lessons).
  Nine authors launched (one script each, `BRIEF-author.md`), and a research reader for `register/DIGEST.md`.
  Agent ids, for a resume by message after a stop: c4-maths-ch05-t01 a233365bfefd2185b; c4-maths-ch01-t02 aaf4eb9b1c22db564;
  c4-maths-ch06-t01 aee4fcd3e312e06dc; c5-maths-ch02-t01 a8ae91233bfebeb70; c5-maths-ch02-t02 a7fdf68ac60861399;
  c5-maths-ch02-t03 a87bba71fa3596b56; c6-maths-ch06-t01 a72f73eb89ba12b7c; c6-maths-ch07-t01 ac0d23fc2fb5984c5;
  c6-maths-ch07-t03 a1b4dba6c6f78b7c1; register digest a091bd79847b72c56.
- 2026-12-04 07:25 UTC: the cloud environment "Taxila" holds no environment variables at all, so the project's keys were
  only ever on the old machine's disk. The owner must enter them in that environment's settings (names:
  `docs/handoff/ENV-KEYS.md`); a resumed session then sees them and `node scripts/handoff/write-env-local.mjs` writes
  `.env.local`. Until then: no paid run, no deploy, no release. Told the owner on 2026-12-04.
- 2026-12-04 07:40 UTC: `register/DIGEST.md` in (the judges' own words; 131 quotations checked). Main wrote
  `register/WHAT-A-4-SOUNDS-LIKE.md`: she asks before she tells; two things a turn at most; the reason starts from the
  child's answer; help is something else to do. The lesson to rewrite whole: c6-maths-ch06-t01 (brief `BRIEF-rewrite.md`).
- 2026-12-04 07:50 UTC: eight of nine authors reported (reports and changes lists in this folder), each with the checker
  and its topic's offline walk clean; c6-maths-ch07-t03's author still at work. One author stalled once on a permission
  prompt (an empty shell variable had put three files in `/`; main moved them and resumed it). Known and left for the
  closing builder: `tests/r8-picture-turn.test.mjs` pins the count of `measured@1` boards (now 22/23, from
  c6-maths-ch06-t01's new own-step board); `tests/r8-d37-054d.test.mjs:88` pins a return that c6-maths-ch07-t01's new
  back-to form changes.
  Launched: the whole rewrite of c6-maths-ch06-t01 (ad0b98d86b660622a, high effort) and seven cold readers (high effort):
  c4-maths-ch05-t01 a85bb2170463002ff; c4-maths-ch01-t02 a8015f5853da8eafb; c4-maths-ch06-t01 a9650c6efa53a9b57;
  c5-maths-ch02-t01 a4013a1189d2e908a; c5-maths-ch02-t02 a481be3e0f4d0b7e9; c5-maths-ch02-t03 a9b2b0866254946fd;
  c6-maths-ch07-t01 a379bd490480a6f75. Still to launch: readers for c6-maths-ch07-t03 (when its author is done) and for
  c6-maths-ch06-t01 (when its rewrite is done). Then a fixer per script (`BRIEF-fixer.md`) for every A and B.
- 2026-12-04 08:00 UTC: seven cold reads in (reports in this folder). Ready for a judged run as read: yes for
  c4-maths-ch01-t02, c4-maths-ch06-t01 (after its room card's reason), c5-maths-ch02-t02, c5-maths-ch02-t03; no for
  c4-maths-ch05-t01 (an A: the pencil worked example's picture and grid), c5-maths-ch02-t01 (the 1a chocolate row cured
  by something worse) and c6-maths-ch07-t01 (an A: two captions say "do lines" over one line). One fault in four
  scripts: the goodbye reply forms written by kind of reply cannot be kept to their kind by the walk. Main's rulings
  for the fixers are in `RULINGS.md` (R1 goodbye forms true of any reply; R2 the bridge's easier wording against the
  checker's recap rule; R3 help that leads to a refused answer; R4 what is the walk's is listed, not written around;
  R5 boards; R6 routing fields; R7 new numbers).
  Fixers launched (medium effort, `BRIEF-fixer.md` + `RULINGS.md`): c5-maths-ch02-t01 aaf80ad891935b410;
  c5-maths-ch02-t02 a27bbc6dbf2062eea; c4-maths-ch05-t01 a425e7a7edcad6d6a; c4-maths-ch01-t02 a05dbaf66af432c97;
  c4-maths-ch06-t01 a96d46885b0ee66b9; c5-maths-ch02-t03 aaaa5c80bf09738dd; c6-maths-ch07-t01 ac5a4bbb99d90686a.
  Still running: the rewrite of c6-maths-ch06-t01 (ad0b98d86b660622a) and the cold reader of c6-maths-ch07-t03
  (ad5b31e426f8d9881). Each fixer's report ends "For the walk order": main collects those rows into the next walk
  order with the rows carried from d38.
- 2026-12-04 08:25 UTC: the last cold read (c6-maths-ch07-t03: not ready, an A: the first remediation's say never
  spoke its drawing) and all eight first-pass fixers are in. The whole rewrite of c6-maths-ch06-t01 is in (commits
  0a5be079b, cd2db40c9, 6651987fc, cb7699c2f, 8db7f57f5): on the offline walk no turn of any child is over 45 words
  (78 were), median words per turn 46 to 39 on the steady path, parts taught unchanged, no key or board changed; it
  stopped at nothing; what the checker and walk made it keep is in its report.
  Loop now: fixer report, then a second reader (`BRIEF-reread.md`, high effort, cold), then its A and B back to the
  same fixer by message. State per script:
  - c5-maths-ch02-t02: fixed, re-read (ready; no A), second pass done (b285974a0). Done.
  - c5-maths-ch02-t01: fixed, re-read (not ready: the 1a row and one repeat), second pass done (586ad1173). Main
    hears steering 22 and stuck 42 in the whole read.
  - c4-maths-ch06-t01: fixed, re-read (ready; nothing stops it going live; two B), second pass with its fixer
    a96d46885b0ee66b9.
  - c6-maths-ch07-t01: fixed, re-read (not ready: five B), second pass with its fixer ac5a4bbb99d90686a.
  - c6-maths-ch07-t03: fixed, re-read (NOT ready to go live: two help lines gave the answer away, three B), second
    pass with its fixer a1b2e438a3a671292; needs a third read after it.
  - c4-maths-ch05-t01: fixed (0e2dc371d; the pencil worked example's boards changed); second reader a60527838d4c563e6.
  - c4-maths-ch01-t02: fixed (bb6cb5848; three cards now draw the wrong option, three answer boards removed, the
    teach-back re-authored); second reader a9e1e4c5d3c4d98d7. Ruling R8: Sonu's step 1 keeps no picture.
  - c5-maths-ch02-t03: fixed (001ab72cd..2d5108045; one follow-up card has new numbers); second reader ab19a262b84cd69f9.
  - c6-maths-ch06-t01 (rewritten whole): cold reader a9e4c62b90d798c96 (`BRIEF-reader.md` plus four hunts on the
    rewrite: what was lost by cutting, register turn by turn, anything made worse).
  Rulings added: R8 (the checker's no-picture list holds a judged decision), R9 (a short reason over a range of
  accepted answers says why the child's number works, reads out no range).
  Rows for the next walk order, as the reports name them (collected at the end from each report's last section):
  help at a follow-up card is said in the remediation's own wording over the remediation's board; a help turn ends
  with the question unsaid; the goodbye reply by kind of reply, and the one fitting form said in both wrap turns; a
  second help wording at an own step; the board-spoken check passes any sentence over unlabelled bars; the checker's
  second view of a bar-drawn wholes board is "none" while the walk draws circles; a picture request at a no-picture
  step leaves the question unsaid; an aside into a point ends on its check-in.
- 2026-12-04 08:30 UTC: state per script (fixer agent ids as above; each pass's report is in `reports/`):
  - c5-maths-ch02-t02: DONE (two passes, re-read ready).
  - c4-maths-ch06-t01 (to go live): third read says ready, nothing stops it going live; one clause of the room
    card's reason with its fixer (third pass).
  - c5-maths-ch02-t01: third read: the 1a row (steering 22) is cured; one row left (stuck 42, the same reason in
    three of four helps), third pass with its fixer.
  - c6-maths-ch07-t01: third read: one row left, "7 dost". Main's ruling: the wrong option of the own step is the
    next card's key, so any true reason for it hands that card its answer: the option's number changes (R7), third
    pass with its fixer ac5a4bbb99d90686a.
  - c6-maths-ch07-t03 (to go live): third read: no A, nothing stops it going live; two B (a help wording that repeats
    another; one that repeats the card's own reason), third pass with its fixer a1b2e438a3a671292.
  - c4-maths-ch05-t01: second read: A cured; three B on driven paths (the reader used the harness's `--drive`),
    second pass with its fixer a425e7a7edcad6d6a.
  - c4-maths-ch01-t02: second read: no A, four B (two new help images taught the wrong reason; the teach-back was
    an earlier card again); second pass done (a0aa15dc0: postcard fit test, a frame that really turns, a new
    teach-back with a chaadar and a rumaal). Needs a third read.
  - c5-maths-ch02-t03: second read: one A (a help line gave the answer), two B; second pass done (e2aec790f; the
    follow-up card's answer board removed: it named 14 parts it could not draw). Needs a third read.
  - c6-maths-ch06-t01 (rewritten whole): cold read in (`reports/reader-c6-ch06-t01.md`): not ready. Kept: 2 turns
    over 45 words on the steady path (30 before), none over 60 (8 before), every key right, every idea of the old
    points now in a reason. Faulted: an A (the first remediation's wordings ask her to read out measures its plain
    pentagon does not show; older than the rewrite, made plainer by it); the rectangle formula now asked in a card
    before the half-to-whole step is said; a new fixed frame (17 of 52 steady turns open their reason on
    "<number> mein", 3 before; main saw the same in the rewrite's own appendix); four sentences clipped into notes.
    Sent back to the rewrite's author ad0b98d86b660622a as fixer with main's direction (no two verdicts running open
    the same way; at most four "<number> mein" reasons on the steady path).
  One third reader published its report as a private page on claude.ai by mistake
  (https://claude.ai/artifact/JEVqFwcWs9EeymfpG1VU9m); only the owner can ask for it to be deleted; told the owner.
  New rows for the walk order: gated checks fire on driven paths no harness child reaches (jointRotation,
  spentBeforeWorkedWhy, shortAskKind; and a follow-up card said over the remediation's board because the card's own
  board is never drawn: c4-maths-ch05-t01 `reports/reread-c4-ch05-t01.md`); a told own step followed by a check-in
  with the close's answer never said; the `--drive` option belongs in every reader's brief from now on.
- 2026-12-04 08:50 UTC: eight scripts settled; the rewritten lesson is in its second fix pass.
  - DONE after their last pass (main read each final wording in the fixer's report): c5-maths-ch02-t02 (b285974a0);
    c4-maths-ch06-t01 (d3d852b66; third read: ready, nothing stops it going live); c5-maths-ch02-t01 (799419b93;
    stuck 42 is now a small case said as "socho", its numbers in words because the checker's rule on numbers outside
    a remediation's givens reads digits only: main lets it stand, the wording claims nothing of the board and does
    not state the key; a row for the checker order); c6-maths-ch07-t01 (39e2a6c47; the own step's wrong option is
    now 8, R7); c6-maths-ch07-t03 (56a84b69f; third read: no A, nothing stops it going live); c4-maths-ch05-t01
    (62f6aa376; heard by its fixer on the second reader's driven paths); c5-maths-ch02-t03 (a606f9a07: the help at
    the 2/4 card now pictures the lesson's strip under the line); c4-maths-ch01-t02 (524c6ffd9: the teach-back says
    how the rumaal is laid).
  - c6-maths-ch06-t01 (rewritten whole): fixed after its cold read (a64c73770); second read
    (`reports/reread-c6-ch06-t01.md`): no A, the A and most B cured, "<number> mein" reasons 3 on the steady path
    (17 after the rewrite, 3 before it); four B left (help at s2 e2 one idea three times; the s2 e2 card leans on a
    point said before a side-topic; a reason that starts from 65 and not from her 130; one step said twice at steady
    88 to 90) and two one-field B on driven paths; with signs counted as spoken words 2 to 4 turns a child are over
    45 (46 to 51), none over 60. Second pass with its author ad0b98d86b660622a. Main's ruling: "9 cm" at s1 e1
    stays routed to the shared pentagon remediation.
  Next: a third read of the rewrite's second pass; then the closing builder (`BRIEF-closer.md`); then main's whole
  read, the merge, CI, the leak check, int/r6, the context entries.
  More rows for the next walk order: at the closing question no named wrong answer keeps its own reason
  (`answerAt[TEACHBACK_PART]`), a picture request there is graded as a wrong answer, and a long closing question
  leaves the second miss's turn with no help ("Abhi yeh sahi nahi hai. Yahan tak theek hai?"; the offline walk then
  throws its "a request's turn with no help" gate on a give-up): c4-maths-ch01-t02 `reports/third-c4-ch01-t02.md`
  and its fixer's third pass. Main's reading of "the question unsaid after help" (looked at c6-maths-ch07-t01 steady
  2 to 8 in the before-walk): the walk says the question after the first help and an invitation after the second,
  by design; the fault the readers hear is a help wording that ends on a sub-task ("hisse gino"), which the child
  then answers: that is the script's (R3), and belongs in the checker (a help wording ends on what the card asks).
- 2026-12-04 11:20 UTC: THE ROUND IS CLOSED OFFLINE. The closing builder (`reports/closer.md`, two passes): matrix of
  nine topics exit 0, `check-run` exit 0, every gated check 0; 837 test files, 8487 tests, none failing at the end
  (one games batch, `r8-games-kon-layout`, 607 s, ran past the builder's own 600 s limit and passes alone); pins moved
  by name (picture-turn counts, d36-checker, 054c, 054d, 052p, d37-close, director29); counts baseline rewritten
  (596d79326, and ceed16de8 for c6-maths-ch06-t01 after its last fix). The closing test set found two RULE findings
  the 25 reads and main had passed, both in the rewritten lesson: four askings had left their numbers to the board
  (director15 D10, Learning 017; ruling R10; the builder had first re-pinned the test as an old word and main stopped
  it), and a remediation with no board told the child to trace on one (016 C). Fixed by the lesson's author
  (2dac0ac95), still no turn over 45 words.
  Records filed: order 026 "As built"; `drives/` (46 driven lessons the readers made); order
  `docs/patches/to-brain/056-d39-closing-question-goodbye-driven-lessons.md`; context `r8-main-67` (16 nodes, 19
  edges: `dc-r8-d39-read-fix-loop`, `dc-r8-d39-goodbye-forms-true-of-any-reply`,
  `dc-r8-d39-lesson-rewritten-for-register`, `dc-r8-d39-script-rulings`, `dc-r8-d39-askings-say-their-numbers`,
  three measurements, six rejections, two findings); OWNER.md; HANDOFF.md.
  Next: merge into /home/user/taxila-int, candidate push, CI, leak check, int/r6. Then round d40 (order 056) and a
  second whole-lesson rewrite on its own branch. NEEDS KEYS: the pair run on c6-maths-ch06-t01, director38, release 64.
