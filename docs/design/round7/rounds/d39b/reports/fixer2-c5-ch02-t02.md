# Second fixer: c5-maths-ch02-t02 (from the second read, aaa336f63)

Every A and B fixed; none left. Rows: my final walk and drives ("f2-": `drives/c5-ch02-t02-fixer-2.json`).

| Row | New | Heard |
|---|---|---|
| A1 s1 c2 `hindi` | "…Sabse chhota pehle aur sabse bada aakhir mein rakho, toh kaunsa pehle aayega, …?" | m-s1c2-hindi 16 |
| B1 | "4/7 bada hai: …" → "4/7 zero se 4 gap door hai, 2/7 sirf 2, isliye 4/7 bada"; s2 c1 → "Ben ka 3/5 aadhe se aage hai, …, isliye zyada Ben ke paas"; same shape, s3 c2 → "Imran ke hisse do guna bade hain, isliye zyada usne liya" | stuck 68; steady 78, 110; told: s2e2-pn 30, s2c1-pn 38, f2-s3c2-pn 58 |
| B2 s3 e3 | `whyAlt` "Neeche ka 9 zyada hai, isse hisse zyada bante hain, bade nahi; …"; `simpler` "Dono patti par shuru se do-do hisse gino, aur dekho kis patti mein ungli aage pahunchi." | m-s3e3-why 50, 52 |
| B2 s2 e3 | `whyAlt` "Sirf neeche ka 5 mat dekho; 3/5 aur 1/5 mein upar ka number alag hai. …" | m-s2e3-ungli 30, 32; steady 60 |
| B2 s3 e1 | point's `simpler` "…doosri mein rangeen utne hi, par kul hisse badal gaye. Socho, fraction ka kaunsa number badlega." | s3e1-pn 44, 46 |
| B2 s2 worked `simpler` | "Socho, Meena aur Raju ek-ek hissa saath-saath khaate hain, …: jo pehle ruk gaya, usne kam khaya." | s2ys-pn 34, 36 |
| B3 s2 rem1 then | "…dono rang lambai mein milao." → "…board par 6 mein kati patti ke do hisse ek bade hisse se naapo." (held: unshaded bars) | m-s2rem1-why 30 |
| B3 s3 c3 | `pictureBoard` shades the parts left (6, 8), as the answer board; "Har pizza ke bache hue hisse rangeen hain; jo hissa kha liya, woh khaali hai." | r-s3c3-pic 58, 62 |
| B3 s1 c1 | `pictureBoard`, caption removed: the first picture is the strips beside the rotis (`held.layout` split) | r-s1c1-pic 14 |
| B4 | s3 rem2 then → "4/5 mein khaali 1/5 hai, 5/6 mein bas 1/6, isliye 5/6 ko kam juice lagega"; s1 c3 → "Socho is mark par kaunsa number aayega, …" | s3c3-mis 68; offtopic 36 |
| B5 | s3 e4 → "2/4 aadha hai, yaani 4/8, 5/8 se pehle" ("aadha" is accepted); s2 e1 → "pehli 2/7 thi; ab 4 hisse rangeen hain, toh upar 4 aata hai: 4/7" | s3e4-pn 54, steady 96; s2e1-pn 28 |
| B6 s2 c0 `hindi` | "…Pinky ne 1/6 kha liya aur uske bhai ne 4/6; bhai ne Pinky se kitne hisse zyada khaye?" | m-s2c0-hindi 34 |

**Length:** s3c3-mis 68 and m-s3rem2-pic 64 are 54 words (were 47): verdict 3, reason 15, return 6, the c3 card whole 30 (the walk's, on a return). The checker needs both glasses' fractions in that reason (W8). Every other changed turn: 45 or fewer.

**C fixed:** s2 rem2 `sayAlt` caption "Dono race … baaki" → "Dono almari … khaali"; s3 rem2 then `viewCaption` (m-s3rem2-pic 60: 47 → 44); s1 e1 `why` "8 sirf hisson ki ginti hai" (steady 12). **Left:** almari repeats the dibbe case; m-s2rem1-why 34 (48), m-s3rem1-say 58 (52).

**Not mine, nothing changed:** "asked steps name no wrong answer" and "For the walk order" (`scriptStepAskItem` does not read a step's `wrongIfMis`).

**Keys:** the 17 cards touched solved again; no key or accept list changed.

**Checks:** checker plain, `--standard`, `--d36`, `--all` exit 0, output identical. Walk exit 0; `check-run` exit 0, counts unchanged; earlier drive files' `check-run` lines identical. Tests, 113 files: 1671 pass, 5 fail: the first fixer's five pins, same values (`r8-picture-turn:99` still `wholes@1` 27/27).

**Commits:** 36aedb35a, fc6b002ce, bb7656c1b, 44dc4d242, and this report's last.

**A third reader first:** steady 60 (the new `whyAlt` is on the steady path); s3c3-mis 68; s3e1-pn 46 (only the first strip is up); steady 96; r-s1c1-pic 16 (`simpler` says "socho" of a roti now drawn; not cited, left).
