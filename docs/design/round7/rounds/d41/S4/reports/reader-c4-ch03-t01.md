# Cold read: c4-maths-ch03-t01 (c4-ch03-t01), staged, round d41 S4

Script as at 1ab3c11bd. My walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/r-c4-ch03-t01/` (matrix rc 0, check rc 1; gated: steering 16
only, four predicates). Checker: 0 in all three modes. Rows below are "child row" of my walk.

## Pass 6: every sentence against the screen held

- **A1. s3 e2 point, over compare@1 "4 + 6 = 10 / sab jodi mein" and "3 + 4 = 7 / 1 akela"** (steady 80, after "theek hai"): "Even + even
  hamesha even hai, kyunki dono ke saare dots pehle se jodi mein hain. Odd + even mein odd ka 1 akela dot akela hi rehta hai…". The board's
  two sums are never said, and the "dots" are not drawn (compare@1 is a text table). The only examples in the turn are on the board only.
  Say the two sums in the point ("4 + 6 = 10, sab jodi mein; 3 + 4 = 7, 1 akela"), or pose it over a board that draws dots.
- **B1. s1 e1 card over equal-groups [2,2,2,2,1]** (all four children, e.g. steady 4): "4 jodiyon ke paas ek aur bachcha aaya. Kya ab koi
  akela rahega, haan ya nahi?" is said over a drawing of the lone child: the board answers the card. The hint "dekho use saathi milega ya
  woh akela rahega" (stuck 12) points straight at it. Pose over the point's 4 × 2 and keep [2,2,2,2,1] for the answer board (its
  viewCaption "unke paas ek naya bachcha khada hai" changes with it).
- **B2. s3 e1 point board, combine-count 3 + 5 with no hideResult** (steady 76): the point's board writes "3 + 5 = 8" before the card asks
  whether any dot is left alone. A child who knows 8 is even has the answer before she pairs anything. The dots also slide into rows
  of five, not pairs: "dono akele dots bhi" and the beat's viewCaption "dono mein ek-ek dot akela" point at nothing drawn. Use hideResult
  on the point board too.
- **B3. s2 e1 card over place-value 36** (steady 44, 46; offtopic 48): "Board pe 36 ke 3 dahaai toh jodi mein lag gaye". The board shows a 3
  in a tens box. Nothing is paired (LESSONS d38: a board that lacks what its card's words point at). Drop "Board pe" or say it as a fact:
  "36 ke 3 dahaai, yaani 30, poori jodiyan banate hain".
- **B4. s1 e1 pictureBoard** (steering 14): a two-column list of the givens ("8 bachche / 1 bachcha"), weaker than the board up (LESSONS).
  Rework it with B1.
- Fine as held: hooks over a blank board, the s1 e2 card over 9 boxes, every close over its answer board, the worked boards.

## Pass 1: words and method

- **B5. "akela" for "only".** s2 e3 point: "Yeh 7 akela 7 nahi, 7 dahaai hai" (steady 54, offtopic 60). s2 e3 whyAlt: "9 akela odd hai, par
  yahan 9 dahaai hain" (steady 62, said to a child who has just answered "Odd"). In this lesson "akela" is the one left without a
  partner. Use "sirf": "Yeh 7 sirf 7 nahi"; "9 ka ank khud odd hai, par…".
- **B6. "sam-visham"** in asidePark forms 1 and 2 (steering 24, offtopic 6; twinsData, pending). The lesson never says "sam" or "visham" in
  Hindi (s1 e2's `en` point names "visham sankhya" and its `hi` does not). Write "yeh odd-even wala kaam".
- C: "ekai ka ank" and "aakhri ank" name one thing; tie them once ("ekai ka ank, yaani aakhri ank").

## Pass 2: cards solved

Every key is right, on all 25 cards and steps, the teach-back included.
- **B7. s3 worked.yourStep accepts "25"** for "kul aam odd honge ya even?". That is a number, not an answer to the question, and it is the
  sum the problem says not to make ("Jode bina batao"). Drop "25" (keep "25 odd hai").

## Pass 3: boards under the sentences after an answer

- C: s1 c1 and s3 c2 have answer boards that are the board again. The key ("0", "7") is said over "Agla: ?" and "Laddoo: ?" (steady 32,
  96). `mark.add` could write it. The s3 e2 answer board keeps hideResult, so 15 is never drawn.

## Pass 4: numbers and the reasons against wrong answers

All the arithmetic is right.
- **B8. s2 worked `why` opens "uska ekai ka ank 7 hai"**: said straight after "Haan, sahi hai." / "Bilkul sahi:" (steady 68, offtopic 70),
  "uska" has no noun, and 247 is named only in "Toh poora jawab". Start "247 ka ekai ka ank 7 hai…".
- **B9. s2 c2 why**: "536 ka ekai ka ank 6 hai aur 563 ka 3; 5 aur 3 kahin aur hon toh farak nahi padta" (steady 72, offtopic 82). The 3
  just named as 563's deciding digit is then said not to matter. Say "aage ke ank se farak nahi padta".
- C: "Ekai ka 0 koi kami nahi" (offtopic 88) reads oddly.

## Pass 5: routing, help, bridges

- **B10. s1 e1, the first help after a wrong "no"** (steady 6): the walk says pointAlt, "Socho, 8 joote jodi mein rakhte ho… Aisi ginti even
  kehlati hai". It is about 8 being even, not about the new child, so she does not hear her mistake. e1's ask has a `whyAlt` that does
  ("naye bachche ke liye kisi jodi mein jagah nahi bachti") without `whyAltAsHelp`. Set it.
- **B11. The 0 idea a fourth time** (stuck 26 → 30 → 32 → 36): rem say, then.whyAlt, then.simpler, then e3's whyAlt all say "nothing there →
  nobody alone", and e3's point and simpler said it before them. e3's whyAlt needs another way in (not the 8, 6, 4, 2 countdown: that is
  c1's key).
- **B12. s1 bridge, easier wording**: "Bade number ki jodiyan banana lamba kaam hai. Agle hisse mein ek chhota tareeka hai: sirf ekai ka ank
  dekho." Its first sentence is not what was learnt, and its second is the bridge's own second half again (LESSONS, R2). No child
  reaches it. Write the pairing test as a present fact, then what comes next in other words.
- Routing holds: every wrong answer I walked reaches a remediation that speaks to it, and no then-card names a routing card's numbers
  or key. Bridge 2's easier wording meets R2; the wrap's ack forms meet R1.

## The new hunts

1. and 2.: as above; no confirm names a form she did not say.
3. Changed sentences heard with the turn before: the e3 point, the remediations on new numbers, the R3 help endings and the hindi
   wordings are said once and true of their screens. The worked closes now say their reasons (steady 30, 68). The three told steps
   say true, short things.
   - **B13. reask on 11 of 24 cards** (the model scripts c4-ch01-t02, c4-ch06-t01 and c5-ch02-t01 have it on every card). The walk says the
     whole card again two turns running 19 times (reaskNoForm). Examples: e3's plate card said whole four times for stuck (18 to 36), "Phir
     se dekho: Board pe 36…" (steady 46), the 54 then-card (steady 58), s2 c2 and c3 (offtopic 80, 88). It is missing on s1 e1, e3,
     worked.yourStep, c1 and c2; s2 e1, worked.yourStep, c2, c3 and rem any-odd-digit.then; s3 e1, e2, worked.yourStep and c2. (The
     own steps: M2's asked steps will change these.)
4. Staged to go live. `tests/r7-board-ref.test.mjs` passes 17/17, but it reads `data/lesson-scripts` only, so it says nothing of this
   script. With the script placed in the live folder of a scratch copy it still passes 17/17. Every remediation's say speaks its own
   drawing (Pass 6).

## The author's gated row: steering 16 (orderStays, partOnce, boardOfSaidPart, captionPart)

The author is right: it is the walk's. At steering 14, e1 is keyed and its pictureBoard has been shown. A second "ek aur picture dikhao"
goes to e2 (cell "e1:point × picture, view"): it says e2's card viewCaption and e2's card, and e2's point is never said. So this child is asked
"9 odd hai ya even?" before odd is taught (A in effect, but the walk's). I tried two script fields in a scratch copy of the code and
script (the checkout untouched):
- `answerViewCaption` on e1's ask: turn 14 becomes a code-captioned rows view ("Dekho, har samooh ab ek qatar hai…") in place of the authored
  picture, and turn 16 still poses e2's card with no point. That is worse.
- `noView` on e2's ask: no change.
No script field I found cures it. For the walk order: a picture request after a keyed card's pictures are spent must stay on that card
(the no-picture line, or the go-on line followed by the next point), never the next card's view without its point.

## For the walk order (R4)

- steering 16 (above).
- ownStepWorkedHelp ×5 (steady 26, 88; stuck 48; offtopic 30, 68).
- returnColdAfterVerdict, offtopic 8.
- offtopic 28: a picture caption then "Ab tum batao, main sun rahi hoon." with the question unsaid.
- steering 10: give-up key "Nahi, 4 jodiyon mein 8 bachche hain…" after her wrong "no" on a yes-keyed card. The verdict word echoes her
  answer.

## Three to fix first

1. A1: say s3 e2's sums, or draw the dots the point speaks of.
2. B1 with B4: s1 e1's posing board draws the lone child it asks about; the picture is a list of givens.
3. B13 with B5: a reask on every card, and "akela" kept for the child left without a partner.

Ready for a judged run: no.
