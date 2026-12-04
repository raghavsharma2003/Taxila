# Cold read: c5-maths-ch02-t02 (round d39, live, class 5 comparing fractions)

How I read it: the script part by part, then my own offline walk (four children; check-run exit 0, every gated predicate 0;
pending predicates: `pointNoFit` 6, `thenHelpOtherBoard` 2, `ownStepWorkedHelp` 1, `returnColdAfterVerdict` 1, `vpcWhole` 1).
I compared it with the before-walk. I read the second views from `server/stagecraft/board-first.js`: unnamed bars are drawn as
circles, bars with a named fraction and two scales become a line, three scales become circles, and a line becomes bars. The
order rows and the author's files came last. The checker passes plain, `--standard` and `--d36` (exit 0). The two regenerated
files are restored.

## Pass 6: every sentence against the screen

I found no sentence that is false of the held screen. Every viewCaption and answerViewCaption fits the view the code draws: the
"gol" captions are over unnamed bars and the "Line …" captions over named answer bars. For example, the s3 c1 answer caption
"Teen ek jaise gol" fits because three scales are drawn as circles. "Board par dono roti dekho" (steering 18) is true too,
because the walk redraws the remediation's roti board for that sentence and puts the dor board back at 142.

- **B: worked `simpler` at the child's own step (stuck 40).** The child has said "Rahul" three times. She says: "Ise baantne
  ki tarah socho: ek chocolate do bachchon mein barabar bati, aur waisi hi doosri aath bachchon mein. Sana pehli wali ke do
  bachchon mein se ek hai, Rahul doosri wali …". On the held board the first (top) bar has 8 parts and the second has 2. So
  "pehli wali … do bachchon" points the child at the wrong bar. It is also the fourth telling in a row (whyAlt, the new
  yourStep.simpler, this, then the told answer). Fix: name the chocolates in board order (aath first, Rahul first) or by their
  owners, never "pehli/doosri". Dropping this wording at an own step is the walk's job (`ownStepWorkedHelp`).
- **B: s1 c2's picture shows nothing new (offtopic 26).** The child asks "drawing karke samjhao". She says: "Yahan woh poora
  ek patti hai, 12 barabar hisson mein. Ab tum batao." The view is the same 12-part whole drawn as a strip. The card asks the
  child to order 1/3, 1/12 and 1/6, and this picture gives nothing new to look at for that. s1 c1 ("pehli roti … doosri roti
  abhi bani nahi") and s3 c3 ("doosra pizza abhi bana nahi") have the same problem, though no child reaches those. Fix: give
  each a `pictureBoard` that draws the scales the card names (for c2: three unshaded strips in 12, 6 and 3), with a caption
  that names what is drawn.
- **C: s2 e1 point "Pehli patti ke 7 barabar hisse …"** (steady 40, stuck 60, offtopic 38) is said over a single bar
  (fraction-parts). The second bar only comes in with the card.

## Pass 1: method and words

- **B: s2 c1 (Ben 3/5 against {friend} 5/10).** The `whyAlt` (steady 76: "Dono cake ke hisse ek hi size ke banao: bade hisse
  ko chhote hisson jitna todo, phir dono ki ginti milao"), the `simpler` and the `viewCaption` all teach changing to
  same-size parts. The told `why` uses the half benchmark instead ("5/10 bas aadha … 3/5 aadhe se aage"). The help's method
  never reaches its result, because nothing ever says 3/5 = 6/10. Fix: use one method for the card. s2 e4 has just taught the
  half, so the help should send the child to the half.
- **C:** in steering 8, "Socho …" is still said twice in one turn (simpler then Hindi), down from three. The s2 bridge "Ab
  hisson ki ginti ke saath unka size bhi dekhna hoga" comes after the child has just done exactly that at s2 e4, c1 and c2
  (steady 80).

## Pass 2: boards and keys

I solved every card from its words and board. Every key is right, every accept list holds only right answers, and every short
reason is true of each accepted form.

## Pass 3: boards under the after-answer sentences

Every close is said over its answer board. The s3 e4 point and its answer board now draw 1/4, 2/8 and 4/8 (steady 94, 96).

## Pass 4: numbers

All recomputed and all correct: 1/5 is twice 1/10, 1/2 is four times 1/8, 1/6 is twice 1/12, 2/4 = 4/8 < 5/8, and both 8/9
and 9/10 are nearer the whole.

## Pass 5: remediations, reasons, help ladders

- **B: s1 `remediation[0].simpler` at its follow-up card (steering 22).** The child has said "1/9" three times. She says:
  "Kisi cheez ke saare hisse wapas jodo toh wahi poori cheez banti hai: hisse kam hon ya zyada, jodne par cheez utni hi badi
  rehti hai. Ab tumhari baari, apna jawab bolo." It stops one step short: it never says that more parts make each part
  smaller. A child who believes 1/9 is the smaller part does not hear her own mistake. The board also flips to roti for this
  sentence, which names no roti. Fix: end on the consequence ("…isliye jitne zyada hisse, har hissa utna chhota"). This does
  not give the key, because the then-card asks about dor.
- **B: a shared help frame inside s2.** `checks[2].simpler` ("…board par 3 wali patti ka ek hissa aur 6 wali ka ek hissa
  milao") and `remediation[2].then.simpler` ("…board par 8 wali patti ka ek hissa aur 10 wali ka ek hissa") are one 11-word
  frame once the numbers are masked. Both were written this round. A c2 miss of "barabar" routes to remediation[2], so one
  child can hear both within a few turns. Fix: give one of them another way in, for example the bottle or race image already
  in that remediation.
- **B: s1 e1 `simpler` said as help at the e1 card (stuck 12).** This is the fourth help after three "pata nahi". She says:
  "Rangeen hissa chaar baar ek ke baad ek lagao, toh poori patti ban jaati hai. Isliye woh patti ka 1/4 hai." It re-explains
  1/4 and gives nothing towards the question asked (an 8-part piece against a 4-part piece).
- **C:** `remediation[2].then.whyAlt` (bottle "ghoont") ends on the handle, never on the strip or the fraction.

## New hunts

1. **Help said more often.** I read every help wording reached in the four walks against its `held` screen: all are true, and
   the faults are the ones above. On the 135 that no child reaches, I agree with the author's check, except the pictures in
   Pass 6. Three help turns end on "Ab tumhari baari, apna jawab bolo." / "Jo socha hai, woh bol do." with the question unsaid
   (steering 22, stuck 38 and 74, offtopic 34 and 56). That is the walk's.
2. **Whole answers and method words.** All three asked steps' confirms say their result. **B (old): s3 e4 accepts "aadha"
   (steady 95).** The close says "2/4 ko 1/8 ke gap mein badlo toh 4/8 banta hai, …", and nothing ties the child's "aadha" to
   2/4. Fix: open the reason with "aadha yaani 2/4, …".
3. **Changed sentences, heard with the turn before.** Each is said once, in every child that reaches it, and is true of its
   screen: the cake hook, the c3 reason (all four), the Hindi form (stuck 10, steering 8), the own-step simpler (stuck 38), the
   told own-step reason (stuck 42), the ribbon simpler (stuck 74), asidePark[2] (offtopic 40), the teachback simpler (steady
   114), wrap.ack[1] (steady 120) and the s3 c3 reason (steady 112). None of them lost anything the old sentence gave.
   - **B: `wrap.ack[1]` "Theek hai, samajh gayi; tumne poori koshish ki."** This is praise of effort, and the spec says the ack
     "neither grades nor praises". It still does not hear "thoda mushkil tha" (it adds a credit instead), and it can open wrap
     turn one after any child line. Fix: a neutral form, with an ack chosen by kind of reply left to the walk (4.5).
   - **C:** the new ribbon simpler's "toh sirf hisse ek size ke hain" reads awkwardly aloud. "hisse toh ek size ke hain, par
     ginti alag" says the same thing plainly.
4. Not staged, so this hunt does not apply.

## The order's rows for this topic

| Row | Verdict |
|---|---|
| 1a offtopic 36 (c3 told reason never places 1/5) | **Cured.** "…isliye 1/5 is mark se pehle aata hai" (offtopic 36, steady 38, stuck 58, steering 48). |
| 1a asidePark "likh li hai" | **Cured.** offtopic 40 "Haan, cricket ki baat maine sambhaal ke rakhi hai; …". |
| §2 steady 113-116 "12/7" | **Cured within what the walk allows.** The new simpler meets a reversed fraction ("dono mein upar 7 hai"). A named wrong answer is the walk's to add (`classify.js`). |
| §2 stuck 76 (ribbon hint lists counts) | **Cured** (stuck 74); wording is C. |
| §2 steady 38 (elliptical c3) | **Cured.** |
| §2 steady 2 (roti then patti) | **Cured.** "Cake ki patti …" then "Yeh patti …". |
| §2 stuck 44 / 4.9 (worked simpler at own step) | **Not cured.** The new own-step simpler is good, but the worked simpler is still heard after it (stuck 40), now with the pehli/doosri order against the board (Pass 6). |
| §2 steering 8 / 4.11 (Hindi form) | **Cured.** Hindi words, not the hint again. |
| §2 stuck 46-48 ("Sana ka hissa" twice) | **Cured** (stuck 42). |
| §2 stuck 50 (helpSpent "koi baat nahi") | **Cured in the script.** No child reaches it in this walk. |
| 4.5 goodbye (steady 120) | **Cured by something worse:** the new form praises (see hunt 3). |
| 4.14 K1 steady 94, 96 | **Cured** (marks drawn). |
| 4.14 K1 steady 98 (1/3, 1/7 over the unlabelled worked line) | **Not cured.** It is left for a reason I accept: marking those values would draw the told step early. |

No test pins this script's old words. I did not run the tests; the author reports one unrelated failure
(`tests/r8-picture-turn.test.mjs:46`, a `measured@1` count).

## Fix first

1. stuck 40: the worked `simpler` names "pehli/doosri" against the board order. Reorder it or name the chocolates by owner.
2. offtopic 26 (and s1 c1, s3 c3): give the picture something new to look at, with a `pictureBoard` of the scales the card
   names.
3. `wrap.ack[1]`: drop the praise. After that, `s2 c1`'s help method against its reason, and the s1 remediation `simpler`
   ending before its consequence.

**Ready for a judged run: yes.** I found no A, and the B items above are worth fixing first.
