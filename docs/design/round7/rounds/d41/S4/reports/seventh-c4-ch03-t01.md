# Seventh read: c4-ch03-t01, staged (d41 S4)

Diff fe505340e..6ef642023. Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r7-c4-ch03-t01/`. Drives in `drv/`: 268 lessons covering every option card and yourStep, by inventory, plain (`-r`, `-w`) and after the Hindi form (`-hr`, `-hw`).

**Walk:** check rc 1, only steering 16 (M4). **Modes:** six rc 0; `--d32` only the three M8a rows; `--all` rc 0.

## Findings
- **A1. Right yes/no replies are marked WRONG by code.**
  - s1 e1: "haan, rahega" (r 4), and after the Hindi form "haan, reh jaayega" (hr 6).
  - s3 c1: "sach hai" (r 48), and after the Hindi form "haan, theek hai" (hr 50).
  - Bare corrections: s2 c1 "50 even hai" (32) and s3 e2 "15 hoga" (42).
- **A2. Right replies are unheard: a bare reask, or after the Hindi form the false "pichhle sawaal par wapas".**
  - s3 e2: "nahi ho sakta" (42, hr 44).
  - s2 c1: "galat hai" (32), "theek nahi hai" (hr 34).
  - s3 e1: "sab jodi mein hain" (40), "nahi raha" (hr 42).
  - s1 e2: "9 odd hai" (6). This gap is older than the fixer's change.
- **A3. Wrong picks get no verdict.**
  - The three yourSteps name no wrong answer: "even" gets a bare reask (12, 30, 46).
  - s3 step 1 "odd" gets the same (44).
  - s1 e3 and s2 c3: "in mein se koi bhi nahi" is unheard, though their own Hindi form offers it (hw 10, 38).
- **B1. Gated `reaskRunning` fires on four Hindi forms.** s1 e2, s2 e3 and both yourSteps' Hindi forms end on the card's own question word for word (hr 6, 12, 26, 30).
- **B2. A new reason is said again in the next turn's confirm.**
  - s3 e2: "par 9 ka ek aam akela rehta hai" comes back almost word for word (w 42→44).
  - s2 c3 and s2 e2 do the same.

Heard and true: s1 c2 and s2 c2 take every right form and give every wrong pick a verdict, plain and after Hindi. No value_names_wrong. No board leans.

## Sixth reader's rows
| row | verdict | at |
|---|---|---|
| A1 | cured | s1c2-r/hr |
| A2 | cured | hw 18 |
| A3 | cured; the Hindi form's "koi bhi nahi" is not | w 8, 36 |
| C1 | not cured (fixer's reason W4 holds) | |

## For the walk order
- Steering 16 (M4).
- `skillRemediation` fires on named wrong picks (M13): w 8, 16, 34, 36.
- `whyAltNoMiss` (gated) fires on s1c2 "15 waala group" (w 16), the same kind as M13:
  - The predicate misses that it is a named pick.
  - Listing the form would make the right reply "14 waala group" unheard.
- "Ab tum batao" with the question unsaid after a Hindi form (hw 18).
- No false return after a Hindi form where the script names the pick.

Ready for a judged run: no (A1 `skills[0].explain[0]`, `skills[2].checks[0]`, `skills[1].checks[0]`, `skills[2].explain[1]`; A2; A3 three `yourStep`, `skills[2].workedExample.steps[0]`; B1; B2)
