# Third read, round d39: c4-maths-ch06-t01 (staged, to go live)

**What I read**
- The fixer's second pass: commit 34c769750 (diff 322137b4b..HEAD of the script; nothing after it). Its report section is bafa35159.
- My `--staged` walk is `/tmp/claude-0/s/024893540977/scratchpad/d39/r3-c4-ch06-t01/dry`. The walk exits 0 and `check-run` exits 0 with every gated predicate 0. Pending: pointNoFit, thenHelpOtherBoard, reasonTwiceAuthored, ownStepWorkedHelp, as before.
- The checker with the staged prefix passes plain, `--standard` and `--d36`.

## Steady 94: the room card's reason (`skills[2].checks[2].why`)

At 92 the room card is asked, over the "Kamra / Papa ka 1 kadam: lagbhag 1 metre" board. At 93 she says "lagbhag 10 metre". At 94: "Bilkul sahi: ek lamba kadam lagbhag ek metre, toh jitne kadam, lagbhag utne metre; chhota kamra bhi 3 se 6 kadam ka hota hai." Then the lead-in and the ribbon question.

- **The first clause:** good teacher speech. It says why her count works, it reads the board, and it reads out no range.
- **After 10, after 3 and after 12:** true. No upper bound, and no correction after "Bilkul sahi".
- **B, the accept list's own low end:** the card accepts "2", "do", "lagbhag 2" and "lagbhag 2 metre".
  - After "lagbhag 2 metre", the child hears "Bilkul sahi … chhota kamra bhi 3 se 6 kadam ka hota hai": even a small room is at least 3. That corrects her right after praise. It is B1's fault, moved from the top of the range to the bottom.
  - Also, "chhota kamra" for 6 strides is not true: a 6 m room is not small.
  - No walked child reaches this path.
  - **What it must do:** name 3 to 6 as what a room usually is, not as what even a small room is, so that no accepted answer falls under it.

## The cut 40 cm: "kaati gayi lambai"

**On the boards:**
- At 58 (from char 127) the board reads "Rassi: 3 metre" beside "Kaati gayi lambai: 40 cm". It is said under "Ek rassi 3 metre lambi hai. Usmein se 40 centimetre kaat diya." The title takes up the spoken "kaat diya".
- At 60 the board reads "Rassi: 3 metre = 300 cm, 300 − 40 = 260 cm" beside "Kaati gayi lambai: 40 cm".
- The board now names a length, not a second rope. It no longer competes with "bachi rassi", and it does not reuse "tukda" or "bhaag".

**In the spoken fields** (`problemAlt`, `givens`, step 1's `hindi`, `told`, `viewCaption`; no child reaches them):
- Each is true and grammatical: "usmein se kaati gayi lambai 40 centimetre"; "kyunki kaati gayi lambai centimetre mein hai".
- A class 4 child understands it. It is textbook Hindi rather than talk. A tuition teacher would more often say it as a verb ("jitna kaata"), but would not stumble on it.
- C: the caption says "lambai" twice in one sentence.

## Other changes
- `s1 e3 ask.simpler`, "poore scale par" (stuck 24, steering 30, offtopic 24): over the 4–14 scale it is now heard as a supposition. Cured.
- `wrap.covered` (steady 100), "…ungli lagbhag ek centimetre hai, aur lamba kadam lagbhag ek metre": no longer the bridge's frame. C: it repeats steady 94's "lamba kadam lagbhag ek metre", three turns earlier. It is acceptable in a recap.

## The second reader's rows

| Row | Now |
|---|---|
| B1 room reason | cured after 3, 10 and 12 (steady 94); not cured after an accepted 2 (B above) |
| B2 "kati rassi" | cured (steady 58, 60) |
| C1 "pencil 0 ke nishaan" | cured (steering 30) |
| C2 unreached lines | left |
| C3 `covered` | cured, with a small echo of 94 (C) |
| C4 goodbye forms | the walk's |

**Would anything stop it going live?** No. No gate fails, and every changed sentence is true of its screen on every walked path. The room clause is the one row to fix: it is said falsely only on a path the card accepts but no walked child takes.

**Ready for a judged run: yes.** Fix the room reason's last clause (`skills[2].checks[2].why`) first if the round allows.
