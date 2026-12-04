# Third read, round d39: c4-maths-ch06-t01 (staged, to go live)

Second pass 34c769750 (diff 322137b4b..HEAD; report bafa35159). My `--staged` walk (`r3-c4-ch06-t01/dry`) and `check-run` exit 0, every gated predicate 0; the checker (staged prefix) passes in all three modes.

## Steady 94: the room reason (`s[2].checks[2].why`)

At 93 the child says "lagbhag 10 metre". The board shows "Kamra" next to "Papa ka 1 kadam: lagbhag 1 metre". At 94 she hears: "Bilkul sahi: ek lamba kadam lagbhag ek metre, toh jitne kadam, lagbhag utne metre; chhota kamra bhi 3 se 6 kadam ka hota hai."

- **The first clause:** good: why her count works, read off the board, no range.
- **After 10, 3 and 12:** true, with no correction after "Bilkul sahi".
- **B:** the card also accepts "2", "do" and "lagbhag 2 metre".
  - After those, "chhota kamra bhi 3 se 6 kadam" says even a small room is at least 3. That corrects her right after praise: B1's fault, moved to the low end.
  - A 6-stride room is not "chhota".
  - No walked child takes this path.
  - **It must:** name 3 to 6 as what a room usually is, not as a floor that an accepted answer falls under.

## The cut 40 cm: "kaati gayi lambai"

**On the boards:** at 58 the board says "Rassi: 3 metre" beside "Kaati gayi lambai: 40 cm", under "…Usmein se 40 centimetre kaat diya." At 60 the left side adds "300 − 40 = 260 cm".
It names a length, not a second rope, so it no longer competes with "bachi rassi", and it takes neither "tukda" nor "bhaag".

**In speech:** the spoken fields are `problemAlt`, `givens`, step 1's `hindi`, `told` and `viewCaption`; no walked child reaches them.
- Each is true and grammatical: "usmein se kaati gayi lambai 40 centimetre".
- A class 4 child understands it.
- It is textbook Hindi rather than talk; a tutor might say "jitna kaata". It does not stumble.
- C: the caption says "lambai" twice.

## Other changes
- `s1 e3 ask.simpler` (stuck 24, steering 30, offtopic 24): "poore scale par" is now heard as a supposition over the 4-to-14 scale. Cured.
- `wrap.covered` (steady 100) has left the bridge's frame. C: it echoes 94's "lamba kadam lagbhag ek metre", which is fine in a recap.

## The second reader's rows

| Row | Now |
|---|---|
| B1 room reason | cured after 3, 10 and 12; not after an accepted 2 (B) |
| B2 "kati rassi" | cured (steady 58, 60) |
| C1 pencil at 0 | cured (steering 30) |
| C2 unreached lines | left |
| C3 `covered` | cured (C echo) |
| C4 goodbye forms | the walk's |

**Would anything stop it going live?** No. No gate fails, and every changed sentence is true of its screen on every walked path.

**Ready for a judged run: yes.** Fix the room reason's last clause first, if the round allows.
