# Cold read: c5-maths-ch03-t02 (c5-ch03-t02), d41 S5

Staged, to go live. My walk (`scratchpad/d41/r-c5-ch03-t02/`): matrix rc=0, check rc=1; the only gated rows are steering 16.

## Pass 6: every sentence against the screen as held
- **B. "bahar" the wrong way round.** s2 e1, s3 e1 and s3 e2 `answerViewCaption` say "paper corner ki doosri bhuja angle se bahar dikhti hai" over an acute angle's tester view. In the lesson's method, "doosri bhuja bahar" means obtuse. Say "A ki doosri bhuja paper corner ke andar hai."
- **B. "do kone" over one.** s2 c1 and s2 rem[0].then `answerViewCaption`: "paper corner ke do kone poore samaate hain", but the view draws one paper corner.
- **B. "dekho" at what is not drawn.**
  - s3 c2.simpler "Sirf yeh dekho ki paper corner har angle par kaise baitha" and s3 rem[1].then.simpler "…yahi dekho": the P/Q and A/B boards draw no tester.
  - s1 e1.simpler "Ab dekho poora gola…" is paged over the paper-corner board (stuck 8, steering 8).
- **B. Dead captions** (`--d41`): s1 workedExample.viewCaption, yourStep.viewCaption and answerViewCaption, and s2 e3.viewCaption. No view is laid out there, so steady 18 gets "Iski aur koi drawing mere paas nahi hai".
- Everything else checked against `held`/`pages` is true.

## Pass 1: one word per idea
- **B. s1 e2.why turns the method round** (steady 12, steering 18, offtopic 18): "paper corner ki doosri bhuja kinaare tak nahi pahunchi". The point taught the samosa's arm against the paper's edge. Offer: "samosa ki doosri bhuja paper ke andar ruki, gap bacha, toh nok kam khuli hai".
- **B. s3 words that blur the skill.**
  - c1 "Do angle ek hi size ke hain" and its simpler "Dono angle ka size ek hi hai": in the skill that splits arm length from opening, "size" names neither. Say "khulaav ek hi hai".
  - e3.why "ghumaav badla" (steady 78): "ghumaav" sounds like the turning; say "khulaav".
- C.
  - "seedha" means right angle in the hindi forms, upright for tiles and straight in s2.
  - "deewar aur zameen ka kona" (steady 30) against the board's "deewar ka kona".
  - "trace kiya" is first heard in a confirm (steady 80).
  - A strip view is called "poora chakkar" (s1 e1).

## Pass 2
Every key is right; every accept list holds only right answers.

## Pass 4: computed again
**A. The s2 worked clock is untrue** (steady 56–60).
- "12 se 9 tak sui paper corner jitna ghoomti hai" (givens, steps[0].why, right, told): a hand going from 12 to 9 turns three quarters.
- "sui 9 se aage hai, par 6 se pehle" and "8 baje ghante ki sui 9 se aage ghoom chuki hai" (steps[1].why, simpler): at 8 the hour hand has not reached 9.
- The base's 12→3 was true, so this is a fix cured by something worse.
- Say the space between the hands: "12 aur 9 ke beech ka kona paper corner jitna hai"; "8 baje suiyon ke beech 9 baje se zyada khulaav, par 6 baje ki seedhi line se kam".

## Pass 5: remediations against the answers that route there
- **A. A part never taught.**
  - s2 e1 is the first named angle. Its miss "right angle" routes to s2 rem[1], whose then-card asks "Obtuse kaunsa, P ya Q?" before obtuse is taught (stuck 60→62). Then come "bahar nikle toh bada" (66) and "Q obtuse hai" (68).
  - Fix: ask "Acute kaunsa, P ya Q?" (key P), which fits here and at c3. Then walk the miss by hand (R6).
- **B. Help that is the same thing again.**
  - s1 e3.pointAlt ("Ek dabba … ghumao") comes two turns after s1 rem[1].say ("chaukor dabbe … dheere ghumao") (stuck 20→24, steering 24→28).
  - s1 rem[1] and s3 rem[2] share one say/simpler frame across skills.
  - s2 rem[0].simpler and rem[1].simpler are their own `say` again, which is dead text.
  - Stuck 36–42 say "the arm that is left decides" four turns running.
- **B. A told reason that never names the answer** (s1 e3, offtopic 36). The child said "no" and hears "Nahi, tile wahi hai, sirf uski disha badli…"; "ab bhi right angle" is never said. Start the why with "kone ab bhi right angle hain: …".
- **B. A dead own step** (s1 worked; steady 20, stuck 34, steering 34, offtopic 46). Told step 2 says the note and deewar corners are right angles. The own step says it again, then asks for the count just given. Ask only "Toh teeno mein se kitne kone right angle hain?".
- **B. Four lengths for one idea** (s3 e2, steady 74): the point says 4 and 12 cm, the card 2 and 9 cm. Cut the point's pair.

## New hunts
1. Help said with the question unsaid ("Ab tum batao", stuck 40, 66) is the walk's (R4). The sayAlt is also the remediation's alternative, so carrying the question there is not free.
2. Accepted which-answers and method words ("note aur deewar wale", "seedhi line", "saare") all get a confirm that says the result.
3. Changed sentences, heard with the turn before: the new faults are the clock (A) and the repeated own step (B).
4. `tests/r7-board-ref.test.mjs` passes 17/17, but it reads only `data/lesson-scripts/`, so it says nothing of this script yet. Its director5 loop, run on this script, gives 9 explain boards and 0 misses. No remediation has an own board, so no `say` speaks a drawing.

## M9's extra modes (plain and --d36: only the 9 `quick` lines, a pass by S5-4/M1)
- **--d32: 39.**
  - **A, rule 10 (6):** s3 e1.reask hi/en names the key ("Acute angle A…"). s2 rem[0].then.simpler, s2 yourStep.simpler, s3 yourStep.simpler and teachback.simpler each leave one option.
  - **A, rule 7 (7):** three cards have an honest picture: s1 steps[0].ask and s1 yourStep (a tester picture of the givens the problem already says, one or two angles) and s2 e3 (the 180° with its tester). The other four are the PICTURE_NONE candidates, below.
  - **B, rule 1 (18):** the hindi form is the card again. s1: e3, rem0.then, rem1.then, c1, c2. s2: e2, e3, rem0.then, rem1.then, c1, c2, c3. s3: e2, e3, c1, c2, c3. Plus teachback.
  - **B, rule 4 (3):** `told` is missing on steps[1] of all three skills.
  - **B, rule 6 (5):** s1 e2, s1 e3, s2 e2, s2 e3 and s3 e2 run 68–73 words, over 62.
- **--d33: 0.**
- **--d34: 5, B.** A5: the turn after a right answer runs 72–77 words, over 70, at the same five beats.
- **--d35: 3, A.** Learning 023 rule 1: s1 workedExample.answer says "2" and "10", and s2 steps[0].ask.right and told say "12", over boards that draw neither.

## S5-5: classifyFast on all 31 cards
- **A. Right graded wrong:**
  - s1 e1 "4 quarter turn" and "chaar quarter turn";
  - s1 e3 "right angle hain" and "haan, abhi bhi";
  - s2 e3 and s2 c1 "aadha chakkar";
  - s3 c1 "dono ek jaise" and "same type".
- **A. Wrong graded right:** s1 rem[0].then "A aur B" and "A, B".
- **The cures are script fields, and I probed them.** Adding the accept forms grades them correct. `wrongAnswers: [{answer: "A aur B", accept: ["A, B", "B aur C", "B, C", "A aur C"]}]` grades those as the misconception.

## The author's list
- **(1) Steering 16 (orderStays, partOnce, captionPart): agree, the walk's (M4).**
  - The second picture request comes after e1's key, whyAlt and answer view (rows 10–14). e1 has no after-key picture field the walk could take: its pictureBoard is the card's.
  - The walk moves the request to e2. It says e2's caption, which is true of e2's held board, under e1's cell.
  - It then poses e2's card without e2's point. Putting the point in e2.viewCaption would say it twice on the normal path.
- **(2) PICTURE_NONE: agree for all four.** What every honest drawing shows:
  - **s1 e3** (an explain card, so M8's allowance does not apply): a tester turned with the tilted tile is the key. One square to the page draws a misfit and leans to "no". On the upright tile it is the key by analogy, since the turn is the card's only question.
  - **s1 rem[1].then:** the same three on the book; a fitted tester on another shape is "wahi raha" by analogy.
  - **s3 c3:** turned with the tile it is "kinaare par"; on the upright copy it is the same by analogy; square to the page it leans to "andar"/"bahar".
  - **s3 rem[2].then:** as s1 e3.
  - By the same test, main may ask whether s1 c2's existing picture (a tester fitting one corner of the turned square) gives "4" by analogy. Main's call, not a finding.
- Q2: every new key is right. Gated rows went from 39 to 3, all the walk's.

## For the walk order
- Steering 16; steering 14 (the code's "isi cheez ki ek aur tasveer" where e1.ask.answerViewCaption is written).
- Stuck 17–18: a picture request after a go-on, answered by the next point.
- Stuck 40 and 66: help that ends with the question unsaid.
- Pending rows: pointNoFit ×7, returnColdAfterVerdict (steady 40), repeatedAuthored (stuck 38), thenHelpOtherBoard (stuck 40, 42, 66).
- R1's "mushkil" reply.
- The grader reads "quarter" as 1/4.

## Fix first
1. s2 rem[1].then asks "acute kaunsa" (key P).
2. The s2 clock: the space between the hands, and no "12" over a board with no clock.
3. The grader forms and `wrongAnswers`; s3 e1.reask and the four simplers that leave one option; pictureBoards for s1 steps[0].ask, s1 yourStep and s2 e3.

Ready for a judged run: no
