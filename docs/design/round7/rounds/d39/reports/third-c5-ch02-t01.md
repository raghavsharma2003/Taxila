# Third read, round d39: c5-maths-ch02-t01 (live)

**What I read**
- The fixer's second pass: commit 586ad1173 (diff 57cd92f79..586ad1173). It changes three fields: `skills[0].remediation[2].simpler`, `skills[0].remediation[0].simpler` and `skills[2].checks[2].whyShort`.
- My walk is `/tmp/claude-0/s/024893540977/scratchpad/d39/r3-c5-ch02-t01/dry`. The walk exits 0 and `check-run` exits 0. Pending: pointNoFit 6, thenHelpOtherBoard 4, vpcWhole 1, unchanged.
- The checker passes plain, `--standard` and `--d36`.

## Steering 22 (main's question)

At 21 the child says "6 kilometre". At 22: "Nahi, yeh jawab nahi hai. Chocolate ke 7 hisson ki tarah, is sadak ka ek gap 1/7 kilometre. Sawaal wali sadak mein gaps kam hain, toh har gap thoda lamba; uska naam uske gaps ginkar aise hi banta hai. Chalo, ab tumhari baari." From char 26 to 201 the one-road, 7-gap board is held. At 201 the two-road card board returns. At 23 she says "1/6 kilometre par".

- **True of the screen and the card:** yes.
  - "is sadak ka ek gap 1/7" is true of the road held.
  - "Sawaal wali sadak" does not claim to be on screen. It has fewer gaps (6 < 7), and each gap is longer.
  - It uses no notation and no "neeche".
- **Left on the asked road:** yes. 1/7 is in the first sentence, and the last sentence is about the asked road. No value is said after 1/7.
- **Key given away:** no. Neither 6 nor 1/6 is said, and she must still count and name the gap.
- **Sayable:** yes, just.
  - "uska naam uske gaps ginkar" has two pronouns with two referents (the gap, then the road).
  - "Chocolate ke 7 hisson ki tarah" drops "ek" ("like one of 7 parts"). C.

## Findings

**B, stuck 42** (`skills[0].remediation[0].simpler`). She says "12" at 35, 37, 39 and 41.
- At 42: "Board par ribbon ke dono sire dekho: 0 aur 1 ke mark wahan pehle se lage hain, chalk lagane se pehle hi. Chalk ke marks sirf andar ke kinaaron par aate hain."
- It is true of the held den-5 ribbon, and it is no longer the 5-gaps, 4-marks rule of 40.
- It is a new picture (the board's end marks), but it is not a new way in:
  - 40 already gave the same reason: "kyunki dono sire deewar par hain".
  - 36 (`whyAlt`) said the same two facts in near words: "Marks gaps ke beech ke kinaare hain; ribbon ke dono sire khud 0 aur 1 hain."
  - So the stuck child hears "the ends are already taken" in 36, 40 and 42, three of her four helps.
- **What it must do:** give her a way in she has not heard at 36, 38 or 40, not the ends reason again. For example, a case small enough to count in her head, ending on the asked 12.

**C, steady 94** (`skills[2].checks[2].whyShort`): "2 ke baad 2 gap, toh 12/5 = 2 aur 2/5". It is clear now and true of the 12/5 answer board. But "toh 12/5" skips the 10 gaps up to 2. The reason reaches "2 aur 2/5", not 12. Saying it in the other order would be enough.

## The second reader's rows

| Row | Now |
|---|---|
| B steering 22 (`rem[2].simpler`, order 1a) | cured (steering 22) |
| B stuck 40 and 42 the same rule | 40 vs 42: cured. 42 is now 36's ends reason again (B above) |
| C steady 94 "do aage" | cured (C above) |
| C steady 72 | left, as ruled |

**For the walk order (unchanged):**
- "Chalo, ab tumhari baari." with the question unsaid (steering 22).
- Help at a then-card is said over the remediation's board (thenHelpOtherBoard: steering 18 and 22, stuck 40 and 42).

**Ready for a judged run: no.** One row stands in the way: stuck 42 (`skills[0].remediation[0].simpler`).
