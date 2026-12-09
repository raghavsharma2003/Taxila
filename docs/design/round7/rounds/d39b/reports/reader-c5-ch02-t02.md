# Cold read: c5-maths-ch02-t02 (live, class 5 comparing fractions), the whole-lesson rewrite of round d39b

Heard at 2e7ca21fc (script last changed d8f98e231; before = 8e84363aa, walk in `d40/before/m`). My offline walk, four children:
`check-run` exit 0 (pending: pointNoFit 6, thenHelpOtherBoard 2, ownStepWorkedHelp 1, returnColdAfterVerdict 1). Checker plain,
`--standard`, `--d36` exit 0. Drives: the author's two files (88 lessons) and three of mine (scratch `d39b/reader/mydrive.json`:
"r-" below). Rows are 0-based `director` rows; "drv" names a driven lesson. No key, accept list or board changed.

## Pass 6: every sentence against the screen as held

1. **B. s1 worked `steps[1].told`, steady 22, stuck 34, offtopic 18, steering 36:** after "kam hisson wali": "Neeche ke number
   dekho: Rahul ki chocolate 8 hisson mein kati, Sana ki 2 mein." The board is the 8- and 2-part bars with empty labels: no
   number is on screen, and 1/8 and 1/2 were last said a turn (stuck: two turns) before. The old line named them: "1/8 aur 1/2 ke
   neeche wale number lo: …". Say the fractions, or drop "dekho".
2. **B. s3 c3 pictures, r-s3c3-pic 58 to 60 (drv s3c3-ask 62 to 64 alike):** "Yeh dono ek jaise pizza hain; rangeen hissa woh hai
   jo bacha nahi." over 7 and 9 with ONE part coloured; at char 67 of the same turn the card's board comes back, 7 with SIX
   coloured (the parts left). Then the second picture: "Yahan pehla pizza 7 barabar hisson ki patti hai; doosra abhi nahi bana."
   The colour flips meaning with no word, and the second picture shows less than the first. The old caption said "…aur bache hue
   6 hisson mein rang"; the rewrite cut exactly that.
3. **B (carried). s1 c1 second picture, drv s1c1-ask 20:** after both rotis were drawn: "…10 barabar hisse; doosri roti abhi nahi
   bani." Less than the first picture, and "nahi bani" is heard as "not cooked yet".
4. **C.** s3 rem1 `sayAlt` was rewritten from bottles to roti; its board's `viewCaption` still says "Do ek jaisi bottle ka paani
   yahan do gol hain". I could not make the walk say it (a picture after the sayAlt, r-s3rem1-pic 52, took the then-card's
   caption), so it is latent, but wrong. s3 e2 card `viewCaption` is an instruction that names nothing drawn.
5. Every other sentence holds on all four walks and their split screens (steady 18, stuck 18, steering 14).

## Pass 1: the lesson's own words
- **B. One word for the empty part.** "khaali" (s2 c2 why, s2 rem2, s3 rem2), "bacha hissa" (s2 rem2 `then.whyAlt`), "aakhri
  hissa baaki" (s2 rem2 `sayAlt`), "kami/kam" (s3 c3 why, whyAlt, simpler), while s3 c3's own prompt says "6 bache" for the parts
  that are LEFT. "bacha" means empty in one card and full in the next skill.
- **B. Clipped into notes** to fit 45: s3 rem1 `say` "2 hisson wali rassi ka ek hissa, 8 wali ke chaar." (steady 100); s3 rem2
  `say` "3 aur 8 khaanon ke dibbe, ek-ek khaana khaali: 8 wale ka chhota, woh bharne ke paas."; s2 rem2 `sayAlt` "Do race, 3 aur 5
  hisson mein, dono ka aakhri hissa baaki: …"; s3 e3 point; s2 e2 card "Tarun kehta hai neeche 7 hai, toh 2/7 aur 4/7 barabar;
  bada kaun, ya barabar?"; the then-cards' "Zyada kisne, pehli ya doosri?", "kise bharne mein kam juice?", "kaunsi poori rangne
  ke paas?"; s3 rem1 `sayAlt` "6 walon mein har ek ko aadha hi milta hai" (half of what?); s3 c2 why "Imran ka har hissa do guna"
  (of what? the old said "Anjali ke hisse ka").
- **C.** Frames across skills: "pehli X thi; ab …, toh Y" (s2 e1, s3 e1 reasons); "Line ko ruler socho" (s1 e3 pointAlt, s2 e3
  simpler); "<n> bada number hai, par" in five whyAlts (d34's judges counted "bada number" four times). Each is said only after
  its named answer: one or two a lesson.

## Pass 2 and Pass 4
All 37 keys solved cold from words and board: right (s1 chhota, 1/4, 1/3, kam hisson, Sana, 1/5, 1/12-1/6-1/3, mark se pehle,
1/11; s2 4/7, 4/7, Mona, 2/3, upar wala, Raju, 3, Ben, 5/6, Gopi se kam, 1/2, 9/10; s3 3/8, 4/5, 2/5, 2/4, size, Isha, 4/9-4/7-4/5,
Imran, 8/9, Kavya, pehli, 5/6; teach-back 7/12). Every named wrong answer's reason recomputed: true.

## Pass 3 and Pass 5
- **B. Told answers that never say what was asked.** s3 c3 (drv s3c3-pn 60): "8/9 mein kami bas 1/9 ki hai, 6/7 mein 1/7 ki;
  1/9 chhoti kami." The old ended "isliye 8/9 poore ke zyada paas": worse. s2 e2 (drv s2e2-pn 30): "4/7 zero se 4 gap door hai,
  2/7 sirf 2, gap ek size ke." never says 4/7 is bigger (carried).
- **B. The asked steps name no wrong answer.** "zyada hisson wali", "neeche wala", "ginti" (the obvious misses) get the question
  again with no verdict and no help (drv st1-mis 10, st2-mis 30, st3-mis 50). Steps in c5-t01 and c6-ch07-t01 carry `wrongIfMis`;
  these three do not (R6: the script's).
- **B (R3). s3 c3 `simpler`** "…use fraction mein bolo, phir dono kam hisson ko milao." leads to "1/9 chhota", which the card
  refuses. End it on the card's question.

## The rewrite

**1. Every line new.** Solved and held above. Turns over 45 words (signs counted), before → now: steady 39 → 3, stuck 22 → 1,
offtopic 18 → 1, steering 15 → 0; none over 60; medians 52/47/51/50 → 41/37.5/39.5/40; turns and check-ins unchanged. Every turn
over 45 is a listed remediation (57 to 60), except one driven turn the author did not drive: **B, r-s3rem1-pic 52, 58 words**, a
picture at the s3 rem1 then-card: "Sadak ki jagah do ek jaise gol hain, ek 4 barabar hisson mein aur ek 12 mein. 4 wale gol ka ek
hissa 12 wale gol ke kitne hisson jitna hai, yeh gino. Do ek si sadak: …" (two-sentence caption plus the whole card).

**2. R10.** Every asking says its numbers in its turn (the author's table is right), with two exceptions.
- s1 e2 (the first strip's 4 in the point only): **a child can follow it.** On every walk the point is in the same turn (steady
  12, stuck 14, offtopic 10, steering 28); after an aside the walk says the card as its `reask`, which names "4 hisson wali patti"
  (r-s1e2-aside 6); and the 4-part bar is drawn above the 8. Passed.
- **B (carried). The s2 and s3 worked steps** ask "faisla … karega" before anyone says what is to be decided: the problem says who
  ate what, never "kisne kam/zyada khaya" (steady 68, 96). The question arrives only at the own step.

**3. What was lost by cutting**, part by part against the before-walk:
- **B. What the two numbers count.** Cut: s1 e1 "Neeche ka 4 batata hai kitne hisse" and s2 e1 "Fraction ka upar wala 2 bas ginta
  hai ki kitne hisse liye". The steady child is then asked "faisla upar wala number karega ya neeche wala?" (68) with neither said;
  the top number's job is first heard in the confirm after she answers (70); the bottom number's is never said (s1 step 2's why is
  not spoken; its told says "Neeche ke number dekho"). The s2 e1 reason "ab upar ki ginti 4, toh 4/7" assumes it. Both go back as
  reasons after her answer.
- **The author's "lost set-up".** s2 c2: no loss that matters. The aligned 3- and 6-part bars answer it by eye, the set-up comes
  in the `reask` after any help, and the reason says it after a right answer (steady 80). s3 c3: **B, a real loss.** The board
  draws one pizza, the word has changed (khaali → kami, and "bache" for the full parts), and the idea was said once, in s2 c2's
  reason a skill earlier. "Dono mein ek-ek hissa kam" is a given, not the rule: six words in a 37-word turn.
- **C.** s2 e3 lost "Upar wala number batata hai ki zero se kitne gap chalna hai", and its reason "Mona teen gap chali, Sonu sirf
  ek, toh Mona aage" never ties back to 3/5 > 1/5. s1 e2's "Dono patti ek hi jagah shuru aur khatam hoti hain" now lives in the
  whyAlt; s2 e4's half moved into the reason. Both are fine: she asks before she tells.

**4. Register.** On the steady and stuck paths she mostly sounds like a teacher with one child: one scene, one question, her
answer back.

Best:
- Steady 96: "Haan, bilkul theek, kyunki aadha yaani 2/4, yaani 4/8; 5/8 usse ek gap aage." The reason starts from her own word.
- Stuck 6 to 12, the first card's help: share among 4 children, cut each part in half, lay the coloured piece four times. Three
  different things to do; none of them is the answer.
- Steady 76, after "Zoya": "Zoya ke 5 hisse zyada hain, par chhote; Ben ka aur Zoya ka cake aadhe cake se milao…". She hears her
  own mistake and gets something to do.

Worst:
- Steady 100: "Abhi yeh sahi nahi hai. Doosri tarah dekho. 2 hisson wali rassi ka ek hissa, 8 wali ke chaar. Do ek si sadak: …"
  A note where a reason should be.
- Steady 92: "…Board par 3/5 aur 3/8: ginti barabar, par hisse ka size alag. Ek jaisi do patti ke 9 aur 5…" A rule used as a label
  in front of the question.
- Steady 50: "Tarun kehta hai neeche 7 hai, toh 2/7 aur 4/7 barabar; bada kaun, ya barabar?" Read off a list.

| Shape | Meets? | Rows |
|---|---|---|
| 1 Asks before tells | mostly | yes s1 e1 to e3, s2 e4, s3 e1, e2, e4 (steady 2, 12, 14, 62, 82, 84, 94); no s3 e3 rule-as-point (92), s2/s3 worked steps (68, 96) |
| 2 Two things, 45 words | yes | 3 of 61 steady turns over 45, all listed remediations; one driven 58 |
| 3 Reason from her answer | in part | yes 96, 10, 66; built up to, not from, at 46 "Pehli 2/7 thi…", 84; told answers that omit the answer (above) |
| 4 Help is something to do | in part | yes stuck 6 to 12, steady 54, 76; no: the same handle three times (below) |
| 5 One name, no label | no | the empty part's five names; "Board par 3/5 aur 3/8: …" (92); "Do ek si sadak" beside "ek jaisi" |
| 6 Asides and goodbye | yes | park forms true (offtopic 40, 48); `wrap.ack` meets R1 (steady 118, 120) |

**5. Help at each card, in the walk's order** (drv names from the author's file):
- **B. The same handle three times.** s2 rem2 then-card (s2c2-mis 40, 42, 46): "dekho kiska bacha hissa chhota", "dekho kis patti
  ka woh aakhri hissa chhota hai", "jiska khaali hissa chhota ho". s3 rem2 then-card (s3c3-mis 60, 62, 66): "dekho kiska khaali
  hissa chhota", "woh ek hissa utna chhota", "dono khaali khaanon ka size milao". s1 e3 (stuck 18, 24, 26; s1e3-pn 8, 12): the
  first gaps compared, then fingers on the first gaps, then two ants walking one gap. s2 rem1 then-card (s2e4-mis 32→34): toffees,
  then "Chhote hisse ginti mein zyada hon…" (the same idea).
- **B. The answer less one step.** s3 e2 explain `simpler` "1/5 wala gap 1/8 wale se bada hota hai, kyunki line kam hisson mein
  bati." (s3e2-pn 48; the told answer is this plus "toh 4/5 aage"); s3 c2 whyAlt "Anjali ke hisse Imran ke hisson se chhote
  hain…" (the old one was another way in); s3 rem2 `then.simpler` "…glass jitne zyada hisson mein bata ho, woh ek hissa utna
  chhota"; s2 own step `simpler` and problem `simpler` both reduce it to "kaun zero ke zyada paas / kaun kam door gaya" (s2ys-pn
  32, 34).
- **B. Help after a one-fact point re-teaches the point, not the card.** s1 e2 `pointAlt` (paper folded → 1/8) and explain
  `simpler` (8 friends → 1/8) never touch "two eighths make what" (s1e2-pn 8, 10); s3 e1 likewise re-teaches 3/5 (s3e1-pn 44, 46);
  s3 e4 explain `simpler` is the point again (s3e4-pn 52); s2 e1 `pointAlt` and `simpler` both say "upar ka number ginta hai"
  (s2e1-pn 24, 26). This is the price of cutting the point to one fact: its other wordings carry one fact too.
- **B. The rule as help, a third or fourth time on its path:** s1 c2 `simpler` (offtopic 24), s1 rem0 `simpler` (steering 22),
  s3 rem1 `simpler`.
- Every wording is true of the screen it is said over. None is the key.

**6. Where the rewrite taught worse** (before → now):
- s1 step told: "1/8 aur 1/2 ke neeche wale number lo: …" → "Neeche ke number dekho: …" (Pass 6, 1).
- s3 rem1 say: "Do ek jaisi rassi: 2 hisson wali ke ek hisse mein, 8 hisson wali ke chaar aate hain, isliye 8 wala hissa chhota
  hai." → "2 hisson wali rassi ka ek hissa, 8 wali ke chaar."
- s3 rem2 say: "Do ek jaise dibbe, 3 aur 8 khaanon ke, ek-ek khaana khaali. 3 wale ka khaana bada, toh 8 wala bharne ke zyada
  paas." → "3 aur 8 khaanon ke dibbe, ek-ek khaana khaali: 8 wale ka chhota, woh bharne ke paas."
- s3 c3 why: "…aur 1/9 chhota hai, isliye 8/9 poore ke zyada paas" → "…1/9 chhoti kami."
- s3 c3 viewCaption lost "aur bache hue 6 hisson mein rang" (Pass 6, 2).
- s3 c2 whyAlt: "12 bada number hai, par woh batata hai ki ribbon kitne hisson mein kata. Dono ko aadhe ribbon se milao…" →
  "Anjali ke hisse Imran ke hisson se chhote hain, kyunki uska ribbon 12 mein kata; …" (the answer less one step).
- s1 e1 and s2 e1 points: what the bottom and top numbers count (3, above).

## For the walk order (R4)
pointNoFit (steady 40, 48; stuck 4; steering 4; offtopic 38, 46); thenHelpOtherBoard (steering 18, 22); ownStepWorkedHelp
(stuck 40); returnColdAfterVerdict (offtopic 44). At a card with no `hindi`, "Hindi mein bolo" gets "Yeh hissa sach mein thoda
mushkil hai. Ab tum batao." with no question (drv s1c2-ask 18, s1c3-ask 20, s2c0-ask 36, s3c1-ask 56). The old script lacked
the same fields; a `hindi` form on those cards would cure it at no cost (R4's exception). At the teach-back, "samajh nahi aaya"
and "Hindi mein bolo" are read as misses: "Yeh jawab sahi nahi hai." (drv tb-ask 60, 62). A nonsense answer at a card is followed
by "Chalo, pichhla sawaal phir dekhte hain." and the same card (drv s2c1-mis 38, s3ys-mis 56).

## Fix first
1. Put back what the cut took and the child needs, as reasons or as givens, not as points:
   - what the bottom number counts (s1 e1 why) and what the top number counts (s2 e1 why);
   - "dono mein ek-ek hissa kam" in s3 c3's prompt;
   - "isliye 8/9 poore ke zyada paas" in s3 c3's why;
   - the conclusion of s3 rem1's say and a whole sentence for s3 rem2's;
   - "1/8 aur 1/2" in s1 step 2's told.
2. The help ladders:
   - one handle per wording at the s2 rem2 and s3 rem2 then-cards and at s1 e3;
   - no answer less one step (s3 e2 simpler, s3 c2 whyAlt, s3 rem2 then.simpler);
   - s3 c3's simpler ends on the card's question;
   - s1 e2 and s3 e1 help aimed at the card's step;
   - s3 rem1 then-card's caption cut to one sentence (the 58-word turn), and the bottle caption made roti;
   - `wrongIfMis` on the three asked steps.
3. One word for the empty part across skills 2 and 3, and s3 c3's two pictures saying what the colour means. Then give the notes
   their verbs (s3 e3 point, s2 e2 card, the three then-cards, the teach-back prompt, s3 rem1 sayAlt).

Ready for a judged run: no.
