# Fixer report: c5-maths-ch01-t01 (c5-ch01-t01), round d41, session S5

Every A and B from the reader is fixed; none is left. Row numbers are from my final walk, fw2.

| # | Fixed: old → new | Heard at |
|---|---|---|
| A1 | Removed "72,350" (s2.e1), "6,15,200" (s2.e2), "3,50,000" (s2.c1) and "3,04,050" (teach-back) from `accept`. `sameAnswer` now matches no key or accept form to a named wrong answer, except at the two C rows (left, below). | steady 47, 59 |
| B1 | s1.c2 board `lakh [do lakh] \| baaki [paanch hazaar, chaar sau]` → `lakh, hazaar [do lakh, paanch hazaar] \| baaki [chaar sau]`. The prompt now opens "Screen par lakh, hazaar aur baaki hissa likha hai." | steady 22, stuck 52 |
| B2 | s2.c1 board → `naam [lakh, hazaar, baaki] \| hissa [teen, pachaas, 000]`. The hint now names all three names before "har do naamon ke beech ek comma". | steady 58 |
| B3 | s3.e1 card board `Paanch ank/Chhah ank` → `pehla [8 9 0 0 0] \| doosra [1 1 0 0 0 0]`, unmarked. The prompt is now "…pehla 89,000 ya doosra 1,10,000?". The caption is true of this board. | steady 68, offtopic 74 |
| B4 | The left titles of the s2.e2 and s2.e3 boards changed "group" → "3,72,600" and "7,30,060". | steady 40, 48 |
| B5 | s2.c2 "A mein 460,500 aur B mein 4,60,500" → "Board par yahi number do tarah likha hai, A aur B mein." Its hindi and reask changed to match. | steady 60, offtopic 66 |
| B6 | The remediation say "Comma se pehle ke dono khaane hazaar ke hain" → "Ek comma ho toh uske pehle ka group hazaar ka hai; do commas hon toh sabse pehla group lakh ka." | steady 26, stuck 30, offtopic 8, steering 18 |
| B7 | Hook "…usse bade number ko naya khaana chahiye" → "Cricket stadium mein 45,000 log baithe hain: yeh number das-hazaar ke khaane tak jaata hai." (15 words; the first turn stays at 60/60) | all four, rows 2–4 |
| B8 | s1.e2 point now says "Comma se pehle ka 10 hazaar ke saath padhte hain, aur 0 khaali khaane ki jagah rakhta hai". | steady 10, stuck 14, offtopic 6, steering 12 |
| B9 | s2.e3's card is now a comma-placing question: "4 5 2 0 1 8 … kya 4 aur 5 ke beech comma aayega?" (key haan; the international grouping gives nahi). Its why, whyShort, simpler, hindi and reask were rewritten. s1's reasons were varied: c1, e2 and the follow-up card's why now read "60/50 ke baad comma hai…". | steady 48–51, steering 52–61 |
| B10 | s1.e1's ask.simpler no longer names the new place: "…number ko ek aur khaana chahiye. Woh khaana jodkar 9,999 ke baad wala number banao." | steady 4, stuck 8 |

**Walk-order rows made true at no cost (R4)**
- s1.e1 pointAlt now ends "…ek lakh; chaar ank ke sabse bade number ke saath bhi yahi hota hai".
- s1 worked `simpler` now ends "…aur phir poora number ankon mein likho".
- s2 worked `simpler` now ends "…phir har group ko uske naam ke saath padho".
- These are heard at steady 6, stuck 40 and offtopic 54.

**C findings**
- Fixed:
  - s2.c3's why no longer opens "naam se:".
  - s1's worked why no longer calls the lakh place empty.
  - s2.e3's simpler now says "Aakhri group, baaki, akela bolte hain".
  - s1's own step no longer says "commas ke saath", in its prompt, hindi or reask.
- Left:
  - s1's own step and s1.c2 still accept "1,07,040" and "2,05,400". Read comma-blind, these equal "107,040" and "205,400". The skill on these cards is the zeros, and no prompt there promises commas.
  - left/right and baayein/daayein are both still used.
  - s2's worked close still does not say 6,09,275 (authoredWhole needs the Hindi words).

**Keys to re-solve (S5-2)**: s2.e3 (new, haan), s2.c1, s2.c2, s3.e1 (new board), s1.c2 (new board), s1's own step.

**Checks**
- `--standard`: 0 errors.
- Plain and `--d36`: 8 errors each, all "every explain beat has a quick question" (passing under S5-4/M1).
- `--all`: exits 0.
- Walk: both rc 0, gated 0. Pending predicates: 15 (vpcWhole 4, pointNoFit 6, ownStepWorkedHelp 2, thenHelpOtherBoard 2, returnColdAfterVerdict 1).
- The four named tests: 58 of 58 pass.

**A second reader should hear first**
- steady 48–51: s2.e3's comma question and its help
- steady 58–61: s2.c1 and s2.c2
- steady 26: the remediation after a lakh miss
- steady 68: s3.e1 over its new board
- rows 2–4 of each child: the hook

## Second pass (reread-c5-ch01-t01.md, commit 80c90deb)

All four findings S5 assigned (A1, A2, B1, B2) are fixed. Rows below are from walk gw2. Grader results come from `classifyFast` on the script's own target.

| # | Fixed: old → new | Heard at |
|---|---|---|
| A1 | s3.e1 was "Kaun bada hai: pehla 89,000 ya doosra 1,10,000?" over a board titled pehla / doosra. It is now "Kaun bada hai: 89,000 ya 1,10,000?" over `number [8 9 0 0 0] \| number [1 1 0 0 0 0]`. `accept` adds "doosra", "doosra wala", "doosra bada hai", "doosra number", "second", "the second" and "1,10,000 bada hai", all of which now grade correct. "89,000" grades misconception. | steady 68–69, offtopic 72–73 |
| A2 (teach-back) | The words key "teen lakh chaar hazaar pachaas" became a group question: "2 4 5 0 3 0 … Isme Indian commas lagakar batao, hazaar ka group kaunsa number banega?" Key 45; wrongIfMis 245. Board and answer board are new. "245" and "do sau paintalis" grade misconception. "245,030" and "2,45,030" grade incorrect. | steady 82–85 |
| A2 (s2's own step) | The key is unchanged. The international readings are now named wrong answers: wrongIfMis "six hundred nine thousand two hundred seventy-five", plus wrongAnswers "chhah sau nau hazaar do sau pachhattar". The grader reads named wrong answers before matching by value, so both grade misconception and route to the comma remediation. | offtopic 51–54 |
| B1 | The bridge "…do bade numbers, pehla aur doosra, milakar…" → "Agle hisse mein do bade number milakar dekhenge ki kaun bada hai." W5 is satisfied: the s3.e1 board's titles are now "number". | steady 66, offtopic 68 |
| B2 | s2.e3's yes/no card became a count, with new numbers under R7: "4 7 2 0 1 8 … lakh wala comma right se kitne ank ke baad aayega?" Key 5; wrongIfMis 6, which is what 3+3 grouping gives. Reasons, hindi, reask and board are rewritten. A flip cannot pass it: steering 53–61 heard 6, 6, then 5. | steady 48–51, steering 52–61 |
| C | s2.c2's reask "…ke do likhe hue roop mein se…" → "Board par chaar lakh saath hazaar paanch sau do tarah likha hai: Indian commas kismein sahi hain, A ya B?" | steady 62 |

These forced edits followed:
- s1.c3's viewCaption no longer names "5", which is now s2.e3's key.
- The teach-back's question is its own sentence. In the first try it shared s2.e2's last sentence, and authoredWhole fired at steady 82.

**Left**
- C: the hook says "das-hazaar" in the same turn as the 10,000 card.
- The fixer's C rows from the first pass.
- New: at s2's own step, the right numeral "6,09,275" grades misconception. The comma-blind grader reads it as equal to the named "609,275". The card asks for words, not numerals.

**Keys for S5 to re-solve:** s2.e3 (new numbers, key 5), the teach-back (new, key 45), s3.e1 (accept list), s2's own step (named wrong answers).

**Checks**
- `--standard`: 0 errors.
- Plain and `--d36`: 8 errors each, all the quick-question rule (S5-4/M1). SK's round-d41 rules: 0.
- `--all`: 0.
- Walk: both rc 0, gated 0. Pending: 15 (pointNoFit 7, vpcWhole 4, thenHelpOtherBoard 2, ownStepWorkedHelp 1, returnColdAfterVerdict 1).

**For the walk order**
- The grader reads a word key by its value: "three hundred four thousand fifty" equalled "teen lakh chaar hazaar pachaas". Lakh and hundred-thousand readings meet unless a card names the international reading as a wrong answer.
- The comma-blind numeral case at s2's own step, above.

**A second reader should hear first:** steady 48–51 (s2.e3), offtopic 51–56 (the own step's named wrong answer), steady 66–69 (bridge and s3.e1), steady 82–85 (the teach-back).

### Pass 2b (S5: a right numeral graded misconception is an A)
- **The fix.** s2's own step now asks: "Group hain 6, 09 aur 275. Hazaar ke saath kaunsa number bolte hain?"
  - Key 9; wrongIfMis 609.
  - The named wrong answer is "six hundred nine" and its forms.
  - The told step before it no longer names 09; it was the answer. It now says "Phir agle 2 ank ke baad doosra comma lagta hai…".
  - The own step has its own board, with the thousand group open: `group [6, ?, 275]`.
  - The worked answer carries 9.
  - s1.e1's caption no longer says 9.
- **classifyFast:** "9", "nau", "nau hazaar", "09" and "nine thousand" grade correct. "609" grades misconception. "six hundred nine thousand" grades incorrect.
- **Heard:** steady 54–56 and offtopic 50–59. In offtopic, "609" goes to the comma remediation, then help, then "nau" graded right.
- **Checks:** `--standard` 0. Plain and `--d36` still have only the 8 quick-question lines. `--all` 0. Gate 0.
- **Re-solve:** s2's own step (key 9).

## Third pass (third-c5-ch01-t01.md, S5-5)

All three A findings are fixed. Rows are from walk kw1.

| # | Fixed | Heard at |
|---|---|---|
| A1 | s2's own step lost its `wrongAnswers`: "609 hazaar" and "six hundred nine thousand" equal a right lakh reading by value. The only named wrong answer left is "609". | offtopic 50–51 |
| A2 | s3.e1's `accept` now holds the method's answer: "chhah ank wala", "6 ank wala", "zyada ank wala", "jisme chhah ank hain", "doosra kyunki usme chhah ank hain". | offtopic 72–73 |
| A3 | Each asking now asks one thing. | see below |

The three A3 askings:
- **Own step.** The problem is now "Ise Indian commas se groups mein baantna hai." The asking is "Toh 6 0 9 2 7 5 mein hazaar ka group kaunsa number hai?" (key 09).
- **s2.e3.** "Indian commas mein iska lakh wala comma right se kitne ank ke baad aata hai?"
- **Teach-back.** "Indian commas mein iska hazaar wala group kaunsa number hai?" It now uses new digits, 2 3 7 0 4 0 (key 37), because 45 was already said in the hook.
- Heard at steady 50–55 and steady 82–85.

C rows fixed:
- The own step's board is now `group [6, ?, 2 7 5]`. The voice no longer says 09.
- Its `why` now speaks of the one group.
- The s2.e3 hint counts digit by digit.
- At s2.e3, "4 ke baad" (after the digit 4) now grades right.

**Probes** (`classifyFast`):
- **Own step:** "9", "09", "nau", "nau hazaar", "nine thousand", "zero nau" → correct. "609" and "chhah sau nau" → misconception. "six hundred nine thousand", "275", "6" → incorrect.
- **s2.e3:** "5", "paanch", "5 ank ke baad", "4 ke baad", "chaar ke baad" → correct. "6" → misconception. "3", "4" → incorrect.
- **Teach-back:** "37", "saintees", "37 hazaar", "thirty-seven thousand" → correct. "237" and "do sau saintees" → misconception. "2", "040" → incorrect.
- **s3.e1:** "1,10,000", "110000", "doosra", "second" and all five method forms → correct. "89,000" → misconception. "paanch ank wala", "pehla" → incorrect.

**Re-solve (S5):** the own step (09), s2.e3, the teach-back (37), s3.e1.

**Checks**
- `--standard`: 0.
- Plain and `--d36`: only the 8 quick-question lines.
- `--all`: 0.
- Walk gate: 0; 15 pending.

**For the walk order (S5-5):**
- The grader reads replies without commas.
- It reads lakh and hundred-thousand readings as one value.
- It grades a reply with two numbers incorrect.

## Fourth pass (fourth-c5-ch01-t01.md; M9)

**Fourth read**
- **A1.** Removed "4 ke baad" and "chaar ke baad" from s2.e3's `accept`. "after 4", "4 ke baad", "4 ank ke baad" and "4" now grade incorrect. "5", "paanch", "five digits" and "5 ank ke baad" grade correct. "6" grades misconception.
- **C, s2.e3 hint.** It names no count now: "…jab baaki aur hazaar, dono groups ke saare ank gine ja chuke hon; right se unhe ek-ek karke gino."
- **C, s2 worked `why`.** It is now about the groups: "commas ne chhah ank ko teen group diye: lakh ka 6, hazaar ka 09, aur baaki 275" (steady 56).

**M9 modes** (error lines, not counting S5-4's 8 quick lines, before → after)

| mode | before | after |
|---|---|---|
| plain, `--standard`, `--d36` | 0 | 0 |
| `--d33` | 0 | 0 |
| `--d32` | 43 | 20 |
| `--d34` | 1 | 0 |
| `--d35` | 11 | 2 |

**Fixes by mode**
- **d32, rule 1.** 15 `hindi` forms rewritten in their own words.
- **d32, rule 6.** s1.e2's point is cut to 62 words.
- **d32, rule 7.** pictureBoards added at s1.e1 (place-value 9999), s1.c1 (60040) and s1.c3 (506070).
- **d32, rule 10.** The help at s2.c1, s2.c3 and s3.e1 names no answer and leaves no single option.
- **d34.** A compare answer board cannot fill a "?", so s2's own step is posed over `group [6, 2 7 5] | naam [lakh, baaki]`. Its key is now "nau". Probe: "9", "09", "nau hazaar", "nine thousand" → correct; "609" → misconception.
- **d35.** s1's two steps have result boards that draw their digits (paged per step, steady 14–18). s3's worked boards use Indian-comma items. s3's own-step reason now states only drawn numbers.

**PICTURE_NONE, for main** (the 20 remaining d32 lines; what every honest drawing would show)
- **Writing cards:** s1.c2, s1 worked steps[0] and s1's own step. A place chart draws the digits asked.
- **Comma cards:** s2.e1, e2, e3, the follow-up card, c1, c2, c3, worked steps[0] and the own step. A lakh/hazaar chart draws the grouping asked.
- **Comparison cards:** s3.e1, e2, the follow-up card, c1, c2, c3, worked steps[0] and the own step. A to-scale drawing shows which is bigger.

**Questions**
- **Q (d35 rule 1 against director10 and markGround).** At s1's own step (key 1,07,040), `answer` and `why` must name the value (director10), and d35 wants it drawn under them. The posing board cannot draw it (W9), and a compare answer board can only ring an item, never add one (markGround). That leaves 2 d35 lines: `workedExample.answer` and `yourStep.why`.
  - d35's reader also splits "1,07,040" as "07,040" (western grouping).
  - I would ask main to read Indian grouping in `statedValues`, or allow a place-value answer board at an own step.

**Walk and grader**
- Walk pw1: both rc 0, gated 0. Pending: 11 (pointNoFit 7, thenHelpOtherBoard 2, ownStepWorkedHelp 1, returnColdAfterVerdict 1).
- `--all` exits 0.
- Heard:
  - steady 54–56: own step, then close
  - offtopic 50–52: "609", then the remediation
  - offtopic 66: s2.c3's hint
- Re-solve: s2's own step (nau), s2.e3.

## Fifth pass (fifth-c5-ch01-t01.md; M10)

Every A and B is fixed. Only the fields the read names were changed; rows are from walk qw1.

| # | Fixed | Probes (`classifyFast`) / heard |
|---|---|---|
| A1 | The s1.e2 and s1.c1 Hindi forms now describe one number split by a comma: "Ek hi number mein comma ke baayein 70 aur daayein 080 hai; use zubaani kaise kahoge?" and "Comma ke baayein 60 aur daayein 040 wala yeh ek number zubaani kaise bolenge?" | "sattar hazaar assi", "70,080", "saath hazaar chaalees" → correct; "150", "sau pachaas", "100" → incorrect |
| B1 | s2 step 0's result board "6 0 9 , 2 7 5" → `ank [2 7 5] \| pehla comma [right se 3 ank ke baad]`. No board shows 609 as a group. | offtopic 50–51 |
| B2 | The s2.c3 hint now ends on the name and names neither option: "…8 ka naam wahi hai jo doosre comma ke baad shuru hota hai." | — |
| B3 | The s3.c1, c2 and follow-up-card Hindi forms now offer the card's own option words: "pehle shehar ki ya doosre ki", "pehle gaane ki ya doosre ki", "pehle ya doosre". Learning 019 A.1 refuses a form that names other accepted words, so the forms use the card's words instead. `accept` adds "doosre shehar ki", "doosre shehar mein", "doosre gaane ki", "doosre gaane ko". | "doosre ki", "doosre shehar ki", "doosre gaane ki", "pehle", "pehle wali" → correct; "pehle ki" → misconception or incorrect |
| B4 | The s3.c3 Hindi form ties each distance to its letter: "X ki doori 1,08,000, Y ki 98,500, Z ki 1,80,000: …" | "Y ki", "Y" → correct; "X ki" → misconception |
| B5 | The s1 own step's Hindi form: "Ek lakh saat hazaar chaalees ko ankon mein kaise dikhaoge?" | "1,07,040", "107040" → correct; "1740" → misconception |
| B6 | s1.c2 gets an M8 picture of another number: place-value 3,08,000, captioned "Yeh ek doosra number hai, teen lakh aath hazaar, chart mein: das-hazaar ka khaali khaana 0 rakhta hai." | offtopic 26 |

**Modes** (S5-4's 8 quick-question lines aside)
- Plain, `--standard`, `--d36`, `--d33` and `--d34`: 0.
- `--d32`: 19, the PICTURE_NONE list less s1.c2.
- `--d35`: 2, s1's own step, blocked outside the script (M10).
- `--all`: 0.

**Walk** (qw1): both rc 0, gated 0. Pending: 11 (pointNoFit 7, thenHelpOtherBoard 2, ownStepWorkedHelp 1, returnColdAfterVerdict 1).

**Left**: "doosri", "baad wali", "pehle shehar ki", "pehle mele mein" and "Y gaadi" go to the model. None of them is offered any more.

## Sixth pass (sixth-c5-ch01-t01.md: ready yes; M11)

Each change is the smallest that does the job.

**M11, s1's own step**
- `answerBoard` is now `place-value@1 { value: 107040 }`, with no mark.
- `why` now reads by digits: "lakh mein 1, das-hazaar mein 0, hazaar mein 7, sau mein 0, dahai mein 4, ikai mein 0: 1,07,040".
- `whyAlt` ("teen khaali… 0") is true of the chart.
- SK's three m11 drives, run as `--drives-dir`, hear the close, the reason, `whyAlt` and the worked `why` over the chart (drive own-told and own-wrong-told, rows 12–20). check-run on them: 0.

**--d35 third line**
- s3 steps[1].told now says "A aur B dono do lakh se upar hain, lakh barabar, toh agla khaana dekhna hai."

**C rows (a word or two each)**
- s2.c3's hint now ends "…doosre comma ke left shuru hota hai."
- The s3.c1 and c2 Hindi forms offer "pehle ki ya doosre ki". "pehle ki" now grades misconception or incorrect, not the model.
- s3.c3's Hindi form names truck X and kilometres. `accept` adds "Y ki doori", "Y ki" and "truck Y ki".
- The own step's Hindi form is now "…ankon mein badlo toh kya milega?" It no longer echoes the reask.

**Probes** (`classifyFast`)
- s1 own step: "1,07,040" and "107040" → correct; "1740" → misconception; "1,70,040" → incorrect.
- s3.c1: "doosre ki" → correct; "pehle ki" → misconception.
- s3.c2: "doosre ki" → correct; "pehle ki" → incorrect.
- s3.c3: "Y ki doori", "Y ki", "Y" → correct; "X ki" → misconception.
- s2.c3: "lakh" → correct; "hazaar" → misconception.

**Modes** (S5-4's 8 quick-question lines aside)
- Plain, `--standard`, `--d36`, `--d33`, `--d34` and `--d35`: 0.
- `--d32`: 19, the PICTURE_NONE list.
- `--all`: 0.

**Walk** (matrix with drives): both rc 0, gated 0. Pending: 16 (pointNoFit 7, vpcWhole 3, ownStepWorkedHelp 3, thenHelpOtherBoard 2, returnColdAfterVerdict 1), the drives included.

## Seventh pass (M17/M18 sample)
- **M18 (A).** s1 step 0 drops "khaali", "khaali hai" and "khaali rahega", which now grade incorrect. "0", "zero", "shunya" and "0, khaali hai" stay correct. "7" is the misconception.
- **M17.** The s1 follow-up card accepts "fifty thousand six hundred", "pachaas hazaar chhah sau" and "50,600", which all grade correct (so does "50600"). "5,600" and "five thousand six hundred" grade incorrect. "yes" is the misconception.
- **Keys stand:** step 0 is 0; the follow-up card is No.
- **G4 copy** (rightBad assert on): pass, no row of this script.
- **Modes:** as before. `--d32` 19 (PICTURE_NONE); every other mode 0.
- **Walk gate:** 0.

## Eighth pass (M20)
All single-letter labels are now words a child says aloud. Each skill uses one naming; s3's ordinals match its shehar, gaana and mela cards.

| Card | Old → new labels | Key |
|---|---|---|
| s2.c2 | A / B → laal / neela, on the board, captions and reasons | B → "neele mein"; wrongIfMis "laal mein" |
| s3 worked example (problem, givens, steps, board, answer, why) | trains A / B / C → pehli / doosri / teesri | step 0 C → "teesri"; own step B → "doosri" |
| s3.c3 (prompt, Hindi form, reask, reasons, boards) | trucks X / Y / Z → pehla / doosra / teesra | Y → "doosre ne" |

**Probes (`classifyFast`)**
- Correct: "neele mein", "neela", "blue"; "teesri", "third"; "doosri", "second"; "doosre ne", "doosra".
- Misconception: "laal mein", "pehli", "teesri" (own step), "pehle ne".
- `accept` adds the English ordinals and "blue". No number spellings were added (M21).

**Checks**
- Re-solved from words and board: every key stands.
- G4 copy (rightBad assert on): no row of this script.
- Modes: `--d32` 19 (PICTURE_NONE); every other mode 0.
- Walk gate: 0.
- Heard in the walk: steady 60–62, 72–75 and 80–81.

## Ninth pass (M20 read)

| Card | Old → new labels, written on the board and said in every field | Key |
|---|---|---|
| s2.c2 | laal / neela → "Sonu ki copy" / "Neha ki copy" | "Neha ki"; wrongIfMis "Sonu ki" |
| s3 worked example | pehli / doosri / teesri train → Rajdhani / Duronto / Shatabdi | step 0 "Shatabdi" (wrong "Rajdhani"); own step "Duronto ki" (wrong "Shatabdi") |
| s3.c3 | pehla / doosra / teesra truck → Ramu / Shyam / Gopal ka | "Shyam ka"; wrongIfMis "Ramu ka" |

- **Ordinals.** s3 now uses ordinal words only for positions and for the follow-up card's own pehle/doosre mela.
- **C1.** Fixed: "blue", "neele wala", "second" and "third" are gone.
- **C2, left.** "2,84,060" and "98,500" in `accept` fail W9.no_reveal, since the boards draw them.
- **Probes** (`classifyFast`):
  - Every name form above grades correct: "Neha", "Duronto", "Shatabdi train", "Shyam ki".
  - Each named wrong answer grades misconception.
  - "Sonu ki copy", "Duronto" (at step 0) and "Gopal ka" go to the model.
- **Checks.**
  - Keys stand.
  - G4 copy: no row.
  - Modes: `--d32` 19; every other mode 0.
  - Walk gate: 0.
  - Heard at steady 60–62, 72–75 and 80–81, and at offtopic 62–63.
