# Second read: c5-maths-ch13-t01 (d41 S5)

What I read:
- the diff 08e9b192..b88d3356;
- my walk (`rr-c5-ch13-t01/m`) and the drives `d/` and `d2/`;
- `classifyFast` on every changed card;
- `ackFits`.

Results of the checks:
- **Checker:** the four `--standard` modes and --d35 exit 0. Plain and --d36 fail only on the 7 quick lines.
- **Gate:** only the five rows that are the walk's (M4).
- **R1:** this holds. "Maza aaya" reaches the thanks form alone. "Mushkil" reaches the other two.

## A
**A1. s3 e1 (reworded).** Drive d2/s3e1, row 38.
- Asha asks: "12 minute ke baad, … agli baar kitne minute par saath bajengi?"
- The child says "aur 12 minute baad". That is right, and it grades incorrect.
- Asha answers: "Nahi, yeh jawab nahi hai… pehli baar 12 par…"
- The ask must count from the start, as `hindi` already does ("kaunse minute par"). "12" stays wrong.

## B
**B1. s1 rem1 `sayAlt`.** Stuck, rows 24→26.
- Row 24 says "60 mein ek aur 6 jodo". The child says "koi nahi". Row 26 then says "wahi number ek baar aur jodo… 350 ke baad 357".
- e3's hint at row 32 makes it a third time.
- It must be another way in.

**B2. s2 e2 `simpler`.** Steering, row 52.
- To "99", Asha says: "Dono ko aage badhao… 10 aur 25 ki dono list aage badhao."
- That is the card's instruction, said twice in one turn. The help must be something else to do.

**B3. s2 rem0 `simpler`.** Drive d/s2rem0b, row 34.
- "4 ki ginti aur 6 ki ginti 12 par hi mil jaati hain…" is its `say` again.
- She hears it right after the `sayAlt` ("12 … common multiple").
- It must be another way in.

**B4. s2 rem0.then `hindi`.** Drive d/s2rem0, row 34.
- "Ek rang mein… doosre rang mein… dono rangon mein" names colours. compare@1 inks both columns alike.
- It must name the lists.

**B5. s1 rem0.then picture.** Drive d2/s1rem0, rows 14→16.
- The caption is "Yeh ek doosra mendhak hai, 6-6 wala". It is the remediation's own frog, said and drawn one turn before. The card calls the 4-frog "doosra".
- It shows nothing new, and it gives "nahi" by analogy.

**B6. Three pictures give their yes/no card by analogy (M10).**
- s1 c2 (d/s1c3-pic 16): 90→93, 96. This is the card's own count by 3, not another number.
- s2 c2 (d2/s2c2-pic 32): "3 ki list 3 se…". The card's board already says "4 se shuru".
- s2 rem1.then (d2/s2rem1 36): the 5-frog.

PICTURE_NONE lines for main:
- s1 c2: any count drawn going on gives "haan".
- s1 rem0.then and s2 rem1.then: hops start at the jump, so a smaller number is never landed on.
- s2 c2: lists drawn from their starts show nothing below them.

## C
- "hara list" should be "hari list" (offtopic 62).
- s1 c1 picture (d/s1c2-pic 14): its sides are unlabelled, and 15 numbers come in one breath.
- The own step's simpler says 48→56 again right after the new ₹56 (steady 22).
- s3 own-step simpler: to "20 June" it never says that 1 June is not counted (d/s3own 44).
- s3 c3 `hindi` uses "gunji", a third verb, and drops "minute" from "50 par".
- s3 e1 `hindi` keeps "agla milan".
- The fixer's report names a9a586d2. The commit is b88d3356.

## Probes (S5-5)
- Keys and accept forms grade correct.
- Named wrong answers grade as the misconception, and none equals a key.
- The only wrong grade is A1.

## The first reader's rows
| row | verdict |
|---|---|
| A1 ₹56 | cured (steady 20, stuck 36) |
| A2 | cured (offtopic 66) |
| A3 | cured (probes) |
| A4 | cured except `hindi` (B4) |
| A5 | own step and c3 cured; rem0.then, s2 c2 and s2 rem1.then not (B5, B6) |
| B1 | cured |
| B2 | cured by something worse (A1) |
| B3 | cured; `sayAlt` now repeats (B1) |
| B4 | cured |
| B5 | partly cured (B2) |
| B6 | cured (d/s2own 28) |
| B7 | cured |
| B8 | cured (C) |
| B9 | cured; the simpler repeats `say` (B3) |
| B10 | cured (C) |
| B11 | cured except B5 and B6 |

## For the walk order
- R1: a reply that names "mushkil".
- A help turn that ends "Ab tum batao…" (stuck 26).
- The remediation wordings at a then-card (stuck 26, d/s2rem0b 32).

**Ready for a judged run: no.** A1 and B1 to B6 stand in the way.
