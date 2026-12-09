# Round d40, builder G: driven lessons in the gate (order 056 G1 to G3)

## As built
- **G1.** `--matrix --dry` now walks each topic's drive files (`evals/hybrid-side-by-side/drives/<topicId>/*.json`). They run after every child's walk in the run, so a child's walk cannot depend on them. Drives are skipped with `--scenario`, `--learners`, a paid run, or the new `--no-drives`. The code is in `evals/hybrid-side-by-side/drives.mjs`. `driver()` now records where its lines began and how many it said. A driven lesson that throws is written with its rows and read as the gated failure `walkThrew`.
- **Naming.** A driven lesson is written as `drive--<topicId>--<file>--<name>.json` with a `driven` record. A child's walk is named `<persona>-…` and has no `driven` record. If a file's name and its record disagree, check-run fails (`BAD NAME`). Lessons are keyed `<file>/<name>`, because `e3four` appears in two files.
- **check-run** (`checkRunReport`). The children's section comes first and is unchanged. Then comes `== driven lessons`, with its own counts. Flags listed in `drives/KNOWN-RED.json` print as `(known red: item)`. Any entry that no longer fires on a walked lesson prints `STALE` and fails the run. Entries for lessons this run did not walk are not judged.
- **Moved.** The 46 lessons are moved with `git mv` into five topic folders, file names kept. The d39 folder keeps a one-line README.
- **G3.** `countsOf` skips driven lessons. On the nine-topic run, counts with drives, without drives and the round's before-walk are identical. All 36 children's rows are identical too, except for timing fields.
- **Tests.** `tests/r8-d40-056g.test.mjs` (5 tests) covers:
  - a one-drive run that is walked, named and checked;
  - a gated flag failing, its KNOWN-RED entry passing, and a stale entry failing;
  - a throw failing, and a bad name failing;
  - counts being identical with and without drives.

## Pins moved
Three tests pin the four children's walks (file counts, counts, rows) and now pass `--no-drives`; they still pin exactly that:
- `tests/r7-dry-matrix.test.mjs:27`
- `tests/r8-d37-054h.test.mjs:258`
- `tests/r8-main-034.test.mjs:22`

## Drives against their names
No drive was clearly stale. Every row the d39 reports cite reads today as cited, for example tbPic 56, s2-rem-sayalt 44, chimta3 30 and s3c2-750 50. `tb-all` and `probe18`/`probe20` don't target a named question.

**Least sure: `chimta`.** "gate ka" is now read as the s2 mix-up, so the drive never reaches the e3 simpler it seems named for.

## Red today: 68 flags, all on KNOWN-RED
- **056 C1:** jointRotation at pw-own-give 40 (with spentBeforeWorkedWhy) and s3-own-told 60. New rows of the same shape: pw-step-wrong 44 and s3-step-told 58.
- **056 D1:** s2-rem-sayalt 44, boardChange.
- **056 A2:** tbBahar 58, capBeforeOwnReason.
- **056, no lettered item:** pw-own-3 38, shortAskKind.
- **New, not in order 056 (for main):**
  - A bare "haan" at the closing question trips cardWholeAfterTryOrYes and waitSecondNotReask: tb-all, s3c2-750/pn, c3seven, c3nine. The nearest items are A1 and A3.
  - skillRemediation at the first named miss (e3four ×2, e2-29, s3e2-30, s3c2-750): the skill has no remediation for its card's mix-up. Possibly the script's.
  - keyAfterFive: e3four 32, in both files.
- **Carried by 056 under "Not in this round":**
  - helpLadder and helpNotOwn on a repeated named answer (29 flags);
  - later skillRemediation hearings (16 flags).
- **Gap:** at tbPic 56, the child's "drawing karke samjhao" is graded, which is A1's case, yet no gated predicate fires. The gate does not guard A1's cure.

I found no harness fault, and no drive threw.

## Time
Nine topics via `dry.sh`, on a machine shared with other builders (load 7 to 12):

| run | first | second |
|---|---|---|
| without drives | 227 s | 213 s |
| with drives | 290 s | 375 s |

Drives add about 1 to 2.5 minutes. check-run takes about 2 minutes on 82 lessons.

Final run with drives: `matrix rc=0`, `check rc=0`, `check done`; 68 flags known red, none stale. The children's gated predicates are all 0.

055gate timed out once at 170 s, running alongside three other files at load 12. Alone it passes in 164 s.

## Commits
- `bd7e4158a`: G1 to G3
- `6e58a2edb`, `7336d18b7`, plus this trim: the report
