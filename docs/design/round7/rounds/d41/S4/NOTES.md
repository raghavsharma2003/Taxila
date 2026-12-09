# S4 running log (round d41, class 4: seven staged topics)

Branch `claude/r8-d41-c4` (local `r8-d41-c4`), from `claude/r8-d41-base` at 186ddcdd. CHECKOUT `/home/user/Taxila`.
Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/` (role folders: `a-<short>`, `r-<short>`, `rr-<short>`,
`r3-<short>`, `b-<short>`; every author keeps its before-walk in `before-<short>/`).

## How to resume (a fresh session)
Read this file to the end; the table below says the stage of each topic. Each stage's agent writes its report to
`docs/design/round7/rounds/d41/S4/reports/<role>-<short>.md` and commits it with explicit paths. A stage is done when
its report is committed. Rulings of this session: `RULINGS.md` here. Questions to main: `QUESTIONS.md` here.
Order per topic: author → reader → fixer → reread → fixer 2 → (third read if the reread found an A or more than three
B) → blind solve (after the last card change) → done when a reader says "Ready for a judged run: yes".

## Baseline (checker error lines, 2026-12-09, at 186ddcdd; same as STATUS-2026-12-09.md)
| topic | short | plain | --standard | --d36 |
|---|---|---|---|---|
| c4-maths-ch03-t01 | c4-ch03-t01 | 0 | 50 | 1 |
| c4-maths-ch03-t02 | c4-ch03-t02 | 4 | 49 | 5 |
| c4-maths-ch04-t01 | c4-ch04-t01 | 2 | 54 | 3 |
| c4-maths-ch04-t02 | c4-ch04-t02 | 2 | 51 | 3 |
| c4-maths-ch07-t01 | c4-ch07-t01 | 0 | 52 | 1 |
| c4-maths-ch09-t01 | c4-ch09-t01 | 2 | 53 | 3 |
| c4-maths-ch14-t01 | c4-ch14-t01 | 1 | 40 | 2 |

## Stage per topic
| short | author | reader | fixer | reread | fixer 2 | third | blind | ready |
|---|---|---|---|---|---|---|---|---|
| c4-ch03-t01 | | | | | | | | |
| c4-ch03-t02 | | | | | | | | |
| c4-ch04-t01 | | | | | | | | |
| c4-ch04-t02 | | | | | | | | |
| c4-ch07-t01 | | | | | | | | |
| c4-ch09-t01 | | | | | | | | |
| c4-ch14-t01 | | | | | | | | |

## Log (newest last)
- 2026-12-09: branch made and pushed; `npm ci` ok; briefs read; baseline above.
- 2026-12-09: authors started (opus, medium): c4-ch03-t01 agent a1cad44da3889eb71; c4-ch03-t02 agent ae69e67a170441865;
  c4-ch04-t01 agent ac5bca274518119b3. Standing orders for every agent: `AGENTS.md` here.
- 2026-12-09: author c4-ch03-t01 (a1cad44da3889eb71) first pass done, 888701475: checker 0/0/0 in all three modes, but the
  walk gate 21 gated lines (v2.3: no teachback, so no v2.4 fields). Ruling S4-R1 (v2.4 fields are the author's stage):
  the same agent sent back for a second pass. Q1 (told step vs asked step) to main; S4-R2 holds meanwhile.
