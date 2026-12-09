# S4: what every agent of this session is told besides its brief (round d41)

Every agent's task line names: its brief, the script, the short topic, "staged". These hold for all of them.

- CHECKOUT is `/home/user/Taxila`, branch `r8-d41-c4` (already checked out; never switch branches). Push with
  `git push -u origin HEAD:refs/heads/claude/r8-d41-c4` after your commit (retry up to 4 times with a pause; another
  agent may be pushing).
- Read `CLAUDE.md`, then `docs/design/round7/rounds/d41/RULES.md` (binds you), then your brief. The d39 briefs name
  `/home/user/taxila-d39`, a d39 scratch and d39 report paths: read the worktree as CHECKOUT, the scratch as yours below,
  `docs/design/round7/rounds/d39/RULES.md` as the d41 RULES.md, and every report path
  `docs/design/round7/rounds/d39/reports/<x>` or `changes/<x>` as `docs/design/round7/rounds/d41/S4/reports/<x>` or
  `docs/design/round7/rounds/d41/S4/changes/<x>`. RULINGS R1 to R10 and LESSONS stay the d39 ones; this session's own
  rulings are in `docs/design/round7/rounds/d41/S4/RULINGS.md` (read it if it exists).
- Scratch root `/tmp/claude-0/s/270297527662/scratchpad/d41/`; your folder there is named in your task line. Write every
  path out in full in every command.
- The before-walk of each topic (the script as it was at 186ddcdd, before this round) is
  `/tmp/claude-0/s/270297527662/scratchpad/d41/before-<short>/` (made by the topic's author; `m/<child>-<short>.md`).
- Other agents work in the same checkout at the same time on other topics: edit only your own files, commit with
  explicit paths, never `git add -A`, `git commit -a`, `git stash`, or `git checkout`/`git restore` of a file not yours
  (the two regenerated files of RULES excepted). At most one heavy command (a walk, a test batch) of yours at a time.
- Commit messages begin `d41 S4 <role> <short>:` and end with the two trailer lines your task line gives. No model
  names in any file.
- Questions for main: do not send messages to any session. Put each question in your report under a heading
  "Questions for main" (what, where, the rows, what you would do) and go on; the session sends them.
- No blind solve by authors or fixers: the session runs the blind solver after the last change to a topic's cards. Do
  not add `check.mjs --blind` output to the repository.

## What this session's reads found (2026-12-09): authors, hold your script to these from the start
- The live standard includes the v2.4 fields (teachback, wrap and what they switch on): RULINGS S4-R1 / M2.
- THE BAR IS SEVEN MODES (main's M9): plain, `--standard`, `--d36`, `--d32`, `--d33`, `--d34`, `--d35`, each run with `--standard`
  added. The four new ones hold Learning 020-023: hindi forms share at most half their content words with the card; every
  card has a pictureBoard or a second view; a "?" board gets the result/answer board that fills it; no number stated over a
  board that does not draw it; turn-length limits.
- Worked examples get ASKED first steps (main's M1). A topic outside `STANDARD_STAGED` fails plain mode with asked
  steps; check it with `--standard` and with `--d36 --standard` (both treat it as a member), commit, and say so in your
  report: the session then joins it to `STANDARD_STAGED` (no agent edits `check.mjs`).
- An asked step: its key is never said earlier in its turn (not in the verdict, the told reason or the problem) and never
  drawn on the board held while it is asked; the worked problem states the task without asking it, so the step is the
  turn's only question; the step's help (`simpler`, `reask`, `problemAlt`) leads to what the step asks, never to a count
  or date the step refuses (R3); a `simpler` ends on what to do, not on the question the reask repeats.
- Worked numbers share no run and no step with any card of the same skill (they half-answer it otherwise; R7).
- `joints.stepMiss` (and every miss form): never opens on a right-verdict word ("Sahi jawab…"): the dry walk makes it
  "Haan, sahi hai nahi hai" and throws.
- Place-value and read-aloud cards: spec rule 9 / main's M7 (the number on the board held at that asking, the prompt
  points at it, no caption or prompt reads it out; every other given spoken). Kit numbers only for unspoken numbers.
- A changed number is changed everywhere it appears: board columns, captions, answer boards, whys.
- A picture asked again after a keyed card's picture (M4 kind a) and a picture at a point's check-in (kind b) are the
  walk's rows: do not bend the script for them; list them.
- A compare answer board does not `mark.add` its key (S4-R5).
- The checker now carries round d41's seven rules (SK) and five new templates (ST: `equal-groups@1` heap, `wholes@1`
  shadeAt, `shape@1` oval, `number-line-scale@1` spans, `lines@1` cross straight; spec in LESSON-SCRIPTS-SPEC.md).
- Every option card (two or more named choices, yes/no included) names each other option as a wrong answer with a
  reason that hears the pick: a wrong pick hears a verdict, never a bare reask or a false "pichhle sawaal par wapas".
- Pictures: S4-R6 (another example; main's two conditions), S4-R7 (own numbers, keyless), S4-R8 (which keys a picture
  must never draw; a lean to a wrong answer is a fault; yes/no cards with no honest picture go on the M8a list).
- A Hindi form keeps the card's whole question and the board's nouns, and its accept list takes the words it invites.
- A named wrong form must not hold every content word of a right reply ("15 waala group" against the right "14 waala
  group"): `classify.js` (value_names_wrong) then sends the right reply to the model and it goes unheard. Keep wrong
  forms short and distinct; check each option card's right answer and each wrong option on a drive, plain and after its
  Hindi form.
- At a yes/no key, a reply that matches no accept form is marked WRONG by code (not by the model): every yes/no card's
  accept list takes the short right-side forms a child says ("haan, theek hai", "haan, maan sakte hain") and the forms
  its Hindi form invites. Drive each right answer as a child would say it.
- Accept lists by inventory, not one form at a time: for every option and yes/no card, list the right-side replies a
  class-4 child would say (short and long, with and without "haan"/"nahi", a bare correction like "8614 hai", "paanch
  sau", "A mein") and every form its Hindi form and reask invite; then ONE drive per card sends all of them, plain and
  after the Hindi form. Reads 6 and 7 of three topics found the same gap form by form.
- The inventory covers EVERY card the child answers (explain cards, checks, then-cards, asked steps, own steps, the
  teach-back), not only the option cards: a bare value or correction ("50 even hai", "15 hoga", "9 odd hai"), a denial
  ("nahi ho sakta", "galat hai"), "sab jodi mein hain". Own steps and asked steps name their wrong option too. No Hindi
  form ends on the card's own question word for word (gated `reaskRunning`); no reason comes back near word for word in
  the next confirm.
- Where the accept list stops: RULINGS S4-R9, confirmed as main's M16 (forms the script invites + bare/short value, yes/no and correction forms;
  method-phrased answers, long reasons and several-number replies are the grader's, listed under "For the grader (Q7)").
- M16's two cautions: an accept form is never one a WRONG answer could also be said with (no bare "haan" where the
  question has two halves; no number that is also a given); a card that asks two questions is the script's fault.
  Grader rows go in the report under "Replies the grader marks wrong" (card, reply, the read it got).
- Build each yes/no card's forms FROM ITS OWN PREDICATE: the question's verb or adjective with "haan"/"nahi" and alone
  ("haan, rahega" / "nahi rahega", "nahi bacha", "koi nahi bachega", "sahi nahi ho sakta", "poori banengi"), and every
  word its reask and Hindi form invite ("haan, maan lein"). Read 8 of c4-ch03-t01 found these missed after a 458-lesson
  inventory that used only "sahi/theek/galat".
- M17 (closing the reply-form tail): every accept form you add must pass `tests/r8-script-cards-hear.test.mjs` (the G4
  wall) and the question "could a child with the WRONG answer say exactly this?"; a form that fails is removed. Count
  the accept forms you add and say the count in your report.
- G4 wall on a staged topic (M18): `tests/r8-script-cards-hear.test.mjs` reads only the topics on its `STAGED` list (line
  132). Never edit it: copy the checkout's `tests/`, `scripts/`, `server/`, `shared/`, `data/` to your scratch, add your
  topic to the copy's list, run it there, and report its result.
- GENERATE the inventory, do not hand-list it: a small script crosses openers (none / haan / nahi), subjects (none /
  yeh / koi / the card's noun) and the card's predicate in every tense and compound a child uses (rahega / reh jaayega /
  raha; bachega / bach jaayega; kahenge / kehte hain; hai / hoga; banengi / ban jaayengi). Hand-listed inventories
  missed 31 of 171 right forms on c4-ch03-t01's ninth read.
