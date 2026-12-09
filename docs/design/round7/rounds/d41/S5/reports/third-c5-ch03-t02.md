# Third read: c5-maths-ch03-t02 (c5-ch03-t02), d41 S5

Diff fd6ebee3..ed658cef (script commit ed658cef, fixer report 9ae65ed8). Rows from my walk (scratch `r3-c5-ch03-t02/m`) and drives (`d/`, `d2/`: the second reader's 59 plus 19 new). Gated rows: steering 16 and stuck 52 only (M4). One new pending row: stuck 16 vpcWhole (66 words). Checker: plain and --d36 show only the 9 quick lines, --standard --d32 the 4 rule-7 lines, and --standard, --d33, --d34 and --d35 exit 0.

## A
- **A1. s3 c1 (and s1 e3): the card's own words, said back, grade wrong.** s3 c1 asks "Kya dono ab bhi ek hi type ke hain, haan ya nahi?" in its prompt, its reask and the new Hindi form. Each of these replies hears "Nahi, yeh jawab nahi hai.":
  - "ek hi type" (x_s3c1_ekhi 47–48);
  - "dono ek hi type ke hain" (n_s3c1_type2 47–48);
  - "ek hi type ke hain" after the Hindi form (n_s3c1_type 49–50);
  - "hain" (n_s3c1_hain 47–48).

  The new Hindi form at s1 e3 asks "…kone paper corner jaise hain, haan ya nahi?", and "hain" grades incorrect there too (n_s1e3_hain 9–10). The accept lists must take these forms, and a probe must show that "nahi hain" and "alag type" still grade wrong.

## B
- **B1. s2 rem[1].sayAlt is now the say again.** The sayAlt is the then-card's second help on every path (help.js `then_card` ladder).
  - What she hears: "sirf chaukhat par baithi bhuja right angle banati hai, chaukhat se hati hui bhuja nahi" (n_s2rem1 38). The say four turns earlier was "Woh kinaare par bilkul mile, sirf tabhi right angle hai" (34).
  - The card asks "Acute kaunsa, P ya Q?". The old sayAlt's "andar ruke toh chhota kona … bahar nikle toh bada" was the only help on the ladder that led to P. Neither then.simpler nor rem.simpler says it.
  - The sayAlt must give her a way to pick the smaller corner, and stay true on both the e1 path and the c3 path.

## C
- C1. rem[0].then: "A aur C" gets C's reason only ("Is kone mein…", n_rem0_AC 8), so her A is not heard. Fixing it costs a third wrongAnswers entry.
- C2. The first sentence of s2 c1.simpler is the range rem[0] said two turns before (steady 54, 58 → 60). Its second sentence carries the task.
- C3. Small words in the Hindi forms:
  - "mude kaagaz ka paper corner" (s1 e2, s3 rem0.then);
  - "sataao" (s2 c3), which can be heard as "tease";
  - "munh" for the way a corner faces (s3 c1);
  - "sapaat".
- C4. stuck 16: the s1 e3 point gained a word, and the turn is 66 words (vpcWhole, pending).
- "haan obtuse hai" at s2 e3 (and at c1) grades incorrect rather than as the misconception. Naming it costs nothing: `wrongIfMis` takes a list (G8), and a probe with ["yes", "haan obtuse hai"] grades it as the misconception.

## The second read's rows
| Row | Verdict |
|---|---|
| A1 B forms | cured: "B wala" is right (g_rem0B 7–8); 9 B-alone forms probe right; "A aur B" and "C" each get their own reason |
| A2 "haan, rahenge" | cured (g_s1e3 9–10); the forms' own wording, said back, is the new A1 |
| A3 chaaron | cured (x_s1c2_chaaron 17–18, x_s1c2_sk 15–16) |
| B1 Hindi names | cured (hc0–17, hs0–2: the lesson's names, every key graded right); small words remain (C3) |
| B2 own-step help | cured (steady 48–50: a task); the second rung is the problem's simpler, the walk's (k_s2own 30) |
| B3 "mod" | cured (offtopic 54, steady 56, 60); C2 |
| B4 carrom frame | cured (steady 84–86) |
| B5 "kinaare par" | say cured (offtopic 73–74, steering 41–42); sayAlt cured by something worse (B1) |
| B6 C's reason | cured (g_rem0C 8) |
| B7 point verb | cured (stuck 16) |
| C1, C2, C4 | cured (steady 40; offtopic 76; ps0 10, which draws all three angles with the tester) |

**Ready for a judged run: no.** A1 and B1 stand in the way.
