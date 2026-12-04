# Second read, round d39: c5-maths-ch02-t01 (live)

Walk: `/tmp/claude-0/s/024893540977/scratchpad/d39/rr-c5-ch02-t01/dry`, four children, script at the fixer's commits a8f0447a2
and 57cd92f79. `check-run` exit 0, every gated predicate 0 (pending: pointNoFit 6, thenHelpOtherBoard 4, vpcWhole 1, the
same as before). Checker plain, `--standard`, `--d36`: exit 0. The two regenerated files were put back. Rows are of this walk.

## Steering 22, main's question

`skills[0].remediation[2].simpler`, help at the 6-gap road card when the question has been heard four times.
- Turn before (20, 21): "Haan, pehle tum try karo." Child: "6 kilometre" (third time).
- 22: "Nahi, yeh jawab nahi hai. 7 hisson wali chocolate ka ek hissa 1/7, toh is sadak ka ek gap 1/7 kilometre. Sadak jitne
  barabar gaps mein kate, uske ek gap ka naam: 1 ke neeche gaps ki ginti. Chalo, ab tumhari baari." Held: the help is said
  over the remediation's one-road 7-gap board (characters 26 to 189). At "Chalo" the two-road card board comes back, and 1/7
  is the only label on it.
- Turn after (23, 24): "1/6 kilometre par" → "Bilkul sahi…".

**It does not give the key away.** It never says 6 or 1/6, and the child still has to apply the rule to the road she is
asked about. **It still leaves her with the wrong road's number.** "1/7 kilometre" is the only value said for "is sadak ka
ek gap". The asked road is never named, and the question is not said. The only way from 1/7 to 1/6 is a rule said as
written notation ("uske ek gap ka naam: 1 ke neeche gaps ki ginti"), which a tutor would not say aloud in one breath. Its
"neeche" is also the word this lesson used two turns earlier (14, 16) for the lower strip, the 6-gap road, so "1 ke neeche
gaps ki ginti" can be heard as "count the gaps down there": 6, her own mistake. A child who answers 1/7 does hear her mistake
(`then.wrongAnswers[0]`).

## Findings

**B, steering 22** (above). The sentence must end on the road the question asks about, in plain spoken words, so that 1/7
is not the last value she hears. It must still be true over the one-road board. The rule must not be said as notation.

**B, stuck 40 and 42** (`skills[0].remediation[0].sayAlt`, then `.simpler`; card "12 barabar gaps… kitne chalk ke marks?").
The child says "12" at 39 and again at 41.
- 40: "…use 5 barabar jagah mein baantna ho toh clip 4 lagte hain… Chalk ke marks bhi aise hi gaps se ek kam lagte hain."
- 42: "Board ke ribbon par 5 gaps hain, aur har do gaps ke beech ek chalk ka mark, kul 4. Gaps jitne hon, marks unse ek
  kam."

Both now run the asked way, gaps to marks, which cures the first reader's row. But the two turns are the same 5-gaps,
4-marks rule twice in a row, with the same numbers. Row 38 (`then.simpler`) and row 44 (the key, "gaps se ek kam") also say
it, so she hears the rule four times. One of the two must be another way in, not the rule again (LESSONS: a reworded rule
is not help). Each sentence is true of the den-5 board held under it.

**C, steady 72** (`skills[2].explain[0].ask.whyShort`). Child: "ek aur ek bata paanch". She says "Bilkul sahi: chhatha gap
1 ke aage, 6/5, yaani 1 aur 1/5." This now ties the child's form to 6/5 (cured). Its "chhatha gap… 1 ke aage" is then said
again in the next point's frame ("chhe gap… 6/4, 1 ke aage hai").

**C, steady 94** (`skills[2].checks[2].whyShort`). Child: "12 by 5". She says "2 tak 10 gaps, do aage 12/5 = 2 aur 2/5."
"do aage" is too clipped to say aloud: two what?

Heard and sound:
- stuck 62, the bridge's easier wording: present-tense fact, then what comes next in words that are not the bridge's own (R2).
  Row 64 keeps its promise (2/3).
- stuck 70: a new handle, halves and quarters, that ends on the question and does not say 5.
- steady, stuck, offtopic and steering at the worked close: "yaani 250 metre" ties "dhai sau metre" and is true for the
  fraction answers.
- stuck 56 and steering 46 ("pattiyon") and steady 58 ("Upar wali patti"): true of the two strips held.
- steady 74: "1/2 wale" is true of the [4, 2] board.
- steady 86: one turn ending on the card, the say true of its 0-to-2 board.
- Unwalked: the s2 c1 `whyShort` (true of 4/6 and 2/3; its answer board labels "4/6 = 2/3") and the roti `simpler`.

`wrap.ack` against R1 (`ackFits`): [0] "Achha, batane ke liye shukriya." fits theek tha, haan, bore ho gaya and maza aaya,
but not mushkil. [1] "Achha, tumhari baat sun li." and [2] "Theek hai, samajh gayi." fit theek tha, haan, bore ho gaya and
mushkil, but not maza aaya. Every form is true of every reply it can reach: no grade, gladness or promise. Steady 98 ("thoda
mushkil tha" → [2]) is sound.

## The first reader's rows

| Row | Now |
|---|---|
| B steering 22, chocolate (order 1a) | not cured: no longer ends on 1/7, but 1/7 is still the only value and the asked road is unnamed (B above) |
| B roti `workedExample.simpler` | cured (unwalked) |
| B steady 72, s2 c1, s3 c3 `whyShort` | cured (C wording at steady 72 and 94) |
| B worked why, metres (order row 4) | cured: steady 26, stuck 52, offtopic 22, steering 38 |
| B stuck 36 to 42, help direction | cured by something worse: 40 and 42 are now the same rule (B) |
| B stuck 68 to 72, thirds thrice | cured: stuck 70 |
| B stuck 62, bridge easier wording | cured |
| B `wrap.ack` | cured per R1 |
| B steady 86, rem too long | cured: one turn |
| C steady 58, "dono taraf", steady 74, "Agle hisse" | cured |
| C steady 78, "zero aur ek", stuck 26, stuck 38, steering 8, pictureBoard, asideReturn[2] | left (C) |

For the walk order: the help at a then-card is said in the remediation's own wording, over the remediation's board
(thenHelpOtherBoard: steering 18 and 22, stuck 40 and 42). "Chalo, ab tumhari baari." is said with the question unsaid
(steering 22, steady 90).

**Ready for a judged run: no.** Two rows stand in the way: steering 22 (`skills[0].remediation[2].simpler`, order 1a) and
stuck 40/42 (`skills[0].remediation[0].sayAlt` and `.simpler`, one of them).
