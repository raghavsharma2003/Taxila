# Cold read: c6-maths-ch05-t01 (staged, to go live), round d41 S6

Script at 489dd5fd. Walk (`…/S6/reader-c6-ch05-t01/walk/`): rc 0 and 0, every gated predicate 0. Line numbers are of `m/<child>-c6-ch05-t01.md`. Unreached replies through
`classifyFast` (`…/tools/grade.mjs`); second views through `altCall`.

Checker: plain and `--d36` 8 each, all `e*.quick` (M1); the five `--standard` modes 0. Hunt 4: `r7-board-ref` passes 17/17 but
reads `data/lesson-scripts/` only: run it again after the move.

## Pass 6 (sentence against the held screen)
- **A1. s1 c3 answer board draws the wrong division.** Steady 122, steering 146, stuck 161: "8 ÷ 8 = 1 aur 8 × 1 = 8: 8 khud ko
  baant-ta hai…" is said over `equal-groups` {groups 2, each 4}. That board draws two ovals of 4 and writes "2 × 4 = 8" under them.
  The title says 8 ÷ 8, but the drawing and its equation show 8 ÷ 2. Put up a board that draws the reason, e.g. compare "8 ke
  factors: 1, 2, 4, 8 / 8 ke multiples: 8, 16, 24", where 8 sits in both lists.
- **B1. s1 rem[1] then, the same fault.** Steady 98, stuck 137: "pehli jodi 1 × 21 hai, toh 21 khud…" is said over three ovals of
  7 with "3 × 7 = 21" written under them. The 1 × 21 the sentence names is drawn nowhere.
- **B2. s1 rem[0] board "12 ke factors: 3, 4"** (steady 15, and in every child). This lesson fights the miss-ends mix-up,
  and its own board lists 12's factors as two numbers out of six. Retitle it ("12 ke do factors") or list all six.
- **B3. s3 c1 answer board** writes "30, 60" under "Pehli bus" and "2 baar" under "Doosri bus" (steady 82): read as the first
  bus's times.
- Otherwise true: the oval boards' second views are grids (their "rows" captions hold); told steps stand over their result boards.

## Pass 1
- **B4. s1 steps[0] `hindi`** says "28 ke jode… sabse pehla jod". In school maths "jod" is the sum, the yourStep's "28-28 jodte
  hue" is adding, and the lesson's word for pair is "jodi".
- C: "jodiyan se" (s1 e2 `why`) → "jodiyon se"; "jali" → "jalin" (s3 e3); "baraabar"/"pahla" spellings; "ginti" as count and as
  a table run in s3; "common multiple" named in s2 before s3 teaches it; s2 rem[1] "bada hota hai" (than what?).

## Pass 2 and Pass 4 (every number recomputed: all right)
- **B5. s3 c1 has two fair answers.** "Agle 60 minute mein kitni baar" is 2 only if minute 60 counts. The `hindi` form says "60
  minute ke andar", which reads as up to but not including 60, and gives 1, the named wrong answer. The same `hindi` says
  "gaadi… takrayengi": takrana means to crash, so the buses collide. Say "60 minute tak, 60 wala minute bhi" and use "ek saath
  aayengi".

## Pass 3 and Pass 5
- **B6. s1 worked close never says its reason, in any of the four children** (steady 80, stuck 113, steering 116, offtopic 62).
  The walk says "Sahi jawab. Toh poora jawab: …" and goes straight on to c1. Neither the own step's `why` nor the worked `why`
  ("factor… list ruk jaati hai; pahada aage chalta hi rehta hai", the skill's main idea) is heard. Before this round, steady heard
  it. Reword it in words the told step 3 does not use, then walk it again.
- **B7. s1 yourStep `wrongIfMis` "14"** (a factor given for a multiple) has `whyAlt` but no `whyAltAsHelp`. Stuck 99-107 says 14
  twice and hears "Usmein 28 aur jodo" and then the worked `simpler`. Her mix-up is never named. Set `whyAltAsHelp: true` on the
  own step; its `whyAlt` names no option.
- s1 e1 "24", s1 c1 "6", s2 c1 "3", s2 yourStep "2, 5, 10": each child hears her own mistake.

## Hunts by name
- **A2. Help that ends on an answer the card refuses: s2 steps[1].** Key "nahi" ("Kya 4 se 30 poora bant-ta hai?"). Its `reask`
  is "30 ko 4-4 mein baanto toh kya kuch bachta hai?" and its `simpler` ends "dekho kuch bachta hai ya nahi". Both flip the
  question, so the right reply is yes-shaped. The grader marks "haan, bachta hai", "2 bachte hain" and "bachta hai" `incorrect`,
  and a bare "haan" goes to the model. Any miss or don't-know hears the reask. Keep the reask's polarity ("Kya 4
  se 30 poora bant-ta hai, haan ya nahi?") and end the simpler on "saare dher poore bante hain?".
- **B8. Help endings and M16 accept forms on s1 c2** (key Yes). The `simpler` ends "dekho shesh kitna bachta hai" (offtopic 74,
  steering 128), and "0" and "shesh 0" grade `incorrect`. The `reask` invites "bant jaata hai" and the `hindi` invites "bhar
  jaate hain": both grade `incorrect`. Add the bare yes forms the card invites and end the simpler on the card's question. In
  s1 c1, "Zoya ki ginti" (the answer "Kiski ginti?" invites) grades `incorrect`, and "Kabir" grades plain incorrect, not as the
  named 6. Add `{friendF} ki ginti`, and add `{friendM}` to `wrongIfMis` as a list.
- **B9. s2 rem[0] then `simpler`** ends "dekho dono mein kya-kya hai", and the card asks "Kya list poori hai?". Stuck 195 says it
  before "Ab tum batao." The natural reply "1 aur 3" (or "1 bhi hai") grades `incorrect`. End it on the card's yes/no.
- **B10. A picture that draws the key: s2 rem[0] then `pictureBoard`.** It shows the card's own numbers ("6 ki jodiyan: 1 × 6,
  2 × 3 / 9 ki jodiyan: 1 × 9, 3 × 3"). The 1 in both lists is read straight off it, and that is the answer ("nahi, 1 chhoot
  gaya"). Use another pair (M8 addition), or no picture.
- **B11. A picture that leans to the wrong answer: s1 c2.** Its caption ends "toh 7 se 20 poora nahi bant-ta". Offtopic 80-84
  hears it, then "Ab tum batao" with the question unsaid, and answers "No". End the caption on the test, not its verdict, or show
  a number that 7 does divide.
- **B12. A second help that is the first again.** s1 c3's `simpler` ("do baaton par parkho: baant-ta hai… pahade mein aata
  hai") is followed in the same turn by the reask, which says the same two tests (steering 140, stuck 155). s3 e2, e3, c3 and the
  own step each have a `whyAlt` that is their `simpler` again ("list aage likho, pehle common number par ruko" / "14 ka pahada
  likhte jao…"). s3 rem[0] `say` is e2's picture over again (6 and 9 meeting at 18, "guna se bahut pehle"). Give one of each pair a
  new way in, e.g. the stairs from `pointAlt`.
- **B13. s3 e3 `hindi` drops the numbers.** "Dono battiyan abhi ek saath chamki; phir… kitni der baad?" is said in place of the
  card, with no 4 and no 14 (R10). It also names a third thing, "battiyan".
- Other hindi forms reach the key ("6 khiladi", "20 par", "7 pencil", "8 tokre"). Captions untrue of the view: none. Two fair
  answers: s3 c1 (B5). Pictures that add nothing (C): s1 c1 (3 × 10, a pair already written), s1 c3 (the same 8 tiles).

## The author's rows, as I heard them
- Steady 9: good (59 words). Steady 63-80: steps and boards good,
  close silent (B6). Steady 92-98: "Board par 3 rows…" true; close board contradicts its reason (B1). Steady 149-165: good; the
  unheard step 2 reask is A2. Steady 224-235 and 253-263: good (close says its reason; `ack` meets R1). Stuck 107: the walk's,
  true, but her mix-up is never named (B7); stuck 131: two new ways in, good. Offtopic 27: the `whyAlt` hears "24", good.

**Author's question 1 (s1 c3).** No: 8 is the given and one of three spoken options; she still has to test 8 ÷ 8 and 8 × 1, so
neither card nor picture gives the key. But the picture adds nothing (another 8-tile rectangle), and any picture of the method on
another number (6 is in both its lists) shows the key by analogy: list c3 for M8. The real fault on c3 is A1.

**Author's question 2 (asked steps' wrong options get no verdict).** Yes, a script field covers it. A step's `told` is what the walk
says after any miss (stuck 95). Let the `told` carry the contrast, e.g. s2 steps[0] "…jodiyon se milte hain; pahada toh multiples deta hai: 1, 2, 4, 5, 10, 20", and s3 steps[0] "…kuch baanta nahi ja raha, isliye factor nahi". The verdict wording stays the walk's. "pahade se" and "common factor" go to the model (`word_key`), not to code.

## For the walk order (R4)
Check rows: thenHelpOtherBoard steady 8, steering 16 and 18 (rem[0]'s board comes back over the then-card's help; the sentences are true).
ownStepWorkedHelp stuck 36 (md 107). returnColdAfterVerdict offtopic 34, steering 26, stuck 70. "Ab tum batao" with the question unsaid (md lines):
steady 27 and 57, stuck 195, offtopic 80. Asked steps do not read `wrongIfMis` (`scriptStepAskItem`).

## Three things to fix first
1. A2, B8 and B9: help wordings whose natural answer the card refuses (s2 steps[1] reask and simpler polarity; s1 c2 simpler,
   reask and hindi forms; s2 rem[0] then simpler), with the M16 accept forms.
2. A1, B1 and B10: boards that contradict their reason (s1 c3 and s1 rem[1] then answer boards), and the s2 rem[0] then picture
   that draws the key.
3. B6 and B5: the s1 worked close that says no reason, and s3 c1's two fair answers (with its "takrayengi" hindi form).

Ready for a judged run: no.
