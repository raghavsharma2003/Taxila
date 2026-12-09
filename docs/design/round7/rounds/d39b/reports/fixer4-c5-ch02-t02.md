# Fixer 4: c5-maths-ch02-t02

**B1, s1 c3 `simpler`:** "Line ko roti socho; 1/5 ka hissa 0 se kahan tak jayega, dhoondo." → "Chhota fraction 0 ke paas; 1/5 ko is mark se milao." The new way in is size against place: the smaller fraction is nearer 0, and she compares 1/5 with the drawn mark. The move left to her is deciding that 1/5 is smaller, then saying before or after. On screen: the line from 0 to 1 in 3 gaps, with the first mark drawn and no label on it (`fraction-line@1` den 3 mark 1). The checker refuses "1/3" here because it is not among the givens, so the help names "is mark". Word cap: at offtopic 36 the walk adds the 28-word prompt, so 12 words at most (the turn is now 43).
- s1c3-wa-mark_par 18→20→22: before it, "…yaani 1/3; ab socho 1/5 isse pehle aayega ya aage." After it, "Haan, sahi hai: pehla mark 1/3 hai; 1/5 ka gap usse chhota…". It does not ask for the 1/3.
- f3-s1c3-mark-pn 18→20→22: the same turn before it; after it, the told answer "Is sawaal ka sahi jawab: mark se pehle, kyunki…".
- s1c3-pn 16→18→20: before it is the card; after it, the told answer.
- offtopic 34→36→38: before it, "Aage tab hota jab 1/5 ka gap is pehle gap se lamba hota; socho 5 gap kaise honge…". After it, "Haan, pehle tum try karo." It is not that help reworded. Also driven: f4-s1c3-rem-then-aage 30→32.

**B2, s2 `yourStep.whyAlt`:** "Neeche dono ka 8 hai, toh hisse ek size ke; par Meena ke 5 aur Raju ke 3, toh khaana barabar nahi." → "Line par 0 se chalo: 3/8 ka mark pehle aata hai, 5/8 ka baad mein, toh 0 se 3/8 tak ka hissa chhota hai. Isliye Raju ne kam khaya." The held board (pageParts) is the answer board, with the 3/8 and 5/8 marks labelled. Heard at s2ys-pn 38 and f4-s2ys-pn-nahi 38 (33 words). `why` is unchanged.

**C, s3 e1 `simpler`:** "…aur aise 3 kitne." → "…aur aise 3 milkar kitna." Heard at s3e1-pn 46, f3-s3e1-wa 48, t-s3e1-chk2 46 and t-s3e1-point 48 (40 to 43 words).

**Checks:** the checker in plain, `--standard` and `--d36` modes and `--all` exits 0, with output identical to before. The walk exits 0. The `check-run` output is identical to the fourth read's. 118 drives ran. Compared with the fourth read, only rows that hold the changed sentences differ, plus one verdict-form rotation at s2ys-pn 43, which comes from the walk. No old sentence is heard anywhere. The two regenerated files were restored after every walk.

**Keys re-solved:** s1 c3: mark = 1/3 > 1/5, so "mark se pehle". s2 yourStep: 3/8 < 5/8, so "Raju". s3 e1: three 1/8 parts, so 3/8.

**For the walk order (R4):** s1c3-wa-mark_par 20, f3-s1c3-mark-pn 20 and f4-s1c3-rem-then-aage 32 end on "Ab tum batao." or "Ab tumhari baari…", with the question unsaid. With a 12-word cap, the help cannot also carry "pehle ya aage".

**Drives added:** `drives/c5-ch02-t02-fixer-4.json`.

**A fifth reader should hear:** offtopic 36; f4-s1c3-rem-then-aage 30–32; s1c3-wa-mark_par 18–20; s1c3-pn 18; s2ys-pn 36–38; s3e1-pn 46.
