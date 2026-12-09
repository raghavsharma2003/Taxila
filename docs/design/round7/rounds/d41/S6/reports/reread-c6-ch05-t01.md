# Second read: c6-maths-ch05-t01 (round d41 S6), fixer's 0c79f743

Walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/rr-c6-ch05-t01/walk/`: rc 0 and 0, gated 0. The 12 pending rows are the same as in the reader's and fixer's walks. Drives: `…/rr-c6-ch05-t01/drive/o*/`. Rows are md line numbers.
Checker: plain, `--d36` and `--d32`…`--d35` each show 8 rows, all of them `e*.quick` (M1). `--standard`, alone and with each of `--d32`…`--d35`, gives 0. `--all` gives 0. Goodbye forms are unchanged and meet R1.
**M8, s1 c3:** the claim holds. Any drawing of the method puts the number itself in both lists: 8, or the other number. The kept tile picture is not such a drawing (C1).

## A
- **A1. s1 c3 `simpler` after "16"** (stuck 155, steering 140): "16 sahi nahi hai. Is number ke factors ki list aur iske pahade ki list, dono likho; jo number dono liston mein mile, wahi chuno." Right after "16", "is number" means 16. Every number is in its own two lists, so following the help gives 16 back. `whyAlt` (16 > 8) has no `whyAltAsHelp`, so her mistake is never named. The help must name 8 as the number whose lists she writes, and the 16 child must hear why 16 fails.

## B
- **B1. s1 c2 `hindi`** (steady 110; drive o/s1c2-hindi 50-56). "27 laddoo 9-9 ke dabbon mein rakhe, koi bahar nahi raha" says the remainder that the card's board leaves blank ("Shesh ?"). It must let her find it. Its own words, "haan, theek keh raha hai", are not in `accept` (no_evidence at 54, M16), and "haan theek hai" grades incorrect.
- **B2. s2 rem[0] then `pictureBoard`** (drive o/s2rem0-pic 101, child "haan"). It draws only Zoya's 3 ("2 rows mein 3-3 / 3 rows mein 3-3"), which leans to "list poori hai". The caption "cheezein rows mein rakhi hain" is said over a text table: compare@1 draws no things. The picture must not confirm her list.
- **B3. s2 rem[0] then `simpler`** (stuck 187→191; drive 107→113): "…dono mein aane wale numbers ko Zoya ki list se milao" is the `whyAlt` from the turn before, reworded. One of the two needs another way in.
- **B4. s3 e2 `whyAlt`** (drive o2/s3-product-path 130, then 142). The new stairs line is the e2 `pointAlt` again, on the same frame ("Do bachche seedhiyan chadh…, ek chhah-chhah aur ek aath-aath"). The 48 child hears it twice, two help turns apart.
- **B5. The `told` additions** (the author's Q2) repeat the simpler said the turn before:
  - s2 steps[0]: "pahada toh multiples deta hai", word for word (drive o4/s2step1-dk 78→83). There the list "1, 2, 4, 5, 10, 20" follows "multiples deta hai".
  - s3 steps[0]: "kuch baanta nahi" (drive o7/s3step1-dk 129→134).
  The contrast must be new to that turn.
- **B6. s3 c1 boards** (steady 236, 243). "Baar: ?" and then "Baar: 2" still sit under "Doosri bus", which reads as the second bus's count (it comes 6 times). The together-times and their count must sit under neither bus.

## C
1. s1 c3 picture (drive o/s1c3-pic 56): "Yahan 8 tiles…". The card no longer speaks of tiles, and the picture shows nothing new. M8 list.
2. s1 rem[1] then:
   - "Kuch tiles 3 × 7 karke lagi hain" is not how a teacher says it.
   - The `viewCaption` "tiles ki ek jodi" reads as two tiles and leaves the Tiles "?" unnamed. It is dead text (M3).
3. s3 c3 `whyAlt` shares e2's stairs frame. They are not heard together: drive o3 183-189 gives the simpler, then the key.
4. s3 e3 says "har 4 aur har 14" again, just after the point (steady 218).
5. s1 c2 `simpler` invites "kuch nahi bachta", which goes to the model on denial.
6. The worked close (steady 80) repeats "factor 28 se bada nahi" from the `whyAlt` at 70.
7. The s1 c2 picture shows only a not-full ring (offtopic 80→82, "No").

## The first reader's rows
| Row | Verdict | Walk |
|---|---|---|
| A1 | board cured; help on the card worse (A1) | steady 122 |
| A2 | cured | steady 154 |
| B1 | cured | steady 98, stuck 137 |
| B2 | cured | steady 15 |
| B3 | not cured (B6) | steady 243 |
| B4 | cured: "1", "ek", "1 se" correct | grader |
| B5 | cured | steady 235 |
| B6 | cured | steady 80, stuck 113, steering 116, offtopic 62 |
| B7 | cured | stuck 99, offtopic 56 |
| B8 | cured; `hindi` worse (B1) | steering 128 |
| B9 | cured by something worse (B3) | stuck 191 |
| B10 | cured by something worse (B2) | drive 101 |
| B11 | cured (C7) | offtopic 80 |
| B12 | s1 c3 worse (A1); s3 e2 worse (B4); e3, own step and rem picture cured | drive o2 130/142 |
| B13 | cured | steady 218 |

**Ready for a judged run: no.** In the way: A1, and B1 to B6 (B6 because B3 was not cured).
