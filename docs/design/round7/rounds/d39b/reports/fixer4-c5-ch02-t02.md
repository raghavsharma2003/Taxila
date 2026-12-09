# Fixer 4: c5-maths-ch02-t02

**B1, s1 c3 `simpler`:** "Line ko roti socho; 1/5 ka hissa 0 se kahan tak jayega, dhoondo." → "Chhota fraction 0 ke paas; 1/5 ko is mark se milao." On screen: the line from 0 to 1 in 3 gaps, first mark drawn with no label. The checker refuses "1/3" here. At most 12 words, because offtopic 36 adds the 28-word prompt (the turn is now 43).
- s1c3-wa-mark_par 20: before it, "…yaani 1/3; ab socho 1/5 isse pehle aayega ya aage." After it, "Haan, sahi hai: pehla mark 1/3 hai…". It does not ask for 1/3.
- f3-s1c3-mark-pn 20: the same turn before it; after it, "Is sawaal ka sahi jawab: mark se pehle…".
- s1c3-pn 18: before it is the card; after it, the told answer.
- offtopic 36 (also f4-s1c3-rem-then-aage 32): before it, "Aage tab hota jab 1/5 ka gap is pehle gap se lamba hota; socho 5 gap…". After it, "Haan, pehle tum try karo." It takes a new way in (smaller is nearer 0), not the gap help reworded.

**B2, s2 `yourStep.whyAlt`:** "Neeche dono ka 8 hai, toh hisse ek size ke; par Meena ke 5 aur Raju ke 3, toh khaana barabar nahi." → "Line par 0 se chalo: 3/8 ka mark pehle aata hai, 5/8 ka baad mein, toh 0 se 3/8 tak ka hissa chhota hai. Isliye Raju ne kam khaya." The held board is the answer board, with 3/8 and 5/8 marked. Heard at s2ys-pn 38 and f4-s2ys-pn-nahi 38.

**C, s3 e1:** "aise 3 kitne" → "aise 3 milkar kitna". Heard at s3e1-pn 46, f3-s3e1-wa 48 and two t- drives.

**Checks:** the checker in plain, `--standard`, `--d36` and `--all` modes exits 0 with the same output as before. The walk and `check-run` exit 0, and `check-run` matches the fourth read. Across 118 drives, the only diffs are the changed sentences plus one verdict rotation from the walk (s2ys-pn 43). No turn is over 45 words. The two regenerated files were restored.

**Keys re-solved:** "mark se pehle" (1/5 < 1/3), "Raju" (3/8 < 5/8), 3/8.

**For the walk order (R4):** s1c3-wa-mark_par 20, f3-s1c3-mark-pn 20 and f4-…32 end on "Ab tum batao." with the question unsaid.

**Commits:** see the commit log under this report's path.

**A fifth reader should hear:** offtopic 36; f4-s1c3-rem-then-aage 30–32; s1c3-wa-mark_par 20; s1c3-pn 18; s2ys-pn 36–38; s3e1-pn 46.
