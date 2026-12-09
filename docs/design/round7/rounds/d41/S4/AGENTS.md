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
