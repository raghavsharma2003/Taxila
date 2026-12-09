# Round d41: the staged batch brought to today's standard, in parallel cloud sessions (opened 2026-12-09)

Taxila has six live lessons and 28 staged ones. Three staged ones (c4-maths-ch01-t02, c4-maths-ch06-t01,
c6-maths-ch07-t03) have been worked to the current standard in rounds d36 to d39. The other 25 were last regenerated on
2026-11-10 (format v2.3) and fail today's checker: about 50 to 60 errors each in `--standard` mode, and 15 of them fail
the plain checker too (`STATUS-2026-12-09.md`). Round d41 brings them to the standard of the live six, in four cloud
sessions (one per class), each with its own machine, while the walk round d40 and the second register rewrite go on in
the main session. Two more cloud sessions build the checker rules and the board templates the reads asked for.

| session | topics / work | branch it pushes |
|---|---|---|
| S4 | c4-maths-ch03-t01, ch03-t02, ch04-t01, ch04-t02, ch07-t01, ch09-t01, ch14-t01 | `claude/r8-d41-c4` |
| S5 | c5-maths-ch01-t01, ch03-t01, ch03-t02, ch05-t01, ch13-t01, ch13-t02 | `claude/r8-d41-c5` |
| S6 | c6-maths-ch02-t01, ch02-t02, ch02-t03, ch02-t04, ch05-t01, ch07-t04, ch07-t05, ch08-t01 | `claude/r8-d41-c6` |
| S7 | c7-maths-ch02-t01, ch03-t01, ch05-t01, ch05-t02 | `claude/r8-d41-c7` |
| SK | the checker rules (`ORDER-checker.md`) | `claude/r8-d41-checker` |
| ST | the board templates (`ORDER-templates.md`) | `claude/r8-d41-templates` |

Each session reads `RULES.md` here first. The staged sessions follow `BRIEF-upgrade.md`; SK and ST follow their order.
Main (the main session) merges each branch, rules on questions, and keeps the records. Nothing here needs the project's
keys: no model call, no paid run, no deploy. A staged lesson goes live only after a judged run, later.
