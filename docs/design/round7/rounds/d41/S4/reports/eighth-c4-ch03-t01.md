# Eighth read: c4-ch03-t01, staged (d41 S4)

Diff 6ef642023..771297290 (fixer commits cbda7b299, 583ff8136). Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r8-c4-ch03-t01/`. Drives in `drv/` (`d.json`, `d2.json`): 83 lessons, sampling forms the fixer's inventory did not send. Row = child row there.

**Walk:** check rc 1, only steering 16 (M4). **Modes:** six rc 0; `--d32` only the three M8a rows; `--all` rc 0.

## Findings
**A1. Right replies inside M16 are still marked WRONG or unheard.** The matcher takes whole forms only ("nahi" is taken, "nahi bacha" is not). So the forms that use the question's own verb or adjective are missing.
- s3 e1 ("kya koi dot akela bacha"): "nahi bacha", "koi nahi bacha", "nahi, koi nahi bacha" get a bare reask (39). After the Hindi form, "koi bhi nahi raha" gets the false "pichhle sawaal par wapas" (41).
- s3 e2 ("Kya 14 sahi ho sakta hai?"): "sahi nahi hai", "nahi, sahi nahi hai", "nahi, sahi nahi ho sakta" get a bare reask (41).
- s3 c1: the new reask (583ff8136) invites "haan, maan lein" and "maan sakte hain", and both are marked WRONG (47). "haan, maan sakte hain" gets no verdict. This is cured by something worse.
- s1 rem1.then: "theek hai", its Hindi form's own words, gets no verdict (19; after Hindi 21). "poori banengi" is marked WRONG (19).
- s1 rem0.then: "nahi, sahi nahi hai" gets a bare reask (9).
- s1 c3 and s3 rem0.then: "koi nahi bachegi", "ek bhi nahi bachegi" (17) and "koi nahi bachega" (41) get a bare reask.
- s1 e1: "haan, ek bachcha akela rahega" is marked WRONG (3; after Hindi 5). "haan, koi bachcha akela reh jaayega", the Hindi form's own words, gets no verdict (5).
- s2 c1: "50 odd nahi hai" and "nahi, 50 odd nahi hai" get a bare reask (31).

**A2. Wrong-side short forms get no verdict.**
- s1 e1 "nahi rahega" (3).
- s3 c1 "nahi, theek nahi hai" and "nahi, even nahi hai" (47).
- s3 e2 "haan, sahi ho sakta hai" gets "Ab phir se socho" (41).

**A3. s3 e2 "15 hoga" is told "Nahi, yeh jawab nahi hai" (41).** My judgement on the fixer's left row:
- The checker's refusal is mechanical. The card's question names 14, and s1/c2 says 14 and 15 as group sizes. s1/c2 never gives 9 + 6 = 15, so in substance rule 10 is not broken.
- The script still cannot take the right correction with these numbers. It is the script's to cure by new numbers (R7): a miscount and total that no earlier line says together, keyed, accepted ("N hoga", "nahi, N hoga") and blind-solved again. No change to the checker.

**B1. s1 e3 asks two questions.** "kya koi laddoo akela bachega, yeh socho. 0 odd hai, even hai, ya…?"
- An answer to the first half ("koi nahi bachega") gets a bare reask (7).
- Its bare "koi nahi" is the named Neither form.
- The card must ask one question (M16).

**C1.** The s2 asked step names no wrong option ("sau"). The walk would not read one anyway.

## Seventh reader's rows
| row | verdict | at |
|---|---|---|
| A1 | cured, except s3 e2 "15 hoga" (A3) | b-s3c1 47–49; fixer's s1e1 and s2c1 drives |
| A2 | its forms cured; the kind is not (A1) | fixer's drives |
| A3 | own steps and "in mein se koi bhi nahi" cured; s3 step "odd" is the walk's | b-s1w 11, b-s2w 29, b-s3w 45, b-s1e3 7 |
| B1 | cured (reaskRunning 0) | walk |
| B2 | cured | steady 247→253 |

The asked steps' named wrong picks are the walk's. `scriptStepAskItem` (`server/director/script.js:422`) carries no `wrongIfMis` or `wrongAnswers`. That is why "2" hears a verdict and "sau" and "odd" get a bare reask (27, 43).

## For the walk order
- Steering 16 (M4).
- `skillRemediation` and `whyAltNoMiss` on the named picks at s1 c2 and s1 e3 (M13; fixer's drives).
- "Ab tum batao" with the question unsaid after a Hindi form (s1rem1 21, s1e1 5).
- An asked step's named wrong answer is not read.

## Replies the grader marks wrong
- s3 e2 "14 nahi, 15" (41, bare reask).

Ready for a judged run: no (A1 at `skills[2].explain[0]`, `skills[2].explain[1]`, `skills[2].checks[0]`, `skills[0].remediation[0].then`, `skills[0].remediation[1].then`, `skills[0].checks[2]`, `skills[2].remediation[0].then`, `skills[0].explain[0]`, `skills[1].checks[0]`; A2; A3 `skills[2].explain[1]`; B1 `skills[0].explain[2]`)
