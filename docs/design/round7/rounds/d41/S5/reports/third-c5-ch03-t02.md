# Third read: c5-maths-ch03-t02 (c5-ch03-t02), d41 S5

Diff fd6ebee3..ed658cef (fixer report 9ae65ed8). Rows: my walk (scratch `r3-c5-ch03-t02/m`) and drives (`d/`, `d2/`).
- Gated rows: steering 16 and stuck 52 only (M4).
- New pending row: stuck 16 vpcWhole, 66 words.
- Checker: plain and --d36 show only the quick lines, --d32 the 4 rule-7 lines, and the rest exit 0.

## A
- **A1. s3 c1 (and s1 e3): her answer in the card's own words grades wrong.**
  - s3 c1 asks "…ek hi type ke hain, haan ya nahi?" in its prompt, its reask and its new Hindi form.
  - Each of these hears "Nahi, yeh jawab nahi hai.": "ek hi type" (x_s3c1_ekhi 47–48), "dono ek hi type ke hain" (n_s3c1_type2 47–48), "ek hi type ke hain" (n_s3c1_type 49–50) and "hain" (n_s3c1_hain 47–48).
  - At s1 e3 the new form asks "…jaise hain, haan ya nahi?", and "hain" grades wrong there too (n_s1e3_hain 9–10).
  - The accept lists must take these forms; then probe that "nahi hain" still grades wrong.

## B
- **B1. s2 rem[1].sayAlt repeats the say.** It is the then-card's second help rung (help.js `then_card`).
  - Now: "sirf chaukhat par baithi bhuja right angle banati hai…" (n_s2rem1 38).
  - The say at 34 already said "kinaare par bilkul mile, sirf tabhi right angle hai".
  - The card asks "Acute kaunsa, P ya Q?". The old sayAlt's "andar ruke toh chhota" was the ladder's only lead to P, and it is gone.
  - The sayAlt must let her pick the smaller corner, true on the e1 path and the c3 path.

## C
- C1. At rem[0].then, "A aur C" gets only C's reason (n_rem0_AC 8).
- C2. The first sentence of s2 c1.simpler repeats the range said two turns before (steady 54, 58 → 60).
- C3. Hindi forms: "mude kaagaz ka paper corner" (the paper twice), "sataao" (heard as "tease"), "munh" for facing, "sapaat" (new).
- C4. "haan obtuse hai" at s2 e3 and c1 grades incorrect rather than as the misconception. Naming it costs nothing: `wrongIfMis` takes a list (G8), and my probe graded it as the misconception.

## The second read's rows
| Row | Verdict |
|---|---|
| A1 | cured: g_rem0B 7–8 says "Haan, bilkul theek"; "A aur B" and "C" each get their own reason |
| A2 | cured (g_s1e3 9–10); new A1 |
| A3 | cured (x_s1c2_chaaron 17–18) |
| B1 | cured (hc0–17, hs0–2); C3 |
| B2 | cured (steady 48–50) |
| B3 | cured (offtopic 54, steady 56); C2 |
| B4 | cured (steady 84–86) |
| B5 | the say is cured (offtopic 74); the sayAlt is cured by something worse (B1) |
| B6 | cured (g_rem0C 8) |
| B7 | cured (stuck 16) |
| C1, C2, C4 | cured (steady 40, offtopic 76, ps0 10) |

**Ready for a judged run: no.** A1 and B1 stand in the way.
