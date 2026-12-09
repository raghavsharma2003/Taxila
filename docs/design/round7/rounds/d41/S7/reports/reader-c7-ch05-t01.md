# Cold read, d41 S7: c7-ch05-t01 (c7-maths-ch05-t01, staged, class 7)

Walk: `bash docs/design/round7/rounds/d41/dry.sh /home/user/Taxila /tmp/claude-0/s/312180774066/scratchpad/s7/reader-c7-ch05-t01/walk c7-maths-ch05-t01`. Matrix rc 0, check rc 1, and the one gated row is steady 44 returnLed (known, already with main). Rows below are `director[]` indices in `<walk>/m/<child>-c7-ch05-t01.json`. The checker exits 0 in all three modes. A first run in the shared checkout printed 34 Learning 020 lines; a rerun a minute later gave 0. Hunt 4: `tests/r7-board-ref.test.mjs` passes 17 of 17 and names nothing in this script.

## Pass 6: every sentence against the screen

**A1. The s2 remediation card gives away e1's key at the return.** This happens in all four children: steady 44, stuck 62, offtopic 48 and steering 50. The child answers `s2.remediation[0].then` ("daayein ka vertically opposite: neeche ya baayein?") with "baayein wala". Asha says: "Bilkul sahi. Daayein wale ke theek saamne, crossing bindu ke aar-paar, baayein wala hai." Straight after, she asks e1's card: "Toh baayein wale angle ka vertically opposite angle kaunsa hai, upar wala ya daayein wala?" The follow-up card is e1's card reversed, so its answer and its why are e1's key. Fix: give the follow-up card a question whose answer is not the daayein↔baayein pair. For example: "Crossing par daayein wala angle 40° hai. Neeche wala kitna hai?" Its key is 140°, a child with above-below says 40°, and the why names neeche as the bagal wala without naming baayein. The fixer decides the words. Then walk the return again.

**A2. The s1 c3 board draws its key.** This is steady 32, offtopic 32 and stuck 44. `lines@1` with deg 90 draws each "?" angle as a square corner (templates.js, the `to − from === 90` branch). That square is the class 7 sign for 90°, and the card asks "Har angle kitna hai?" with key 90°. The author lists it too ("Hear first" 1). Fix (R5): a board that does not draw two square corners, or no board, since the card can be solved from its words.

**B1. The s1 worked own step ("Ab dono angle barabar hain aur milkar 150°. Chhota angle kitna hai?") is said over X75 with "chhota" and "bada" written on two visibly unequal angles.** This is steady 14, stuck 16 and offtopic 12. The sentence says they are equal; the screen shows they are not. Fix: the sentence should say what it means ("30° hatane ke baad jo bachta hai, woh do barabar hisse"), or the board should show the 150° that is being halved.

**B2. "Protractor ko seedhi line par rakho" (s1 remediation[0].say) is said over the missed card's X50 board.** This is steady 4 and steering 10. No remediation in the script has a board of its own. The X has two straight lines, so "seedhi line" does not say which one, and nothing protractor-like is drawn. `angle@1 {deg 180, name "aadha chakkar"}`, already this follow-up card's pictureBoard, would draw what the sentence says.

## Pass 1: the lesson's own words

**B3. Two names for one test, and one of them is not true.** "Ek bhuja share karta hai" (s2 c1.simpler, s3 remediation[1].then.simpler) and "ek line share karta hai" are both used for the bagal wala test. The second form is in s2 e1.whyAlt, c1.whyAlt, remediation[0].then.whyAlt, s3 remediation[0].simpler and sayAlt, remediation[2].then.whyAlt and whyShort, and teachback.simpler and whyAlt. Offtopic says both in a row: row 66 "Upar wala angle baayein wale ke saath ek bhuja share karta hai" (child: "45°"), then row 70 "Upar wala baayein ke saath ek line share karta hai" (child: "pata nahi"). Opposite angles also lie on the same two lines (OA and OB are both on AB), so "share a line" does not tell bagal from saamne. e3 teaches bhuja and ulti ray, so use "ek bhuja share karta hai" everywhere.

**B4. A rule is stated without its limit, and s1 contradicts it.** s2 c1.whyAlt says "aise bagal wale angle milkar 180° bante hain, barabar nahi hote" (offtopic 70). s1 c3's answer is two equal bagal wale angles of 90°. The old s2 remediation[1].say gave the limit ("tabhi barabar … jab dono 90° hon"), and the new say dropped it ("bagal wale nahi"). Name the 90° case, or tie the claim to this card's 45°.

**B5. s2 e1's point lost the half that headed off the misconception.** The old point said "Vertically ka matlab vertex … upar-neeche se nahi. Jaise upar aur neeche…". The new one keeps only "jaise upar aur neeche". So the first time the child hears "Vertically ka matlab upar-neeche nahi" is in the remediation (steady 40, after "upar wala"), said over a board where upar↔neeche is the pair she was just shown. Put "vertex, upar-neeche nahi" back in the point or in pointAlt.

**B6. "Kona" is used for 90°, against "kon" for angle in the terms list.** Examples: e1.whyAlt "Ek kona seedhi line ka sirf aadha hota hai"; c3.why "yaani ek kona"; s3 remediation[1].say "90° toh sirf ek kona hai". By ear, kona/kon is one word, so the child hears "an angle is only half a straight line", which is false of 130°. Use "right angle (90°)" where the 90° is meant.

**B7. s3 remediation[0].say ends "toh har ek 180° mein se diya hua angle hai"** (steady 80, after "72°"). The author's cut removed "ghatakar milta hai", and the sentence now says each neighbour *is* the given angle, which is the child's own mistake. Restore the verb.

## Pass 2 to 4: cards, boards, numbers

Every card was solved from its words and board, and every key is right. All `lines@1` placements were checked against the template (at 1 and 3 = deg, at 2 and 4 = 180 − deg). Upar, daayein, neeche and baayein sit where each card says, and every comparison and sum in the whys, whyAlts and simplers was recomputed. Faults:
- **B8. s3 remediation[2].then.whyShort "102° aur 78° ek line share karte hain"** says no why: no 180°, and see B3. No child reaches it.
- C: teachback accept "48 or 132"; s2 e1 accept "the right angle" (that name means 90°).

## Pass 5: routing, help, joints

**B9. The help at s1's follow-up card (Zoya, 38°/52°) repeats one idea and never comes back to 38 + 52.** Steering 10–18 runs: remediation say "Seedhi line aadha chakkar hai, 180°" → then.simpler → pictureCaption "Yeh aadha chakkar hai, 180°" → sayAlt "Woh aadha chakkar hai, 180°" → remediation simpler "Seedhi line ka angle 180° hota hai, yaani poore chakkar ka aadha". The child says "haan" each time. Steady 4–8 is the same. Let sayAlt and simpler end on the card's two numbers ("38° aur 52° jodkar dekho: kya woh aadha chakkar bharte hain?").

**B10. Two park forms promise a time the walk does not keep.** asidePark[0] and [1] say "bas yeh crossing wala kaam khatam ho jaaye". The walk comes back one turn later (steering 24 → 26), two cards later (offtopic 20 → 30) and after s2's first card (steady 36 → 46). Write them the way asidePark[2] is written ("thodi der mein").

**B11. s2 workedExample.simpler is the problem said again.** "Do seedhi lakdiyan AB aur CD, O par crossing banati hain, aur AOC 58° ka hai. Crossing ke aar-paar wala angle BOD chahiye." At offtopic 60 it is the third help for "pata nahi" at the told step COB, after problemAlt. Give it another way in (for example, the straight line A-O-B).

**B12. Hints that give the key.** s2 c3.simpler, "OP ki ulti OQ hai aur OR ki ulti OS" (steady 70, offtopic 76, after "angle ROQ"), names both arms of the key, so the child only joins the letters. e3.pointAlt does it better ("dono bhujayein badlo", steering 56): it gives the method, not the arms.

The bridges meet R2. The wrap forms meet R1. The Hindi forms were checked for the numbers they need (below).

## The new hunts

1. **Help wordings: B13, three Hindi forms without the numbers they need (R10).** These are s2 e2.ask.hindi "Daayein aur baayein ke dono angle jodkar kitne degree bante hain?" (no 115°), s3 e1.ask.hindi "X par upar ka angle kitne degree ka hai?" (no 62°) and s3 e2.ask.hindi "Chaaron angle ko jodkar kitne degree bante hain?" (no 35° or 145°). The walk says a Hindi form alone after "Haan, Hindi mein samjhaati hoon." (steady 38), so the numbers would be on the board only. The other help wordings were held against their screens. The remaining help faults are B9, B11 and B12. The viewCaptions on `lines@1` boards are never said (no second view); the two `angle@1` captions are true of the tester view and of the 180° picture.
2. **A whole answer that names a value with nothing to tie it: B14.** In offtopic 14 and steering 36 the child says "75 degree" first time, and Asha says: "Haan, bilkul theek. Toh poora jawab: chhota angle 75° aur bada angle 105°." The worked why ("bada angle 75° + 30° = 105°…") is dropped, so 105° is never derived. Steady 20 and stuck 22 say the why, but only after a hint. Reword `s1.workedExample.why` in words the told step and the own step do not use, then walk it.
3. **The author's changed sentences in the walk.** s1's worked problem lost "Dono angle nikaalo" (**B15**). As heard in steady 14, it sets up two angles and goes straight to "Pehle bade angle ka extra 30°…" without saying what is to be found (`find`: both angles). B5, B7 and B4's dropped limit are also author cuts that lost content. Every other point, problem and hook cut is said once and is true of its screen.
4. Not going live: the test passes (see top).

C (polish): "Seedhi line 180° ki hoti hai" (elsewhere "seedhi line ka angle"); "aisa jodi" → "aisi jodi" (s2 e1.pointAlt); "bagal wala band hota hai" (s1 remediation[1].say: it gets smaller, it does not close); "Theek hai, achha kiya jo bataya. Achha, ab wapas…" (steady 48: the walk's reply plus afterAside[0], "Achha" twice).

## The author's changes

The whole list in `changes/c7-ch05-t01.md` was held against the walk. Cured, as heard: the long points and hooks now fit with their cards; "saathi" is gone and "bagal wala" is used throughout; the joints are true and the worked openings are short. The s1 bridge is fine. The s2 own step (122° → 58°, its why said at steady 64 and offtopic 64) is cured. The new numbers for s2 c2 (268 → 46) and remediation[1] (292 → 34) are right. Cured by something worse: the s1 worked example (B1, B14, B15), s2 e1's point (B5), s3 remediation[0].say (B7) and s2 remediation[1].say (B4). Not cured: s1 c3's board (A2, the author's own "Hear first" 1).

## For the walk order (R4)

- steady 44 returnLed (known).
- ownStepWorkedHelp at steady 18 and stuck 20: the worked simpler at the own step, which goes back to step 1 rather than the halving.
- Help that ends "Ab tum batao." / "Jo bhi socha hai, woh bol do." with the question unsaid: steady 8 and 18, offtopic 26, steering 14, stuck 34, 60 and 70.
- At a told worked step, help 2 and 3 fall back to problemAlt and the problem's simpler (offtopic 56–60).
- thenHelpOtherBoard ×7 (pending).
- A wrap reply that hears "mushkil" by name (R1; steady 100).

## Fix first
1. A1: the s2 follow-up card that says e1's key just before e1 is asked again.
2. A2: s1 c3's square-cornered board.
3. The s1 worked example as a whole (B1, B14, B15): say what is to be found, a board that shows what the step says, and a close that says why 105°.

Ready for a judged run: no
