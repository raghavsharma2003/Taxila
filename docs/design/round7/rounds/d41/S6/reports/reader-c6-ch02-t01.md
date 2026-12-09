# Cold read: c6-maths-ch02-t01 (c6-ch02-t01), round d41 S6

Script at e17e5219, staged (hunt 4 done). Walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/reader-c6-ch02-t01/walk/`
(one gated row, steering 14, which is Q2: heard; 15 pending). Rows are `<child> <row>` of its `director` array. Checker:
--standard 0; plain and --d36 8 rows each, Q1's (heard, not re-reported).

## Pass 6: every sentence against the screen
- **B1. Worked s1 step (b) is asked over its own key.** `s1.workedExample.board` is "kiran | ek endpoint / rekhakhand | do
  endpoints", up from the problem's word on (steady 22, stuck 30, offtopic 30, steering 40). The step asks "Laser ki roshni
  pointer se nikalkar rukti nahi: bindu, rekhakhand, rekha ya kiran?": the child matches "rukti nahi" to the column that says
  one endpoint and reads "kiran" off the screen. The board must pose the four things without naming them (R5), or come
  up only at (c).
- **B2. s3's boards draw the wrong answer.** `shape@1` draws only the outline. e1 says "Har do binduon ki jodi se ek rekhakhand
  banta hai, chahe woh kinaare par ho ya beech se jaaye" over a quadrilateral with 4 segments drawn, and asks "kul kitne"
  (wrongIfMis 4). The worked own step is asked over a hexagon with 6 sides drawn (wrongIfMis 6). Steady 85 answers "6".
  The closes put "6 rekhakhand" and "15 taar" on figures that draw 4 and 6, and "aamne-saamne ke beech 2" (steady 76) names
  segments never drawn. Name the corners so point and close can say "AC aur BD", or pose e1 on a compare board.
- **B3. Answer boards keep the "?" after the key.** In s3 c1 and c2 the answerBoard is the posing board, so "7 jhande hon toh…"
  is said over "jhande: ?" and "…21 + 7 = 28" over "? rassiyan" (steady 94, 96; --d36 P rows). Use `mark` with `add`.
- C. s1 c1 "Do drawings hain…" and c2 "Ek drawing mein…" are said over a table of words (steady 26, 34). "Socho," would make
  them imagined. No board in this lesson draws a segment, a ray or a line: see the walk order.

## Pass 1: the method and the words
- **A1. "sira" names two things, and on c2 it gives the misconception's answer.** Twenty `hi` fields teach sira = endpoint:
  "ek sira matlab kiran" (worked step b whyAlt), "Do sire, toh rekhakhand" (step c simpler), "uska koi sira hai hi nahi"
  (own step whyAlt), and the worked simpler's rule "Sire ki ginti se hi naam milta hai". Then `s1.c2` (prompt, reask,
  hindi, why, viewCaption and both board titles "ek sire par" / "doosre sire par") and `s1.yourStep.hindi` ("Jis patri ke dono
  sire par arrow bane hain") call the arrow end a sira. Counted by the lesson's own rule, c2's ray has two sire, so it is a
  rekhakhand: stuck 54 says "line segment" here. The rule is false anyway (bindu and rekha both have none). The author's
  "sira only for the end of a drawing" is not what the script does. Fix: on c2 and the own step's hindi say "ek taraf dot, doosri taraf arrow" (boards "ek taraf" / "doosri taraf"). Say
  endpoint, not sira, wherever the meaning is endpoint. Give the rule its limit ("endpoints gino; bindu toh bas ek jagah hai").
- **B4. The English names are never spoken.** No `hi` says line segment, ray, line or point (the old e1 said "Line segment yaani
  rekhakhand"). The child answers in English and is confirmed in Hindi, with nothing said that ties the two (hunt 2):
  "line" gets "(d) rekha" (steady 26), "a ray" gets "toh kiran" (steady 38). Say each English name once at its first point
  (glossary words are exempt from the synonym check).
  On the names: bindu and rekha every home says; rekhakhand and kiran are the Hindi-medium book's words, endpoint the English
  book's (Hindi: antbindu). A tuition teacher bridges such a mix once ("rekhakhand, yaani line segment"), then keeps it.
  Apart from sira (A1), one name stays one thing.
- **B5. "barabar".** The s2 e1 why and whyShort say "dono endpoints (M aur N) barabar hain" (steady 46, stuck 66, offtopic 60).
  In class-6 maths barabar means equal, and M is not equal to N. The simpler's "barabar ke hain, koi pehla-doosra nahi" is fine;
  the reason should say "koi endpoint pehla nahi, M se padho ya N se".
- **B6. The seams name the wrong part.** `afterAside[0]` "ab rekha aur kiran par lautte hain" leads into s3's five points (steady
  78). `asidePark[0]/[1]` "yeh bindu aur naam wala kaam" is said before s1's kiran (steering 28) and s3's pairs (steady 72),
  and neither of those is naming. J1 asks that each form read well before any part: "apne paath par", "yeh kaam".
- **B7. The hook lost what it gave (LESSONS, first bullet).** The cricket slot lost "do endpoints… naap sakte hain, 22 gaz";
  nothing now ties the pitch to rekhakhand (steady 4). Put the stop and the measure in its one sentence, within 60 words.
- C. `s2.c1.why` "dono naam … ek hi disha jaate hain" → "dono kiranein … disha mein"; s3 worked "taar" where its hook
  builds "sadak"; `s3.e2.viewCaption` "ek ghere mein" over a pentagon.

## Pass 2 and Pass 4
Every card, step and the teach-back solved again: keys right, accept lists right, every sum and count correct
(6, 10, 15, 7, 28, 2, 3). No finding.

## Pass 3
B3 above. The wrap's ack forms meet R1 (steady 102, 104).

## Pass 5: remediations and help
- **A2. s1 `remediation[0].sayAlt` teaches the misconception it treats.** "Ek dhaaga socho jiske dono sire kaagaz ke bahar
  door tak jaate hain. Naapne ke liye dhaage ko do jagah rukna chahiye." (stuck 40 and offtopic 44, after "haan" twice.) A
  thread with two ends off the paper still stops and can be measured. That is the longer-line belief: a line is just a long
  segment. The handle must have no end either way.
- **B8. Both s1 sayAlts open "Ek dhaaga socho…"**, a shared frame across two remediations of one skill.
- **B9. Help that says the same thing again.** s1 `remediation[1]` say, `then.simpler` and `simpler` are one sentence pair
  three times ("shuru wali jagah endpoint; jis taraf rukti nahi, koi endpoint nahi"): offtopic 18, 20, 24. s1
  `remediation[0].simpler` is its say shortened ("Arrows matlab aage aur bhi hai…"), and stuck 36 and 42 say both. Each needs
  another way in, or the field goes.
- **B10. s2 `remediation[0]` pictures a stop.** "do bachche ek doosre ki taraf daudte hain" (children running at each other
  meet) and the sayAlt's walk from door A to door B both stop at B, said over a board where A and B are OA's and OB's (steady
  58). The say and sayAlt need a handle that passes B.
- C. The s2 bridge's easier first sentence, "Do bindu ko jodne se ek rekhakhand banta hai", is s3's premise, not what s2
  taught.

## The new hunts
1. **Help wordings.** A2, B8, B9. Every `viewCaption` is true, but no board has a second view, so "ek aur picture"
   (steering 16) gets the same table described.
2. B4.
3. Nearly every sentence changed. I heard each across the four walks with the turn before it. One own-step sentence lost its
   numbers. **B11 (R10):** `s3.yourStep.prompt` "A ki 5 aur B ki 4 taaron mein yeh nayi taarein bhi jodo" leans on the told
   step. After the hint it is said without C 3, D 2, E 1 (steady 90, after "6"), and the hint simpler carries no numbers
   either. Put the three counts in the prompt.
4. `tests/r7-board-ref.test.mjs` passes 17/17, but it reads only `data/lesson-scripts/`, so it says nothing of this script until
   the script is live. I ran its director5 loop on the staged file
   (`/tmp/claude-0/s/046805458998/scratchpad/S6/reader-c6-ch02-t01/d5.mjs`): 8 explain boards, all preselected and taken, no
   misses. No remediation has its own board; each say is held over its routing card's board and is true of it (steady 16, 30,
   50, 86), except B10's A and B.

## The author's "rows a cold reader should hear first"
- First turn (60 words): fits; the hook lost its tie (B7). s1 worked (b)-(d): (b) asked over its key (B1); (d) and close good.
- s2 e1→e3 (67-68 words): clear; the close's "barabar hain" is B5. s3 worked opening (69): every number said; the own step
  loses them after help (B11). Teach-back and wrap: right, R1 holds.
- stuck s1 rem0 then-card (stuck 36-44): simpler, then the dhaaga (A2), then the say again (B9), then told: two of three helps fail.
- stuck s2 e1 help: close to the answer, acceptable on an easy card; the told reason is B5.
- Key renames: "dots wali" works, "pehli" accepted; Hindi keys with English accepted work, but see B4.

## For the walk order (R4)
Steering 14 (Q2). Stuck 17-18: "drawing karke samjhao" after e2's key gets no reply. A sayAlt as help ends "Ab tum batao." with
the question unsaid (stuck 40, 78; offtopic 22, 44). Studio: no template draws a segment, ray or line with dot and arrow ends.

## Fix first
1. A1: one meaning for sira (or none). Re-word c2, its boards and the own step's hindi with "taraf", and give "count the
   endpoints" its limit.
2. A2 and B8: a new s1 rem0 sayAlt with no ends either way, and no shared "Ek dhaaga socho" opening.
3. B1 and B2: boards that do not show the key (worked step b) or the wrong answer's figure (s3 e1 and the worked hexagon), with
   the across segments named.

Ready for a judged run: no
