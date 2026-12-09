# Fixer, fifth pass, d41 S7: c7-ch05-t02 (ruling S12, main's M20: no letter options)

The old → new list is under "Fixer, fifth pass" in `../changes/c7-ch05-t02.md`. The walk is at `/tmp/claude-0/s/312180774066/scratchpad/s7/fixer5-c7-ch05-t02/walk/`.

## New labels
- **s1 remediation[0].then:** "Pair A / Pair B" became "pehli jodi / doosri jodi".
  - The key is "doosri jodi"; wrongIfMis is "pehli jodi".
  - Accept: doosri, doosri wali, doosri wali jodi, doosri jodi hai, doosra, doosra pair, second, second pair, the second pair, the second one.
- **s2 remediation[0].then:** "crossing A / crossing B" became "pehli crossing / doosri crossing".
  - The key is "doosri crossing"; wrongIfMis is "pehli crossing".
  - Accept adds "tirchhi wali" and "dono tirchhi wali".
- **Rewritten on both cards:** prompt, Hindi form, reask, board and answer-board titles, picture titles and caption, why, whyShort, whyAlt and viewCaption.
- **s1 then.simpler:** says "jodi" in place of "pair", so the card uses one name.
- The remediation say, sayAlt and simpler never named A or B, so they are unchanged.

## Grader probe
I ran this in a temporary, untracked copy of `tests/r8-script-cards-hear.test.mjs` and deleted it after. The script's own cards were graded with `grade(it, f)`.

| card | the key's forms | the other option's forms | bare words |
|---|---|---|---|
| s1 then | 9 of 9 correct (doosri, doosri jodi, doosri wali, second, second pair, doosra pair, "mujhe lagta hai doosri", …) | 8 of 8 not correct: pehli jodi is misconception; pehli and pehli wali are incorrect; first, first pair and pehla pair go to the model | jodi, wala, wali, hoga, pair, crossing, kaunsi: all go to the model |
| s2 then | 8 of 8 correct (including tirchhi wali) | 8 of 8 not correct: pehli crossing is misconception, the rest go to the model | the same: all go to the model |

## Walls
Run on a scratch copy with STAGED = ["c7-maths-ch05-t02"] and the two count asserts removed, then deleted:
- G4: pass.
- W3: pass, with 64 word-keyed cards and 11,704 dressed wrong replies, none graded right.

## Keys
The meaning is kept: the parallel pair is the one with a 2 cm gap everywhere, and the perpendicular crossing is the 90° tilted one. Both were solved again.

## Checks
- `s7-member-check.mjs`, seven modes: only the four M8 cards' "no second view" rows.
- Real `--standard`: 0. `--all`: exit 0.
- Walk: only steering 16/18 is gated (M4).

## Hear first
- s1 card: steady 10–11, stuck 36–42, steering 26.
- s2 card: steady 56, offtopic 66–70.

## Sixth pass: the relabel reader's A1, B1, C (commit below)
- **A1:** the s2 then-card's Hindi form names the options as the board does and ends on "…pehli crossing ya doosri crossing?". "doosri jagah" is no longer needed. It goes to the model and is not accepted, because "jagah" could be said with either option.
- **B1:** the prompt's last question now parses to the two options. `optionsIn` reads ["pehli crossing", "doosri crossing"], so "pehli" grades misconception at s2 as it does at s1.
- **C2:** `joints.beforeRemediation[1]` "Ek doosri tarah se" became "Ek aur tarah se", one word.
- **C1:** left. It is the backTo joint "pehle wale sawaal", and no one-word cure removes it.
- **Probe:**
  - pehli, pehli wali, pehli crossing: misconception.
  - doosri, doosri crossing: correct.
  - doosri jagah, jagah, crossing, pehli jagah: model.
- **Drives re-run:**
  - s2-hindi-jagah: the Hindi form is heard.
  - s2-pehli: "pehli" is graded misconception.
- **Checks:**
  - Seven modes: only the four M8 rows.
  - Real `--standard`: 0. `--all`: 0.
  - Walk: only steering 16/18.
  - G4 and W3 walls on the scratch copy: pass.
