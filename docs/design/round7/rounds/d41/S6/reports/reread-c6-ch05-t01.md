# Second read: c6-maths-ch05-t01 (round d41 S6), fixer's 0c79f743

Walk `/tmp/claude-0/s/046805458998/scratchpad/S6/rr-c6-ch05-t01/walk/`: rc 0/0, gated 0. The pending rows are the same as in the earlier walks. Drives are in `…/drive/o*/`; rows are md lines.
Checker: plain, `--d36` and `--d32`…`--d35` show only the 8 `e*.quick` rows (M1). `--standard`, alone and with each of `--d32`…`--d35`, gives 0; `--all` gives 0. The goodbye forms are unchanged and meet R1.
**M8, s1 c3:** the claim holds. Any drawing of the method puts the number itself in both lists, whether 8 or another number.

## A
- **A1. s1 c3 `simpler` after "16"** (stuck 155, steering 140): "16 sahi nahi hai. Is number ke factors ki list aur iske pahade ki list, dono likho; jo number dono liston mein mile, wahi chuno."
  - "Is number" is heard as 16. Every number is in its own two lists, so following the help gives 16 back.
  - The `whyAlt` (16 > 8) has no `whyAltAsHelp`, so her mistake is never named.
  - Fix: name 8 as the number she writes the lists for, and let the 16 child hear why 16 fails.

## B
- **B1. s1 c2 `hindi`** (steady 110; drive s1c2-hindi 50-56).
  - "koi bahar nahi raha" gives away the remainder the board leaves blank ("Shesh ?"). She must find it herself.
  - Its own reply, "haan, theek keh raha hai", is not in `accept` (no_evidence, M16).
- **B2. s2 rem[0] then picture** (drive s2rem0-pic 101, child "haan").
  - It draws only Zoya's 3, which leans to "poori hai".
  - "cheezein rows mein rakhi hain" is said over a text table.
- **B3. s2 rem[0] then `simpler`** (stuck 187→191; drive 107→113): the `whyAlt` from the turn before, reworded ("…Zoya ki list se milao").
- **B4. s3 e2 `whyAlt`** (drive o2 130, 142): the stairs are the e2 `pointAlt` again, on the same frame. The 48 child hears it twice.
- **B5. The `told` additions repeat the simpler said the turn before.**
  - s2 steps[0], drive o4 78→83: "pahada toh multiples deta hai", word for word. The list "1, 2, 4, 5, 10, 20" then follows "multiples".
  - s3 steps[0], drive o7 129→134: "kuch baanta nahi".
- **B6. s3 c1 boards** (steady 236, 243): "Baar: ?" and "Baar: 2" sit under "Doosri bus", which reads as that bus's count (6). The count must sit under neither bus.

## C
1. s1 c3 picture (drive s1c3-pic 56): the "8 tiles" have left the card, and the picture shows nothing new. It goes on the M8 list.
2. s1 rem[1] then:
   - "3 × 7 karke lagi hain" is not how it is said aloud.
   - The `viewCaption` "tiles ki ek jodi" is dead text (M3) and reads as two tiles.
3. s3 c3 `whyAlt` shares e2's stairs frame. They are not heard together (drive o3 183-189).
4. s3 e3 says "4 aur 14" again, right after the point (steady 218).
5. The worked close (steady 80) repeats "factor 28 se bada nahi" from 70.
6. The s1 c2 picture shows only a not-full ring (offtopic 80→82, "No").

## The first reader's rows
| Row | Verdict (row) |
|---|---|
| A1 | board cured (steady 122); the help is worse (A1) |
| A2 | cured (steady 154) |
| B1 | cured (steady 98, stuck 137) |
| B2 | cured (steady 15) |
| B3 | not cured (B6) |
| B4 | cured ("1", "1 se" graded correct) |
| B5 | cured (steady 235) |
| B6 | cured (steady 80, stuck 113, steering 116, offtopic 62) |
| B7 | cured (stuck 99) |
| B8 | cured (steering 128); the `hindi` is worse (B1) |
| B9 | cured by something worse (B3) |
| B10 | cured by something worse (B2) |
| B11 | cured (offtopic 80; C6) |
| B12 | s1 c3 worse (A1); s3 e2 worse (B4); the rest cured |
| B13 | cured (steady 218) |

**Ready for a judged run: no.** A1 and B1 to B6 stand in the way.
