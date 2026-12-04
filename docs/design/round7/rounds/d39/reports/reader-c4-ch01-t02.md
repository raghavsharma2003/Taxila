# Cold read, round d39: c4-maths-ch01-t02 (staged)

Script `data/lesson-scripts-staged/c4-maths-ch01-t02.json` at 7279a8914. My walk: `--staged`, four children,
`check-run` exit 0 (pending: pointNoFit 7, thenHelpOtherBoard 3, returnColdAfterVerdict 3); the two regenerated files
put back. Checker plain, `--standard`, `--d36` (staged prefix): exit 0. Second views checked with `viewBoardOf`; tester
corners checked in `templates.js` (turned copy: corner 3 top, corner 1 bottom, so c3's captions are true).
**No A found.**

## Pass 6: sentences against the screen as held

Every "board par", "yeh", "is nok/square" sentence in the four walks is true of the held page. The author's changed
cake `whyAlt` is now true over the bare 50° tip in all four children (steady 54, stuck 62, offtopic 56, steering 44).

**B1. A picture request at Sonu's step 1 has nothing to show.** offtopic 25 "drawing karke samjhao" → 26: "Iski aur
koi tasveer mere paas nahi hai. Board par ek tile seedhi hai aur wahi tile tirchi lagi hai. Tirchi wali par Sonu ka
tester nahi baitha, … Chalo, ab tumhari baari." `steps[0].ask` is `noView` with no `pictureBoard`, so the walk says
`problemAlt`. That restates the problem, does not help with "seedha ya ghuma kar", and the step's question is never said.
Then offtopic 36 (`yourStep.whyAlt`, "Sonu ne tester ko tile ke saath nahi ghumaya tha…") is said over a board that
shows only the *turned* tester. `yourStep.pictureBoard` (the same turned tester on corner 2) gives nothing new either.
The template draws Sonu's mistake: shape@1 with `tester {on:1, corner:0, turned:false}`, square to the page on the
turned tile, where it visibly does not fit. Use that as step 1's `pictureBoard` (and `yourStep`'s), with a caption that
names it.

**B2. Three boards draw only the keyed option.** In `skills[0].checks[0]` (samosa, pizza or tilted book) only the book
is drawn, straight and tilted. In `skills[2].checks[0]` (Meena's hand-drawn round or Pooja's string circle) one true
circle is drawn with "barabar" arrows. In `skills[2].checks[2]` (bangle or egg) one circle is drawn with "barabar"
arrows. In all three the screen settles the card. For s3 the template already has `oval` (the egg) and `uneven`
(Meena's): draw the wrong option instead, not the key.

## Pass 1

- C. The Hindi forms switch words: "tedhi/tedha" (c1, c2 and step-1 `hindi`) where the lesson says "tircha", and
  "chaukor" (e1 `hindi`, stuck 10, steering 8) where it says "square". In steering 8 the hint ("ungli rakho aur gino")
  and the Hindi form ("ginkar batao") ask the same count twice.
- C. In the new c1 `simpler`, "mez ke kone jaisa" is a second yardstick beside the lesson's "kitaab ke kone jaisa", and
  "teeno ko seedha ghuma kar" makes little sense for a samosa tip.
- C. The s1 c3 prompt "kona kam khula niklega, bilkul fit hoga, ya zyada" says the corner fits; it is the tester that
  fits.

## Pass 2 and Pass 4

Every key was solved again (4; No 115°; Yes; No/Sonu; book; No; fit; kam 50°; 6 cm 120° vs 60°; equal 40°/40°; R;
kam 65°; zyada 115°; equal 60°; 8 cm 110° vs 55°; No; No; 1; 2; 100 cm; Pooja; Yes; bangle; No; fit). All are right.
The accept lists hold only right answers. C: s3 e3 accepts "3 m wala" for "kitne"; the close ties the two ("sirf 1
nishaan, 3 m wala").

## Pass 3

- C (K1, order 4.14, left). In steady 70, "R ki doosri bhuja tester ke … us paar gayi" is said over the answer board,
  which marks R and has no tester. No tester was ever drawn on R: the step result boards show only P and Q, so R also
  leaves the screen between the problem and the own step.
- C. In offtopic 18 the box `pointAlt` is said over the angle labelled "kitaab ka kona".

## Pass 5

**B3. The s1 remediation on the worked path is the worked example again.** At offtopic 29 the child says "Yes" (Sonu
was right). Turn 30 is `remediation[0].say` (a tile turned, the tester fits) over two tiles with the tester turned on
copy 1, corner 0: the yourStep board with other labels, after the told step said the same. That is no new
representation (spec rule 4). In stuck 22 to 32 the door card's child hears the say, the then-card's `simpler` and
`whyAlt`, the `sayAlt`, and finally `remediation[0].simpler` (32): "Tile ghumane se sirf uski disha badalti hai; uske
kone wahi rehte hain". That last one is the say's second sentence again, the fifth telling. Give the remediation another
object (not the tile) and give its `simpler` another way in, or drop the field.

**B4. s2 e2's short reason is circular.** Offtopic 64 is "Haan, bilkul theek, kyunki 6 cm wala zyada khula, chahe
bhujayein chhoti hon." The "because" restates the key. It needs a yardstick, for example "6 cm wala right angle se bhi
zyada khula, 12 cm wala kam" (the fixer picks the words).

**B5. A key still comes after one miss at s1 c1, and the script can cure it.** In steady 35 to 38 the Hindi request
spends the hint, the child says "koi nahi", and the key is told. `checks[0]` has a fitting `whyAlt` ("teeno mein se ek
kona seedha rakhne par…") and `wrongIfMis: ["koi nahi"]`, but no `whyAltAsHelp: true`. `help.js` `ownReasonFits` would
say that reason to this child before the key. Every other s1 and s2 card carries the flag. The author's note ("the
walk's ladder, not a field") is wrong.

C: the e1 `wrongAnswers` cover 5, 2 and 1 but not 3. In steering 11 the answer "3" got the key; "Kuch kone chhoot gaye"
fits 3 as well.

## New hunts

**1. Help wordings.** All 140 were read against the screen they can be said over. None is untrue of its screen. Found:

- **B6 (order 4.7).** These `pointAlt`s share their point's image: s1 e1 (book on square, after "kitaab ke kone
  jaisa"; heard stuck 12, steering 6), s3 e2 (the same coin, traced) and s3 e3 (the same peg and 3 m string).
- **B6.** These `simpler`s are their point again in other words: s2 e3 ("Darwaze ko jitna zyada kholo…") and s3 e3
  ("String 3 m ki hai aur tight hai…"; with the `pointAlt` that is three wordings of one picture).
- **B6.** s2 e2's point `simpler` and s2 `remediation[0].simpler` are nearly one sentence ("Bhujaon ko lamba karne se
  kona zyada nahi khulta" / "Bhujayein lambi karne se angle zyada nahi khulta").
- **C.** Steady 90: the balloon `sayAlt` is followed by "Ab tum batao." and the slack-string question goes unsaid. The
  balloon gives no way back to the string, so only the board tells the child what is asked.
- **C (dead text).** `viewCaption` on every square or rectangle `shape@1` board (s1 e1, e3, worked, c1 to c3, the
  remediation, teachback) is never said: those boards have no second view.

**2.** These were confirmed: every whole answer after a confirm names the child's form (s1 "Sonu ki baat theek nahi
thi"; s2 "teesra kona, R"; s3 "100 cm … yaani 1 metre"); every method-word step confirm says its result; and every told
reason names the thing asked.

**3. Changed sentences, as heard.** These were said once, in all children who reach them, and are true of the screen:
the cake `whyAlt` (4 children), s2 e2 `whyShort` (3), c1 `simpler` (steady 36), "teesra kona, R" (steady 70), "yaani
1 metre" (steady 102). Nothing the old sentences gave was lost. Not reached in the walks: `asidePark[2]`, the s2 c1,
step-1 and yourStep `simpler`s (all true by text: "man mein … tester rakho").

**4.** `tests/r7-board-ref.test.mjs` passes 17/17, but it reads `data/lesson-scripts/` only, so it says nothing of this
staged script. All three remediation `say`s speak their own boards.

**B7. The teach-back asks s1 c3's frame again.** "Tester tile ke saath ghuma kar kone par rakho: kona kam khula hoga,
bilkul fit, ya zyada khula?" is c3's kite question with a tile, which is also s1's worked-example object; in steady it
is the third tile.

## Order rows

- 1a, the cake card: **cured** (the wording, not the board; true over the bare tip and over the split).
- 1a, the kept park form: **cured** in the script (`asidePark[2]` matches `KEPT_PARK`); not heard, since no walk
  reaches a said-again aside.
- 2 row 1 / 3, the fragment short reason: **cured** as a sentence; still circular as a reason (B4).
- 2 row 2, c1's own hint: the hint is **cured** (a new handle, steady 36); the key after one miss is **not cured**
  (steady 38; B5).
- 2 row 3, "1 m" confirmed as "100 cm": **cured** (steady 102).
- 4.7, pointAlt images: **not cured** (B6).
- 4.14, K1 at steady 70, 74 and 96: left, as the author says; still heard.
- 4.2, 4.5, 4.12 and section 5 are the walk's.

## Fix first

1. B5: add `whyAltAsHelp: true` to `skills[0].checks[0]`.
2. B1: give Sonu's step 1 (and the own step) a `pictureBoard` with the unturned tester (`turned:false` on copy 1).
3. B2/B3: draw the wrong option on s3 c1 and c3 (uneven, oval), and give the s1 remediation an object other than the
   worked example's tile, with a `simpler` that is not its say.

Ready for a judged run: **yes** (no A found; the fixes above lift it, none gates it).
