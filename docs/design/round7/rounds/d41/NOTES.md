# Round d41: main's notes

- 2026-12-09 05:30 UTC: the owner asked to "parallelize full power". Six cloud sessions launched from
  `claude/r8-d41-base` (186ddcdd3), each with its own machine, opus at high effort:
  - S4 class 4 batch: session_01Uk49c1xnKZx6MG1yazW8oX → `claude/r8-d41-c4`
  - S5 class 5 batch: session_01Uk49c34XNw23jYFyV27eND → `claude/r8-d41-c5`
  - S6 class 6 batch: session_01Uk49c3UEf5PgHrENvbjPKV → `claude/r8-d41-c6`
  - S7 class 7 batch: session_01Uk49bxxjGSdPA1YpUJY7zt → `claude/r8-d41-c7`
  - SK checker rules: session_01Uk49c2U6CCvWaWS3q6dq3Y → `claude/r8-d41-checker`
  - ST board templates: session_01Uk49c1Fe4ZzXEiNR2v3yAM → `claude/r8-d41-templates`
  In the main session at the same time: round d40's builder A (second pass, walk code, in /home/user/taxila-d39 on
  main/d40) and the second register rewrite's fixes (c5-maths-ch02-t02, /home/user/taxila-rw2 on main/rw2).
  Merge plan: SK and ST into main/d40 after d40 closes (code); each batch branch's scripts are data in their own files
  (no conflicts between batches), merged after SK so the new rules run on them, with a fix pass where they fire.
