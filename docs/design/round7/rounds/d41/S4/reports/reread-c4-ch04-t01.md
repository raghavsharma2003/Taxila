# Second read: c4-ch04-t01 (c4-maths-ch04-t01, staged), round d41 S4

I heard the diff from c5ccb8169 to 3842f7910. Checker: exit 0 in all three modes; `--all` exits 0. My walk
(`/tmp/claude-0/s/270297527662/scratchpad/d41/rr-c4-ch04-t01/`) gave matrix rc 0 and check rc 1. Gated rows: offtopic 24,
steering 16 and steering 18. The driven rows come from `drive-pic.json` there (a picture asked at cards 7 to 12).

## A
- **A1. s1 c3's board contradicts its prompt** (steady 48, stuck 60 to 66, steering 50 to 58). The scoreboard is now 8614,
  but the "Padha" column (board and answerBoard) still reads "two thousand / six hundred / forty", while she says "{friend}
  ne use eight thousand six hundred forty padha". The child can say "nahi" because 8 is not "two thousand", which is not
  the card's reason. The `viewCaption` is false too. The column must show the reading the prompt speaks.
- **A2. The new s2 asked step's key is on its board** (steady 66). She asks "…uske baare mein kya dekhoge?" (key "jagah")
  while the worked board's right column is titled "Jagah". The step or the title must change.
- **A3. A new caption says a key aloud** (driven pic7, row 26). At s2 e1's card, "picture dikhao" gets "Yahan wahi 7382
  hai, aur sau ke khaane ke 3 ki value 300 likhi hai. Isi board wale number mein 7 ki value kitni hai?" The voice reads
  "seven thousand three hundred eighty-two", which gives the key 7000 (S4-R3, M7). The caption must point at the number
  without saying it, as s2 c1's caption does.

## B
- **B1. The s1 worked close loses its reason** (steady 34: "Bilkul sahi. Toh poora jawab: gaon mein 3827 log rehte hain.").
  Its why shares its words with the new told step 2 said at steady 32, so the walk drops it (LESSONS). The why needs other
  words.
- **B2. The s2 close says the four values twice in one turn** (steady 70: "3476 = 3000 + 400 + 70 + 6", then "3 ki 3000, 4 ki
  400, 7 ki 70 aur 6 ki 6"). The why must give a reason, not list them again.
- **B3. The s1 asked step's told reason is circular** (stuck 48). After "6", she says "kyunki chaar ank wale number mein 4 ank
  hote hain". Nothing has yet said the number has four digits. The reason must come from the words (thousands down to
  ones, as its `simpler` says), and it does not hear her "6".
- **B4. s3 e3 still speaks its number** (steady 90: "Ab 8070 ka expanded form likho"). "Eight thousand seventy" is heard as
  8000 + 70. This is the first reader's row, not cured. The ask has no board of its own (M7 condition 1): the number must
  be on the board held at that asking, or the card must change.
- **B5. s1 e2's caption is false of its picture** (stuck 20). "Har bola gaya hissa apne khaane mein" is said over 2|3|4|5,
  where forty-five fills two boxes.

## C
- "Board ke scoreboard par" is awkward to hear.
- s2 c2's "1000-1000" is still on its board (steady 72), although the fixer's report says it was fixed.
- "khaane" and "jagah" are both used for one thing.
- s2 e3's `simpler` says "5000 hazaar ki jagah".
- s2 rem[0] speaks of thousands to a child who missed at the tens.

## Solved and walked
8614 → No, 3500 → No, 7608 → 600, 5198, 3476 (jagah, 70), 4 boxes, and 0 then 6042: all are right from their words and
boards (A1's column aside).
- "Yes" at 8614 goes to teen-ty (steering 52).
- "Yes" at 3500 and "7" at the own step go to face-value.
- "60" at 7608 goes to drop-zero.

Each child hears her mistake. The goodbye forms are unchanged and hold under R1.

## Gated rows (M4)
- Steering 16 and offtopic 24 are as M4 says.
- **Steering 18 orderDisplaced is a knock-on of 16.** The predicate holds e2's point, displaced at 16, for the next turn.
  There the named wrong answer 600010028 takes its remediation. Only unrouting that answer (R6) would leave room for the
  point, so no script field cures it.
- **Question for main:** add steering 18 to this topic's M4 rows.

## First reader's rows
| Row | Verdict |
|---|---|
| A1 | s2 c3, s3 c3 and `did`: cured. s1 c3: cured by something worse (A1). s3 e3: not cured (B4). |
| B1, B2, B3, B5, B6, B7, B9, B11, B12 | Cured (steady 74, stuck 74, stuck 72, steady 24, steady 78, steady 64, steady 50). |
| B4 | Left under S4-R5; not faulted. |
| B8 | Partly cured; the checker's W4 holds the 5s; now C. |
| B10 | s3: cured (steady 100 to 104). s2: the reason is said, but B2. s1: now loses its reason (B1). |

**Ready for a judged run: no.** A1, A2 and A3, and B1 to B5, stand in the way.
