# Second read: c5-maths-ch02-t02 (round d39, live)

My offline walk: `check-run` exits 0, with every gated predicate at 0. The checker exits 0 in plain, `--standard` and `--d36`.
The fixer made one commit, `fa9359e1d`; I read its diff. Rows are from my walk.

## Findings

**A: none.**

**B1. offtopic 26: the s1 c2 picture is drawn in the key's order.**
- The child says: "drawing karke samjhao".
- She hears: "Yeh teen ek jaisi patti hain, … Teeno ka ek-ek hissa dekho."
- The new `pictureBoard` draws the 12, 6 and 3 strips from top to bottom. Read downwards, that is the answer: 1/12, 1/6, 1/3.
- What it must do: draw the strips in the order the card says them (3, 12, 6).

**B2. s2 c1: two help wordings end on something the card does not take (R3; no child reaches them).**
- The `simpler` would be said at a second miss, before "Jo socha hai, woh bol do." (stuck 50 shows the shape). It ends
  "…wahan liye hue hisse aadhe se aage jaate hain ya nahi": a yes/no question, and it is not clear what "wahan" means.
- The new `viewCaption` ends "dekho har patti mein beech tak kitne hisse aate hain". That asks for a count (5, "dhai"), and
  neither is accepted.
- What both must do: end on who has more cake.

**C1. steering 22: the rule is said again.** The new consequence hears the child's "1/9". But it is steering 12's `whyAlt`
said in reverse ("Ek hi dor jitne kam hisson mein bate, har hissa utna lamba").

**C2. s1 c1, s1 c2, s3 c3 (not reached): a second picture shows less than the first.** The second request draws the view.
After two rotis the view says "doosri roti abhi bani nahi"; after three strips it draws one 12-strip; after two pizzas it says
"doosra pizza abhi bana nahi".

**C3. The s3 c3 pizza picture uses colour the other way round.** It colours the missing part, while the card's own board
colours the 6 parts left. "jo kam hai" can be heard as "the smaller one".

**C4. steady 120: a filler in the goodbye.** "Theek hai, jo tumne kaha, samajh gayi.": "jo tumne kaha" adds nothing.

**C5. s2 c2 and remediation[2]'s follow-up card still share a frame.** Its `simpler` says "har patti mein ek hissa khaali
rahega"; the new then-`simpler` says "har patti mein ek aakhri hissa bina rang ke rahega". The new one ends on "10 wali",
which is accepted.

**Heard and sound:**
- stuck 12: the e1 `simpler` is over the coloured 4-bar and points to the 8-part piece.
- stuck 40: the chocolates are named by owner, in board order.
- "Is patti" is said over one bar (stuck 60, steady 40, offtopic 38).
- stuck 74: the ribbon line.
- steady 76 to 78: the help and the reason use one method, the half.
- steady 96: "aadha yaani 2/4" is true over the answer line.
- The roti picture shows two unshaded circles, in the card's order.

**Goodbye forms against R1 (`ackFits`):**
- After "theek tha", "haan" and "bore ho gaya", all three forms fit.
- After "maza aaya", only the shukriya form fits.
- After "thoda mushkil tha", the sun liya and samajh gayi forms fit.

Each form is true wherever it can be said. None of them praises, grades, calls the lesson hard or promises anything.

## The first reader's rows

| Reader's row | Now |
|---|---|
| B worked simpler pehli/doosri (stuck 40) | Cured. The fourth telling is the walk's (`ownStepWorkedHelp`). |
| B s1 c2 picture shows nothing new (offtopic 26) | Cured, with a new fault: B1. s1 c1 and s3 c3 are cured but not reached (C2, C3). |
| B s2 c1 uses two methods | Cured (steady 76 to 78). Its new endings are B2. |
| B s1 rem[0] simpler stops short (steering 22) | Cured; C1. |
| B shared frame, c2 / rem[2].then | Cured; a little remains (C5). |
| B s1 e1 simpler gives nothing (stuck 12) | Cured. |
| B (old) s3 e4 "aadha" (steady 96) | Cured. |
| B wrap.ack[1] praises (steady 120) | Cured; R1 holds; C4. |
| C "Pehli patti"; C ribbon "sirf" | Cured (stuck 60, stuck 74). |
| C bridge recap; C bottle whyAlt | Left. The then-`simpler` now brings the bottle back to the strips. |

For the walk order:
- Help that ends "Ab tum batao." or "Ab tumhari baari…" without saying the question: offtopic 26, steering 22, stuck 74.
- `thenHelpOtherBoard`: steering 18, 22.

**Ready for a judged run: yes.** There is no A. Fix B1 first, because offtopic 26 is on a walked path; then B2.
