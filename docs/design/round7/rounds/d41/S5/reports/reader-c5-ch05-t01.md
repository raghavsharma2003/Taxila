# Cold read: c5-maths-ch05-t01 (c5-ch05-t01), staged, round d41 S5

Script read cold, then my walk (matrix rc=0, check rc=1), then the before walk; the author's files last. Rows are my walk's.

**Gate.** Checker: plain and `--d36` give only the 8 quick-question errors (a pass under S5-4); `--standard` 0; `--all` exits 0.
Gated rows: offtopic 24 replyPointCardNext, offtopic 26 boardOfSaidPart, steering 16 jointRotation. 25 pending.

## Pass 6: each sentence against the screen as held
- **A1. s2 e2 point** (steady 50, offtopic 64): "Rekha par poore km pehle aate hain, phir bache metre."
  - It is said over `nl[0..3000, mark 2000 = "2 km"]`. The line draws no leftover metres, and the point never says what its 2 km mark
    is for. The sentence points at the line for something the line does not draw.
  - Fix: say the board's own example in one clause, e.g. "jaise 2 km 50 m: pehle 2000 m, phir 50 m: 2050 m". Add a second mark at
    2050 (R5: same template, one more mark). The pointAlt already uses 2 km 50 m.
- **B1. Points whose board carries an example they never say:**
  - s1 e3 (steady 20): "3 km | 3000 m".
  - s2 e1 (steady 40): "4 km: 4 × 1000, 4000 m".
  - s2 e3 (steady 58): "4500 m = 4000 m + 500 m | 4 km 500 m".
  - True, but the board's numbers are never spoken: a judge may count unsaid boards. One clause each cures them ("jaise 3 km = 3000 m").
- **Offtopic 26:** "Board par ek hi doori do tarah likhi hai: 3 km aur 3000 m." This is said over the card's line (0 to 8000,
  "sadak"), which is drawn from word 0. As heard, it is untrue of the screen. This is the walk's paging; see the gated rows below.
- **B2. s2 workedExample.yourStep.viewCaption:** "raasta usse thoda aage jaata hai". Nothing beyond the 4000 mark is drawn.
- **C. Captions that name things not drawn:**
  - "kapda", in s1 e2 ask.viewCaption.
  - "ghar 0 par", in s1 c1.
  - "1 km ke neeche", in s2 e1 ask. The tick label is a bare "1", because number-line-scale has no unit.
- True as held: the board-less remediation says (steady 4, stuck 20); both remediation boards are spoken by their says.

## Pass 1
- One word per idea holds. C: cricket pitch is "lamba" in the s3 hook and "lambi" in the s3 worked example. "Kuch kadam" for a 20 m pitch is loose.

## Pass 2
- All 30 cards, steps and the teach-back solved: every key right, accept lists clean. C: s1 e1's answerBoard is its posing board, so the key "10" is never drawn.

## Pass 3
- C: the s3 worked board draws "Cricket pitch: metre" while the problem is still being asked (steady 78). The step is told in the same
  turn, so this is harmless.

## Pass 4
- Every number checks out. C: teachback.why ends "isliye 730 nahi". After a told answer to "7031" (steady 98), that names a mistake she did not make.

## Pass 5: routing, help and bridges
- **B3. s1 e2 and s1 c2 route the wrong answers "2000 cm" and "3000 cm" to s1 remediation[0] (km-100m).**
  - That remediation's money picture (1 km = 1000 m, 100 m is one note) and its 9 km card never mention cm.
  - A child who used 1000 for metre to cm does not hear her mistake (a driven path).
  - s2 e3 has the same fault: it targets km-100m with no wrongIfMis, so "6 km 2 m" would get a km-to-m remediation.
  - Fix (R6): make the routed say also carry "1 m mein sirf 100 cm", or route these answers elsewhere. Then walk the answer by hand.
- **B4. s1 e1.pointAlt (stuck 6, steering 6, offtopic 8):** "…Aise 1000 kadam chalo, tab jaakar ek kilometre…".
  - It is said straight before "kitni daud". The stride handle leads to 1000, which the card refuses (R3), and it never comes back to
    races of 100 m.
  - It should end on the races.
- **B5. s1 e1.simpler is the point again** (stuck 8, steering 8): "100 m ki daud ek ke baad ek jodte jao. Jab kul 1000 m…".
  - A child who said "nahi" hears the point, then the strides, then the point again.
  - It needs another way in, e.g. "das baar 100 m" said as a count to try.
- **B6. Bridge easier wordings** (stuck 56): "Ab seekhenge ki 2 km 50 m jaisi doori…", and s2's "Ab dekhenge kaunsi cheez…".
  - Each is only the bridge's next step again. The first sentence must say what was learnt, as a present fact (R2), e.g. "1 km mein
    1000 m aur 1 m mein 100 cm hote hain."
- **B7. s1 worked step 1 asks what it has just said** (steady 22, offtopic 40, steering 42): "Chakkar metre mein hai; 1 km ko pehle kis
  unit mein badlenge?" (the key is metre).
  - The hindi form does the same. The reask ("…taaki chakkar se mile?") shows the honest form. The prompt should drop its first clause.
  - C: s2's step "Pehle kise metre mein badlenge, 4 km ko ya 85 m ko?" says "pehle", but 85 m is never changed.
- **B8. s1 yourStep.simpler opens with the prompt's own sentence** "Ek chakkar 250 m ka hai" (offtopic 44, stuck 40).
  - The walk's worked simpler then says it a third time (stuck 42; ownStepWorkedHelp is the walk's, R4).
  - A new handle would help, e.g. the 250 ticks on the line that is up.
- **B9. Told answers that never say the answer** (stuck 12): "Ek daud 100 m ki hai, aur 10 × 100 m = 1000 m, jo 1 km hai." It never
  says "10 daud" (LESSONS, the reason said alone as the told answer). Stuck 26 never says "8 km", though the answer board shows it.

## Hunts
1. **Help said more often.**
   - Every picture request in the four walks is answered with "Iski tasveer wahi hai jo abhi dikh rahi hai." (steady 18, stuck 18,
     steering 14 and 16). None of the 26 cards that `noPictureCards` lists has a pictureBoard. The live scripts carry them (Learning
     020 rule 7; not yet enforced for this topic).
   - Other help wordings: B2, B4, B5, B8; the rest are true where held.
2. Both asked steps' confirms say the result; both whole answers use her form. Reasons said alone: B9.
3. **Changed sentences, heard with the turn before them:**
   - The money picture hears "1" and ends on metres.
   - The curtain, the s1 close's reason and the three s3 worked turns are said once and are true.
   - A1 and B1 are what cutting "Yeh rekha…" left behind.
4. **`tests/r7-board-ref.test.mjs`:** 17 of 17 pass, but the test reads only `data/lesson-scripts`, so it says nothing of this script
   yet.
   - Its two whole-folder checks, run on this script from scratch: both remediation boards spoken; all 10 boards preselected and
     taken, no misses.

## The author's questions and left items
- **Question 1** (missRemediationJoint, answered by S5-3): agree. The v2.4 set is in, and 0 rows remain.
- **Question 2** (S5-4): agree. My plain and `--d36` runs show only the 8 quick-question errors.
- **Question 3** ("secondon" stands): agree. "Kuch secondon ka kaam" is the spoken oblique plural.
- **For the walk order, "mushkil" heard by name (R1):** agree. The three ack forms are true of any reply.
- **s3 keeps a told step:** agree.
- **The five P lines left (1000, 9 and 15 not drawn):** agree. R10 does not ask a reason to be drawn.
- **Steering 16 jointRotation, "the walk's": disagree. This is an A the script can cure.**
  - In `help.js`, `noPictureLine(…, { first: true })` always takes form 1. It is said here twice because the s1 remediation[0] card
    has nothing to draw at the first request.
  - Fix: author a `pictureBoard` and `pictureCaption` for `skills[0].remediation[0].then`. `pictureKindOf` draws it first, so the second
    request is the lesson's first no-picture line.
  - The picture must give her something new without the key, e.g. compare "1 km: 1000 m | 9 km: ?".
  - To meet the live standard, give pictures to the other listed cards, or put them on PICTURE_NONE with a reason (main's list).
  - Separately, list "noPicture always form 1" for the walk order.
- **Offtopic 24 replyPointCardNext and offtopic 26 boardOfSaidPart, "the walk's": agree.**
  - D2 holds e3's card behind the aside-reply point and routes a request there as "help on the point, then the card".
  - For a picture request, the walk says the point's viewCaption instead. A caption is not among the parts the predicate lets precede
    the held card. The walk also pages the held card's board from word 0 under the point's caption.
  - No script field changes that route or paging; without the viewCaption, code's picture line is still a caption.
  - For the walk order: a picture request at a held point's check-in should get the point's help, or the point's own board under its
    caption, then the card.

## Fix first
1. Steering 16: give the s1 remediation card a picture (and, to the standard, the other listed cards).
2. A1, and B1 with it: say each point's board example in one clause, and add the 2050 mark.
3. The help that repeats or misleads (B4, B5, B7, B8), and the routing of the cm answers (B3).

Ready for a judged run: no
