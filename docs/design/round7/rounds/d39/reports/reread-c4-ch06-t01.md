# Second read: c4-maths-ch06-t01 (staged, to go live), round d39

I read the fixer's commit 322137b4b (the only one) against my own `--staged` walk. check-run exits 0 and every gated predicate is 0. Pending counts are the same as the cold reader's: pointNoFit 7, thenHelpOtherBoard 3, reasonTwiceAuthored 3, ownStepWorkedHelp 1. The checker (staged prefix) exits 0 in plain, `--standard` and `--d36`, and `--all` exits 0. No test outside the frozen results pins the old words.

## B
- **B1, the room card (s3 c3), steady 94, after "lagbhag 10 metre":** "Bilkul sahi: kamre mein Papa ke 2 se 12 lambe kadam aate hain, zyaadatar 3 se 6; jitne kadam, lagbhag utne metre."
  - **Heard after 10, 3 and 12:** it is true after all three (and of every accepted answer).
  - **Why it is still B:** "2 se 12" is the accept list's bounds, read out as a fact about rooms. No teacher says this. After "10", the "zyaadatar 3 se 6" tells her that her room is unusual, straight after "Bilkul sahi". After "12", she hears that she is at the very edge of what a room can be.
  - **What it must do:** say why her count works (one long stride is about a metre, so strides give metres). Keep 3 and 6 as what a small room usually is, with no upper bound. The checker needs 3 and 6 named: in a scratch copy, a `why` without them fails `--standard` with "S …checks[2].why: names its value 3, 6". A form with "chhota kamra 3 se 6 kadam" and no bound passes all three modes.
- **B2, "kati rassi" (s2 worked example):** the board titles are seen at steady 58 and 60 and offtopic 74. It is also spoken in `ask.hindi`, `told`, `problemAlt` and `viewCaption`, which no child reaches.
  - "Kati (hui) rassi" first means the rope that was cut (as in "kati patang"). Here that is the 3 m rope after the cut, which is the thing asked about ("bachi rassi").
  - On screen, "Rassi 3 metre" beside "Kati rassi 40 cm" reads as two ropes. The told step then says "kyunki kati rassi centimetre mein hai".
  - The cold reader had allowed the cut piece to stay "tukda", because it is not a feeta space.
  - **What it must do:** name the 40 cm as the piece cut off, not as a rope.

## C
- **C1, s1 e3 `ask.simpler`** (stuck 24, steering 30, offtopic 24): "pencil 0 ke nishaan par rakhte…" is said over the broken 4–14 scale, which draws no 0. It is hypothetical, so it is true, but it should say this is a whole scale ("poore"). It does cure the third telling.
- **C2, two "aur" lines:** s2 e3 `pointAlt` now copies the point's own frame ("ek poora metre … aur 5 centimetre … aur … 105"). s2 rem[1] `sayAlt` has "deta hai, aur 3 centimetre ribbon aur": two "aur" in one clause. No child reaches either line.
- **C3, `wrap.covered`** (steady 100): "ungli aur lambe kadam se andaaza kaise lagate hain" is the s3 bridge's own eight words (steady 68).
- **C4, goodbye forms (R1, `ackFitting`):**
  - "theek tha", "haan" and "bore ho gaya" reach all three forms.
  - "maza aaya" reaches only "Achha, batane ke liye shukriya.", so where the seed put that form in turn one, she says it twice.
  - "thoda mushkil tha" reaches forms 1 and 2. Both are noting forms with "theek hai", so a hard child can hear "theek hai" in both wrap turns.
  - No form grades, praises, says glad or hard, or promises. The repeat is the walk's (the walk order).
- **C5, `skills[2].covered`:** "…dekha, aur har cheez ki sahi unit." has no verb that agrees with "unit". It is said only when a skill is skipped.

## First reader's rows
| Row | Now |
|---|---|
| B s3 c3 reason | Cured for truth (steady 94). Not cured as speech: B1 |
| B "tukda" four sizes | Cured for the 100 cm runs and the halves. The cut piece was cured by something worse: B2 |
| B s1 e3 help after "8" | Cured (stuck 24, steering 30): a from-0 way in. C1 |
| B hook | Cured (row 4 of every child). It is said over a blank board and names something a scale can do |
| B `wrap.ack[2]` | Cured (steady 100): no praise, fits any reply |
| B `covered` "khud" | Cured (steady 100, then 102 `did`: no echo) |
| C rem[0] "nahi" twice | Cured (steady 6) |
| C s3 e3 "tumhara kadam" | Cured. Unreached; true over its board |
| C end-mark count on s1 answer boards | Left: template (Studio) |
| C s2 step-1 resultBoard shows 260 | Left: the step is told. The fixer is right |
| C rem[0] `simpler` over bare 2–5 (stuck 44) | Left: walk's (thenHelpOtherBoard) |
| C offtopic 36 "Toh…" | Left: walk's (ownStepWorkedHelp) |

## For the walk order
- stuck 24 and steering 30 end on "Apna jawab bolo, jaisa bhi lage." and the question is never said.
- The wrap's second turn repeats the only fitting ack: C4.

**Would anything stop it going live?** No. No gate fails, no child is told anything false, and every changed sentence is true of its screen. B1 and B2 are what a judge would count. Fix them before going live if this round allows it.

**Ready for a judged run: yes.** B1 and B2 should be fixed first, but neither is an A.
