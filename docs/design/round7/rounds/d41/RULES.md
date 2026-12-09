# Rules for every session and agent of round d41 (Taxila)

Taxila is an AI Hinglish voice tutor for Indian children in classes 4 to 6 (some class 7 content is staged). A lesson
script (`data/lesson-scripts/<topic>.json`; staged ones in `data/lesson-scripts-staged/`) is a JSON file of everything
the teacher may say for one topic; a server-side walk (`server/director/`, `server/brain/`) says it turn by turn;
`evals/hybrid-side-by-side/*-predicates.mjs` are code predicates that read walked lessons; `scripts/lesson-scripts/check.mjs`
is the script checker. Read `CLAUDE.md` at the repository root first (binding constraints, gates). Then this file.

## Where and how you work
- Your session has its own checkout of the repository (call it CHECKOUT below: the directory the session started in,
  or the clone its first message names). Work on the branch your session's task names, created from the commit it
  names; push it with `git push -u origin HEAD:refs/heads/<branch>` after EVERY finished stage (a container can be
  replaced without warning: what is not pushed is lost). Retry a failed push up to 4 times with a pause.
- The first time: `npm ci` in CHECKOUT (about two minutes). If it fails, read the error and fix the cause; never
  disable TLS checks.
- Inside a session, several agents may work in the same checkout: each edits ONLY its own files (its scripts, its
  reports); commits with explicit paths (`git add <paths> && git commit -m "…"`); never `git add -A`, never
  `git commit -a`, never `git stash`, never `git checkout`/`git restore` a file that is not its own (the two
  regenerated files below excepted). An index lock: wait a few seconds and retry.
- A commit message ends with your model's `Co-Authored-By:` line and the session's `Claude-Session:` line. No model
  names anywhere in a file you commit.
- Scratch: your session's own scratchpad folder; write every path out in full in every command. Never print a whole
  script or lesson JSON: short `python3 -I` or `node -e` snippets.
- No model, network (beyond git and npm) or database calls. Never read `.env*`. Never run anything under `tests/prod`.
  Publish nothing (no Artifact tool, no web tools). Plain, non-interactive commands only.
- The machine has four cores: at most three heavy commands at once across your agents (a walk, a matrix, a test batch,
  a build). Tests: `CI=1 DATABASE_URL= TEST_DATABASE_URL= node --test --test-concurrency=2 <files>`, four files at a time.
- **Safety code is frozen**: change nothing under `server/safety/`, nothing in the path around a safety turn, no check
  that guards them. The offline walk rewrites `server/safety/known-words.js` and
  `docs/design/round7/brain/COMPILE-HOLES.md`: after every walk run
  `git checkout -- server/safety/known-words.js docs/design/round7/brain/COMPILE-HOLES.md`, and never commit them.
- Hashes in reports come from `git log --oneline`, never from memory.

## Checking a script (staged scripts)
- Checker, three modes, each with the staged folder:
  `LESSON_SCRIPTS_DIR=data/lesson-scripts-staged node scripts/lesson-scripts/check.mjs <topic>`, then the same with
  `--standard`, then with `--d36`. All three exit 0. Then `node scripts/lesson-scripts/check.mjs --all` still exits 0.
- The offline walk of a topic by the four children and the gate:
  `bash docs/design/round7/rounds/d41/dry.sh <CHECKOUT> <out folder in your scratch> <topic>[,<topic>…]`
  (`status` ends "check done"; both rc lines 0; every gated predicate 0). Read a walk as heard:
  `<out>/m/<child>-<short topic>.md` (children: steady, stuck, offtopic, steering), with the `.json` beside it for
  `held` (what is on the screen while each sentence is said), `pageParts` and `seams`.
- Driven lessons (paths the four children never take): the harness's `--drive <file.json>` (usage at the top of
  `evals/hybrid-side-by-side.mjs`; examples in `evals/hybrid-side-by-side/drives/`).
- The screen as held is what counts: a sentence is true of what is drawn while it is said, not of the part's `board`
  field.

## What a script must meet (the standard of the six live lessons)
1. The checker in all three modes and the walk gate, as above.
2. `docs/design/round7/rounds/d39/RULINGS.md` R1 to R10, all of them (in short: goodbye forms true of any reply; a
   bridge's easier wording a present fact; help never ends on a sub-task the card refuses; what is the walk's is listed,
   not written around; boards and routing may change where a reader shows it; a remediation never draws or names a
   fraction of a card that routes to it and a step's wrong option is never the next card's key; the no-picture list
   holds; a short reason over a range says why her number works; every asking says the numbers its answer needs).
3. `docs/design/round7/rounds/d39/LESSONS.md` (the faults judges and readers found, kind by kind) and
   `docs/design/round7/learning/LESSON-SCRIPTS-SPEC.md` (the contract).
4. Every card, step and worked example solved BLIND by a separate agent after the last change to it
   (`docs/design/round7/learning/SCRIPT-PIPELINE.md` step 4: `check.mjs <topic> --blind q.json --keys k.json`); a key the
   solver cannot reach is not kept.
5. The read loop of round d39: a cold reader who has not seen the script (`docs/design/round7/rounds/d39/BRIEF-reader.md`),
   a fixer for every A and B (`BRIEF-fixer.md`), a second reader on the fixer's diff (`BRIEF-reread.md`), the fixer again,
   and a third reader where the second found an A or more than three B. Done when a reader says "Ready for a judged run:
   yes". Those briefs name main's old worktree (`/home/user/taxila-d39`) and scratch paths: read them as CHECKOUT and your
   own scratch, and their RULES.md as this file.
6. Lines that already meet the standard are not restyled. Lines you must rewrite follow
   `docs/design/round7/rounds/d39/register/WHAT-A-4-SOUNDS-LIKE.md` where it costs nothing (one or two things a turn; she
   asks before she tells; the reason starts from the child's answer, never as one frame; help is something else to do;
   one name for one thing), and the five rejections of round d39 in `context/rejected.md` (`rj-r8-fix-cured-by-something-worse`,
   `rj-r8-reason-from-her-answer-as-one-frame`, `rj-r8-cutting-moves-the-idea-into-the-question`,
   `rj-r8-numbers-left-on-the-board-only`, `rj-r8-goodbye-forms-by-kind-in-a-script`).

## Questions for main
A clash between a rule and a check, a test that holds a judged rule, a reader's finding you think is wrong: never
weaken a check or a test, never argue a finding away. Write the question in your session's
`docs/design/round7/rounds/d41/<session>/QUESTIONS.md` (what, where, the rows, what you would do), push, and send it to
the main session (`session_0135KCpT8GA8E1uzNPiw2Hw3`) with `send_message`. Carry on with other work meanwhile.

## What you leave
Everything in `docs/design/round7/rounds/d41/<session>/` (S4, S5, S6, S7, SK or ST): `NOTES.md` (your running log, with
agent names, so a restarted session can resume), every agent's report, and `REPORT.md` at the end (per topic: checker
before and after, walk gate, the reads and their verdicts, keys blind-solved, what is left and why, the rows for the
next walk order; the tests that pin old words or counts of your scripts, named, never edited). Then tell main with
`send_message` that the branch is ready.
