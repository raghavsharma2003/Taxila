# Second read: c4-maths-ch06-t01 (staged, to go live), round d39

Fixer commit 322137b4b, read against my own `--staged` walk. check-run exits 0 and every gated predicate is 0. Pending counts match the cold reader's. The checker (staged prefix) passes plain, `--standard` and `--d36`, and `--all` exits 0. No live test pins the old words.

## B
- **B1, room card (s3 c3), steady 94, after "lagbhag 10 metre":** "Bilkul sahi: kamre mein Papa ke 2 se 12 lambe kadam aate hain, zyaadatar 3 se 6; jitne kadam, lagbhag utne metre."
  - **Truth:** it is true after 10, after 3 and after 12.
  - **Why it is still B:** "2 se 12" is the accept list's range, read out as a fact about rooms. After "10" (and more so after "12"), "zyaadatar 3 se 6" says her room is unusual, right after "Bilkul sahi".
  - **What it must do:** say why her count works: one stride is about a metre. Name 3 to 6 as a usual small room, with no upper bound.
  - **The checker's demand:** it needs 3 and 6 named. Dropping them fails with "S …checks[2].why: names its value 3, 6". A scratch form with no bound passes all three modes.
- **B2, "kati rassi" (s2 worked example):** seen on the board titles at steady 58 and 60 and offtopic 74. It is also spoken in `told` and `ask.hindi`, which no child reaches.
  - "Kati rassi" first means the rope that was cut (as in "kati patang"), which is the 3 m rope: the very thing asked about ("bachi rassi").
  - "Rassi 3 metre" beside "Kati rassi 40 cm" reads as two ropes.
  - The reader had allowed the cut piece to stay "tukda".
  - **What it must do:** name the 40 cm as the piece cut off, not as a rope.

## C
- **C1, s1 e3 `ask.simpler`** (stuck 24, steering 30, offtopic 24): "pencil 0 ke nishaan par rakhte…" is said over the broken 4–14 scale, which draws no 0. The sentence is a hypothetical: it should name it as a whole scale ("poore").
- **C2, unreached lines:**
  - s2 e3 `pointAlt` copies the point's frame ("ek poora metre … aur 5 centimetre … aur").
  - s2 rem[1] `sayAlt` says "deta hai, aur 3 centimetre ribbon aur": two "aur" in one clause.
- **C3, `wrap.covered`** (steady 100) repeats the s3 bridge's eight words, "ungli aur lambe kadam se andaaza kaise lagate hain" (steady 68).
- **C4, goodbye forms (`ackFitting`):**
  - "theek tha", "haan" and "bore ho gaya" each fit all three forms.
  - "maza aaya" fits only "…shukriya.", so it is said twice when the seed picked it in turn one.
  - "thoda mushkil tha" fits forms 1 and 2. Both carry "theek hai", so she can say it in both turns.
  - None grades, praises or promises.
- **C5, `skills[2].covered`:** "…dekha, aur har cheez ki sahi unit": "dekha" does not agree with "unit" (feminine). It is said only when a skill is skipped.

## First reader's rows
| Row | Now |
|---|---|
| B s3 c3 reason | Cured for truth (steady 94); not as speech (B1) |
| B "tukda" four sizes | Cured for the 100 cm pieces and the halves; the cut piece was cured by something worse (B2) |
| B s1 e3 help after "8" | Cured (stuck 24, steering 30) |
| B hook | Cured (row 4): said over a blank board, and a scale can do it |
| B `wrap.ack[2]` | Cured (steady 100) |
| B `covered` "khud" | Cured (steady 100, 102) |
| C rem[0] "nahi" twice | Cured (steady 6) |
| C s3 e3 "tumhara kadam" | Cured (unreached; true over its board) |
| C end-mark count on boards | Left: template |
| C s2 resultBoard shows 260 | Left: the step is told; the fixer is right |
| C rem[0] `simpler` (stuck 44) | Left: the walk's |
| C offtopic 36 "Toh…" | Left: the walk's |

## For the walk order
- stuck 24 and steering 30 end "Apna jawab bolo, jaisa bhi lage." and the question is never said.
- The second wrap turn repeats the one ack form that fits (C4).

**Would anything stop it going live?** No. No gate fails, no child is told anything false, and every changed sentence is true of its screen. A judge would count B1 and B2: fix them first if the round allows.

**Ready for a judged run: yes.** Fix B1 and B2 first.
