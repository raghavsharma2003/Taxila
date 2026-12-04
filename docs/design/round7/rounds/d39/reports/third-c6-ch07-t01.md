# Third read, round d39: c6-maths-ch07-t01 (live)

This read covers the fixer's second pass, `444ccd262` (diff `66a8fa054..444ccd262`, six fields). I walked the topic offline with four children and `check-run` exits 0 (`pointNoFit` 9 and `vpcWhole` 1 are pending). The checker passes in plain, `--standard` and `--d36` modes. Row numbers are 0-based in my walk.

## Findings

**B1. Steady 40 and offtopic 58: the "7 dost" reason tells the next card.** The child says "7 dost" and hears: "6 se zyada doston mein baanto, toh har hissa 1/6 se bhi chhota ho jaata hai; ab apna option phir se dekho." Three things are right:
- The line no longer restates row 38's condition.
- She hears why 7 fails.
- It does not give away 4, because she must still rule out 2.

But the line states c1's whole rule. Two turns later c1 asks: "har hissa 1/6 cake se chhota chahiye. Kam se kam kitne hisse?" (key 7; steady 42, offtopic 60). Steady answers "7" at 43. Then c1's close says "chhota hissa 6 se zyada hisson par milta hai" (steady 44, offtopic 62), so the same reason is heard twice in four turns. There is a second fault: "apna option phir se dekho" is said over the two strips, 3 and 6 parts (`held`: `wholes@1`, not split). The option list on the compare board is gone by then.

What the sentence must do: show her that a 7-way share is smaller than one piece of the 6-part strip now on screen. It must not state the general "more than 6 gives less than 1/6" rule, and it must not send her to look at a list that is no longer up.

**C1. Stuck 54: the new `pointAlt` ending.** "Ab board par pehli patti ke ek hisse ke neeche doosri patti ki lakeeren dekho." This is true of the screen: `fraction-bars@1` draws the 3-part bar above the 6-part bar, the same width. It gives her a way to look without giving the count. But the card counts parts, and under one third there is one cut line. One word fixes it: "hisse" for "lakeeren". Row 56's `simpler` ("1/3 wala ek hissa kaat kar kitne 1/6 banenge") then asks for the same count again, in words about cutting.

**C2. Steady 12, steering 26, stuck 16, offtopic 12.** "Beech wala 5 cm, teen aise milkar 15 cm." "Aise" now says three of that length. This is true of the answer board's third strip ("15 cm: teen 5 cm hisse"). The coloured piece is still the first one. `wholes@1` shades only the first `shade` pieces, so this is not the script's to cure.

**C3. `skills[2].explain[2].simpler`, not walked.** This is rung three of the card ladder, after `ask.simpler` and the tailor's-tape `pointAlt`, over the 0–100 scale. It now ends on adding the parts together, so it leads to 40. But it is the same two steps as `ask.simpler`, in general words.

**C4. `skills[0].explain[1].simpler`, not walked.** "jo hissa teen baar jodne par poori patti ban jaaye" should be "jis hisse ko". It is true of the A/B board and leads to 5 cm.

**C5. `wrap.ack` against R1.** `ackFits` gives:

| reply | [0] samajh gayi | [1] shukriya | [2] sun liya |
|---|---|---|---|
| theek tha | Y | Y | Y |
| haan | Y | Y | Y |
| bore ho gaya | Y | Y | Y |
| maza aaya | – | Y | – |
| thoda mushkil tha | Y | – | Y |

Every form is true of every reply it can reach. None grades, praises, promises or says hard or glad. There is one thanks form and two noting forms, so it complies. The one doubt is "Achha, theek hai, sun liya.": after "bore ho gaya" or "mushkil tha", two fillers in a row can sound like brushing her off. In the walk, steady 88 takes [0] and steady 90 takes [1].

## Second reader's rows

| Row | Now |
|---|---|
| B1: "7 dost" restates the condition | Cured by something worse (new B1: it tells c1's rule; "dekho" over a list that is gone). |
| B2: "teen milkar", three of what | Cured ("aise"). |
| B3: stuck 54 repeats the point's reason | Cured: it ends on a look (C1). |
| B4: metre help ends on one part | Cured: it ends on the parts together (C3). |
| B5: `wrap.ack[2]` reassurance | Cured: R1 holds (C5). |
| C1: board colours the first piece | Left; this is the template's. I agree. |
| C2: "jis hisse jaise" | Cured, with a smaller slip (C4). |
| C3: "Ab tum batao." / "Chalo, ab tumhari baari." | The walk's (R4). |

**Ready for a judged run: no.** B1 is in the way (steady 40, offtopic 58: the `yourStep.whyAlt`).
