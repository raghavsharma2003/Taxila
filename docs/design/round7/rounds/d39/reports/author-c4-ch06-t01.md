# Author report: c4-maths-ch06-t01 (staged), round d39

Full old → new list: `docs/design/round7/rounds/d39/changes/c4-ch06-t01.md`.

## Part 1: the blocking rows
- **steady 74:** s3 e2 `whyShort` "lagbhag 15 se 20 centimetre, ungliyon jitna" → "har ungli lagbhag ek centimetre, toh ungliyon jitne centimetre". This is true for every accepted answer from 10 to 25.
- **stuck 21-22:** I removed s1 e3's `targets`, so a "8" answer gets no remediation. `wrongIfMis` "8" stays, and the card's own `whyAlt` ("8 toh pencil ki lambai hai…") is now the help. In the walk this is stuck 66; the child answers 12 two turns later.

## Part 2: section 2
- **Overstatement:** "hazaar se bhi upar" → "bahut, bahut lambi".
- **One word per size:** 1 cm stays "khaana". The feeta's 10 cm space is now "tukda" (16 s2 fields). I tried "hissa" first; the checker's one-word-per-idea rule refuses it.
- **Hook:** → "Cricket bat ke saath scale rakho, toh lambai dikh jaati hai."
- **s1 e1 `hindi`:** → "Crayon ka ek sira 3 par hai, doosra 9 par. …" (no "gino" a second time).
- **`asideReturn[0]`:** now opens "Jaisa kaha tha, …".
- **"Tumhari baari:":** dropped from the 3 yourStep prompts and `yourTurn[2]`.
- **helpSpent:** dropped the "koi baat nahi" ending.

## Part 3: section 4
- `asidePark[2]` → "…ki baat maine yaad rakhi hai, …". It is true and matches the walk's kept-park reader.
- `wrap.ack[2]` → "Achha, sun liya; sach bataya, yeh achha kiya." The walk gives it to "mushkil" and plain answers.
- The teachback already has an answer board.
- The 11 cards of 4.13/4.14 are left, because the order wants the checker rule written first.

## Part 4: wordings against the screen
I checked 152 wordings: 29 against the held screen in the walk (all four children) and 123 against their own board or picture. I changed four:
- s2 c1 `whyAlt` and `simpler` named a stick that is not on the screen.
- s3 e3 `simpler` repeated its point.
- The s2 step confirm now says "300 centimetre".
- The s3 worked answer adds "yaani 750 centimetre", because the step accepts that form.

I also tried removing the ranges from the s3 e2 and s3 c3 `why`s and put them back: the checker requires a `why` to name the key's value, and both ranges are qualified. Every wording had a screen I could check. I re-solved six cards and the three own steps; no key or accept list changed.

## Gates
- **Checker:** plain, `--standard` and `--d36` all exit 0, with the same counts as before. The one exception is "W6 left to turn time", which went from 23 to 24 (informational, cause not traced).
- **`--all`:** exits 0.
- **Offline walk `--staged`:** exits 0, and every gated predicate is 0.
- **The four tests:** 57 of 58 pass. P6 (`tests/r8-picture-turn.test.mjs:46`, measured@1 22/23) fails on another author's uncommitted live c6-maths-ch06-t01. That test does not read staged scripts.
- **Live-only rules:** `r7-board-ref` reads only `data/lesson-scripts`, so I ran its SC2 and director5 loops on the staged file from scratch. Result: 4 of 4 remediation boards spoken, 0 of 13 boards missed.
- **Not checked without moving the file:** r7-learning-d9…d13, r7-compile, r7-brain-askboard, r7-brain-v6-checks, r8-board-grammar, r8-learning-director20/22, r8-d37-054*, r8-d35-fu-*, r8-director24-*, r8-director32-049-b6, knows, interests-near.
- **Old words:** no test pins this script's old words.

## Commits
327421a52, 2e03944be, dd02b2454, 9e90963bb, plus the report commits.

## Least sure (hear first)
- "tukda" is now both the feeta's 10 cm piece and the rope's "kata tukda" (steady 141-176).
- The "8" path with no remediation (stuck 64-76).
- The hook (row 13).
- "sach bataya" said to "mujhe laga aisa hi hoga" (steady 291).
