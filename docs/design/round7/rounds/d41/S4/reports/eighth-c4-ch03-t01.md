# Eighth read: c4-ch03-t01, staged (d41 S4)

Diff 6ef642023..771297290 (cbda7b299, 583ff8136). Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r8-c4-ch03-t01/`; drives `drv/d.json`, `drv/d2.json` (83 lessons, forms the inventory did not send). Row = child row.

**Walk:** check rc 1, only steering 16 (M4). **Modes:** six rc 0; `--d32` the three M8a rows; `--all` 0.

## Findings
**A1. Right replies are marked WRONG or get no verdict.** The matcher takes whole forms only. "nahi" is taken but "nahi bacha" is not, so forms with the question's own verb are missing.
- s3 e1: "nahi bacha", "koi nahi bacha" get a bare reask (39). After the Hindi form, "koi bhi nahi raha" gets a false return (41).
- s3 e2: "sahi nahi hai", "nahi, sahi nahi ho sakta" get a bare reask (41).
- s3 c1: the new reask's "haan, maan lein" and "maan sakte hain" are marked WRONG (47). This is cured by something worse.
- s1 rem1.then: "theek hai", the Hindi form's own words, gets no verdict (19, 21). "poori banengi" is marked WRONG (19).
- s1 rem0.then: "nahi, sahi nahi hai" gets a bare reask (9).
- s1 c3 and s3 rem0.then: "koi nahi bachegi" (17) and "koi nahi bachega" (41) get a bare reask.
- s1 e1: "haan, ek bachcha akela rahega" is marked WRONG (3, 5). "haan, koi bachcha akela reh jaayega", the Hindi form's own words, gets no verdict (5).
- s2 c1: "nahi, 50 odd nahi hai" gets a bare reask (31).

**A2. Wrong short forms get no verdict.** s1 e1 "nahi rahega" (3); s3 c1 "nahi, theek nahi hai" (47); s3 e2 "haan, sahi ho sakta hai" (41).

**A3. s3 e2 "15 hoga" hears "Nahi, yeh jawab nahi hai" (41).**
- s1/c2 says 14 and 15 only as group sizes and never gives 9 + 6. So the checker's refusal is mechanical, not rule 10 in substance.
- The script still cannot take the right correction with these numbers. It is the script's to cure by new numbers (R7): no earlier line says the miscount and the total together. Accept "N hoga" with them, and blind-solve again. The checker stays as it is.

**B1. s1 e3 asks two questions:** "kya koi laddoo akela bachega, yeh socho. 0 odd hai, even hai, ya…?" "koi nahi bachega" gets a bare reask (7), and a bare "koi nahi" is the named Neither (M16).

**C1.** The s2 asked step names no wrong option ("sau").

## Seventh reader's rows
| row | verdict | at |
|---|---|---|
| A1 | cured, except "15 hoga" (A3) | b-s3c1 47–49 |
| A2 | its forms cured; the kind is not (A1) | fixer's drives |
| A3 | own steps and "koi bhi nahi" cured; s3 step "odd" is the walk's | b-s1w 11, b-s3w 45, b-s1e3 7 |
| B1 | cured | reaskRunning 0 |
| B2 | cured | steady 247→253 |

The asked steps' named picks are the walk's: `scriptStepAskItem` (`server/director/script.js:422`) carries no `wrongAnswers`, so "sau" and "odd" get a bare reask (27, 43).

## For the walk order
- Steering 16 (M4).
- `skillRemediation` and `whyAltNoMiss` on named picks (M13).
- "Ab tum batao" with the question unsaid after a Hindi form (21, 5).
- An asked step's named wrong answer is not read.

## Replies the grader marks wrong
- s3 e2 "14 nahi, 15" (41).

Ready for a judged run: no (A1 at s3 e1, s3 e2, s3 c1, s1 rem0/rem1 then, s1 c3, s3 rem0 then, s1 e1, s2 c1; A2; A3 s3 e2; B1 s1 e3)
