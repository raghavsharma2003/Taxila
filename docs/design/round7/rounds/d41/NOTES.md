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

- 2026-12-09 11:10 UTC: after the usage stop (06:16 to 06:30) and the owner's reset (11:00), all six sessions resumed
  on a message from main. SK reported DONE (claude/r8-d41-checker; SK/REPORT.md): seven rules in check.mjs, 17 tests,
  --all byte-identical, rule 5 by M3 as corrected, rule 7 (d39 R10) under-reads by design. Its findings on live and
  worked scripts are listed, not fixed (rule 1: c4-ch05 s2 rem0, c5-t03 s2 rem0 and s3 rem0; rule 2: c4-ch05 s2 e1 and
  s3 e3; rule 3: c5-t03 s2 yourStep and six c6-ch07-t03 answer titles; rule 4: c5-t03 s2 rem0, c6-ch07-t03 s1 rem1;
  rule 6: c5-t01 s1 rem0 and s2 rem2, c6-ch06 s3 rem0): a fix pass on main after d40 closes. On the batch: rule 2 on
  c6-ch07-t05, rule 6 on c4-ch07-t01, rule 7 on c5-ch13-t01 and c7-ch05-t02. S4 to S7 were told to merge SK's branch
  into theirs now and hold every topic to the new rules before calling it ready. S5 asked whether to move stages to a
  smaller model while waiting for the limit: no (the limit is back; no downgrades).
