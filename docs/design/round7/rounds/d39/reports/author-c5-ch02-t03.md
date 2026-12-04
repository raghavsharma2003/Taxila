# Author report: c5-maths-ch02-t03 (d39)

The full old → new list is in `changes/c5-ch02-t03.md`. No key, accept list or board changed.

**Part 1.** No blocking row for this topic. The 1a `asidePark` row is done in part 3.

**Part 2 (all nine section-2 rows).**
- offtopic 40 whyAlt: no longer says "dugne".
- offtopic 36 Hindi form: now says its own setup ("Doosri patti ka har hissa 2 mein baant diya hai…").
- steady 72 worked why: now "Rahul ke 9 hisson ke saamne Mohan ke sirf 8 hain, yaani ek hissa kam". A version with 3/4 and 9/12 was dropped by the walk's whyRepeated rule; this one is heard.
- steady 36 re-ask: "…0 se ginkar kaunse mark par aayega?"
- stuck 24: "kaagaz" → "rumal".
- stuck 42: the sayAlt's roti is now chocolate.
- 4.1: the close plus the next card went from 72-73 to 61-62 words in all four children.
- steady 88 whyShort: "3/7 aadhe se kam hai, aur 4/8 theek aadha".
- The "Neeche A × k = B" frame: three reasons are now spoken multiplication, each worded differently.

**Part 3.**
- `asidePark[0]` → "{aside} wali baat mujhe yaad hai, is kaam ke baad wahin lautenge." `asideAgainLine` now returns it.
- `wrap.ack` by kind (4.5), checked with `ackFitting`:
  - a liking gets only "Achha, sunkar khushi hui, shukriya.";
  - "mushkil" gets only "Sun liya, mushkil lage toh koi baat nahi.";
  - any other answer gets any of the three.
- The teachback already had an answer board. K1 (4.14) is left, except two values cured in part 4.

**Part 4.** I checked 158 wordings. The 42 that are heard I read against the walk's `pageParts` and `held`; the rest against their own boards. 8 changed:
- s2 rem0 `simpler` was its `say` again (82% of words in order), so it was dead text.
- s3 rem1 `simpler` repeated its `say`.
- s2 rem0 `then.whyAlt` named a 12-part strip over the 1/6 strip alone.
- s2 `yourStep.whyAlt` "3/15" is now a supposition.
- s1 e2 `simpler` named a strip before its card is posed.
- "baarah" is out of three wordings. The checker refuses "12" in two of them, so I reworded those.

Left: `workedExample.simpler` "Ek kaagaz lekar socho", which is a real-paper action. No screen seen: about 30 captions no child reaches, checked against their board parameters only.

**Re-solved.** s1 c1 (1/2 = 3/6, "the same"). Also the reasons for 2/12, 4/12 and 3/12, the s3 close (9 against 8) and the s3 c3 short reason. All hold.

**Gates.**
- Checker in plain, `--standard` and `--d36` mode: identical to the baseline.
- `--all` exits 1 both at my start and now. The cause is other authors' scripts mid-edit (c4-ch05 at the start, c6-ch06 now); mine reads ok.
- Walk exit 0, `check-run` exit 0. Pending, not gated: stuck 42 and 44 `thenHelpOtherBoard`.
- Tests: 57 pass. 1 fails: `tests/r8-picture-turn.test.mjs:46` (P6), on the `measured@1` count, which is 22/23 where 21/22 is expected. My script has no `measured@1`, so another author moved that count.

**Stray files.** Three checker outputs landed in `/` (an empty variable). Main moved them to `/tmp/claude-0/s/024893540977/scratchpad/d39/c5-ch02-t03/stray/`.

**Commits.** `d1c5de479` (part 2), `70308b987` (part 3), `0b752c05d` (part 4), then the report commit.

**Least sure of (hear first).**
1. steady 92: is "Achha, sunkar khushi hui, shukriya." warm enough? Could "Sun liya, mushkil lage…" reach a child who said "theek tha"?
2. offtopic 36: is the new Hindi form Hindi enough, and not a second hint?
3. steady 72: is "9 hisson" heard as tied to "3/4 = 9/12" two turns before?
4. stuck 42: the sayAlt's chocolate is said over a remediation board of strips.
