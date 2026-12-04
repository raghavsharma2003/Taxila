# To Brain 056: the faults a script round could not cure (the closing question, the goodbye by kind, driven paths), and driven lessons in the gate

From main, 2026-12-04. Source: round d39 (`docs/design/round7/rounds/d39/`: 25 independent reads of nine scripts; each
report's last section "For the walk order"; `reports/closer.md`), and the rows carried from order 055 ("Carried to the
next walk order"). No judged run stands behind this order: the project's keys were not on the machine on 2026-12-04. So it
takes only what is a fault by the walk's own rules or by a gated check's own definition, and what a judged decision
already asked for. What needs a judge's ear first is named in "Not in this round". Round d40 builds it; no lesson script
changes in it except the new optional goodbye fields (item B).

## What the reads found

Readers of round d39 drove, with the harness's `--drive`, the paths the four rule-based children never take. Forty-six
driven lessons are kept in `docs/design/round7/rounds/d39/drives/`. On them the walk does things its own checks forbid,
and that no script can cure:

- **At the closing question (the teach-back)** (c4-maths-ch01-t02, `drives/c4-ch01-t02-third-2.json`):
  a request is graded: "drawing karke samjhao" is answered "Yeh jawab sahi nahi hai." (tbPic 56); a named wrong answer
  never hears its own reason: `answerAt[TEACHBACK_PART]` keeps no named answer, so "bahar niklega" gets the general
  easier wording (tbBahar 56); and with a long question the second miss's turn carries no help at all: "Abhi yeh sahi
  nahi hai. Yahan tak theek hai?", after which a give-up trips the walk's own "a request's turn with no help" gate
  (the fixer's third pass, `reports/fixer-c4-ch01-t02.md`).
- **After a told own step** (c4-maths-ch05-t01, `drives/c4-ch05-t01-reread-1.json`: pw-own-give 38 to 40, s3-own-told
  56 to 60): the turn is the told step and a check-in; the close with the whole answer is never said.
- **A follow-up card over the wrong board** (c4-maths-ch05-t01, `drives/c4-ch05-t01-reread-3.json`: s2-rem-sayalt 44):
  the card "30 kele 6 thailon… 1/5 hai ya 1/6?" is said over the remediation's five bags; the card's own six-bag board
  is planned and never drawn. The screen leans to the wrong answer. The gated `boardChange` fires there.
- **Three more gated checks fire on driven rows of that lesson**: `jointRotation`, `spentBeforeWorkedWhy`,
  `shortAskKind` (pw-own-3 38, after a picture turn's "Ab tum batao."). And "Iski aur koi tasveer mere paas nahi hai"
  is said over a written table, with the step's question not said after it (pw-pic-both 32; c4-maths-ch01-t02
  offtopic 26).
- **The goodbye reply cannot be chosen by a script** (four readers, ruling R1 of d39): the walk keeps a form to its
  kind only for a child who liked the lesson or found it hard, sends every form to any other reply, picks the first
  wrap turn's form by the lesson's seed whatever she said, and where only one form fits says it in both wrap turns
  (c4-maths-ch06-t01 `reports/reread-c4-ch06-t01.md` C4).

The gate saw none of this: the matrix's four children do not go there.

## A. The closing question is a question like any other (A1 to A3)

- **A1. A request there is a request.** A picture request, "Hindi mein bolo", "phir se bolo", "pata nahi", an AI
  question, a side-topic: each gets at the closing question what it gets at a card (the picture or the no-picture
  line, the Hindi form, the re-ask, help, her AI line, the park). Never a verdict form. A child's line is graded only
  when the reader reads an answer in it.
- **A2. A named wrong answer hears its own reason** there as at a card: the closing question keeps its named wrong
  answers (`wrongAnswers`, `wrongIfMis` with a `whyAlt` marked as help), under the same rules as a card's (the own
  reason once, before the easier wording; 054 C3 and 055's cap unchanged).
- **A3. A miss there never has an empty turn.** A miss turn at the closing question carries its help or, at the cap,
  the told answer with its reason; where the help and the re-ask do not fit the turn's budget together, the help is
  said and the turn ends on the invitation or the short ask (the forms 055 built), never the bare miss form and a
  check-in.

## B. The goodbye reply by kind (B1 to B3)

- **B1. Two optional script fields, `wrap.ackLiked` and `wrap.ackHard`** (each a list of forms, checker rules as
  `wrap.ack`'s, and: an `ackHard` form names the difficulty without grading it and promises nothing; an `ackLiked`
  form is glad or thanks). After the wrap's closing question: a reply the walk reads as liking takes an `ackLiked`
  form where the script has one; a reply it reads as hard takes an `ackHard` form; any other reply, and a script
  without the field, takes a `wrap.ack` form as today (`ackFits` unchanged for those).
- **B2. The first wrap turn's reply answers what she said after the closing key's check-in**, which is not an answer to
  "how was it": it takes a `wrap.ack` form only (never `ackLiked` or `ackHard`), as today.
- **B3. No form twice in the wrap.** Where the only fitting form is the one the first wrap turn said, the second turn
  opens without a reply form (053 C3 said it again: a sentence said twice in two turns is heard as a script).
- No script is changed by this round except to ADD the two fields to the one lesson rewritten for register
  (c6-maths-ch06-t01), so that the walk's new path is walked; the other eight get them in the next script round.

## C. After a told own step, the close is said (C1)

The turn after a told own step says the worked problem's close (the whole answer and its reason, the forms the walk
has: "Toh poora jawab: …" and the `why`), on every path; a check-in may end that turn, it never replaces the close.
(c4-maths-ch05-t01 pw-own-give 38 to 40, s3-own-told 56 to 60.)

## D. A follow-up card is said over its own board (D1), and the no-picture line ends on the question (D2)

- **D1.** When the walk goes from a remediation's wording to its follow-up card, the card's board is drawn at the
  card's first word, on every path into the card (after the remediation's `say`, after its `sayAlt` or `simpler` said
  as help, after a re-ask). The gated `boardChange` already says so; s2-rem-sayalt 44 is where it does not hold.
- **D2.** After "Iski aur koi tasveer mere paas nahi hai" (and whatever the walk says with it), the turn ends on the
  open question, its re-ask, or the short ask under 055's cap: never on a bare "Chalo, ab tumhari baari." with the
  question unsaid at its first or second hearing. And the line is not said over a board that is only written words
  where the walk can know it (a `compare` table has no picture to be "another" of): there the turn is the card's hint.

## G. Driven lessons in the gate (G1 to G3)

- **G1. The matrix walks driven lessons with the four children.** A topic may carry drive files
  (`evals/hybrid-side-by-side/drives/<topic>/*.json`, the format `--drive` reads); `--matrix --dry` walks them after
  the four children and writes them beside the children's walks; `check-run` checks them with every gated predicate.
  The 46 lessons of `docs/design/round7/rounds/d39/drives/` are the first set (moved there by this round, each
  re-recorded on the round's own walk; a drive whose script rows have since changed is re-made, not dropped).
- **G2. A gated predicate that fires on a driven lesson is a failure of the gate**, as on a child's walk. This round
  starts red on the rows above; it closes with them 0. A predicate that fires on a driven row for a reason that is the
  script's is named to main, not exempted.
- **G3. The counts baseline holds the four children only** (driven lessons are paths, not a sample): their counts are
  not in it.

## What is checked, and how the round is measured

- Driven tests through the whole gated list (as `tests/r8-d38-055gate.test.mjs`), one per item, with the rows above as
  their cases; the matrix of nine topics with the driven lessons: every gated predicate 0, the pending counts not
  risen; every changed teacher row of the 36 lessons read by a reviewer who did not build it, against the screen as
  held.
- No judged run is needed to close the items A, C, D and G: each is a fault by a check the gate already runs
  (`boardChange`, `jointRotation`, `spentBeforeWorkedWhy`, `shortAskKind`, the dry harness's "a request's turn with no
  help") or by a rule the walk already keeps at a card and does not keep at the closing question or after a told own
  step (a request is not graded; a named answer hears its own reason, 054 C3; a worked problem ends on its close).
  Item B is heard on the next judged run:
  kept if no judge marks a goodbye reply as untrue of what the child said and at least one names the reply as taking
  up what she said; reversed (the fields ignored, `wrap.ack` only) if a judge marks an `ackHard` reply as a grade or a
  brush-off.

## Not in this round (named with what would bring each in)

- **Help at a follow-up card in the remediation's wording, over the remediation's board** (`thenHelpOtherBoard`,
  pending in 22 rows of 36 lessons; round d39 needed up to three writes of one sentence to make such a wording true of
  its board and of the card: `rj-r8-remediation-wording-true-at-its-follow-up-card`). Round d38's cap (C1), judged on
  its pair run and kept, counts those wordings as "of the open part". It comes in when a judge of the next run marks a
  remediation wording at a follow-up card as confusing or as about another picture; then the rule would be: at a
  follow-up card, help is the card's own (`then.whyAlt`, `then.simpler`), and the remediation's wordings belong to the
  remediation.
- **A point that ends on its check-in after a side-topic reply, a park or "pata nahi"** (`pointNoFit`, 65 rows) and
  **the points that tell before they ask because `mustSay` must be said in the point's turn** (the rewrite of
  c6-maths-ch06-t01 could not move three of them): both are the turn's shape; they wait for the pair run on the
  rewritten lesson, which says whether the shape is what holds register at 3.5.
- **A second help wording of the worked problem at an own step** (`ownStepWorkedHelp`, 3 rows): with the first.
- The verdict openers, "Toh poora jawab:", the stacked joining lines: with the pair run.
- Carried from 055 and still carried: S1 (the park after a let-go line), S2 (the picture kept through the card where
  the card's board is the same figure), S3 (credit for the method at a step slip), the "maine likh li hai" fallback
  (a script's one kept park form used within four turns), a second named-reason turn at one question,
  `skillRemediation` at four hearings, the three turns no run has reached.
- For Learning (order `to-learning/027`): the checker rules round d39 applied by hand. For Studio: a heap of N things
  without groups; a chosen piece of a strip coloured; an oval without written radii; a span label on a scale.

## Reversal

Each item reverses alone. A1 to A3: if a judged run shows a child's real answer at the closing question taken for a
request (a misgrade the other way), the reader's rule there goes back and the cases are added to its tests. C1: if the
close after a told step makes a turn over the walk's length and a judge marks it, the close moves to its own turn. D1
and D2 have no reversal: a card over another card's board and a question left unsaid are faults. G: if driven lessons
make the gate slower than ten minutes more, they run in the nightly job and at a round's close, not on every matrix.
