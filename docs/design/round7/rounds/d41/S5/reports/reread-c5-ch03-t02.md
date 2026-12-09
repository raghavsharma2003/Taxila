# Second read: c5-maths-ch03-t02 (c5-ch03-t02), d41 S5

Diff ca4d89d6..fd6ebee3. The rows come from my walk (`m/`) and my drives (`d/`, `d2/`, `d3/<name>`), all in the scratch folder `rr-c5-ch03-t02/`. Walk: matrix rc=0. The gated rows are steering 16 (orderStays, partOnce, captionPart) and stuck 52 (returnInsideWorked). Checker: plain and --d36 show only the 9 quick lines; --standard, --d33, --d34 and --d35 exit 0; --d32 shows only the 4 agreed PICTURE_NONE lines.

## A
- **A1. s1 rem[0].then, "B wala" is graded as the named wrong answer** (drive g_rem0B 7–8). The child says "B wala" and hears "Yeh jawab sahi nahi hai. Right angle sirf wahi hai…". "B aur sirf B" goes the same way. The old script graded both correct. The cause is the fixer's new `wrongAnswers`. Every way of saying B alone must grade right.
- **A2. "haan, rahenge" is graded wrong after the new Hindi forms** (drive g_s1e3 9–10, k_s3c1 49–50). s1 e3 asks "…seedhe chaukor bane rahenge, haan ya nahi?" and s3 c1 asks "…ek hi kism ke rahenge, haan ya nahi?". She answers "haan, rahenge" and hears "Nahi, yeh jawab nahi hai." The fast grader also marks "rahenge" and "haan, bane rahenge" incorrect. Each Hindi form must ask in words whose natural answer the card accepts.
- **A3. s1 c2, "chaaron" is graded wrong** (k_s1c2 17–18). "saare nukkad", the form the new Hindi wording invites, is graded wrong too. Accept both.

## B
- **B1. The 18 Hindi forms use words the lesson never taught** (hc2–hc17, hs1, k_s1rem0, k_s2e1, k_s2e3). They say "nukkad", "seedha chaukor", "lakeer", "munh chauda", "parde par", "darmiyan", "kism", "patre" and "paimana". The lesson's words are kona, right angle, bhuja, khulaav and board. A child who asked for Hindi gets new names for things she already knows, so one thing now has two names.
  - s1 e3 calls the tile "patthar ki patti".
  - The teachback says the laptop "parda… latak gaya".
  - s2 step0, "woh kaisa hai?", gives no options.
  - The options a form names ("seedha chaukor", "kinaare se chipkegi", "kaagaz se aage nikal jaayegi") are not read by the fast grader and go to the model (k_s3e3 43, k_s3c3 53, k_s2c3 35).
  - What each form must do: change the order or the everyday words, keep the lesson's names, and name only options the grader reads.
- **B2. s2's own-step help repeats the told step said the turn before** (steady 48→50, k_s2own 26–32). Row 48: "8 baje khulaav paper corner se zyada hai, par seedhi line se kam". Row 50 (yourStep.simpler) says it again, row 30 (workedExample.simpler) says it a third time, and the final reason makes four. The help must be something else to do.
- **B3. "mod" in three help turns of one skill** (offtopic 54, 58, 66; steady 56, 60). The new rem[0].then.simpler, "Jab tak … mod dikhe…", copies e3.pointAlt's frame. c1.simpler is c1.whyAlt again. This was cured by something worse.
- **B4. s3 rem[2] carrom says the same thing as its own then-card's help** (steady 84→86). Row 84: "…kone ki dono bhujayein saath ghoomti hain, aur beech ka khulaav wahi rehta hai". Row 86: "…kone ki bhujayein saath ghoomti hain, beech ki jagah wahi rehti hai". The same frame is also in s1 e3.whyAlt. Cured by something worse.
- **B5. At s2 c3 the new acute follow-up does not hear the child's mistake** (offtopic 73–80, k_s2c3r). She said obtuse "kinaare par". She hears "Acute kaunsa, P ya Q?", returns, and says "kinaare par" again. rem[1].say must tell her that meeting the edge is the right angle, which is true on the e1 path as well.
- **B6. s1 rem[0].then, "C" now gets the reason written for a two-letter answer** (g_rem0C 7–8): "…aisa ek hi kona hai". Her mistake, the arm going outside, is not heard.
- **B7. s1 e3's point is clipped** (steady 14): "Baayein seedhi tile, daayein wahi tile ghumakar, tirchhi tile." It needs a verb.

## C
- C1. s2 e2's point says "doosri bhuja paper ke bahar nikalti hai" with no paper put down in words or drawn (steady 40).
- C2. s2 rem[1].then.simpler says "dekho: andar ya bahar" over a P/Q board with no tester drawn (offtopic 76).
- C3. "obtuse" at s2 c1 and "obtuse hai" at s2 e3 are graded incorrect, not as the misconception.
- C4. s1 step0's picture drops the deewar corner while the re-ask names all three (steady 18).

## Judged by name
- **Stuck 52 (returnInsideWorked): the walk's (M4).** The parked return lands on the "haan" to the follow-up's check-in (rows 48–52). Neither the timing nor the told key and check-in are script fields. The one script lever is the own step's wrongIfMis "3" routing to rem[0], and dropping it would cost this child the remediation that hears her mistake.
- **Steering 16: the walk's, as agreed.**

## The first reader's rows
| Row | Verdict |
|---|---|
| A clock | cured (steady 46–52); new B2 |
| A rem[1].then "obtuse" | cured at e1 (steering 42–46); worse at c3 (B5) |
| A grader | listed forms cured; new A1, A2; A3 missed |
| A --d32 r10/r7, --d35 | cured (checker) |
| B "bahar" on acute | cured |
| B "do kone" | cured |
| B "dekho" | cured; C2 remains |
| B dead captions | picture requests now drawn (steady 18); captions kept under M3 |
| B s1 e2.why | cured (steady 14) |
| B "size", "ghumaav" | cured (steady 78, 74) |
| B help repeated | s1 cured (stuck 18–20); s3 rem[2] worse (B4); s2 worse (B3) |
| B s1 e3 told reason | cured (stuck 26) |
| B dead own step | cured (steady 20) |
| B four lengths | cured (steady 70) |
| B --d32 r1 (Hindi) | cured by something worse (B1, A2) |
| B --d32 r4, r6 / --d34 | cured |

**Ready for a judged run: no.** A1, A2, A3, B1, B2, B3, B4 and B5 stand in the way.
