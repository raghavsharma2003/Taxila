# Session S5 (round d41, class 5): rulings

These bind every agent of session S5, with `../RULES.md`, `../BRIEF-upgrade.md` and round d39's `RULINGS.md` (R1 to R10).
Where a ruling here and a reader's offered line differ, the ruling holds. A question these cannot settle goes to main.

## S5-1. c5-maths-ch05-t01 is upgraded in place, not rebuilt (2026-12-09)
Its 66 plain-checker errors are 65 of one kind (a bare "m" as a unit, read as a letter: say "metre") and one plural on a
number ("0s"). That is a wording fault spread over many fields, not a script far from its kit's structure; the
`--standard` errors are the same kinds as the other five scripts'. The author fixes it like the others, field by field.
What would reverse this: the author finds the cards, steps or keys no longer match the kit's skills (then a rebuild from
the kit under `docs/design/round7/learning/SCRIPT-PIPELINE.md`, said in the author's report).

## S5-2. The blind solve is run by S5, once per topic, after the last change to any card
Authors and fixers do not start agents. Each fixer leaves `check.mjs <topic> --blind q.json --keys k.json` to S5, which
runs a separate solver after the last pass and rewrites what it disagrees with or flags (then a fresh solver).
