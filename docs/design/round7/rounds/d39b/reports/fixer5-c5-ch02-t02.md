# Fixer 5: c5-maths-ch02-t02, s1 c3 `simpler`

**Struck** (hand-walked at P1, P2 and P3 first; scratch `fix5/candidates.md`):
- A. Sharing on a ribbon: `remediation[0]` is laddoo sharing, heard the turn after P1 on "aage" (the same way in twice). It also needs a bare 5 or tells "zyada log".
- B. Cutting the first gap: a fifth is not a cut of a third.
- C. Two walkers: "kadam" is refused, a bare 5 too, and it is e3's own move.
- D. Ending on the card's question: at P1 and P2 the turn asks it twice.
- E. "jo kam pade, uska ek gap is mark tak nahi pahunchta": names one branch only.
- F. "…socho, 1/5 ke 3 gap 1 se pehle rukenge ya aage.": tried in the walk. "1 se pehle", the natural reply, is refused ("Nahi, yeh theek nahi hai"; the grader compares word sets and numbers). That is R3.

**Chosen:** "Is pehle gap jaise 3 gap 1 tak jaate hain; 1/5 ke 3 gap jodkar socho, toh mark ka jawab milega." The move: three of the first gap make 1, and three 1/5 gaps fall short of 1 (five make 1). That decides which is smaller, ending on the mark with no choice of its own.

**Heard** (held: the one 3-gap line):
- P1, s1c3-pn 16/18/20: the bare card / help + reask / "Is sawaal ka sahi jawab: mark se pehle, kyunki…". On "aage" (f5-s1c3-pn-aage 20) the laddoo remediation follows, a different way in.
- P2, offtopic 34–36/38: whyAlt "…socho 5 gap kaise honge, phir jagah batao", then "aage" / "Yeh jawab sahi nahi hai." + help + whole card, 45 words / "Haan, pehle tum try karo." Same at f4-s1c3-rem-then-aage 30/32/34.
- P3, s1c3-wa-mark_par 18/20/22: "…yaani 1/3; ab socho 1/5 isse pehle aayega ya aage." / help + "Ab tum batao." / "Haan, sahi hai: pehla mark 1/3 hai…". f5-s1c3-mark-pehle: "pehle" is taken.

**Card prompt** (shortened so the whole card fits in P2's turn; question, key, accept list, board, askWhole and named answer unchanged; `hindi` and `reask` unchanged):
- Old (27 words): "Line 0 se 1 tak 3 barabar gap mein bati hai, aur pehle mark par koi number nahi likha. 1/5 is mark se pehle aayega ya aage?"
- New (19 words): "0 se 1 tak 3 barabar gap hain; pehla mark dekho. 1/5 is mark se pehle aayega ya aage?"
- Re-solved: the mark is 1/3. Three fifths (3/5) are less than three thirds (1), so 1/5 < 1/3, and the key "mark se pehle" stands.

**C:** "0 se 3/8 tak ka hissa chhota" → "…ki doori chhoti" ("doori" is the chapter's word; the gender follows it). Heard at s2ys-pn 38 and f4-s2ys-pn-nahi 38.

**Checks:**
- Checker (plain, `--standard`, `--d36`, `--all`): exit 0, output identical.
- Walk and `check-run`: exit 0, output identical to the fifth read.
- 123 drives (the fifth reader's 118, rewrite-2's two teach-back variants, and `drives/c5-ch02-t02-fixer-5.json`): every earlier drive keeps its flags. The new drives carry only the flags s1c3-wa-mark_par already carries.
- Turn length: nothing over 45 is new. Two 49-word returns are now under 45.
- Tests: `r7-learning-d9.test.mjs:17` pins the old words "pehle mark par koi number nahi likha" (new: "pehla mark dekho"). The rule it holds (the mark named in words, no spoken "?") passes. `r8-picture-turn` P6 `wholes@1` fails as it already did.

**For the walk order (R4):** at P3 and f4 32, "Ab tum batao." follows the help with the question unsaid. The help now ends on the mark.

**Commits:** 7011bf5b0 (script, drive file), and this report.
