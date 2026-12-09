# Cold read: c6-maths-ch07-t04 (c6-ch07-t04), round d41 S6

Script `data/lesson-scripts-staged/c6-maths-ch07-t04.json` (staged, to go live after a judged run). Walk: `dry.sh` in scratch
`S6/reader-c6-ch07-t04/walk`: matrix rc 0, check rc 1. Gated red: steering 16 `noPictureThenBoard` and
`noPictureAfterView` only. Pending: pointNoFit 9, returnColdAfterVerdict 3, workedNoFit 1, ownStepWorkedHelp 1. I worked
out the second views no child reaches from `altCall` (`server/stagecraft/board-first.js`) on the script's own boards.

## Pass 6: every sentence against the screen
- **A1. s2 e3 `viewCaption`** (no child asks for a picture here; the steady child is at row 34 on this card): "Yahan wahi nishaan do pattiyon par hain: dono 12 barabar
  hisson mein, ek par 9 rangeen, doosri par 10." The board's marks are labelled "3/4" and "5/6", so the view draws a
  4-part bar with 3 shaded and a 6-part bar with 5 shaded, not twelfths. Fix the board, not the words: label the marks
  "9/12 = 3/4" and "10/12 = 5/6" (as e3's answer board already does). Then the view is 9/12 and 10/12 and the caption is true.
- **A2. s3 worked `viewCaption`** (unwalked): "Board par baayein Anil ki 5/12 aur 12 ka aadha hai, daayein Bina ki 7/13
  aur 13 ka aadha." The view beside the table is one bar, 5/12 (7/13's denominator is over 12, so no bar is drawn for it). The caption
  describes the table, and "daayein" then points at the 5/12 bar. Make the caption speak the one bar: "Yahan Anil ki 5/12
  ek patti par hai: 12 mein se 5 rangeen, aadhe se kam."
- **A3. s3 e2 `point`** (steady 70, after "sixer, jab ball seedha bahar jaati hai"): "Toh 1/2 ka nishaan 3/7 aur 4/7 ke
  beech mein hai: 4/7 aadhe ke baad." The board marks only 3/7 and 4/7. No 1/2 mark is drawn. `ask.simpler` sends her
  to it ("2/7 ka nishaan us beech wale nishaan ke kis taraf hai, yeh dekho"), and `ask.hindi` names it as "aadhe ke nishaan 1/2".
  Either draw the half (a two-scale line, `dens: [7, 2]` with marks `[[3,7],[4,7],[1,2]]`, an existing parameter, R5)
  or stop calling it a mark: "1/2, 3/7 aur 4/7 ke theek beech mein padta hai", and "beech ki jagah" in simpler/hindi.
  This was already in the before walk.
- B1. The teach-back `viewCaption` names one of the two bars the view draws (3/8 and 5/12 are both drawn): "Yahan doosre dabbe ka 5/12 ek patti
  par hai…". It should name both.
- True as held: s1 e1 view (steering 14), s2 e1 view (offtopic 32), every then-card's view of round, unshaded "glasses"/"bottles", and the strips view of s3 e4.

## Pass 1: one word per idea, the lesson's method, the chapter's words
- **B2. "milao/milana" means compare here, but merge in t03.** c6-ch07-t03 (just before) uses "tulna" for compare (13 times) and
  "milana" for merging parts ("kaatna guna se, aur milana bhaag se"). This script says "milao" about 30 times for compare,
  and once for merging (s1 e2 `simpler`, "10 gap do-do mila kar dekho"). Heard as "add", it misleads where it opens a
  task: stuck 2 (`greetSimpler`, after "samajh nahi aaya") "Aaj hum do bhinn ko milakar dekhenge ki kaunsa bada hai";
  steady 44 "5/6 aur 4/5 ko milana hai"; s2 bridge "bhinn ko 1/2 aur 1 se milana". At least these three should say
  "tulna". (t01, live, uses "milao" for compare, so the chapter is split. Follow t03, the topic the child has just done.)
- **B3. Three word pairs for one relation to the half.** s3 says "1/2 se pehle/ke baad" (e1, e2, e4), "aadhe se kam/zyada"
  (c1, worked), and "aadhe se neeche/upar" (e3 point, c2 whyShort, rem[1] say, c3 "1 litre se upar"). On a flat line,
  "neeche/upar" is a third pair, and the lesson already uses "upar/neeche ka number" for the top and bottom numbers. Steady 74:
  "2/6 mein 2, 6 ke aadhe 3 se kam hai: aadhe se neeche." Use pehle/baad (or kam/zyada) throughout.
- Otherwise it matches t01/t03: upar/neeche ka number, hisse (the old "tukde" is gone), patti, rangeen, gap, number line, guna.

## Pass 2 and 4: cards and numbers
All 24 cards, the 3 worked examples and the teach-back solve to their keys. Every conversion checks: 15/40 and 16/40; 9/12, 10/12,
6/12 and 8/12; 25/30 and 24/30; 36/63 and 35/63; 28/35 and 30/35; 14/20 and 15/20; 9/24 and 10/24; and the halves 6.5, 1.5, 5.5,
7.5 and 2.5. C: s1 e1 accepts "5/9" as a count of gaps.

## Pass 3 and the closes
- **B4. Two worked closes have no reason.** s1 (steady 20, stuck 30, steering 28, offtopic 18): "Toh poora jawab: Kram hai
  4/11, 4/9, 4/7: Ravi ne sabse kam cake khaya…", then the next card. s3 (steady 88, after "7/13 wali"): "Toh poora jawab:
  Bina ki bottle mein zyada paani hai." Neither `why` is ever said, although s2's close does say its own (steady 48). Rewrite
  each `why` in words the told step does not use (LESSONS), then walk again and check that it is heard.

## Pass 5: routing and help
- **B5. s3 `remediation[1]` is reached from c3**, the 1-litre card (`targets` only-num-den, `wrongIfMis` "Anjali"). Its
  say ("Har upar wala number apne neeche wale ke aadhe se milao…") and its then-card are about the half. But 7/6 and
  11/12 are both above half, so the method cannot settle her card. Either route c3's miss to its `whyAlt` (R6), or make the
  say name both benchmarks. Unwalked.
- **B6. s2 `remediation[1].say`** ends "chahe dono ka ek-ek hissa bacha ho". The e3 card that routes here (steady 38, offtopic
  52, after "dono barabar") is about 2/4 and 4/6, where each is two parts short. She does not hear her own case.
  Suggested ending: "chahe dono ke utne hi hisse bache hon."
- **B7. s1 e1 `simpler` is said as help at the gap-count card** (steering 10 after "7", stuck 12 after "pata nahi"): "…jitne
  zyada gap, nishaan utna aage." That answers which fraction is bigger, not how many gaps lie between the marks. Make it a way in
  to counting between the marks ("2/9 se 7/9 tak ke gap, 7 mein se pehle ke 2 chhod kar").
- **B8. The s2 worked step's `whyAlt` gives the answer by another route** (steering 56, steady 46): "…5/6 ke baad kam jagah
  bachti hai, toh woh barabar nahi." That settles the step without the thirtieths it asks for. On steering it is also the
  third telling of the one-part-short idea (the remediation, then the then-card's whyAlt, then this). The step's whyAlt should
  point at 30: "5/6 ko 30 mein likhne ke liye upar-neeche 5 se guna karo."
- C: the s1 step's whyAlt (steering 26) is the third telling of "more parts, smaller parts", though it does name the cake.

## The new hunts
1. Help wordings: A1–A3 and B1 above. The captions of s1 and s2's worked boards are never said: those boards have no second
   view, so a picture request gets the no-picture line (steady 18). They are dead text. C.
2. "Haan, sahi hai" forms tie her words to the answer each time: "Ravi, Neha, Imran" gets the fractions (stuck 30); "7/13 wali" gets
   Bina; "8th" gets "4/5 = 8/10". Told answers name what was asked (stuck 42, steady 98).
3. Changed sentences, heard with the turn before:
   - **B9. s1 worked told step** (all four children; steady 12 after "8 gap"): "Ravi ka cake sabse zyada, 11 hisson mein
     kata, toh uska ek hissa sabse chhota hai." Heard as "Ravi's cake is the biggest", while the problem says the cakes are
     the same, and he ate least. Make it "Ravi ka cake sabse zyada hisson mein kata, 11 mein, …". The new problem also lost
     the old "yaani 4/11, 4/9 aur 4/7". Now the step asks her to order three fractions that were never tied to the cakes. Put it back
     ("Teeno ne 4-4 hisse khaye: 4/11, 4/9 aur 4/7.").
   - **B10. s2 e2 point** (steady 32, stuck 56, steering 42 and 44): "40, 8 aur 5 dono ke pahade mein aata hai, toh
     3/8 = 15/40." The first clause lists 40 as if it were a third table ("dono" then fits nothing). The ×5 is never said
     before she is asked to turn 2/5 into fortieths: only the unreached beat `simpler` says it. Suggested: "40, 8 ke
     pahade mein bhi aata hai aur 5 ke bhi; 3/8 ke upar-neeche 5 se guna karo: 15/40."
4. Going live. `r7-board-ref.test.mjs` passes 17/17 today, but it reads only `data/lesson-scripts/`. I ran its two
   script loops on this file. All 10 explain and remediation boards are preselected and taken. But **A4: s3
   `remediation[0]`'s say does not speak its own board** (`scriptBoardSpoken` false). Once the script is live the test
   fails ("c6-maths-ch07-t04.json c6-maths-ch07-t04-m-half-by-numerator"). In the walk, the 2/6 and 3/6 = 1/2 line is never drawn
   while the say is heard. The say ("Aadhe ka nishaan wahan hai jahan upar, neeche ke number ka aadha ho, upar ke 1 par
   nahi…") names no 6, no 3, no 2/6. The author's list also says the remediations' own boards were removed, so this
   one board was missed. Either remove the board (with its `viewCaption`), or make the say speak it: "Is line par 6 gap hain; 6 ka
   aadha 3, toh 1/2 = 3/6. 2/6 mein 2, 3 se kam: aadhe se pehle." The other remediations have no board of their own, and
   each say holds over its then-card's board.

## The author's "rows a cold reader should hear first"
- Steady 12 and 44 (worked openings): 12 is B9. 44 reads well, apart from "milana" (B2).
- Steady 14, 38, 58 and 82 (remediation method sentences): 14, 58 and 82 are true and heard over the right board. 38 is B6.
  The c3 route into 82's remediation is B5.
- Steady 34 (s2 e3): the point and card are good, but the view caption is false (A1).
- Steady 94–98 (teach-back): sound, and the told answer is complete. C: "3/8 laddoo bache" can be heard as a fraction of one laddoo; "dabbe ke 3/8 laddoo" would be clearer.
- Stuck 60–64: good. The remediation fits the worked step's one-part-short pair there.
- Steering 14–16: 14's caption is true. 16 is the same shape as M2's first case. Under M2 it is the walk's, by the author's
  evidence (a): two tries, which broke orderStays, partOnce and captionPart. I could not re-test that read-only.

## C (polish)
- Names come back in different stories: Rahul four times (he paints a wall twice), Sana and Isha three times each, Gopi/Anjali and Meena twice each.
- s2 e1: "Ab dono ek jaise hisson mein hain" comes before the second fraction is named.
- s3 c1 `simpler`: "do barabar dheron" (heaps) for the parts of a tank.
- s3 rem[0] say: "upar ke 1 par nahi" is hard to say aloud.

## For the walk order (R4)
- Help ending "Ab tum batao" or "Jo bhi socha hai" with the question unsaid: steady 10, 54; stuck 26, 34, 40; offtopic 32.
  For stuck 26 (the worked `simpler`) the R4 exception applies, so the script can carry the question itself.
- Steering 16 (M2). returnColdAfterVerdict: steady 68, steering 40, offtopic 42. The pointNoFit rows. workedNoFit: steady 78.
- A wrap reply that hears "mushkil" by name (R1).

## Three things to fix first
1. A4: s3 `remediation[0]`. Remove its board, or make the say speak it. Otherwise the board-ref test fails when the script goes live.
2. A1–A3: the s2 e3 board labels, the s3 worked caption, and the s3 e2 "1/2 ka nishaan" (draw it or stop naming it).
3. B9 and B4: the s1 told step ("sabse zyada hisson mein", plus the tie to 4/11, 4/9, 4/7), and reasons the s1 and s3 worked closes actually say.

Ready for a judged run: no
