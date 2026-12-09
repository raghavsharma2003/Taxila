# Seventh read: c4-ch03-t01, staged (d41 S4)

Diff fe505340e..6ef642023 (cfdecae48, 23c57bc18). Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r7-c4-ch03-t01/`. Drives `drv/{right,hright,wrong,hwrong}.json`: every option card and the three yourSteps, by inventory, plain and after the Hindi form (268 lessons).

**Walk:** matrix rc 0, check rc 1; only steering 16 (M4). **Modes:** six rc 0; `--d32 --standard` exactly the three M8a rows. `--all` rc 0.

## Findings
- **A1. Right yes/no replies marked WRONG by code ("Nahi, yeh jawab nahi hai").**
  - s1 e1 `skills[0].explain[0]`: "haan, rahega", "ek bachcha akela rahega" (s1e1-r-haan_rahega 4); after Hindi "haan, reh jaayega" (hr 6).
  - s3 c1 `skills[2].checks[0]`, which asks "baat sach hai?": "sach hai", "haan, sach hai", "14 even hai" (s3c1-r-sach_hai 48); after Hindi "haan, theek hai" (hr 50).
  - Bare corrections: s2 c1 "50 even hai" (32); s3 e2 "15 hoga" (42).
  - Accept lists must take these, and what the Hindi forms and reasks invite.
- **A2. Right replies unheard: bare reask; after the Hindi form, the false "pichhle sawaal par wapas".**
  - s3 e2: "nahi ho sakta" (42, h 44).
  - s2 c1: "galat hai", "sahi nahi hai" (32); after Hindi "theek nahi hai" (h 34).
  - s3 e1: "sab jodi mein hain" (40); after Hindi "nahi raha" (h 42).
  - s1 e2: "9 odd hai" (6). s1 e3 and s2 c3 take "0/20 even hai". I checked: this was not caused by the new wrong form.
  - After Hindi only: s3 c1 "theek hai", s2 e2 "odd wali taraf", s3 yourStep "kul aam odd honge".
- **A3. Wrong picks with no verdict (S4-R8).**
  - The three yourSteps have no named wrong answer. The live six name one at every yourStep.
    - "even" gets a bare reask: s1w 12, s2w 30, s3w 46.
    - s3 step 1 "odd" gets the same (44).
  - s1 e3 and s2 c3: "in mein se koi bhi nahi" is their own Hindi form's option and is unheard (h 10, h 38).
  - Also unheard: s1 e1 "nahi, koi akela nahi", s2 e1 "36 odd hai", s3 c1 "nahi, sach nahi hai".
- **B1. Gated `reaskRunning` on Hindi forms.**
  - s1 e2, s1 yourStep, s2 e3 and s2 yourStep end on the card's own question word for word ("9 odd hai ya even?"), at hr rows 6, 12, 26, 30.
  - The other Hindi forms ask in other words and do not fire.
- **B2. New reasons are said again in the next turn's confirm.**
  - s3 e2: "par 9 ka ek aam akela rehta hai", then "par 9 ka 1 aam akela rehta hai" (s3e2-w-haan 42→44).
  - s2 c3 and s2 e2: the same two facts, reordered.
  - Each reason must say something the confirm does not.

Heard and true: s1 c2 and s2 c2.
- Every right form is taken, plain and after the Hindi form (23 and 7).
- Every named wrong form gets a verdict and its reason.
- No named wrong form holds a right reply's content words.
- Boards draw the options alike: no lean.

## Sixth reader's rows
| row | verdict | at |
|---|---|---|
| A1 s1 c2 right forms | cured | s1c2-r-*, -hr-* |
| A2 s1 c2 "koi nahi" | cured | s1c2-hw-koi_nahi 18 |
| A3 s1 e2, s1 e3, s2 c3 | cured; Hindi "in mein se koi bhi nahi" not (A3) | e3-w-odd 8, c3-w-odd 36 |
| C1 confirm repeats pick | not cured (fixer: W4); stays C | |

## For the walk order
- Steering 16 (M4).
- `skillRemediation` on named wrong picks (M13, order 057 A3): s1c2-w-* 16, s2c2-w-* 34, s1e3-w-odd 8, s2c3-w-odd 36.
- `whyAltNoMiss` (gated) at s1c2-w-15_waala_group 16:
  - The classifier hears "15 waala group" as the named pick, but the predicate does not.
  - The form cannot be listed, because then the right reply "14 waala group" goes unheard (value_names_wrong).
  - The same kind as M13.
- "Ab tum batao, main sun rahi hoon." with the question unsaid, after a Hindi form (s1c2-hw-doosre_ki 18).
- No false return after a Hindi form where the script names the pick. Each one seen follows an untaken form (A2, A3).

Ready for a judged run: no (A1 `skills[0].explain[0]`, `skills[2].checks[0]`, `skills[1].checks[0]`, `skills[2].explain[1]`; A2; A3 the three `workedExample.yourStep`, `skills[2].workedExample.steps[0]`, `skills[0].explain[2]`, `skills[1].checks[2]`; B1; B2)
