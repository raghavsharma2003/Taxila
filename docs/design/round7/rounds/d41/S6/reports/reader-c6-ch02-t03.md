# Cold read: c6-maths-ch02-t03 (c6-ch02-t03), round d41 S6

Script at baecee0d. Walk: `/tmp/claude-0/s/046805458998/scratchpad/S6/reader-c6-ch02-t03/walk/` (matrix rc 0, check rc 0, gated
0; pending 16: pointNoFit 7, thenHelpOtherBoard 5, returnColdAfterVerdict 3, ownStepWorkedHelp 1). Checker: plain 8 and
`--d36` 8 (the M1 quick-question rows only); `--standard`, `--d32`, `--d33`, `--d34`, `--d35`: 0. `tests/r7-board-ref.test.mjs`:
17/17, but it reads live scripts only. I ran its director5 loop on this file: all 8 explain boards are preselected and taken
on their point line. No remediation has a board of its own, so each `say` is heard over the routing card's board, and none
points at anything on it. Replies were graded with `classifyFast`.

## Pass 6: the screen

**A1. Scale readings are stated as if they were on the board's angle. `angle@1` draws no protractor, scale or number.**
- s2 e2 card (steady 44): "Arm OA ke paas dono scale 50 aur 130 dikhate hain. Yeh patla angle AOB…"
- s2 e3 card (steady 46): "Is chaude angle ki arm ke paas ek scale 60 dikhata hai."
- s2 c2 (steady 56): "Board wale angle ki arm ke paas dono scale 145 aur 35 dikhate hain." Its `hindi` says the same ("Board ke angle par ek
  ginti 145…"). So do the e2 and e3 `hindi` forms.

The child is pointed at the board for numbers that are not drawn. This is the fault t02's A1 found with its arcs. Fix: say
each reading as a supposition ("Is angle par protractor rakho, toh arm OA ke paas…").

The other boards hold. Every tester caption the walk says is true of its view (stuck 18, steering 14, offtopic 26), and so is
the 60° picture caption at steady 18. C: e3's "copy" and "blackboard" angles are drawn the same size. `len` short/long would
show a small drawing and a big drawing of one angle. s2's own-step angle "12 se 2" is drawn with its first arm level, not as
clock hands.

## Pass 1: method and order

**B1. s1's worked example does s2's work, and s1's bridge then calls it new** (steady 22-26, 34; stuck 62).
- JKL asks "kaunsa 0?" and "70° ya 110°", which uses "dono scale" before s2 e2 says "do scale hote hain".
- The bridge then says "Agle hisse mein dekhenge ki protractor ke do scale mein se kaunsa padhna hai". Its `simpler` says
  "Aage uske numbers padhna seekhenge".
- Both asked steps are answered by their own prompts: "KL daayein hai, toh kaunsa 0?" and "Angle JKL patla hai, yaani 90° se
  kam… 70° ya 110°?".
- The problem never says which scale shows 70, so the right-hand-0 step leads nowhere. The child picks by "patla".
- s2 e2's card does the same ("Yeh patla angle AOB").

Fix: either s1's example stops at placement (the kit's steps 1-2), or the scale reading moves to s2 (see Q2). The deciding
word comes out of the prompts, and the board decides.

**B2. s3's worked example never tells the placement** (steady 68-72). Step 1 tells only the ruler arm. The ask is
"Protractor rakh kar 125 par point G laga", with no word of the centre or which 0. Yet the close's reason is "ginti HK ke 0
se hui". The answer ("ek chauda angle bana hai") also does not answer "Kaise banaoge?". Fix: a told step says "centre H par,
baseline HK par, daayein 0 se 125".

C: s1 says the degree measures "ghumaav" (e3), and the c2 `simpler` says "khulapan". rem1's then-card `why` uses both.
"Pankhe ki pankhudiyan" (petals) sits beside "pankhe ke blade" (c2 `whyAlt`). s3 says "protractor ka centre" where s1 says
"centre mark".

## Pass 2: cards and accept lists

**B3. M16 misses: right answers graded wrong by code.**
- s1 c2 (key haan): "haan, rehta hai", "rehta hai", "40 hi", "haan 40 degree hi" and "wahi rehta hai" are all *incorrect*.
  Its `reask` invites "rehta hai".
- s1 e3 (key nahi): "barabar", "same" and "dono barabar" are incorrect. Its `simpler` invites "barabar".
- s1 c1: "M" and "M par" are incorrect.
- s2 c2: "35" and "35 degree" are incorrect.
- s3 c2: "ED" is incorrect.
- s1 rem2 then-card: "alag aayega" is incorrect.
- s3 own step: the `hindi` options "zyada khula" and "usse zyada khula" go to the model.

C: s3 rem1's then-card accepts "TU aur UV", though its own `simpler` and `whyAlt` say every arm's name starts with U.

## Pass 3 and Pass 4

I recomputed every number: 133 against 125, 180 − 155, 180 − 40, 180 − 60, 360 ÷ 12, 2 × 30, and the pairs adding to 180. All
hold. C: s2 e2's `why` says "patla… toh daayein 0 wale scale ka 50", but being narrow does not make the reading the
right-hand scale's.

## Pass 5: help and routing

**B4. rem1 is said to c2's arm-length mistake, but it speaks only of the protractor's size** (steering 44, offtopic 28):
"Chhota ho ya bada, har protractor…". The kit's sign for this mistake names arm length. Fix: the `say` names both.

**B5. Three remediations hand their routing card its key (R6 family; see author Q1).**
- s1 rem0's `say`, "Centre mark arm ke kisi point par ho, toh reading door ki aati hai", is c1's verdict. At stuck 46-52 the
  child returns to c1 and says "nahi".
- s1 rem2's `simpler` ends "centre mark", and its then-card says "G par centre mark ki jagah kinaara rakha". This is c3's key.
- s3 rem0's then-card asks "baayein ya daayein?" with key daayein, and returns to s3 e1, which asks the same with the same key.

**B6. Help wordings end on a sub-question that the card refuses (R3).**
- s1 c2 `simpler` (offtopic 24, steering 48): "khulapan ko kisi ne chheda ya nahi". The right answer to that, "nahi", is the
  card's misconception.
- s1 e3 `simpler` (stuck 26): "kitna khula dikhta hai" leads to "barabar", which is graded wrong.
- s1 c1 `simpler`: "L wahi point hai ya koi aur" leads to "koi aur" or "M", both graded wrong.
- s1 rem2's then-card `simpler`: "Neel ne vertex par kya rakha tha" leads to "kinaara", which is wrong.
- s2 own step `simpler` (steady 52): "kitne ghumaav" leads to "2", which is wrong.
- s3 c2 `simpler`: "kis point se nikli" leads to "F se", which is wrong.

**B7. Two help wordings stop at the protractor's own centre and never reach the vertex the card asks for.**
- s1 e1 `pointAlt` (the clock pin) is said after a second "X" (offtopic 8, stuck 6).
- rem0 `sayAlt` (the fan) is said at the then-card (steady 8, stuck 50, steering 16).

Then at steering 12 and 18 the child hears "middle letter = vertex" twice: first the then-card's `simpler`, then rem0's.

**B8. Pictures of another case.**
- s2 c1's caption, "40° aur 140°", gives s3 c1's numbers and key (rule 10) if a picture is asked.
- s3 c1's 45/135 is next to its own 40/140, so its key comes by analogy (M8 addition).
- "Ek doosri crossing": "crossing" is never taught, and there was no first crossing.
- s3's asked step and own step draw the same 40° picture. The own step's caption, "90° se kam, toh patla", settles 125 by
  contrast.

## The hunts by name

- **Hindi forms:** I graded the replies 30 forms invite. Only s3's own step reaches nothing (B3).
- **Help that ends on a refused sub-step:** B6.
- **A second help that is the first again:** steering 12/18 (B7).
- **Two fair answers:** only the clock's 60 against 300, said the other way round (C).
- **Pictures:** B8.
- **M16:** B3.
- **M15:** s2 c2 is the only card answered by eye. It shows one 35° angle with full-length arms, plainly under a right angle at
  360 px. The blind solve with the drawn parameter is the orchestrator's.
- **Board-ref (hunt 4):** see the opening.

## The author's rows

- **Steady 2.** The first turn is 59 words. The hook is said over a blank board, and the chaanda gloss is said once. It is
  sound.
- **Steady 22-26.** I heard it: B1.
- **Steady 48-54.** See Q2.
- **Steady 68-72.** I heard it: B2.
- **Steady 76-84.** The teach-back fits; 66 and 72 get the help and then the key once. The wrap is sound. C: `wrap.covered` is
  the lesson's history ("rakha… padhi… banaya"), not the ideas.
- **Stuck 66-72.** The ruler `sayAlt` is a true new handle and leads to 25. It ends on "Ab tum batao" (R4).
- **The pictures of another case.** Every caption is true of its drawing. None draws its own card's key, but B8 stands.

**Q1. Yes, it is the R6 family** (B5). The cure costs little. rem2's `simpler` stops at "…sirf ek point ke chaaron taraf hain",
without the name. Its then-card describes the mistake the way c3 does, "Neel ke protractor ka neeche wala kinaara G ko chhoo
raha tha. Kya use 45° hi milega?", and keeps key nahi. The child then returns having heard a description, and c3 asks her to
name it, which is the step c3 tests. The same holds for s1 rem0 against c1, and s3 rem0's then-card needs another key or
frame.

**Q2. The maths is sound but it sits in the wrong place.** 360 ÷ 12 = 30 and 2 × 30 = 60 are right, and the example teaches
"turns in degrees", half of the kit's skill. But s2's one worked example then practises e1's idea between e3 and two
scale-reading cards, while the scale reading is left in s1 (B1). I suggest the JKL reading becomes s2's worked example and s1's
example stops at placement. The clock can stay as an asked step or a pointAlt. Small B: steady 48 says the 360 twice in one
turn ("Ghadi ka poora chakkar 360° hai… Poora chakkar 360° ka…").

## For the walk order (R4)

- Steady 8 and stuck 50: a `sayAlt` given as help at the then-card, with the question unsaid.
- Stuck 38: `ownStepWorkedHelp`.
- Steering 16: the no-picture line followed by the `sayAlt`.
- pointNoFit: steady 36 and 42, offtopic 44 and 50, steering 4 and 28, stuck 4.
- returnColdAfterVerdict: steady 40, offtopic 48, steering 26.

## Fix first

1. A1: say every scale reading as a supposition (s2 e2, e3, c2 and their help forms).
2. B6 and B3: help that ends on the card's own question (s1 c2 first), and the M16 accept forms.
3. B1, B2 and Q2: put the scale-reading example in s2, make s1's bridge true, and have s3's example tell the placement. Then B5
   and B8.

Ready for a judged run: no
