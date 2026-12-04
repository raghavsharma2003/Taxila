# Author report: c5-maths-ch02-t03 (d39)

The full old → new list is in `changes/c5-ch02-t03.md`. No key, accept list or board changed.

**Part 1.** No section 1 or 1a row is this topic's except the `asidePark` row, which is done in part 3.

**Part 2 (section 2, all nine rows).**
- offtopic 40 near-giveaway whyAlt: now "2 toh pehli patti ke bade hisson ki ginti hai…". It no longer says "dugne".
- offtopic 36 Hindi form: now says the card in other words with its own setup ("Doosri patti ka har hissa 2 mein baant diya hai…").
- steady 72 worked why: now "Rahul ke 9 hisson ke saamne Mohan ke sirf 8 hain, yaani ek hissa kam". A version with 3/4 and 9/12 was dropped by the walk's whyRepeated rule; this one is heard.
- steady 36 re-ask: "…6 gap wali is line par 0 se ginkar kaunse mark par aayega?"
- stuck 24: "kaagaz" → "rumal".
- stuck 42: the roti sayAlt is now about chocolate.
- 4.1 close plus the next card: 72-73 → 61-62 words in all four children (answer shortened, `checks[0].prompt` tightened).
- steady 88 whyShort: "3/7 aadhe se kam hai, aur 4/8 theek aadha".
- The "Neeche A × k = B, toh upar bhi" frame: three reasons rewritten as spoken multiplication, each in different words.

**Part 3.**
- `asidePark[0]` → "{aside} wali baat mujhe yaad hai, is kaam ke baad wahin lautenge." I checked `asideAgainLine`: it now returns this form, not "maine likh li hai".
- `wrap.ack` by kind (4.5), checked with `ackFitting`:
  - "achha laga" and "aasaan" get "Achha, sunkar khushi hui, shukriya."
  - "thoda mushkil tha" gets "Sun liya, mushkil lage toh koi baat nahi."
  - Other answers get any of the three.
  - Steady now ends "Achha, sunkar khushi hui, shukriya."
- The teachback already has an answer board (4.13).
- 4.14 K1: left, except two cured in part 4.

**Part 4.** I checked 158 wordings: hint, simpler, say, sayAlt, pointAlt, hindi, whyAlt and the captions.
- 42 are heard in the walk. I read each one against `pageParts` and `held`. Remediation help is said over the remediation's own board.
- I checked the rest against their part's board or second view.
- Changed (8):
  - s2 rem0 `simpler` was its `say` over again (82% of words in order), so the walk never said it. Rewritten as another way in.
  - s3 rem1 `simpler`: its second sentence repeated the `say`.
  - s2 rem0 `then.whyAlt` named a 12-part strip over a board with only the 1/6 strip.
  - s2 `yourStep.whyAlt` "3/15" is now a supposition.
  - s1 e2 part `simpler` named the 12-part strip before that card is posed.
  - "baarah" taken out of three wordings. The checker refuses "12" as a non-given in two simplers, so I reworded those.
- Left as they are: `workedExample.simpler` "Ek kaagaz lekar socho" (an action with real paper, not the rumal). The "patti" in s1 rem0 `simpler` over the chocolate card is true of the bars on screen.
- No screen seen: every `viewCaption` that no child reaches (about 30). I checked each against its board's parameters only.

**Re-solved.** s1 c1 (1/2 against 3/6: the same). Also the reasons of s2 rem0 then (2/12), s2 c1 (4/12), s2 c3 (3/12), the s3 worked close (9 against 8) and the s3 c3 short reason (4/8 is half). Every one holds.

**Gates.** The checker passes exactly as before in plain, `--standard` and `--d36` mode (no diff to the baseline). `--all` was 1 at my start and is 1 at the end, because other authors' scripts are mid-edit: c4-ch05 at the start, c6-ch06 at the end. The offline walk exits 0 and `check-run` exits 0. Pending (not gated): stuck 42 and 44 `thenHelpOtherBoard`.

**Tests.** 57 pass and 1 fails: `tests/r8-picture-turn.test.mjs:46` (P6), `measured@1` 22/23 against 21/22. My script has no `measured@1`, so this count was moved by another author.

**Stray files.** Three checker outputs I wrote to `/` (empty variable) were moved by main to `/tmp/claude-0/s/024893540977/scratchpad/d39/c5-ch02-t03/stray/`.

**Commits.** `d1c5de479` (part 2), `70308b987` (part 3), `0b752c05d` (part 4), then this report with the changes file.

**What I am least sure of (hear these first).**
1. steady 92: does "Achha, sunkar khushi hui, shukriya." sound warm? It is limited to 8 words. "Sun liya, mushkil lage toh koi baat nahi." could reach an "other" answer such as "theek tha".
2. offtopic 36: the new Hindi form uses "baant diya" and "rangin". Is it Hindi enough, and not a second hint?
3. steady 72: the "9 hisson" in the reason is Rahul's 3/4 counted in twelfths. Is it heard as tied to "3/4 = 9/12" two turns earlier?
4. stuck 42: chocolate over a remediation board of strips. One object now, but the `say` before it is still about the strips.
