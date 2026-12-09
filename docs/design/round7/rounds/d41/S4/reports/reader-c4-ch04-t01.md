# Cold read: c4-ch04-t01 (c4-maths-ch04-t01, staged), round d41 S4

Script at c5ccb8169 (the author's commit). My walk: matrix rc 0, check rc 1, with the author's three gated rows. Checker:
exit 0 in all three modes; `--all` exits 0. Rows are walk rows of my run.

## Pass 6: every sentence against the screen
- **A1. Three cards answer themselves aloud.** Her voice says numerals in words (spec rule 9), and the checker's
  `spokenKeyErrors` skips yes/no keys and "ya" choices.
  - s1 c3 (steady 38, stuck 62) is heard as "Scoreboard par *two thousand six hundred fourteen* likha hai. Zoya ne ise two
    thousand six hundred forty padha. Kya yeh sahi hai?" The accepted "no, it is fourteen" is said in the prompt, and in
    the `reask`.
  - s2 c3 (steady 66) is heard as "…*seven thousand five hundred twenty* mein five ki value five hai".
  - s3 c3 (steady 92) is heard as "*Five thousand six hundred eight* ke expanded form mein six ka hissa: six hundred ya
    sixty?" The wrap praises this card as the child's work: "tumne 5608 mein 6 ki sahi value chuni" (steady 102, and "sahi"
    grades).

  Put each number on its board only (all three boards draw it) and point at it. s3 e3's "Ab eight thousand seventy ka
  expanded form likho" is a weaker B of the same kind.
- **B1. A six-digit "stuck together" number is heard as a lakh number.** s3 e2 point (steady 74): "…chipkaakar *seven lakh
  eighty* likhna galat hai, isme six ank ho gaye". The same happens in e2's why and pointAlt, in c2's prompt (steady 90,
  "…ko *eight lakh sixty* likha"), why and whyAlt, and in s3 rem[1].sayAlt ("*two lakh thirty* banta hai"; 200030 is on
  no board). Lakh is not class 4, and by ear nothing is side by side. Say what was done ("7000 ke baad 80 likh diya") and
  let the board show the numeral.
- **B2. "Us khaane ka naam padho" points at "Th" and "T".** place-value@1 labels its boxes O/T/H/Th. The three rewritten
  helps send the child to read a name the lesson never says: s2 e1 `simpler`, s2 c1 `simpler`, and s2 rem[0].then `simpler`
  (stuck 76). Give another way in that ends on the question ("7 ke baad teen ank hain…").
- **B3. The remediations speak drawings that are not there.** None of the six has a board, so each `say` is heard over its
  then-card's board: blocks over place-value 4316 (stuck 74), an abacus over a word table, "4 khaane" over tables without
  boxes. place-value@1 draws four labelled boxes. Either the say stops pointing at a picture, or the remediation owns a
  board.
- **B4. The answer is never on screen.** All 15 compare@1 answer boards repeat their posing boards (checker F and P lines),
  so the told number (5146, 2614…) is never written. compare@1 takes `mark.add` on an answer board.
- C: s3 e3 `simpler` "8070… dekho" points at a number that is not drawn. In s1 c1, c2 and rem[1].then, the title "four
  thousand" heads the column, and row 1 pairs "seven hundred" with "hazaar, sau". s2 c2's "1000-1000" reads as a
  subtraction.

## Pass 1: words
- **B5. "Teen" means two things.** The -teen words are named "teen wala shabd": s1 rem[1] say, simpler and sayAlt, c1.whyAlt,
  and e3.ask.whyAlt. To a Hindi ear, "teen" is three: stuck 28 "dahai aur *teen* ikai", then stuck 32 "*Teen* wala shabd
  sirf 1 dahai deta hai". "thirteen teen wala shabd hai… 3 nahi" contradicts itself by ear, and "ty wala shabd" cannot be
  said. Use the point's name: "sixteen, seventeen jaise shabd".
- **B6. "Hazaar wala number" (meaning 4-digit) makes a false rule**, because das hazaar has five digits. s1 rem[0].sayAlt
  (stuck 52): "Jis likhe number mein 4 se zyada ank hon, woh hazaar wala number nahi hai". The same name is in s3 e2's
  point, s3 rem[0] and rem[1], and c2's help. Use "chaar ank wala number" (rule 14).
- C: "numbers mein" and "ankon mein" are both used, as are "0", "zero" and "shunya". The "hazaar ka note" is out of
  circulation. `wrap.covered` tells what was done, not the ideas.

## Pass 2 to 4: keys, boards, numbers
I recomputed all 27 cards and the teach-back: every key and every named wrong answer is right.
- **B7.** s3 e1 point and its board title (steady 70) say "Zero hata do toh 390". 3090 has two zeros, and only the
  hundreds' zero gives 390. Say "sau wala 0".
- **B8.** s2 e2's why ends "5 hazaar par 5000, ikai par 5" (steady 54). That is about the 5s, while the card asked about the
  2s. Cut it.

## Pass 5: help, remediations, bridges, closes
- **B9. Skill 3's help dictates every digit.** e1, c1 and rem[0].then `simpler` (steady 84: "Hazaar ki jagah aath aur ikai
  ki jagah teen aayega. Sau aur dahai… wahan 0 likho."). Ask instead which places were not said.
- **B10. s3's worked example is s1's again.** It uses the same frame, the same own step ("Ab forty-two ko dahai aur ikai mein
  rakho…"), and whys that share a six-word frame across skills ("…dahai mein … aur ikai mein …, har jagah ek ank"). The
  zero is in no reason. Neither the s2 close (steady 62) nor the s3 close (steady 88) says its reason, as also in the
  before-walk. Use words the told step does not use (LESSONS).
- **B11. s2 e3's card repeats s1 e1's** (5,1,7,8 → 5178 after 5,1,4,6 → 5146). The beat's idea (the values added give
  the number) is never asked. Ask "5000 + 100 + 70 + 8 se kaunsa number?"
- **B12. The s1 bridge is a claim, said on every path** (unchanged): "Ab hum 4 ank wala number padh aur likh sakte hain."
  (stuck 70, just after a "nahi"). Its easier wording, "…likhna aa gaya. Agle hisse mein dekhenge…", is about the child
  and repeats the bridge's second half (R2, LESSONS). Say the idea as a fact.
- Routing (R6): every wrong answer reaches a remediation that hears it. s2 rem[0] speaks of thousands to a child who missed
  at the tens: C.

## New hunts
1. Help wordings: see B2, B3 and B9. s2 c1's `viewCaption` would say "…*fifty*-six", but place-value@1 has no second view,
   so the line is never said (C).
2. Every confirm of a method word ("3 dahai") says the step's result.
3. Each changed sentence is heard once, with no loss beyond B2.
4. `tests/r7-board-ref.test.mjs`: 17 of 17 pass. It reads no staged script. The remediations against their boards: see B3.

## The author's three gated rows (in place of order 026)
I tested them in a scratch mirror of the checkout with only this script changed, walked by the same harness.
- **Steering 14 `noPictureThenBoard`: a script field cures it.** No card has a picture: 27 of 27 have neither a
  `pictureBoard` nor a board with a second view. The model, c4-ch06-t01, has 5 such cards, each in PICTURE_NONE with a
  reason (Learning 020 rule 7); this topic is not in `D32_PICTURES_READY`, so the checker is silent. Main's to-brain 054 A
  says a picture asked at a keyed card's check-in takes that card's `pictureBoard`. With place-value@1 7465 and a
  `pictureCaption` on s1 e1's ask, row 14 draws the picture, and `noPictureThenBoard` and `jointRotation` go to 0.
- **Steering 16 `jointRotation`: cured by the same field, after which the path meets a walk row.** The second request at
  e1's check-in finds nothing left. The walk then goes on to e2's card with its point unsaid and the e1 picture still up
  (`orderParts`, `partOnce`, `pictureDrawn`, all gated). This happens with or without a pictureBoard on e2, so it is the
  walk's.
- **Offtopic 24 `replyPointCardNext`: the walk's, as the author says.** A pictureBoard on s1 e3's ask leaves the row as it
  was. A picture asked at a point's check-in never reaches the card's ladder: the walk says the held board's `viewCaption`
  and draws nothing (`picture.view: null`).

## For the walk order
- Steering 16 (once the pictures are in): a second picture request goes on to the next card with its point unsaid.
- Offtopic 26: a picture asked at a point's check-in gets the held board's caption and no picture.
- The verdict echo turns a concatenated answer into crores: "Sixty crore ten thousand twenty-eight sahi nahi hai".
- "Ab tum batao." with the question unsaid (steady 10, stuck 78). "Toh poora jawab:".

## Questions for main
- s2 e1, s2 c1 and s2 rem[0].then keep their number on the board only (spec rule 9), while R10 asks that every asking say
  its numbers. I followed rule 9 and did not fault them. Which rule governs a place-value card?

## Three to fix first
1. A1: take the number out of the spoken prompts of s1 c3, s2 c3 and s3 c3, and fix the s3 c3 `did`.
2. Give the cards pictures (`pictureBoard` and `pictureCaption`, or a PICTURE_NONE entry with its reason), then walk again.
3. The spoken-word faults: B1 (lakh), B5 ("teen wala shabd") and B6 ("hazaar wala number").

Ready for a judged run: no.
