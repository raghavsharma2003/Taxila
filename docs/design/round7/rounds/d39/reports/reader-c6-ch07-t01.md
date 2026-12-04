# Cold read, round d39: c6-maths-ch07-t01 (live)

I read the script part by part, walked it offline with four children (exit 0; `check-run` 0 on every gated predicate; pending
`pointNoFit` 8 and `vpcWhole` 1, down from 10 before, since `returnColdAfterVerdict` is now 0), set it against the before-walk,
then read order 026 and the author's list. Row numbers are 0-based under `director` in my walk. I put the two regenerated files back.

## Pass 6: each sentence against the screen it is said over

- **A (not walked, but a child can reach it).** `skills[1].explain[1].viewCaption` says "Yahan dono pattiyan 0 se 1 ki do lines ban gayi hain: ek par 1/2 ka nishaan, doosri par 1/4 ka." The second view of fraction-bars with two named denominators is `fraction-line@1` with `dens [2,4]` (board-first.js `altCall`). That draws ONE line: halves ticked above it, quarters below it (templates.js `fractionLine2`). "do lines" and "ek par … doosri par" are both false. It is said when a picture is asked for at this point's check-in, and stuck 60 shows that check-in. `skills[1].workedExample.viewCaption` says the same thing over the 1/3 and 1/6 line. Both must say one line, with 1/2 (or 1/3) above it and 1/4 (or 1/6) below.
- **B, steady 12 and steering 26.** The child says "middle wala". She answers: "Haan, bilkul theek: patti ke teen barabar hisse 5-5 cm ke hote." This is said over an answer board whose new strip is three EQUAL 5 cm parts, not the 7, 5, 3 strip. Nothing spoken or drawn says the middle piece is the 5 cm one. The reason said alone never names what was asked about (hunt 2). The close has to tie 5 cm to the piece the child named, for example by drawing the 7/5/3 strip with its 5 cm piece shaded, or by having the short reason say "5 cm wala hissa".
- **C.** `skills[0].explain[1].viewCaption` ("pattiyan ek ke neeche ek") describes the strips. This board's second view is circles side by side. I could find no path to it (the card's own picture comes first), but it is untrue. At s3 e1 (steady 62) the point says "3 roti … Har roti ke 4 barabar hisse karo" over three strips.
- Every other walked sentence is true of its held page. That includes all four remediation `say`s over their own boards, every `pictureCaption` the walk drew (steady 18, stuck 18, offtopic 26, steering 14), and the `viewCaption`s I checked against `altCall` (circle↔strip, fraction-parts circle↔bar, roti→bar, equal-groups→grid).

## Pass 1: the lesson's own method

- **B (not walked; changed this round).** `skills[0].explain[1].simpler` now ends: "Jo teen hisse aise poore milein, wahi 1/3 hain." It is the third help rung of the 15 cm card (help.js `ladderSpec`, case `card`: ask.simpler, then pointAlt, then the point's simpler). That card's answer is that ONE unequal piece IS 1/3. Said to a child stuck there, the rule (stated without its limit, which breaks spec rule 14) leads to "koi nahi", the card's named wrong answer. The `pointAlt` before it ("Patti B jaisa baanto … kisi ka hissa 1/3 nahi") pulls the same way. The old simpler kept the limit ("gin kar"). The simpler must keep that limit, or give a way in that also works for 7, 5, 3: three of a piece make the whole.
- Sharers are called dost, log and bachche from one card to the next (C).

## Pass 2: each board against its card
Keys and accept lists are right. Two help wordings invite answers that the accept lists refuse; see the new hunts.

## Pass 3: each board under every sentence said while it is up
s1 e3 is K1 again: "P ka 1/4 5 cm, Q ka sirf 3 cm" (steady 14) over a P/Q board that has no answer board. The order leaves this (4.13).

## Pass 4: every number worked again
Every key, reason and wrong-answer reason works out again: 5, 0, 5 cm, 1, 12 = 12, 2 cm, 1/4, 7, cycle, 1/5, 1/9, 2/4, 6/5, 40 cm, 5/3, 3, 125 cm, 3/8, 4/7, 2/3. "80 cm = 4/5 metre" is true. The unequal bar is drawn as 1/2, 1/4, 1/4, so the remediation's "koi hissa teen baar mein patti nahi banata" is true of it.

## Pass 5: each remediation against the wrong answers that reach it

- **B, steady 39→40 and offtopic 57→58.** The child says "7 dost". She answers: "7 dost sahi nahi hai. … Do ek jaisi roti: ek 2 logon mein bati, doosri 8 mein…" Choosing 7 means the child already knows that more friends give a smaller share. Their slip was "1/6 se bada", and the remediation never touches it. The step's own `whyAlt` does ("Tumne sirf yeh dekha ki hissa 1/3 se chhota ho…"), but it is never said, because `yourStep.targets` sends 7 to the misconception route. 7 needs its own named reason (for example a `wrongAnswers` entry carrying that why), not the bigger-denominator re-teach.
- **B, steady 73→74.** The child says "3/5". She answers: "3/5 sahi nahi hai. … 2 roti, 5 bachche: … roti bachchon se kam hain, toh yeh ek poori roti se kam hai." This child gave a share below 1 where it is above 1, and hears a case where below 1 is right. The `say` never names 2/5 or "roti upar". The `sayAlt` (the check against 1) is the wording that hears this child. The `say` has to name the fraction it builds (2/5: roti upar, bachche neeche).
- **B (not walked).** s3 e3 card help: the `pointAlt` (a tape folded at 50 cm) and then the new `simpler` (100 sikke, 50 each) are one idea twice running, and neither moves toward fifths.

## New hunts

1. **Help said just before "Ab tum batao" with the question unsaid.**
   - **B, steady 6.** The child says "1/4". She answers: "Nahi, 1/4 theek nahi. 1/4 mein neeche wala 4 batata hai … Ab bagal wali roti ke hisse gino. Ab tum batao." Counting gives "8", which is not in `ask.accept`.
   - **B, stuck 36.** The child says "1/6". She answers: "6 ka pahada 30 tak bolo … jitni ungliyan uthi, ganna utne barabar hisson mein bata. Chalo, ab tumhari baari." This leads to "5", which `yourStep.accept` refuses.
   - Each wording must end on the unit ("…uska ek hissa 1/? hai") or the accept list must take the count. Steering 8 stacks `ask.simpler` and `hindi`: "…hisse gino. Doosri roti ke 8 hisse hain…", so she gives the count right after asking for it (C).
2. **A whole answer naming a form the child did not say.** Steady 78 now names both forms. Steady 38's confirm says the shares. Hunt 2's reason fault is the s1 e2 close (Pass 6).
3. **Changed sentences heard with the turn before them.**
   - **B.** The s1 e1 `pointAlt` is said once in each child and is true of the roti board. In steady 8, though, the child has said "1/4" twice and "pata nahi" once, and the help is "Isliye yeh hissa roti ka 1/4 hai; yahi ek fractional unit hai." That affirms their own answer and gives no way in to the 8-part roti.
   - **B, stuck 6, 8, 12.** The child hears three wordings about 1/4: the pointAlt, "1/4 mein neeche wala 4", and "1/4 ko ek-chauthai bhi kehte hain". This is the same idea a third time. Linking "ek-aathvaan" is left to the child.
   - **B, stuck 53→54.** The point's other wording carries the card's question, so it is asked twice in a row. The first time it is about pizzas that are not drawn: "Ab gino: 3 doston wale ek hisse ki jagah mein 6 doston wale kitne hisse aate hain. Doosri patti ke kitne 1/6 hisse…" This is `skills[1].explain[0].pointAlt`, not changed this round, and is now heard at check-ins.
   - Every other changed sentence is said once and is true of its screen: steering 24, the remediation `say` in three children, stuck 58, steady 20, 38, 68 and 78.
4. Staged-only. Does not apply to this live script.

Walk faults (section 5, not cured in the script): "Nahi, kuch aur hai" to "33 ko 6 se bhaag" (stuck 32, offtopic 16).

## Order 026 rows for this topic

| Row | Status |
|---|---|
| 1a steady 78 (Blocks) | Cured. Steady 78 says "5/3 laddoo …, yaani 1 aur 2/3 laddoo". |
| 1a steady 38 | Cured. The confirm says 1/2, 1/4, 1/7 over the result board. |
| 1a asidePark kept-form | Already true (offtopic 40). |
| C1 / 4.7, hook image | Cured. The pointAlt no longer uses the sharing image. |
| C1, stuck 12 "nothing new" | Cured in its words, not in substance. It is still a third 1/4 wording, and it affirms 1/4 at steady 8. |
| C2, remediation and reason repeating the point | Cured (steering 18 and 24 differ from the point). The e2 `simpler` rewritten under Part 4 is worse (Pass 1). |
| C3 / 4.3 / 4.4, return after a told side-topic | Cured. Stuck 58 says "Ab cricket ki baari: yeh tumhe kisne sikhaya tha?" It keeps the topic but not the sixer. |
| "6 nahi" three turns running | Cured at the close (offtopic 20). Offtopic 16 and 18 still both say that 6 is not the count. |
| steady 68, thin reason | Cured ("har ek ko poori chikki, aur bachi chikki ka 1/5"). |
| C8 / 4.13 answer boards; 4.14 K1 | Not cured. Left as the order says (s1 e3, steady 14). |
| 4.5 wrap.ack[2] | Done, not reached in the walk. Praises nothing. |
| Section 3, unequal-parts remediation | Cured. |

## Fix first

1. `skills[0].explain[1].simpler`: give back the rule's limit, or a way in that is true of the 7/5/3 card. As written, its help points the child at "koi nahi".
2. `skills[1].explain[1].viewCaption` and `skills[1].workedExample.viewCaption`: one line with two scales, not "do lines".
3. Routing and help that miss the child's mistake:
   - "7 dost" needs its own reason (the step's `whyAlt`), not the bigger-denominator remediation.
   - s3 `remediation[0].say` must name 2/5 and things on top.
   - The s1 e1 `ask.simpler` and s1 `yourStep.simpler` must ask for the unit, not the count.

**Ready for a judged run: no.** The first two are one-field edits. A re-read of those fields and of the steady 40 and 74 paths after the fix would do.
