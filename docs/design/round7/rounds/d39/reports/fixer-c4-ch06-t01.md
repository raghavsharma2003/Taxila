# Fixer: c4-maths-ch06-t01 (staged, to go live), round d39

Walk rows are from my offline walk after the fix (`--staged`).

| Reader's finding | Fixed: old → new (where it is heard now) |
|---|---|
| B s3 c3 room reason | "…kuch hi lambe kadam aate hain, chhote kamre mein 3 se 6; …" → "kamre mein Papa ke 2 se 12 lambe kadam aate hain, zyaadatar 3 se 6; jitne kadam, lagbhag utne metre" (steady 94, after "lagbhag 10 metre"). I checked every accepted form against it by hand: 2 to 12 and do to barah; "lagbhag N" and "lagbhag N metre" for 2 to 12; "3 se 6 metre" and "lagbhag 3 se 6 metre"; saadhe teen to saadhe nau. All of them fall in 2 to 12. "zyaadatar 3 se 6" is a general fact, not a claim about her room, and it still fits the told key. Key and accept list unchanged. |
| B "tukda" names four sizes | "tukda" now means only the feeta's 10 cm piece. 100 cm runs: "poora metre" / "jitne poore metre nikalte hain" (s2 e3 and rem[1] captions, own-step `simpler`). Scale sections: "bhaag" (s1 e2 and rem[0] captions, s3 own-step caption). Half a metre or half a stride: "do barabar bhaagon" (s2 c2 caption and `simpler`, s3 picture). Cut rope: "kati rassi" (problemAlt, givens, Hindi form, told step, caption, 3 board titles). The cloth and ribbon pieces are now "…centimetre kapda/ribbon aur". s3 c1 caption: "bahut hi chhoti". There are 16 "tukd" left, all of them feeta pieces. |
| B s1 e3 help after "8" | ask.`simpler`: "4 ke nishaan se … jab tak 8 khaane poore" → "Socho, pencil 0 ke nishaan par rakhte toh doosra sira 8 par aata. Yahan pencil 0 se 4 aage shuru hoti hai, toh doosra sira bhi 8 se 4 aage aayega." Heard at stuck 24, steering 30 and offtopic 24. It is said over the 4-to-14 scale, which shows 8 to 12. It does not name 12. |
| B hook | "Cricket bat ke saath scale rakho, toh lambai dikh jaati hai." → "Cricket bat ka grip kitna lamba hai, scale rakhkar dekh sakte hain." (stuck, offtopic, steering 4, steady 4). It leads to s1 c3's grip. First turn 54/75. |
| B `wrap.ack[2]` (R1) | "Achha, sun liya; sach bataya, yeh achha kiya." → "Achha, theek hai, maine sun liya." It notes, does not thank or praise, and is true of any reply (steady 100). |
| B `covered` repeats `did` | wrap: "Phir ungli aur lambe kadam se khud andaaza lagaya." → "Phir dekha ki ungli aur lambe kadam se andaaza kaise lagate hain." `skills[2].covered`: "…khud andaaza lagaya, aur … unit chuni" → "…se andaaze ka tareeka dekha, aur har cheez ki sahi unit." Steady 100 then 102: no echo of `did`. |

**C fixed.** rem[0] `say` opens "Khaane gino, nishaan nahi." (steady 6). s3 e3 `simpler` is now Papa's stride ("Kamre ko Papa ke lambe kadam se socho: unka ek kadam hi…").
**C left.** s1 answer boards put the count on the end mark: the template has no span label, so this is for Studio. s2 step 1's resultBoard shows 260: the step is told. rem[0] `simpler` over the bare piece (thenHelpOtherBoard) is the walk's. The offtopic 36 "Toh" (ownStepWorkedHelp) is the walk's.

**Boards (R5).** Only title text changed: the worked example's `board` and both step `resultBoard`s have right title "Kata tukda" → "Kati rassi". Templates, parameters and counts are unchanged.

**Re-solved.** s3 c3: about 3 to 6 m; every accepted form is covered by the reason. s1 e3: 4 + 8 = 12. s2 worked example: 300 − 40 = 260 cm = 2 m 60 cm. No key changed.

**Checks.**
- Checker plain, `--standard` and `--d36` (staged prefix) all exit 0, with output as before except the hook count (53 → 54/75) and one P line that now lists "2", "12", "3", "6".
- `--all` exits 1 only on other fixers' uncommitted c4-maths-ch05-t01. This script is not in it.
- Walk exits 0. check-run exits 0 with every gated predicate 0. Pending counts are unchanged (pointNoFit 7, reasonTwiceAuthored 3, thenHelpOtherBoard 3, ownStepWorkedHelp 1).
- Live-only board rules: I ran the two loops of `tests/r7-board-ref.test.mjs` on the staged file from scratch. SC2: all 4 remediation `say`s are spoken. director5: 13/13 boards taken by script, 0 misses.
- Four tests: 56/58 pass. The two failures are not from this script: d32 lists (c5-maths-ch02-t03 rule 10) and picture-turn (`measured@1` 22/23, live scripts only).

**Commits.** 322137b4b (script), plus this report.

**Hear first.** steady 94, stuck 24, steering 30, steady 100 and 102, and any child at the s2 worked example ("kati rassi").

## For the walk order
- stuck 24 and steering 30: the help turn ends on "Apna jawab bolo, jaisa bhi lage." and the question is not said. If the `simpler` ended on the question, the question would be said twice at offtopic 24, where the reask follows.
- steady 100: the first wrap turn picks its form by seed. A reply that hears "mushkil" by name needs forms by kind.
- offtopic 36: a second help wording at an own step (ownStepWorkedHelp) is followed by a bare "Toh tehni kitni lambi hai?".
