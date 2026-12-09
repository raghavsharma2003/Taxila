# Third read: c5-maths-ch05-t01 (c5-ch05-t01), staged, round d41 S5

Heard: 08d5471c, 99244270. Rows: scratch `r3-c5-ch05-t01/`, walk `m/`, drives `d/`, `d2/`, `d3/` (the second reader's nine, plus 31 over every changed card).

**Gate**
- Walk: rc 0/0, gated 0, 17 pending.
- M9:
  - `--standard` alone and with `--d33`, `--d34` or `--d35`: 0.
  - Plain and `--d36`: the 8 quick lines only.
  - `--d32`: the 3 rule-7 lines.
  - `--all`: 0.
- **3. S5-5**, classifyFast on every changed card:
  - Keys and accept forms grade correct, named answers misconception, nothing wrong grades right.
  - "1000 m" (s1 step 1), "6200 m" (s2 e3) and "kuch secondon ka" (s3 c1) go to the model.

## The three named
**1. PICTURE_NONE: agree with all three.**
- s1 step 1 ("metre"): another number by the same method is drawn in metres, which names the unit.
- s2 step 1 ("4 km"): another mixed length shows its km part changed, so the analogy picks "4 km".
- s3 e2 ("kam"): the board already draws the scale.
  - Any height drawn against 1 km shows "kam"; a distance over 1 km leans to "zyada".
  - M10 does not apply: these are worked steps and an explain card.

**2. skillRemediation: the predicate's (M4), not an A.** Rows: e2cm2000 6/8/10, c2cm3000 16/18/20, e3six2 26/28/30, e3pic 28/30.
- By design (to-brain 053 F) a `wrongAnswers` entry has no mix-up id and gets its own reason (classify.js 857, state.js 1307). The predicate does not read `wrongNamed` (d26-predicates.mjs 121–136).
- She hears her own mistake each time (rows 6, 16, 26).
- No field cures it at no cost:
  - `wrongIfMis` sends these answers to remediations that do not speak to them (the old B3/B4).
  - c2, a check, must target a mix-up s1 remediates (script.js 90, 110); only km-100m fits "3000 cm".
  - Dropping e2's and e3's `targets` would hide the rows (R4).
  - Naming 1 m = 100 cm in the remediation gives e2's re-posed answer away (R6).
- For the walk order: the predicate skips `wrongNamed ≥ 1`.

## B
- **B5 not cured** (e2cm2000 6): "…2 m nahi; har metre ke saath sirf sau cm judte hain."
  - The clause repeats the point (row 4) and the simpler (row 10).
  - The pointAlt and the simpler (rows 8, 10, unchanged) give one rule back to back: "1 m = 100 cm" heard four times.
  - The reason must stop at what her answer shows ("20 m, 2 m nahi"). The pointAlt or the simpler needs another way in.

## C
- s2 c3: "Ek gaon ki sadak… Gaon ki sadak kitne km ki hai?" names the road twice (h_s2c2 36).
- s1 c2: the Hindi form says "kapda", the card and its reason "parda" (h_s1c2 16–18).
- s3 c1: the Hindi form says "darakht", and the form it invites ("kuch secondon ka") goes to the model.
- Not of this diff: the driver's bare "haan" at the teachback fires cardWholeAfterTryOrYes (tb18 56).

## Second reader's rows
| row | verdict | where |
|---|---|---|
| A1 | cured | ownfive 12 |
| B1 | cured | stuck 8, steering 8 |
| B2 | cured | e3pic 26 |
| B3 | cured; on the list (agreed) | s3e2pic 42 |
| B4 | cured | e3six2 26 |
| B5 | c2 cured; e2 not | c2cm3000 16; e2cm2000 6, 10 |
| B6 | cured | s1step1 10–12 |
| B7 | cured | c2cm3000 16, s1c3pic 18 |
| C | cured | s1c3pic 18 |

**Ready for a judged run: no.** B5 stands in the way: one clause of e2's reason, and the pointAlt or the simpler.
