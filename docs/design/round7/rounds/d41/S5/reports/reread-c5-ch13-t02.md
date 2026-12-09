# Second read: c5-maths-ch13-t02 (c5-ch13-t02), d41 S5

I read the diff 3b77a382..c34f5661.
- **Walk:** matrix rc 0. The gated rows are only the six M4 rows.
- **Checker:** `--standard` and `--d32` to `--d35` exit 0. Plain and `--d36` show only the 8 quick-question lines.
- **`wrap.ack`:** holds R1.
- **classifyFast:** every changed card was probed. No right answer grades wrong and no wrong answer grades right.

## A
**A1. s2 e2 `pointAlt` gives the key.** After "do baar" (steady 44, stuck 70, steering 60) the help says "List mein har factor sirf ek baar
aata hai." and then asks "…kitni baar likha jaata hai?". The next close repeats the help's first sentence ("6 × 6 ke dono number ek hi
hain…", steady 46). Must: show why the second 6 is no new factor, and leave the count to her.

## B
- **B1. s1 e1 `simpler` asks twice** (steady 6, stuck 8, steering 8). "Socho, kitni aur kursiyan aayein toh teeno rows poori… ho jaayein."
  is the card's question, and the card follows at once. Must: end on something to do.
- **B2. Step 1's told and the own step's prompt** both say "1, 2 aur 4 rows" in one turn (stuck 32). Must: say it once.
- **B3. s3 rem0 `sayAlt`** is s3 e1's `pointAlt` again, with the same frame in one skill ("…Jo baantta hai woh factor, aur jo us table
  mein aata hai woh multiple": steady 76 → 94). Must: take another way in.
- **B4. s1 e3's help ladder, not cured.** The rem1 `say` ("jitne tareeke, utni factor-jodiyan", stuck 20) is followed by a `pointAlt`
  that says the same rule ("zyada rectangle… list lambi", stuck 24, offtopic 34). Must: the `pointAlt` gives something to try.
- **B5. s1's bridge `simpler`, not cured.** "Aage ek kram aata hai jisse koi factor nahi chhootta" is the bridge's own "taaki koi bhi
  chhoote nahi" (stuck 60, offtopic 58, steering 46). s2's `simpler` (not reached) does the same: "chhalaangon… factor aur multiple ka
  farq". Must: say what comes next in other words.

## C
- **`whyShort`, "15 chahiye…"** (offtopic 6): it never says why 15 is needed.
- **s1 e1 `pointAlt`** (steady 4): it is still the first help after "0", and it does not touch 3 rows.
- **s1 rem1 `then.simpler`** (offtopic 24): its second sentence is the question again, reworded.
- **s2 c1:** the board draws 6 rows.
- **Step 2's board:** it shows "8 rows = 2 × 8".
- **s3 rem0 picture:** 12 = 2 × 6 uses the card's ×2.
- **"36 tak aayi":** reads as history.
- **"8 aur 5":** graded incorrect (a two-number reply: the walk's).

## M10 and boards
- The four new pictures pass: 10 as 3, 3, 2, 2; 15 as 3 × 5; 5 × 3; 12 as 2 × 6.
- The heaps of 35, 9 and 40 show neither the key nor a wrong answer.
- The 3×9 board is now under the line that speaks it.

## First reader's rows
| row | verdict | walk |
|---|---|---|
| A1 s2 e1 pairs | cured | steady 34 |
| A2 rem1 board | cured | stuck 20 |
| A3 accept | cured | probe |
| A4 rem2 simpler | cured | not reached |
| B rem0 board | cured | stuck 34 |
| B s2 c1 board | cured | steady 52 |
| B s2 rem0 say | cured | steady 60 |
| B told steps | worse (B2) | stuck 32 |
| B s1 e3 point | cured | steady 12 |
| B s3 e3 point | cured | steady 80 |
| B worked close | cured | steady 20 |
| B one-count reasons | cured | offtopic 6 |
| B s1 e1 help | worse (B1) | steady 6 |
| B s1 e3 ladder | not cured (B4) | stuck 24 |
| B s2 e2 help | worse (A1) | steady 44 |
| B bridges | not cured (B5) | stuck 60 |
| B rem2 simpler | cured | not reached |
| B pictures | cured | — |

## For the walk order
- The six M4 rows.
- "Ab tum batao" with the question unsaid: steady 60, stuck 26 and 38.
- `ownStepWorkedHelp` at offtopic 46.
- Two-number replies.

**Ready for a judged run: no.** A1 and B1 to B5 stand in the way.
