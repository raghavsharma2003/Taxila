# Cold read, round d39: c6-maths-ch07-t03 (staged, to go live)

Reader: cold, Opus 5.5. Script at `34d1d7af6`. Checker plain, `--standard`, `--d36` (staged prefix): all exit 0. Offline walk
(`--staged`, four children): `check-run` exit 0, every gated predicate 0; pending `pointNoFit` 9, `thenHelpOtherBoard` 4.
Regenerated files put back. Rows below are the walk's `director` indices.

## Pass 6: every sentence against the screen as held

1. **A. `skills[0].remediation[0].say` never speaks its drawing** (steady 4, stuck 34, offtopic 4, steering 10: all four
   children). Child: "3/12" (stuck: "9"). Held from char 54: the remediation's own board, a 2/3 strip over the same strip cut
   into sixths (4 coloured). Said over it: "Chahe kaato ya milao, har hissa badalta hai: kul hisse bhi, rangeen hisse bhi. Isliye
   dono ginti ek saath badalti hain." No 2/3, no 4/6, no cut, and "milao" is not drawn. This is the fault order 026 section 1
   held the script for, in another remediation. SC2 lets it through only because the bars carry no label (any line, even "Koi
   baat nahi", counts as speaking an unlabelled bars board; I ran `scriptBoardSpoken` on it). The say must speak the drawing,
   e.g. "Is 2/3 wali patti ka har hissa 2 mein kata: kul hisse 3 se 6 hue, aur rangeen 2 se 4. Rangeen hisse bhi kat-te hain."
   (no then-key in it).
2. **B. `skills[0].remediation[0].then.simpler` sends the child to count the wrong answer** (steady 8, stuck 38, steering 16
   over the split). Child: "5/12" / "pata nahi". Screen: 5/6 strip and a 12-part strip with nothing coloured. "Ek hissa kaato
   toh do bante hain. Ab saare hisse dobara gino, aur rangeen hisse bhi." The coloured parts on screen are 5, the parts of the
   cut strip 12: counting what is drawn gives 5/12 again (stuck says 5/12 straight after). It is also a count instruction in a
   remediation (spec rule 4). It must name what the cut does to the 5 coloured parts, not ask for a recount.
3. **B (not reached). `skills[2].remediation[1].say`** over its 9/12 and 3/4 strips: "Hisse chhote kaato toh numbers bade ho
   jaate hain, par rang utna hi rehta hai. …" Neither fraction drawn is spoken (the `move` says "said as 9/12 … named 3/4").
   Same fault as 1, passed by SC2 for the same reason. Its `sayAlt` already speaks the board; make the say speak it and give
   the sayAlt another way in.
4. **B (not reached). `skills[1].explain[1].viewCaption`** ("Board par baayein 10/15 ke upar aur neeche ka 5 se bhaag hai, aur
   daayein 2/3."): the second view (`altCall`) is a lone 2/3 strip drawn beside the held table. The caption reads the table
   back and never names the new picture.
5. **C. `skills[1].explain[0].ask.answerBoard`** (steady 38, stuck 68, offtopic 44): "15/20" written on a 4-part strip. True as
   an amount, but every other answer board of this kind writes "a = b" ("4/7 = 8/14", "3/7 = 6/14"); "3/4 = 15/20" says the
   same without naming twentieths over quarters.
6. C. s1 worked step 1 (steady 24): "dono pattiyan 4 barabar bade hisson mein mil jaati hain" over a board of the first strip
   only. s3 own step (steady 74 to 76): the card's turn drops the step board's "14 ÷ 7, 49 ÷ 7" and goes back to the problem
   board.

Everything else checked true of its held screen: the three points' boards, every card's posing and answer board, the two
picture turns (steady 18 strips view, stuck 18 and offtopic 26 round views), the sayAlt and simpler said as help at the 5/6
card over the remediation's own board (stuck 40, 42; steering 18, 22: the walk swaps the board for them, so 4.8 holds), and
the teach-back close over its new answer board (steady 82).

## Pass 1: method and words
- B (not reached). `skills[2].remediation[0].sayAlt`: "Upar tab pahunchoge jab common factor sirf 1 bache." "Upar" is the
  lesson's word for the top number, and the board under it titles its left column "Upar". Use another word for the ladder's
  top.
- "jodna" now means adding a number only; joining is "milana" throughout (director36 row cured). Dividing is "bhaag" in s2 and
  s3, "baant" in a few help lines ("baant do" in the s2 bridge's simpler): C.

## Pass 2: cards against boards
Solved all 22 cards, steps and the teach-back from words and board: every key is the one answer (s1 worked step 1: 4 is the
only count that joins both strips with whole coloured parts). Accept lists hold only right answers; each short reason is true
of everything accepted.

## Pass 3: boards under after-answer sentences
s3 verdicts still state values over their posing boards (`skills[2].explain[0..2].ask`, `checks[0]`, `remediation[0].then`
have no `answerBoard`; 4.13, open). None is untrue. `skills[2].remediation[1].then` has an answer board but no
`answerViewCaption` (checker F line): C.

## Pass 4: numbers
All recomputed: 30/66 = 5/11 (gcd 6), 20/36 = 5/9, 9/12 = 12/16 = 3/4, 28/98 = 2/7, 40/90 = 4/9, 14/35 = 2/5 < 9/21 = 3/7
(14/35 against 15/35), 21/27 = 28/36 = 7/9, "ek-tihaai size". No error.

## Pass 5: remediations against the answers that route to them
- **B. `skills[0].remediation[0]` serves join misses with a cut.** Four answers route here: s1 e1 "3/12" and c1 "3" (cuts),
  s1 e2 "4/10" and the own step "9" (joins). Stuck 33 to 34: the child said "9" at "doosri patti tum milao"; the remediation draws
  a cut and asks a cut (5/6 into twelfths). "Chahe kaato ya milao" names joining in words only. When the say is rewritten (Pass 6,
  1), let it say the join as the same strip read backwards (4/6 back to 2/3), so a joining child hears their step.
- B. Help at the 5/6 card (stuck 36 to 42): four wordings, three of them "the coloured parts are cut too" (then `whyAlt`,
  remediation `sayAlt`, remediation `simpler`); the one that points at the screen is finding 2. Only the "lakeer" sayAlt is a
  new handle.
- B. s1 bridge's `simpler` (line 1341): its second sentence "Ab yahi baat bhinn ke dono numbers par dekhenge." is the bridge's own
  "yahi kaatna aur milana upar aur neeche ke numbers par karenge" again. The s2 bridge's simpler is right ("bhaag kab tak").
- Worked closes say their reasons (steady 26, 60, 76): the s2 close now says where 7 comes from (56 ÷ 8 = 7) and is heard.

## The new hunts
1. Help wordings: findings 2, 3 and 4 and the "Upar" sayAlt above; `skills[2].remediation[0].simpler` ("factor dekho … dikhe")
   is said over a board with no factors unless a picture was asked (C). The asked-step `whyAlt` of s1 step 1 and s3 step 1 is
   dead text (checker F). Every other `hint`, `simpler`, `hindi`, `pointAlt` and caption I read is true of the screen the walk
   puts under it.
2. No whole answer names a form the child did not say ("56 mein se 21" gets "21 page", which is the form asked). No method-word
   step. No reason told alone without its thing.
3. Changed sentences, heard with the turn before in all four children: each is said, once, true of its screen. Lost nothing,
   except the s1 e1 `simpler`/`hindi` pair (below).
4. `tests/r7-board-ref.test.mjs`: 17 of 17 pass, but its SC2 loop reads `data/lesson-scripts/` only, so it says nothing of this
   staged script. Running its predicate (`scriptBoardSpoken`) on this file: all six remediation says pass; at `ac2d83007`
   `skills[2].remediation[0]` failed, so the live rule's one refusal is cured. Read by ear (brief item 4): s1 rem[1] and s2
   rem[0] and rem[1] speak their drawings; s3 rem[0] now does; **s1 rem[0] and s3 rem[1] do not** (Pass 6, 1 and 3). The code
   passes them only because their bars are unlabelled.

## The order's rows for this topic
Section 1:
- s3 stop-early remediation (row 1): **cured** for the live rule (the say now reads its board: "Upar 48 ÷ 2 = 24 hua, aur neeche
  66 ÷ 2 = 33. …"; SC2 true). No child reaches it, so it has been read, not run. The same fault still stands in s1 rem[0], which
  every child hears (Pass 6, 1).
- s1 c1 asking 5/6 to 10/12 again (row 2): **cured** (3/5 of 10 parts, key 6; heard steady 30, stuck 52, offtopic 20, steering
  38). The 3/5 to 6/10 pair is then s2 rem[0]'s demonstration (steady 44, stuck 62): a solved card shown again, not a
  giveaway (C).
- Teach-back close on a cleared screen (row 3): **cured** (steady 82 over the answer board with both divisions).

Section 1a: `skills[0].remediation[0].simpler` is now another way in and is said (stuck 42, steering 22): **cured**.

Section 2: liking returns (steering 26): cured (both told forms keep what was told). Stuck 72 simpler needing 14/35: cured
(stuck 74). The Hindi form overlapping the hint (stuck 8/10, steering 8): **not cured**, reworded only: the `simpler` ("kul
kitne bane … phir rangeen") and the `hindi` ("kitne hisse … unmein se kitnon mein rang") walk the same two steps, back to back
in steering 8. Give the `simpler` another handle. pointAlt sharing the hook's image: cured (chocolate). Offtopic 26 caption and
offtopic 58 whyAlt: cured. Stuck 62 whyAlt: cured. Frames "Kaatne …"/"Tumhari baari": cured. Park line ending on "kaam": cured.
"jodna" and the loose s2 close: cured.

Section 4: 4.1 worked close with the next card: 70 to 72 words (was 73 to 75), barely moved. 4.4, 4.7, 4.8, 4.12: hold. 4.5
(wrap ack by kind): open, no script field exists for it yet. 4.11: as section 2, not cured. 4.13: two of seven cured (s2 e1,
teach-back), five s3 cards open. 4.14 "15/20": cured into finding 5.

**Anything else that would stop it going live?** Not by the code: the checker passes in every mode, `check-run` gates are 0, and
the SC2 predicate passes for every remediation. By ear, finding 1 is the order's own section 1 fault, heard by every child, and
finding 2 is newly heard under d38's cap in three of four lessons. Neither needs more than one sentence.

## The three things I would fix first
1. `skills[0].remediation[0].say`: speak the 2/3 to 4/6 cut it draws, and say the join as the same strip read back.
2. `skills[0].remediation[0].then.simpler`: drop "dobara gino"; say what happens to the 5 coloured parts.
3. `skills[2].remediation[1].say` speaks its 9/12 and 3/4 (then rework its sayAlt), and `skills[2].remediation[0].sayAlt` loses
   "Upar" as the ladder's top.

Ready for a judged run: **no**. Fixes 1 and 2 come first; each is one sentence, then a re-walk and a read.
