# Third read, round d39: c5-maths-ch02-t01 (live)

Second pass 586ad1173 (diff 57cd92f79..586ad1173): three fields. My walk (`r3-c5-ch02-t01/dry`) and `check-run` exit 0, pending unchanged; the checker passes in all three modes.

## Steering 22 (main's question)

At 21 the child says "6 kilometre". At 22 she hears: "…Chocolate ke 7 hisson ki tarah, is sadak ka ek gap 1/7 kilometre. Sawaal wali sadak mein gaps kam hain, toh har gap thoda lamba; uska naam uske gaps ginkar aise hi banta hai. Chalo, ab tumhari baari." While it is said, the one-road 7-gap board is up. The card's two roads return after it. At 23 she answers "1/6 kilometre par".

- **True of the screen and the card:** yes. The road on screen has 1/7 gaps. The asked road has fewer gaps, each longer, and the sentence does not say it is on screen. There is no notation and no "neeche".
- **Left on the asked road:** yes. Nothing numeric is said after 1/7, and the last sentence is about the asked road.
- **Key given away:** no. Neither 6 nor 1/6 is said.
- **Would a tutor say it:** just. C: "uska naam uske gaps" puts two pronouns on two things. "Chocolate ke 7 hisson ki tarah" lacks "ek".

## Findings

**B, stuck 42** (`s[0].rem[0].simpler`). The child says "12" four times.
- At 42 she hears: "Board par ribbon ke dono sire dekho: 0 aur 1 ke mark wahan pehle se lage hain… Chalk ke marks sirf andar ke kinaaron par aate hain."
- It is true of the held den-5 ribbon, and it is no longer the rule said at 40.
- It is not a new way in, though:
  - 40 gave the same reason: "kyunki dono sire deewar par hain".
  - 36 (`whyAlt`) gave the same two facts in near words: "Marks gaps ke beech ke kinaare hain; ribbon ke dono sire khud 0 aur 1 hain."
- So the ends reason is heard in three of her four helps.
- **It must:** give her a way in that 36, 38 and 40 did not, for example a case small enough to count in her head, ending on the asked 12.

**C, steady 94.** She hears "2 ke baad 2 gap, toh 12/5 = 2 aur 2/5". It is clear and true of the answer board, but "toh 12/5" skips the 10 gaps up to 2. Reversing the order would cure it.

## The second reader's rows

| Row | Now |
|---|---|
| B steering 22 (order 1a) | cured |
| B stuck 40 and 42, the same rule | cured between them; 42 now repeats 36's reason (B) |
| C steady 94 | cured (C remains) |
| C steady 72 | left, as ruled |

**For the walk order:** steering 22 ends "Chalo, ab tumhari baari." with the question unsaid.

**Ready for a judged run: no.** Stuck 42 (`s[0].rem[0].simpler`) stands in the way.
