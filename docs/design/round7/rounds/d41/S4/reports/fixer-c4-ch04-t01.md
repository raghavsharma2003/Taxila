# Fixer report: c4-ch04-t01 (c4-maths-ch04-t01, staged), round d41 S4

From `reader-c4-ch04-t01.md`, rulings S4-R3, S4-R4, M2, M4 and M7. My walk:
`/tmp/claude-0/s/270297527662/scratchpad/d41/f-c4-ch04-t01/walk2/`. Rows below are that walk's.

| # | Status | What changed (walk row where it is heard) |
|---|---|---|
| A1 | fixed (S4-R3, M7) | The card's number is now on its own board only, and the prompt points at it.<br>s1 c3: "Board ke scoreboard par jo number hai, {friend} ne use eight thousand six hundred forty padha" (steady 42).<br>s2 c3: "…board wale number mein 5 ki value 5 hai" (steady 66).<br>s3 c3: "Board wale number ke expanded form mein 6 ka hissa…: 600 ya 60?" (steady 102).<br>The board gate (W4) takes an unspoken number only when the kit holds it, so I changed three numbers to kit numbers (R7): 2614→8614, 7520→3500, 5608→7608. Each card's why, whyAlt, help and caption were re-solved for the new number.<br>s3 c3 `did`: "expanded form mein 6 ka hissa pehchana" (it no longer grades with "sahi").<br>Left: s3 e3 still says "8070". A board of its own for the ask would move the point's unit board. |
| B1 | fixed | "7000 ke baad 80 likh diya" in s3 e2 point, pointAlt, why and board, and "8000 ke baad 60" in c2 prompt, board, why, whyAlt and did (steady 74, 104). In rem[1].sayAlt: "2000 ke baad 30 likh do". No lakh is heard now. |
| B2 | fixed | The three helps now count places from the right ("Daayen se gino: ikai, dahai, sau…"). The checker requires a help to be a statement, so none ends on a question. |
| B3 | fixed | The remediation says no longer point at absent drawings: "Socho, …block…", "Socho, abacus…", and "4 jagah" in place of "4 khaane" (stuck 50, 74). |
| B4 | left | The checker refuses `mark.add` on compare answer boards ("a mark is derived from the key only"). An answer board must pose its own board, and a W4 rule ties it to the why. Where a place-value mark exists, it is used: s2 c3 and s3 c3. Question 1. |
| B5 | fixed | "sixteen/seventeen jaise shabd" and "sixty/seventy jaise" replace "teen/ty wala" in r1 say, simpler and sayAlt, c1 whyAlt and e3 whyAlt (steady 36). |
| B6 | fixed | "chaar ank wala number" in s1 r0, s3 e2, s3 r0, s3 r1 and c2 simpler. The false rule in r0.sayAlt is rewritten. |
| B7 | fixed | "Sau wala 0 hata do toh 390" in the point and why, and the board title "Sau ka 0 hata do" (steady 70). |
| B8 | partly | The why now leads with the 2s, and the 5s are kept as "waise hi…". The W4 rule requires the why to name the numbers on the answer board (steady 54). |
| B9 | fixed | s3 e1, c1 and rem[0].then helps now point at the places that were not said; they no longer dictate digits. |
| B10 | fixed | s3's worked example now has its own asked step ("sau ki jagah mein kya?"), its own step and its own close: "Sau ka 0 chhoda toh 642 bachta…" (steady 98).<br>The s2 close now says its reason (steady 62). |
| B11 | fixed | s2 e3 now asks "5000, 100, 90 aur 8 jodkar kaunsa number?" (key 5198, re-solved). 90 is used because 70 is the s2 own step's key. |
| B12 | fixed | The bridge is a fact: "Har ank apni jagah se pehchana jaata hai…". Its easier wording is new (steady 42). |

**C fixed:** the s2 c2 board's "1000-1000"; `wrap.covered` now states ideas; the s3 e3 help text.<br>**C left:** the s1 c1, c2 and rem[1] board titles (W5 refuses words the card never says); 0/zero/shunya; the hazaar note.

**Asked steps (M2):**
- s1: "kitne khaane?", key 4.
- s2: "value ke liye kya dekhoge?", key "jagah". The worked problem must speak 3476 (rule 7, D10), so a value step would be heard in the problem. The ticket's number went from 5739 to 3476, a kit number, and the own step is now 7 → 70.
- s3: "sau ki jagah mein kya?", key 0.

Each asked step carries reask, hindi, did, right, a help, and noView. `afterKeyReturn` and `tiredBye` are added.

**Pictures (S4-R4):** added to s1 e1, e2, e3; s2 e1, e2, e3, c1, c3, rem[0].then; s3 e1, e2, e3, c3. Steering 14 now draws its picture.

**Keys re-solved:** 8614 → No, 3500 → No, 7608 → 600, 5198, 3476 (steps: jagah, 70), and the three step keys.

**Checks:**
- Checker exits 0 in plain, `--standard` and `--d36`; `--all` exits 0.
- dry.sh: matrix rc 0, check rc 1. Gated rows: offtopic 24 and steering 16 (orderParts, partOnce, pictureDrawn), plus steering 18 (orderDisplaced, caused by row 16).
- The four tests: 58 pass, 0 fail.

## Gated rows that are the walk's (M4)
- **steering 16:** a second picture request goes on to e2's card with its point unsaid (orderParts, partOnce, pictureDrawn); steering 18 orderDisplaced follows from it. The reader tried the script fields and none cured it.
- **offtopic 24 `replyPointCardNext`, kind (b), may be the predicate's:** the caption is said before the card after a picture is asked at a point's check-in.

## Questions for main
1. B4: should compare answer boards be allowed `mark.add` of the key? (check.mjs l.3195)
2. No honest picture exists for these cards, because every drawing writes the key or the digits of the answer:
   - s1: c1, c2, c3, rem[0].then, rem[1].then;
   - s2: c2, rem[1].then;
   - s3: c1, c2, rem[0].then, rem[1].then;
   - the teach-back.

## Rows for a second reader
steady 34 and 62 (the asked worked steps), steady 42 (s1 c3), steady 66 (s2 c3), steady 102 (s3 c3), steady 74 (s3 e2 point), steady 98 (s3 worked close), stuck 74 (s2 remediation).

## Second pass (after reread-c4-ch04-t01; M7, M8)

| # | Status | What changed (row in my walk `f-c4-ch04-t01/walk4`, or the drive `f-c4-ch04-t01/drv`) |
|---|---|---|
| A1 | fixed | s1 c3's "Padha" column now reads "eight thousand / six hundred / forty", the reading the prompt speaks. The prompt is now "Scoreboard par jo number likha hai, {friend} ne use eight thousand six hundred forty padha…" (steady 48; this also fixes the C "Board ke scoreboard"). |
| A2 | fixed | The s2 worked board is now Ticket [3476] beside Ank [3, 4, 7, 6]. No "Jagah" title, so the board no longer shows the asked step's key. |
| A3 | fixed | Captions on place-value cards point at the number and never read it aloud: s2 e1's and e2's pictures, and the view captions of s2 e1, c1 and rem[0].then ("Yahan wahi board wala number hai…", drive pic7). |
| B1 | fixed | The s1 close now gives its reason in words the told step does not use: "Twenty-seven ke 2 aur 7 bachi do jagah bharte hain, toh chaaron ank 3, 8, 2, 7 milkar 3827" (steady 34). |
| B2 | fixed | The s2 close's reason is now a reason, not a second list of the values: "har jagah apne daayen wali se das guna hai, isliye ank ki value jagah ke saath badalti hai". The values are said once (steady 70). |
| B3 | fixed | The asked step's told now reasons from the words: "Chaar khaane banenge, kyunki sabse bada hissa three thousand hai, aur hazaar se ikai tak chaar jagah hain…" (stuck 48). |
| B4 | fixed | s3 e3 now asks the other way: "Ab ulta: kis number ka expanded form 8000 + 70 hai?" (key 8070; wrongIfMis 870, routed to drop-zero; re-solved). No number spoken in it is its key (steady 90 and 96). |
| B5 | fixed | s1 e2's picture caption: "…pehle do hisse ek-ek khaane mein, forty-five do khaanon mein" (drive pic1). |

- **Also added:** s2's own step got a picture (place-value 3476, hundreds marked 400). It cures the drive's `reaskRunning` at pic10.
- **C fixed:**
  - s2 c2's board now reads "6 carton: 1000 pencil har carton" (no "1000-1000"), with its reason in the board's words.
  - s2 e3's help now says "5000 se hazaar ki jagah".
- **C left:**
  - "khaane" and "jagah" as two names for one thing. Both are on boards and the W5 board check needs a board's words in the line, so it is not free.
  - s2 rem[0], spoken to a tens miss.
- **Checks:**
  - The checker exits 0 in plain, `--standard` and `--d36`; `--all` exits 0.
  - dry.sh is red only at steering 16, steering 18 and offtopic 24.
  - The drive (a picture asked at cards 0 to 19, `f-c4-ch04-t01/drive-pic.json`) has no gated flag.
  - The four tests: 58 pass, 0 fail.

### Gated rows that are the walk's
- **steering 16** (orderParts, partOnce, pictureDrawn): a second picture request goes on to e2's card with its point unsaid (M4).
- **steering 18** (orderDisplaced): knock-on of steering 16 (M8b).
- **offtopic 24** (`replyPointCardNext`, kind b): may be the predicate's (M4).

### The 12 cards with no honest picture (M8a)
| Card | What every honest drawing on an existing template would show |
|---|---|
| s1 c1 | Any drawing of four thousand seven hundred fifteen's places writes 4, 7, 1, 5, which is the key 4715 digit by digit. A drawing of fifteen alone writes its last two digits. |
| s1 c2 | The places of nine thousand three hundred forty-one write 9, 3, 4, 1, which is the key. |
| s1 c3 | The digits of 8614 in their boxes show 1 ten and 4 ones, which is the answer's reason (fourteen, so "No"). |
| s1 rem[0].then | The places of seven thousand two hundred eighty-four write 7284, the number the card asks to check, so the drawing gives "Yes". |
| s1 rem[1].then | The places of three thousand one hundred nineteen write 3, 1, 1, 9, which is the key 3119. |
| s2 c2 | The cartons, packets and loose pencils placed by value write 6, 0, 4, 3, which is the key 6043. |
| s2 rem[1].then | The abacus spikes drawn as places write 8, 3, 0, 4, which is the key 8304. |
| s3 c1 | Five thousand nine in places writes 5, 0, 0, 9, which is the key. |
| s3 c2 | Eight thousand sixty in places writes 8, 0, 6, 0, which is the key. |
| s3 rem[0].then | Eight thousand three in places writes 8, 0, 0, 3, which is the key. |
| s3 rem[1].then | Five thousand seventy in four boxes writes 5, 0, 7, 0, which is the key. |
| teach-back | Four thousand six hundred eight in places writes 4, 6, 0, 8, which is the key. |

## Third pass (after third-c4-ch04-t01; M9 seven modes; S4-R6 with main's two conditions)

| # | Status | What changed (drive `f-c4-ch04-t01/drv3`, walk `walk7`) |
|---|---|---|
| B1 | fixed | s3 e3's why now gives the zeros' reason without re-saying the point: "8000 + 70 mein sau aur ikai ka koi hissa nahi, isliye un dono jagahon par 0: 8070" (e3giveup, e3w8700). To let that why pass the board gate, its answer board (the point's 6305/6035 board) is dropped. |
| C | fixed | The 8700 help (pointAlt) now reads 6305 backwards and ends "Ab dekho, 70 kis jagah ka hissa hai." The accept list drops "eight thousand seventy". |
| C | left | "das guna" in the s2 close; s3 e3 being like s3 c2's task. |

### M9 rows by kind (errors before → after; every mode run with `--standard`)
| Mode | Before | After | Kinds cleared |
|---|---|---|---|
| plain, `--standard`, `--d36` | 0 / 0 / 0 | 0 / 0 / 0 | |
| `--d32` | 38 | 1 | <ul><li>14 Hindi forms that shared more than half the card's words, rewritten</li><li>2 cards ending on the same sentence as another card</li><li>6 point turns over 62 words, fixed with short reasons on the cards before them and s2 e2's point cut</li><li>15 of 16 cards without a picture now have pictures</li></ul> Left: s1 c3's picture (below). |
| `--d33` | 0 | 0 | |
| `--d34` | 6 | 0 | The turn after a right answer: the same short reasons. |
| `--d35` | 24 | 0 | <ul><li>14 re-asks added</li><li>10 worked statements over boards that did not draw them, fixed so each step's value is stated over a board that draws it: s1 and s2 answer boards that draw the values; s1 and s3 step confirmations in words ("chaar khaane", "shunya"); the s2 worked board draws 3: 3000 and 4: 400</li></ul> |

`--all` exits 0. **dry.sh:** red only at steering 16 and steering 18. Offtopic 24 no longer fires.

A new row, steering 54 `longTwoPart` (91 words: the s1 bridge, a park, then s2 e1's point), appeared. I cured it by cutting the bridge and s2 e1's point. Both are still facts, under R2.

**Drives:** pictures asked at cards 0 to 19, plus the reader's s3 e3 paths: no gated flag. Every new caption is heard.

**Tests:** the four tests, 58 pass.

### Pictures (S4-R6, conditions 1 and 2)
Each picture is another number, named in its caption. None puts the card's asked digit in the asked place, and none draws the value of the asked place.

| Card | Number shown |
|---|---|
| s1 c1 | 6128 |
| s1 c2 | 2513 |
| s1 rem[0].then | 5361 |
| s1 rem[1].then | 5274 |
| s1 worked step | 27 (two boxes, not the four asked) |
| s1 own step | 2513 |
| s2 c2 | 2351 |
| s2 rem[1].then | 5027 |
| s2 worked step | 5281, thousands value 5000 (the step asks what to look at, not a place) |
| s3 rem[0].then | 4250 |
| s3 rem[1].then | 3406 |
| s3 c1 | 7340 |
| s3 c2 | 3406 |
| s3 worked step | 3406 (its 0 is in the tens, not the hundreds asked) |
| s3 own step | 3406 |

### Cards still without an honest picture (M8a)
- **s1 c3:** a yes/no card whose reason is how a teen ending reads. Any other number that shows the method puts 1 in the tens, which is the asked digit in the asked place. Its own number draws the reason for "No".
- **teach-back:** no rule asks it for a picture. Its own number draws the key, 4, 6, 0, 8; another number with an empty tens would draw the asked 0.

### Gated rows that are the walk's
- **steering 16** (orderParts, partOnce, pictureDrawn): M4.
- **steering 18** (orderDisplaced): knock-on of steering 16 (M8b).

### Questions for main
None new.

## Fourth pass (after fourth-c4-ch04-t01; S4-R7)

| # | Status | What changed (the reader's drives re-run: `f-c4-ch04-t01/drv4`; walk `walk8`) |
|---|---|---|
| A1 | fixed | s1 rem[0].then has no picture now. Any picture in the board's place hides the 7284 the question asks about; a place split of 7284 itself is the comparison the card asks for. It goes on the M8a list. The no-picture turn is fine (thp1). |
| B1 | fixed | s1 c1's caption: "…six thousand aur one hundred ek-ek khaane mein, twenty-eight do khaanon mein" (pic4). The 5361 picture is gone (A1). |
| B2 | fixed | s1 worked step 1 has no picture (`noView`). Every place-value picture shows a count of boxes: one of 4 draws the key, any other leans to its own count. It goes on the M8a list (step0). |
| B3 | fixed | The Hindi forms keep the board's nouns and change only verbs and frame: "Godown mein 6 carton rakhe hain… pencil…" (hindi12); "Abacus ki chaar teeliyon par… mani" (thh12); "Is ticket ki ginti…" (hindi10); "School ne utni notebook li…" (hindi11); "Scoreboard ki ginti…" (hindi6); "Library ki almaariyon mein… kitaabein" (tbA). |
| B4 | fixed | The teach-back's Hindi form asks for digits again: "Is sankhya ko ankon ke roop mein kaise utaaroge?" (tbA). |
| B5 | fixed | s2 e2's form offers only the card's own words: "…baayein ka ya daayein ka?" (hindi8). "baayein" is in the accept list. The checker refuses "baayein wale ka" (the key) in a Hindi form. |
| B6 | fixed | s3 rem[0].then: "…jab har sooni jagah par 0 lagta hai?" (thh14). |

**C fixed:**
- C1: s1 e1's form now says "isi chart mein hazaar ke saamne 5…", and its verb is in the future ("banegi").
- C2: the bridge now ends "…dekhenge ki har ank kitne ka hai" and no longer echoes s2 e1's close.
- C3: 3406 is used once (s3 c2). The other three are now 7203 (worked step), 5310 (own step) and 2408 (rem[1].then); each meets main's two conditions.
- C4: "Kya usne theek padha?"

**Teach-back:** its picture is now 2513, another number: "Ek aur number dekho: two thousand five hundred thirteen; two thousand aur five hundred ek-ek khaane mein, thirteen do khaanon mein" (tbC). It draws no digit of 4608 in its place.

**Checks:**
- **Checker:** plain, `--standard`, `--d36`, `--d33`, `--d34` and `--d35` exit 0. `--d32 --standard` has 3 errors, the three M8a picture rows below. `--all` exits 0.
- **dry.sh:** red only at steering 16 and steering 18.
- **The reader's drives:** re-run (`drive.json` to `drive4.json`, merged). Their only flags are hstep3, step3, tb20h, tb20p and tb21h at the teach-back (cardWholeAfterTryOrYes, waitSecondNotReask). The same flags fire in the reader's own run of these drives on the earlier script. Each drive's tail answers "haan" to a question that asks for a number; driven rows are not the gate.
- **Rows heard:** every touched row, with the turn after it.
- **Tests:** the four tests, 58 pass.

### Cards without an honest picture (M8a), rewritten as the reader asks
- **s1 c3:** a picture in the scoreboard's place hides the 8614 the question points at, so no picture fits.
- **s1 rem[0].then:** a picture in the board's place hides the 7284 the question asks about. A place split of 7284 itself is the comparison the card asks for, so it leans to "Yes".
- **s1 worked step 1 ("kitne khaane?"):** every place-value picture shows a count of boxes. A 4-digit number draws the key 4; any other number leans to its own count.

### Gated rows that are the walk's
- **steering 16**: M4.
- **steering 18**: knock-on of steering 16 (M8b).

## Fifth pass (after fifth-c4-ch04-t01)

| # | Status | What changed (drives `f-c4-ch04-t01/drv5`, `drv5b`) |
|---|---|---|
| B1 | fixed | s2 e2 names `wrongAnswers` "daayein wale ka" (accept: daayein, daayein ka, right wale ka, daayein wale number ka, right, the right one, 8125 ka/wala). Its reason: "daayein wale 8125 mein 2 dahai ki jagah par hai, toh sirf 20; baayein wale 5281 mein sau par, toh 200". Each form, plain and after the Hindi form, hears a miss verdict and that reason (d1 to d4, dh, dh2). There is no bare re-ask and no false return; a second miss gets the second wording. Rule 2 holds: the next card's key is 5198. |
| C1 | fixed | The s3 captions now differ: c1 "…forty se dahai mein 4, aur ikai khaali, toh wahan 0"; rem[0].then "…jiski ikai ki jagah par 0 baitha hai"; the own step's picture is now 1405, its 0 in the tens, where the step puts 4, not 0. |
| C2 | fixed | The teach-back's Hindi form: "Ek badi library ki almaari mein kul chaar hazaar chhe sau aath kitaabein hain. Yeh sankhya ankon mein likhkar batao?" (tbA). |
| C3 | fixed | s2 c3 accepts "nahi maan sakte" (w13: "Bilkul sahi…"). |

**Checks:** six modes exit 0; `--d32 --standard` fails only on the three M8a rows; `--all` exits 0. dry.sh is red only at steering 16 and 18. The four tests: 58 pass.

**Question for main:** on the drives, B1's named wrong answer trips `skillRemediation` (d1 to d4, dh, dh2). The predicate takes the card's `targets` (face-value) and asks for its remediation. But classify.js records a `wrongAnswers` pick with no misconception id ("its own mistake… its reason is the help"). The walk is right and the predicate does not read `wrongNamed`. What I would do: leave the script as it is; the predicate should skip a row whose `cell.wrongNamed` ≥ 1. No child of the matrix reaches it.

## Sixth pass (after sixth-c4-ch04-t01)

| # | Status | What changed (drives `f-c4-ch04-t01/drv6`) |
|---|---|---|
| A1 | fixed | s1 rem[0].then accepts "haan, theek hai", "haan, theek", "haan ji", "sahi likha", "theek likha" and their variants. "haan, theek hai" is heard as right plain (r0a) and after the Hindi form (r0ha); so are "haan, sahi likha" (r0b) and "haan ji" (r0hb). Its wrong side, "nahi, galat hai", is now named and heard as the miss (r0w). |
| C3 | fixed | Every yes/no card now takes the short right-side forms and names the wrong-side ones. s1 c3 takes "nahi, sahi nahi bola", "galat padha" and "theek nahi padha", right plain and after Hindi (c3a, c3b, c3h); "haan, sahi bola" is the miss (c3w). s2 c3 takes "nahi maan sakte" and "nahi, galat hai" (s2a, s2b, s2h); "haan, maan sakte hain" is the miss (s2w). No wrong form holds every word of a right one. |
| C1 | fixed | The own step's picture is now 7350, with its 0 in the ones: "…jahan ikai khaali hai, wahan 0" (pic17). It no longer looks like 6402. |
| C2 | fixed | The teach-back's Hindi form: "Ek badi library ki almaariyon mein kul chaar hazaar chhe sau aath kitaabein hain. Yeh sankhya ankon mein kaise likhoge?" (tbA; the words-form answer is right). |

**Checks:**
- Checker: six modes exit 0; `--d32 --standard` fails only on the three M8a rows; `--all` exits 0.
- dry.sh: red only at steering 16 and 18.
- The four tests: 58 pass.

## Seventh pass (after seventh-c4-ch04-t01): accept lists by inventory

For every yes/no and option card I listed the right replies and the wrong-side replies a class-4 child would say. Each card then got one drive file (`f-c4-ch04-t01/inv-<card>.json`) that sends every form, plain and after the Hindi form.

| Card | Right forms added | Wrong forms named | Driven | Fail |
|---|---|---|---|---|
| s1 c3 (No) | fourteen (hai); eight thousand six hundred fourteen; galat (hai/bola/padha), nahi galat bola; sahi nahi; theek nahi; forty nahi | Yes; haan, sahi bola; haan, theek padha | 32 | 0 |
| s1 rem[0].then (Yes) | haan, wahi/yahi hai; haan, 7284 (hi) hai; wahi hai; dono ek hi hain; haan, bilkul; theek likha hai… | No; theek nahi hai; nahi, theek nahi hai; galat hai; nahi, galat hai | 28 | 0 |
| s2 c3 (No) | 500 (hai); paanch sau (hai); five hundred; galat bola; nahi, aisa nahi maan sakte; theek nahi hai; sahi nahi hai… | Yes; haan, maan sakte hain; haan, 5 hai | 24 | 0 |
| s2 e2 (baayein) | left wale ka; 5281 wale ka; baayein wala / number ka; pehle wale ka | daayein (fifth pass); dono barabar | 20 | 0 |
| s3 c3 (600) | 600 hoga/hai; chhe sau hoga/hai; 6 sau hoga | 60 alone: "60 hoga" and "60 milega" would hold every word of "600 milega" but the number, so I dropped them; 60-forms are now heard by value | 16 | 0 |

**What the checker refuses, and how each form is still heard:**
- s1 c3's "8614 hai" (W9: the board draws 8614) — heard by value.
- s3 c3's "600 milega" (the Hindi form says it) — heard by value.
- s2 c3's help named "5 sau", which equals the new "paanch sau". The help now ends "ab socho woh kitne ka hai".

On the rem[0].then drives, the wrong forms are heard only when each is named exactly, so its named wrong answer lists five forms.

**Checks:**
- Checker: six modes exit 0; `--d32 --standard` fails only on the three M8a rows; `--all` exits 0.
- dry.sh: red only at steering 16 and 18.
- The four tests: 58 pass.

## Seventh pass, part 2: every card the child answers

I drove all 26 remaining answerable cards: 18 explain cards, checks and own steps, the 3 asked steps, 4 remediation follow-up cards and the teach-back. (The five yes/no and option cards were covered in part 1.) For each card I took an inventory of right forms: the bare value, "N hai", "N hoga", "N banega", "jawab N hai", and the words and unit forms ("saat hazaar", "6043 pencil", "4608 kitaabein"). I added its named wrong answers and a likely slip. Each form was sent plain and after the Hindi form: 394 drives (`f-c4-ch04-t01/inv2/`, scored by `score.mjs`).

**Result:** 390 of 394 are heard as they should be. Every right form is taken, and every wrong form hears a verdict and its reason.

**The four that fail, and why I left them:** s2's asked worked step ("Kisi ank ki value nikalne ke liye uske baare mein kya dekhoge?") hears "ank" and "number" as no answer and asks again (plain and after the Hindi form).
- Both words are in the question itself, and the walk reads them as an echo, not a wrong pick.
- Naming them as the step's wrong answer changes nothing: the walk does not read a named wrong answer at an asked step (the checker's F line says so too).
- So I made no change. I did not drive other wrong picks at this step.

**Other checks:**
- No Hindi form ends on its card's own question or re-ask word for word; all 31 cards were checked by script.
- Whether a reason comes back near word for word in the next confirmation: read by eye on the steady walk only, not checked by script.
- The script is unchanged from e45cf0857: no form needed adding.

**Checks:** six modes exit 0; `--d32 --standard` fails only on the three M8a rows; `--all` exits 0; dry.sh is red only at steering 16 and 18; the four tests: 58 pass.

## Eighth pass (after eighth-c4-ch04-t01; S4-R9 / M16)

| # | Status | What changed |
|---|---|---|
| A1 | fixed | s1 rem[0].then accepts "yeh sahi hai", "haan, yeh sahi hai", "usne sahi likha", "haanji", "sahi likha hai" and their kin. Its named wrong answer adds "galat likha" and "usne galat likha". |
| A2 | fixed | s3 c3 accepts "pehla", "pehla wala", "pehle wala"; "doosra wala" and "doosra" are named wrong, beside 60. |
| A3 | fixed | s2 rem[0].then asks one question, the one its key answers: "Board par likhe number ka 4 kitne ka hai?". Its Hindi form: "Is ginti ke 4 ki keemat kitni hai?". |
| B1 | fixed | s2 e2 accepts "200 wala", "200 wale ka", "left number ka", "pehle number ka", "baayein wale ka 2". Its named wrong answer adds "daayein wale ka 2", "doosre wale ka", "right number ka". |
| C1 | fixed | s1 c3 accepts "theek nahi bola", "usne galat bola", "chaudah", "nahi, chaudah", "usne sahi nahi bola". s2 c3 accepts "galat baat hai", "value 500 hai", "5 ki value 500 hai", "nahi, yeh baat galat hai", "5 sau hai"; "haan, theek baat hai" is named wrong. |
| C2 | in part | rem[0].then: "galat likha" named; "sahi nahi likha" and "wahi nahi hai" cannot be (below). |

**Drives:** the reader's 312 drives and my 394 inventory drives were re-run.
- Of the 706, 64 failed before these edits.
- I re-drove the 242 on the changed cards: 34 still fail, all in the table below.

**Checks:**
- Six modes exit 0; `--d32 --standard` fails only on the three M8a rows; `--all` exits 0.
- dry.sh: red only at steering 16 and 18.
- The four tests: 58 pass.

### Replies the grader marks wrong (M16; dry walk: no evidence and a re-ask unless stated)
| Card | Reply | Why it is not in the script |
|---|---|---|
| s1 rem[0].then | "sahi nahi likha", "theek nahi likha", "wahi nahi hai", "nahi, sahi nahi hai" (wrong) | Each holds every word of a right form ("sahi likha", "theek likha", "wahi hai", "sahi hai"), so naming it would send the right form to the model. |
| s1 rem[0].then | "nahi, 7284 nahi hai" (wrong) | A given number. |
| s1 c3 | "nahi, 8614 hai" | A given number; W9 refuses it. |
| s1 c3 | "nahi, fourteen hona chahiye" | A long reason. |
| s1 c3 | "galat nahi padha" (wrong) | Holds every word of "galat padha". |
| s1 c3 | "fourteen nahi, forty" (wrong) | Two numbers. |
| s2 e2 | "5281 ka 2", "8125 ka 2" (wrong) | Given numbers. |
| s2 c3 | "theek hai" (wrong) | A bare ack: "Ab phir se socho". |
| s2 c3 | "500 nahi, 5" (wrong) | Two numbers. |
| s2 c3 | "nahi, 50 hai" (wrong) | Holds "nahi", a right form. |
| s3 c3 | "60 nahi, 600", "600 nahi, 60" | Two numbers. |
| s1 c1 | "4 7 1 5" | Several numbers. |
| s2 c1 | "5 dahai yaani 50" | Several numbers. |
| s2 asked step | "ank", "number" (wrong) | Words of the question; the walk reads no named wrong answer at an asked step. |

**Addition:** s1 rem[0].then's Hindi form now ends "…Kya yeh sach hai?". "theek hai" and "haan, theek hai" are taken, plain and after the Hindi form (80 drives on the card; only the grader rows above fail). The seven modes are as before, and dry.sh is red only at steering 16 and 18.

## Ninth pass (after ninth-c4-ch04-t01)

I took the reader's rig forms as its scratch copy proved them, and added the B2 and C1 forms. Each named wrong answer is one answer with several spellings; no card names more than three.

| # | Status | What changed |
|---|---|---|
| A1 | fixed | s1 rem[0].then accepts "sach hai", "haan, sach hai", "yeh sach hai", "bilkul sach", "sach" and a bare "hai" (for its re-ask "…hi hai?"). Its named wrong answer adds "sach nahi hai" and "nahi, (yeh) sach nahi hai". The checker refused "sach hai" as an accept form while the Hindi form asked "…Kya yeh sach hai?". So the Hindi form now ends on the prompt's own words, "…Kya yeh sahi hai?". Those words are accepted already, and the d32 overlap rule still passes. |
| B1 | fixed | rem[0].then names "nahi, sahi nahi hai", "sahi nahi likha", "theek nahi likha", "wahi nahi hai". s1 c3 and s2 c3 name "theek hai" on their wrong side. s3 c3 takes "60 nahi, 600". |
| B2 | fixed | s1 c3 takes "nahi, sahi nahi hai", "(nahi,) sahi nahi padha"; it names "haan, usne sahi bola". s2 c3 takes "theek baat nahi hai", "nahi, yeh baat theek nahi hai", "sirf 5 nahi", "nahi, 5 ke barabar nahi". rem[0].then takes "haan, wahi likha hai"; it names "nahi, wahi nahi likha". |
| C1 | fixed | Named wrong: "600 nahi, 60" (s3 c3), "fourteen nahi, forty" (s1 c3), "500 nahi, 5" (s2 c3). |

**Drives:** the reader's `inv/`, `inv2/` and `inv3/` sets (348 lessons; `inv/` is the set that was also run on the rig) were re-run on the script.
- 346 pass. The 2 fails were "nahi, sahi nahi padha" at s1 c3; I then added that form, and s1 c3's 74 drives all pass.
- Every right reply is read right and every wrong reply gets a verdict.

The grader table above now holds only:
- the given-number replies ("nahi, 7284 nahi hai", "nahi, 8614 hai", "5281 ka 2", "8125 ka 2");
- the long and several-number replies;
- the asked step's "ank" and "number".

**Checks:**
- Six modes exit 0; `--d32 --standard` fails only on the three M8a rows; `--all` exits 0.
- dry.sh: red only at steering 16 and 18.
- The four tests: 58 pass.

## Tenth pass (after tenth-c4-ch04-t01; M17, M18, S4-R10, S4-R11)

| # | Status | What changed |
|---|---|---|
| A1 | fixed | rem[0].then no longer takes a bare "hai", "sach", or any "sach" form: "sach?" and "sach mein?" still read right while "bilkul sach" stood. All 20 of the reader's question forms ("kya hai?", "hai?", "sach mein?", "sach"…) now read wrong, plain and after Hindi. |
| B1 | fixed | rem[0].then's Hindi form ends on its own choice: "…Board wali sankhya sahi hai ya nahi?". It invites "sahi hai" and "haan, sahi hai", both taken, and "sahi nahi hai", named wrong (9 of 9 driven as meant). A first rewording ("…sahi tarah likha?") was dropped: its invited "sahi tarah likha" read wrong, and the checker refuses that form in accept. |
| Sample | fixed | Right forms taken: s1 c3 (7), rem[0].then (4), s2 c3 (4), s2 e2 "baayein wale ka zyada", the s2 asked step's "jagah dekhna hoga" kin (7), the s3 asked step's "sau mein shunya"/"zero", and s3 c2's "800060 nahi, 8060" (800060 is in its prompt). rem[0].then's wrong side named: "sahi nahi", "(nahi,) yeh sahi nahi hai", "(nahi,) yeh galat hai". The three "ke barabar" Hindi forms now ask "…ki keemat kitni hai?", so they no longer invite it. |

**Drives:** the reader's `s/` (496) and `s2/` (27) were re-run. The only misses left are the 13 cold corrections (the grader's under S4-R11), and the "ke barabar" replies, which the reworded Hindi forms no longer invite.

**G4 wall:** run on a scratch copy of `tests/r8-script-cards-hear.test.mjs` with c4-maths-ch04-t01 on its `STAGED` list. It passes 24 of 24: no right form reads wrong, and no near-wrong reads right.

**Accept forms:**
- This pass: +26 and −9 (the "sach" forms and the bare "hai"); +5 named wrong.
- The tail (passes 7 to 10, from 89571d72d): +131 accept net; named wrong +31, −1.

**Checks:**
- Six modes exit 0; `--d32 --standard` fails only on the three M8a rows; `--all` exits 0.
- dry.sh: red only at steering 16 and 18.
- The four tests: 58 pass.
