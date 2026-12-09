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

## Fifth pass (relabel-c7-ch02-t01.md)
- **B1, e2 why.** Old: "Meenu ki kahani mein ₹30 wali 4 kitaab ₹200 mein se ghatti hain; Golu ki mein pehle ₹4 ghatte,
  phir 30 guna". New: "Meenu ki ₹30 wali 4 kitaab, yaani 4 × 30, ek saath ₹200 se ghatti; Golu ki kahani pehle ghatati,
  phir guna". Heard as the told answer at e2patanahi 42 and e2pic2 44; as a close at steady 72.
- **B1, c1 why.** Old: "Bablu ke ₹30 mein 5 din roz ₹8 judte hain; Pinki ke ₹5 judte, phir sab 8 guna". New: "Bablu ke
  5 din roz ₹8, yaani 5 × 8, ₹30 mein judte hain; Pinki ki kahani pehle jodti, phir guna". Heard at c1patanahi 46,
  c1pic2 48 and steady 78.
- **C1.** `wrongIfMis` is now ["Golu", "Golu ki kahani"] and ["Pinki", "Pinki ki kahani"]. "Golu ki kahani" now grades as
  the misconception and routes to the remediation (e2namedkahani 38).
- **C3.** "Pinki ke ₹5 judte" is gone with the new c1 why.
- **Checks.** Real checker, seven modes: 0 each. `--all`: 0. Walls on the scratch copy: 25 of 25 pass. In the probe the
  key forms grade correct; the other story, with or without "ki kahani", grades misconception; "kahani", "wali" and
  "hoga" go to the model. Walk gate: only steering 16 and 18.
