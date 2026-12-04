# Round d40, builder G: driven lessons in the gate (order 056 G1 to G3)

## As built
- **G1.** `--matrix --dry` walks each topic's drive files (`evals/hybrid-side-by-side/drives/<topicId>/*.json`, the `--drive` format) after EVERY child's walk of the run (so nothing a walk leaves in the process can move a child's walk), staged topics under `--staged` as before. Not with `--scenario`, `--learners`, a paid run or the new `--no-drives`. Rule and reader: `evals/hybrid-side-by-side/drives.mjs` (`drivesFor`, `drivenName`); the walk is the harness's own `driver()`, which now also records where its lines began (`reachedRow`, `reachedItem`, `reachedStep`, `said`/`of`). A driven lesson that throws (a dry-harness gate) is written with its rows and `threw`, and check-run reads it as the gated failure `walkThrew`; a child's throw still stops the run.
- **Naming.** A driven lesson is `drive--<topicId>--<file>--<name>.json` and carries `driven: {file, name, from, …}`. A child's walk is `<persona>-…` with no `driven`. check-run fails the run on a file whose name and record disagree (`BAD NAME`), so neither can be read as the other. File and lesson names are checked (no `--`), and two lessons of one name in one file are refused. The key is `<file>/<name>`, because c5-ch02-t03 has `e3four` in two files.
- **check-run.** The children's counts line stays the first line. Then `== driven lessons (N walked)`, with its own counts line and its flags. A flag listed in `drives/KNOWN-RED.json` (topic, lesson, predicate, the row's first words, item) prints as `(known red: …)` and does not fail the run. An entry whose lesson was walked and that names no flag prints `STALE` and fails the run. An entry for a lesson this run did not walk is not judged (one-topic runs). The code is `checkRunReport`; `checkRun(dir)` keeps its old shape and adds `driven`, `topicId` and `drivenKey`.
- **Moved.** The 46 lessons, `git mv` into 5 topic folders with their file names kept. The d39 folder keeps a one-line README.
- **G3.** `countsOf` skips driven lessons. Proof on the nine-topic run: counts with drives = counts without = the round's before-walk (0 diffs), and all 36 children's rows are identical apart from timing fields.
- **Tests.** `tests/r8-d40-056g.test.mjs` (5 tests): a tiny run with one drive (walked, named, checked); a gated flag fails, its entry passes, a stale entry fails, the CLI exits 1 and 0; a throw fails and a bad name fails; counts are equal; the repo holds the 46 lessons.

## Pins moved
`tests/r7-dry-matrix.test.mjs:27`, `tests/r8-d37-054h.test.mjs:258` and `tests/r8-main-034.test.mjs:22` now pass `--no-drives`. These pin the four children's walks (file count 4 or 24, counts, rows), and that is still what they pin.

## Drives that no longer reach their name
None was clearly stale. Every row the d39 reports cite reads today as cited (e.g. tbPic 56, s2-rem-sayalt 44, chimta3 30, e3hpic 24, s3c2-750 50). Three are not tied to a question by name: `tb-all` (skip 999: answers every key to the end), `probe18`/`probe20` (locators). **Least sure:** `chimta` ("gate ka" at s2 e3 is now read as the s2 mix-up and goes to remediation[0], so it never hears the e3 simpler; chimta3 and chimta4 do hear it).

## Red today (68 flags, all on KNOWN-RED)
- **056 C1** (5): jointRotation at pw-own-give 40 (and spentBeforeWorkedWhy), s3-own-told 60, pw-step-wrong 44 and s3-step-told 58 (the last two are new rows of the same shape).
- **056 D1**: s2-rem-sayalt 44 boardChange.
- **056 A2**: tbBahar 58 capBeforeOwnReason.
- **056, no lettered item**: pw-own-3 38 shortAskKind (main to place).
- **New findings, not in order 056 (for main):**
  - A bare "haan" at the closing question, where the driver's tail gives it: cardWholeAfterTryOrYes and waitSecondNotReask. These are tb-all 56/58, s3c2-750 and s3c2-pn 60/62, c3seven 68 and c3nine 70. Nearest items are A1 and A3.
  - skillRemediation at the first named miss (e3four 24 in both files, e2-29 22, s3e2-30 40, s3c2-750 50): the card's mix-up has no remediation in its skill. This may be the script's.
  - keyAfterFive: e3four 32 in both files.
  - The rest are rows order 056 carries under "Not in this round": helpLadder and helpNotOwn on a repeated named answer (29), and skillRemediation after the first hearing (16).
- **Gap**: tbPic 56, the case A1 names ("drawing karke samjhao" graded), fires NO gated predicate. A1's cure is not guarded by the gate.

No harness fault was found. No drive threw: tbKhaali's T5 throw from d39 no longer happens.

## Time (nine topics, `dry.sh`, machine shared with other builders, load 7 to 12)
- Without drives: 213 s and 227 s (two runs). With drives: 375 s and 290 s. The drives add about 1 to 2.5 min, well under the order's ten-minute bound. check-run alone is about 2 min on 82 lessons.
- `status`: with drives, `matrix rc=0`, `check rc=0`, `check done`; the 68 flags print as known red, none stale, every children's gated predicate 0

The 055gate test timed out once at 170 s when four files ran together under load 12. Alone it passes (164 s).

## Commits
- `bd7e4158a` G1 to G3: the harness, check-run, counts, KNOWN-RED, the moved lessons, the tests
- `6e58a2edb` this report (the commit list was added later)
