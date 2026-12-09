# Brief: the author who brings one staged script to today's standard (round d41)

You are an authoring agent for Taxila. Read `CLAUDE.md`, then `docs/design/round7/rounds/d41/RULES.md` (it binds you),
then `docs/design/round7/rounds/d39/RULINGS.md`, `docs/design/round7/rounds/d39/LESSONS.md`,
`docs/design/round7/learning/LESSON-SCRIPTS-SPEC.md`. One script is yours: `data/lesson-scripts-staged/<topic>.json`.

## What you do, in order
1. **Before:** the checker in all three modes (save each output in your scratch), and the topic's walk
   (`dry.sh`, keep it as your before-walk). Read the walk of the steady child whole, and the stuck child's, as heard.
2. **Fix every checker error** in all three modes. For each kind of error, read the rule in `check.mjs` (the comment
   above it names the judged run or ruling it holds) and fix the script so the rule holds; never weaken a rule. Where
   two rules seem to clash, or a rule cannot be met without making the lesson worse: write the question (RULES,
   "Questions for main") and go on with the rest.
3. **Then everything the checker cannot see**, against RULINGS R1 to R10 and LESSONS, reading the walk as heard: every
   sentence true of the screen as held; every asking says its numbers (R10); each help wording a different way in,
   none the answer less one step, none ending on a refused sub-task (R3); a remediation never draws or names a
   fraction of a card that routes to it, and a step's wrong option is never the next card's key; goodbye forms true
   of any reply (R1); one name for one thing; no line read out as a note (each has its verb).
4. **The walk gate** (`dry.sh` on your topic): both rc lines 0, every gated predicate 0. A gated predicate that fires:
   read its definition; fix the script where the script is at fault; where you judge the walk at fault, write the
   question for main and list the row.
5. **Blind solve** (RULES 4): a separate agent solves every card, step and worked example from `--blind q.json`;
   compare with `k.json`; an equivalent form goes into `accept`; a disagreement or a flag is rewritten and solved again
   by a fresh agent.
6. **Measure:** words per turn on each child's path before and after (signs counted as words), turns over 45 and over
   60, the longest; the pending (ungated) predicates before and after.

## What you leave (committed, explicit paths)
- `docs/design/round7/rounds/d41/<session>/changes/<short topic>.md`: every field you changed, old → new, by error kind.
- `docs/design/round7/rounds/d41/<session>/reports/author-<short topic>.md`: checker before and after (counts by
  kind), the walk gate, the blind solve (n, agreed, rewritten), the measures, the questions you wrote, and the rows a
  cold reader should hear first. Your final message is the same text, under 600 words.
