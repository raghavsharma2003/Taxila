# Fixer report: c7-maths-ch02-t01, fourth pass (S12 / M20)

**New labels**
- s3 e2: the stories are now "Meenu ki kahani" (₹30 books; key "Meenu") and "Golu ki kahani" (₹4, then 30 times;
  wrongIfMis "Golu").
- s3 c1: the stories are now "Pinki" (₹5, then all 8 times; wrongIfMis "Pinki") and "Bablu" (₹8 a day for 5 days;
  key "Bablu").
- Rewritten on both cards: the point and its mustSay, prompt, ask, reask, Hindi form, board, answer board and picture
  titles, captions, why, whyShort and whyAlt.
- Accept forms: the name, "<name> ki", "<name> ki kahani", "<name> wali", "<name> wali kahani", "<name>'s",
  "<name>'s story". No remediation named a letter.
- Keys solved again: 200 − 4 × 30 is the books story (Meenu); 30 + 5 × 8 is ₹8 for 5 days (Bablu).

**Probe** (an untracked copy of `tests/r8-script-cards-hear.test.mjs`, deleted afterwards)

| reply | e2 | c1 |
|---|---|---|
| plain forms of the key ("Meenu", "Meenu ki", "Meenu ki kahani", "Meenu wali", "Meenu hoga", "Meenu ki hai"; the same for Bablu) | correct | correct |
| "मीनू" | model | — |
| the other story, bare or with ki / wali / hoga | misconception | misconception |
| the other story with "ki kahani" | model | model |
| "kahani", "wali", "hoga", "ki", "kahani wali", "A", "B" | model (never correct) | model (never correct) |

**Checks**
- Real checker (the topic is now a member), seven modes: 0 each.
- `--all`: exits 0.
- G4 and W3 walls (the same copy, `STAGED` set to this topic, the two count asserts dropped): 25 of 25 tests pass.
- Walk gate: only steering 16 and 18 (M4).

**Rows a reader should hear:** steady 70–72 (s3 e2 and its told answer); steady 76–78 (s3 c1); then the cards' help
and picture turns in drives.
