# Second read, round d39: c5-maths-ch02-t01 (live)

Walk `/tmp/claude-0/s/024893540977/scratchpad/d39/rr-c5-ch02-t01/dry` at fixer commits a8f0447a2 and 57cd92f79: `check-run`
exit 0 (pending: pointNoFit 6, thenHelpOtherBoard 4, vpcWhole 1, unchanged). Checker plain, `--standard`, `--d36`: exit 0.

## Steering 22 (main's question)

`skills[0].remediation[2].simpler`. Before (21): "6 kilometre", her third. Then 22: "Nahi, yeh jawab nahi hai. 7 hisson wali
chocolate ka ek hissa 1/7, toh is sadak ka ek gap 1/7 kilometre. Sadak jitne barabar gaps mein kate, uske ek gap ka naam:
1 ke neeche gaps ki ginti. Chalo, ab tumhari baari." The help is said over the one-road 7-gap board. At "Chalo" the two-road
card board comes back, with 1/7 its only label. After (23): "1/6 kilometre par".

**It does not give the key away.** It says neither 6 nor 1/6, and the child must still apply the rule to the road she is
asked about. **It still leaves her with the wrong road's number.** 1/7 is the only value said for "is sadak ka ek gap"; the
asked road is never named and the question is not said. The only way from 1/7 to 1/6 is a rule in written notation, which
no tutor says aloud. Its "neeche" also means the lower strip here, the 6-gap road (rows 14, 16), so "1 ke neeche gaps ki
ginti" can be heard as "count the gaps down there", which gives 6, her own mistake. A child who says 1/7 does hear her
mistake (`then.wrongAnswers[0]`).

## Findings

**B, steering 22** (above). The sentence must end on the road the question asks about, in spoken words that are true over
the one-road board, so that 1/7 is not the last value she hears. The rule must not be said as notation.

**B, stuck 40 and 42** (`skills[0].remediation[0].sayAlt`, then `.simpler`). The child says "12" at 39 and at 41.
- 40: "…5 barabar jagah mein baantna ho toh clip 4 lagte hain… Chalk ke marks bhi aise hi gaps se ek kam lagte hain."
- 42: "Board ke ribbon par 5 gaps hain… kul 4. Gaps jitne hon, marks unse ek kam."

Both now run gaps to marks, but they are the same 5-gaps, 4-marks rule in back-to-back turns. Rows 38 and 44 say it too.
One of the two must be another way in, not the rule again. Both are true of the den-5 board held.

**C, steady 72.** "chhatha gap 1 ke aage, 6/5, yaani 1 aur 1/5" now ties "ek aur ek bata paanch" to 6/5. The next point says
"1 ke aage" in the same frame.

**C, steady 94.** In "2 tak 10 gaps, do aage 12/5 = 2 aur 2/5", "do aage" is too clipped to follow.

**Heard sound:**
- stuck 62: the bridge's easier wording is a present-tense fact, then something new (R2); row 64 keeps its promise.
- stuck 70: a new handle that does not say 5.
- "yaani 250 metre" at steady 26, stuck 52, offtopic 22 and steering 38.
- stuck 56, steering 46, steady 58 and steady 74: true of the strips held.
- steady 86: one turn ending on its card.
- Unwalked: the s2 c1 `whyShort` and the roti `simpler`.

**`wrap.ack`, R1** (`ackFits`):
- [0] "Achha, batane ke liye shukriya." can reach theek tha, haan, bore ho gaya and maza aaya.
- [1] "Achha, tumhari baat sun li." and [2] "Theek hai, samajh gayi." can reach theek tha, haan, bore ho gaya and mushkil.
- Each is true of every reply it can reach. Steady 98 is sound.

## The first reader's rows

| Row | Now |
|---|---|
| B steering 22 (order 1a) | not cured (B above) |
| B roti simpler | cured (unwalked) |
| B whyShort ties (steady 72; s2 c1; s3 c3) | cured |
| B worked why, metres (order row 4) | cured |
| B stuck 36 to 42, direction | cured by something worse: 40 and 42 are the same rule |
| B stuck 68 to 72 | cured (stuck 70) |
| B stuck 62, bridge | cured |
| B `wrap.ack` | cured per R1 |
| B steady 86 | cured |
| C steady 58, steady 74, "dono taraf", "Agle hisse" | cured |
| C steady 78, "zero aur ek", stuck 26, stuck 38, steering 8, pictureBoard, asideReturn[2] | left |

**For the walk order:**
- Help at a then-card is said in the remediation's wording, over the remediation's board (thenHelpOtherBoard: steering 18
  and 22, stuck 40 and 42).
- "Chalo, ab tumhari baari." is said with the question unsaid (steering 22, steady 90).

**Ready for a judged run: no.** Two rows stand in the way:
- steering 22 (`skills[0].remediation[2].simpler`, order 1a);
- stuck 40 and 42 (`skills[0].remediation[0].sayAlt` and `.simpler`).
