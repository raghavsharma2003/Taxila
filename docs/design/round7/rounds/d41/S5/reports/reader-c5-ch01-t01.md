# Cold read: c5-maths-ch01-t01 (c5-ch01-t01), round d41, session S5

Staged, to go live. Walk (`dry.sh`, four children): both rc 0, gated predicates 0, 11 pending. Checker: plain and `--d36` 8
errors each, all "every explain beat has a quick question" (passing under S5-4 / M1); `--standard` 0; `--all` 0. Rows are
from my walk.

## Pass 6: every sentence against the screen it is said over
- **B1. s1.c2's board leans to the wrong answer.** Board: `lakh [do lakh] | baaki [paanch hazaar, chaar sau]`. Everywhere else
  "baaki" is the group after the thousands (lakh, hazaar, baaki). Here it holds "paanch hazaar", which turns 5,400 into one chunk:
  2 and then 5400 gives 25,400, the card's wrongIfMis. Offtopic 27 answered exactly that. Give it the worked board's shape:
  `lakh, hazaar [do lakh, paanch hazaar] | baaki [chaar sau]`, with the prompt's first sentence to match.
- **B2. s2.c1's board and hint lead to "1".** Board: `lakh [teen] | hazaar [pachaas]`, two names. Hint (steady 64): "Har do
  naamon ke beech ek comma lagta hai." On a board of two names that rule gives 1 comma, the wrong answer the child had just
  said (steady 63). The board should draw all three names (lakh, hazaar, baaki) or nothing.
- **B3. s3.e1.ask has nothing to count.** "Isi tarah ank gino. Kaun bada hai: 89,000 ya 1,10,000?" is asked over
  `Paanch ank [chhota] | Chhah ank [bada]` (steady 72). Neither number is drawn, and a child cannot count digits by ear
  ("nawasi hazaar"). Draw the two numbers without a mark, as c1 does. The viewCaption ("paanch ank wale chhote number hain")
  names numbers the board does not draw.
- **B4. s2.e2 and s2.e3: the point names a number and commas the screen does not show.** e2's point (steady 40) is "Screen par
  3,72,600 hai… 600 ke baad comma, 72 ke baad doosra comma", said over a column board titled "group" (3 / 72 / 600). No number
  and no comma are drawn. e3's point does the same with 7,30,060. Under R5, change the left titles to "3,72,600" and "7,30,060".
- Everything else holds: points over their boards, the two place-chart pictures (steering 14, stuck 18), the teach-back's
  answer board (steady 90), s3's marked B.

## Pass 1: method, words, Hinglish
- **B7. The s1 hook (cricket) is untrue.** "Ek cricket stadium mein 45,000 log baithe hain; usse bade number ko naya khaana
  chahiye." This says a number bigger than 45,000 needs a new place, but 46,000 does not. The cut also lost the old line's fact.
  Offer: "Ek cricket stadium mein 45,000 log baithe hain; yeh number hazaar se aage, das-hazaar ke khaane tak jaata hai."
- **B8. s1.e2's card uses an idea before it is taught.** "comma se pehle 70, comma ke baad 080… words mein kaise padhoge?"
  is asked before any line has said that the group before a comma is thousands. That is first said in this card's own `why`,
  then in e3. The point could say it of 10,700 ("comma se pehle ka 10, das hazaar").
- **B9. One frame is asked again and again, so s2 never tests its skill at e3.**
  - "comma se pehle X, comma ke baad Y… words mein" is asked at s1.e2.ask, s1.c1 and s1's then-card.
  - "group X, Y, Z… naam ke saath words mein padho: kya bologe?" is asked at s1.e3.ask, s1.c3, s2.e3.ask and s2's own step.
  - So s2.e3 and s2's own step test s1's reading, not where commas go.
  - "comma se pehle wala group hazaar ka hai" sits in six s1 fields; stuck 46-50 hears it in the hint, then the told answer.
  - Fix: give s2.e3 a comma question ("4 5 2 0 1 8 mein doosra comma kis ank ke baad?"); vary the reasons' wording.
- C: left/right beside baayein/daayein; "baaki" a name on boards but "bina naam ke" in s2.e3.simpler.

## Pass 2: each card solved
All 27 keys (cards, steps, own steps, follow-up cards, teach-back) solve as written.

- **A1. Four accept lists take the misconception's own answer.** The grader drops commas: `sameAnswer` in
  `server/grading/script-answer.js`, and `classify.js` checks the exact form, then the named wrong answer, then the same value.
  I checked each pair:
  - s2.e1.ask accepts "72,350", so "723,50" is graded right.
  - s2.e2.ask accepts "6,15,200", so "615,200" (the international form) is graded right.
  - s2.c1 accepts "3,50,000", so "350,000" is graded right. That is the one-comma answer the card's wrongIfMis stands for.
  - teachback accepts "3,04,050", so "304,050" is graded right, at a card that asks for words.

  This reopens the hole the author closed by asking for a group or a count. Remove the four forms. The same comma-blindness
  exists at s1's own step ("107,040") and s1.c2 ("205,400"), but there the skill is the zeros, so that is C. Even so, "commas
  ke saath" in those prompts is never graded.

## Pass 3 and Pass 4
Reasons hold over their boards and every number checks. C: s2.c3's reason opens "naam se:" (told at offtopic 72: "Nahi, yeh
jawab nahi hai. Naam se: baaki group 125…"); s1's worked `why` calls the lakh place empty; s2's worked close never says 6,09,275.

## Pass 5: remediations against the answers that route to them
- **B6. s1's remediation states a one-comma rule to children who missed a lakh card.** "Comma se pehle ke dono khaane hazaar ke
  hain." The `move` limits it to a number with one comma; the say drops the limit (spec rule 14). It is said:
  - at steady 26, over 5 / 06 / 070 named lakh, after "fifty-six thousand seventy". She hears nothing about the lakh group she
    merged.
  - at stuck 30, after "1740" for 1,07,040, over a board that says "ek lakh".

  Say the limit, and the two-comma case ("…do commas hon toh pehla group lakh ka"). s2's and s3's remediations hear every
  answer that routes to them. Bridges meet R2.

## New hunts
1. **Help wordings.**
   - **B10.** s1.e1.ask.simpler ends "ek naya khaana chahiye, das-hazaar ka", which nearly says the key.
   - The pointAlt is said as the card's second help (steady 6, stuck 6, steering 6). It ends "uska naam ek lakh hai" just
     before "9,999 mein 1 jodo", so the help ends on an answer the card refuses (R3). The pointAlt is the point's; that row
     is listed below.
   - Every other `simpler`, `whyAlt` and caption I heard is true over its screen and ends on the thing asked.
2. Clean: confirms say their results (0, 3, C); told answers name the thing asked.
3. **B5. s2.c2 as heard.** `speakable()` with a class-5 Hinglish child gives "A mein four lakh sixty thousand five hundred aur B
   mein four lakh sixty thousand five hundred". Its reask is the same. Point at the board instead: "Board par yahi number do
   tarah likha hai, A aur B mein…". Other changed sentences: said once, true.
4. `tests/r7-board-ref.test.mjs`: 17 of 17 pass, but it reads only live scripts. Its two loops, run read-only on this script:
   8 explain boards drawn on their points, 0 misses; no remediation has its own board (each say is heard over the routing
   card's board: B6).

## The author's list: agree or not
- Comma cards rewritten:
  - s2.e1 (72) and s2.e2 (15): agree. They teach and test the first and second comma, and the misconception answers differently.
  - Follow-up card (1 digit): agree.
  - s2.c1 (count): it tests weakly. e2's card already said "dono commas" for a six-digit number, and the board leans to 1 (B2).
  - s2.c2 (A/B): it tests by eye only. By ear the child hears two identical numbers (B5).
  - All four keep the comma numeral in `accept`, so the hole is reopened (A1). I disagree that it is closed.
- Q1: settled by main (M1); agree.
- Q2 ("no card can test where a comma goes"): I disagree in part. A group, count or choice card tests it, as long as `accept`
  holds no comma numeral. A card may also ask after which digit a comma goes.
- R6:
  - s1.e1's target removed: agree. The card's own help ladder hears "1,000" (steady 3-8).
  - s3.c3 new numbers: agree. X is what the first-digit mix-up picks.
- Hindi-word keys, asked worked openings, joints, wrap (R1 holds), teach-back: agree, except its `accept` (A1).
- Hooks: s1 cricket is cured by something worse (B7). Boards: the worked ones agree; s1.c2 and s2.c1 still lean (B1, B2).
- The author's walk-order rows: agree.

## For the walk order (R4)
- "Ab tum batao." with the question unsaid: offtopic 26 (after the no-picture line), stuck 20 (after help).
- stuck 34 and 66 (thenHelpOtherBoard): the sayAlt said as the follow-up card's help, its question unsaid.
- stuck 40 and offtopic 54 (ownStepWorkedHelp). At no cost, s1's worked `simpler` can end "…ab poora number ankon mein likho".
  s2's is about placing commas, which its own step does not ask: make it end on reading the groups by name.
- offtopic 34 returnColdAfterVerdict. pointNoFit rows: steady 34 and 40, steering 4 and 46, stuck 4, offtopic 36.
- s1.e1's pointAlt is said as the card's help (steady 6, stuck 6, steering 6).

## Fix first
1. A1: remove the comma numerals from the accept lists of s2.e1, s2.e2, s2.c1 and the teach-back.
2. B6: s1's remediation says its limit and the lakh case.
3. B1 and B2: s1.c2's and s2.c1's boards stop leaning to the wrong answer.

The blind solve (S5-2) has not been run yet; after the fixes, it is still needed.

Ready for a judged run: no
