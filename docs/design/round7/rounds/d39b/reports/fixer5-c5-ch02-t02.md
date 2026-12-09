# Fixer 5: c5-maths-ch02-t02, s1 c3 `simpler`

**Struck** (hand-walked first; scratch `fix5/candidates.md`):
- A. Sharing: `remediation[0]` is laddoo sharing, heard right after P1 on "aage" (the same way in twice).
- B. Cutting the gap: a fifth is not a cut of a third.
- C. Walkers: "kadam" and a bare 5 are refused; it is e3's move.
- D. Ending on the card's question: asked twice at P1 and P2.
- E. "jo kam pade… is mark tak nahi pahunchta": one branch only.
- F. "…1/5 ke 3 gap 1 se pehle rukenge ya aage.": walked. "1 se pehle" gets "Nahi, yeh theek nahi hai" (R3).

**Chosen:** "Is pehle gap jaise 3 gap 1 tak jaate hain; 1/5 ke 3 gap jodkar socho, toh mark ka jawab milega." Three of the first gap make 1, and three fifths fall short of it. That decides which is smaller; the help ends on the mark and poses no choice.

**Heard** (held: the one 3-gap line):
- P1, s1c3-pn 16/18/20: bare card / help + reask / "Is sawaal ka sahi jawab: mark se pehle…". After "aage", the laddoo remediation follows (f5-s1c3-pn-aage 20).
- P2, offtopic 34–36/38: whyAlt "…socho 5 gap kaise honge…" then "aage" / verdict + help + whole card, 45 words / "Haan, pehle tum try karo." Also f4-s1c3-rem-then-aage 30/32/34.
- P3, s1c3-wa-mark_par 18/20/22: "…yaani 1/3; ab socho 1/5 isse pehle aayega ya aage." / help + "Ab tum batao." / "Haan, sahi hai: pehla mark 1/3 hai…". At f5-s1c3-mark-pehle, "pehle" is taken.

**Card prompt** (key, accept, board, askWhole, named answer, `hindi` and `reask` unchanged):
- Old: "Line 0 se 1 tak 3 barabar gap mein bati hai, aur pehle mark par koi number nahi likha. 1/5 is mark se pehle aayega ya aage?"
- New: "0 se 1 tak 3 barabar gap hain; pehla mark dekho. 1/5 is mark se pehle aayega ya aage?"
- Re-solved: 3/5 < 1, so 1/5 < 1/3: "mark se pehle".

**C:** "0 se 3/8 tak ka hissa chhota" → "…ki doori chhoti" (the chapter's word). Heard at s2ys-pn 38 and f4-s2ys-pn-nahi 38.

**Checks:**
- Checker (plain, `--standard`, `--d36`, `--all`): exit 0, identical.
- Walk and `check-run`: exit 0, identical to the fifth read.
- 123 drives (the fifth reader's, rewrite-2's teach-back variants, `drives/c5-ch02-t02-fixer-5.json`): earlier drives' flags unchanged. New drives carry only flags s1c3-wa-mark_par already has.
- Turn length: nothing new over 45; two 49-word returns are now under 45.
- Tests: `r7-learning-d9.test.mjs:17` pins the old prompt words "pehle mark par koi number nahi likha" (new: "pehla mark dekho"). The rule it holds (mark named in words, no "?") passes. The `r8-picture-turn` P6 `wholes@1` pin was already failing.

**For the walk order (R4):** at P3 and f4 32, "Ab tum batao." follows with the question unsaid.

**Commits:** 7011bf5b0 (script, drives); e4f7cf1c3 and this trim (report).
