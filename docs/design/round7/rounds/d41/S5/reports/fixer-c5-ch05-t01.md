# Fixer: c5-maths-ch05-t01, after the cold read (d41 S5)

Every A and B the reader found is fixed, and the walk gate now passes. Rows are from my walk, scratch `…/a-c5-ch05-t01/fx1/`. Field diffs: `../changes/c5-ch05-t01.md`, section "Fixer pass".

## A and B findings: all fixed
| finding | fix | heard at |
|---|---|---|
| A1 | s2 e2 point: cut "Rekha par poore km…". Added "jaise 2 km 50 m = 2000 + 50 = 2050 m" and a mark at 2050 (R5). pointAlt now uses 5 km 7 m = 5007 m. | steady 42, offtopic 54–56 |
| B1 | One clause per point: "jaise 3 km = 3000 m", "jaise 4 km = 4 × 1000 = 4000 m", "jaise 4500 m = 4 km 500 m". | steady 14, 36, 46 |
| B2 | s2 yourStep caption now only names the marks drawn (0 to 5000 m, one at 4000 m). | not reached in the walks |
| B3 (R6) | s1 e2 and c2: "2000 cm" / "3000 cm" moved from `wrongIfMis` to `wrongAnswers`, each with its own reason ("2000 cm toh 20 m ho jaate. Metre se cm mein 100 ka guna hota hai; 1000 wali jodi km aur metre ki hai."). s2 e3 now targets mixed-concat, wrongIfMis "6 km 2 m". | by hand, see below |
| B4 | e1 pointAlt now ends on the races: "…100 m wali daud ek ke peeche ek lagti jaayein, jab tak sadak khatam na ho." | stuck 6, steering 6 |
| B5 | e1 simpler: "Har daud 100 m jodti hai; ek-ek daud jodte jao jab tak kul 1000 m na ho jaaye, aur dekho kitni daud lagi." | stuck 8, steering 8 |
| B6 | Bridge simplers open on a present fact, then "Agla kaam: …". | not reached in the walks |
| B7 | s1 asked step: "1 km ko pehle kis unit mein badlenge?". s2 asked step (C): "Inmein se kise metre mein badalna hai, 4 km ko ya 85 m ko?" | steady 22, 48; stuck 32 |
| B8 | s1 yourStep simpler: "Board par 250 m ke barabar nishaan bane hain; 1000 m tak jitne nishaan aate hain, utne chakkar lagenge." | stuck 36 |
| B9 | "10 daud lagti hain: …" and "…, isliye sadak 8 km lambi hai". | stuck 12, steady 22 |
| steering 16 | Every listed card now has a compare `pictureBoard` with a `pictureCaption`, e.g. "1 km: 1000 m \| 9 km: ?". None draws a key. | steering 14 (row 16 gone), steady 18, stuck 18, offtopic 26 |

**B3 by hand (not walked):**
- "2000 cm" at s1 e2 is now graded as named wrong answer 1. Its reason is said as help, then the reask "2 m kitne cm hote hain?". c2's "3000 cm" goes the same way.
- "6 km 2 m" at s2 e3 now goes to s2 remediation[1] (6 km 30 m = 6030 m), then its card "1 km 5 m".

**Left for main's PICTURE_NONE list:** the asked steps of the s1 and s2 worked examples. Their answers are "metre" and "4 km", and any honest picture of the givens draws them.

## C findings
- **Fixed:** captions "kapda", "ghar 0 par" and "1 km ke neeche"; "lamba" for the pitch everywhere; teachback.why no longer says "730 nahi".
- **Left:**
  - "kuch kadam" for the 20 m pitch: the told step is capped at 10 words, and a "20" in the simpler is refused because it is not among the problem's numbers.
  - s1 e1's answerBoard.
  - The s3 worked board.

## Keys
No key changed. Re-solved: s1 e2 and c2 (wrong answers), s2 e3 (routing), and both asked steps (prompt only).

## Checks
| check | result |
|---|---|
| --standard | 0 |
| plain, --d36 | 8 each, all "quick question" (a pass under S5-4) |
| `--all` | 0 |
| walk | matrix rc=0, check rc=0, every gated predicate 0. Offtopic 24/26 do not occur on these paths (main lists them: M2). |
| pending | 23 → 20 |
| tests | 58 of 58 pass (r8-script-cards-hear, r8-learning-d32-lists, r8-picture-turn, r7-board-ref) |

## Hear first
- steady 42
- offtopic 54–56
- steering 14
- stuck 30–36
- steady 18

## Second pass (reread c1d1dec2)
Walk `…/fx2/`: matrix rc=0, check rc=0, gated 0, 18 pending. Drives: the reader's `drive.json`, re-run into `…/d2/`.

| finding | fix | heard at |
|---|---|---|
| A1 | yourStep simpler counts rounds, not marks: "Board par pehla chakkar 250 m par poora hota hai; 1000 m tak aise jitne chakkar samaate hain, wahi jawab hai." | ownfive 12 |
| B1 | e1 simpler, a new way in: "1000 m mein 100 m jitni baar aata hai, utni hi daud lagti hain." | stuck 8 |
| B2 | s2 e3 picture "1000 m: 1 km \| 2000 m: 2 km"; 6200 is no longer split. | e3pic 28 |
| B3 | s3 e2 picture removed: any honest drawing puts both in one unit and shows "kam". **For main's PICTURE_NONE** list. It now hears the no-picture line; jointRotation 0 in walk and drives. | s3e2pic 46 |
| B4 (R6) | s2 e3: "6 km 2 m" is now a named wrong answer (with "6002 m"): "6 km 2 m toh 6002 m hota. 6200 mein 6000 ke baad jo number bachta hai, use dobara dekho: 2 sau ke khaane mein baitha hai." | e3six2 28, then 32 (simpler), 33 right |
| B5 | Reasons that are not the simpler's: "2000 cm toh 20 m ho jaate, 2 m nahi; har metre ke saath sirf sau cm judte hain." and "3000 cm toh 30 m ho jaate, jabki parda sirf 3 m ka hai." | e2cm2000 6 (simpler at 10 differs), c2cm3000 16 |
| B6 | s1 step hindi asks for the unit: "…1 km ko kis unit mein likhoge?" | not reached |
| B7 | `reask` for s1 c2 and c3. | c2cm3000 16, s1c3pic 18 |
| C | s1 c3 picture is now "1 km: 1000 m \| 6 km: ? m" (s1c3pic 18). The s2 e2 line has one mark, "2 km 50 m" at 2050. Pitch is "kai lambe kadam". Left: the other C. | |

**S5-5 grader probe** (classifyFast, every card):
- Every key and accept form grades correct, and every named wrong answer grades misconception. No named wrong answer equals a right one by value.
- "6200 m" and "62 km" at s2 e3 go to the model.

**For main: drive rows that may be the predicate's.** skillRemediation is gated, and it fires on the named wrong answers: e2cm2000 6/8/10, c2cm3000 16/18/20, e3six2 28/30, e3pic 30/32.
- The predicate reads the card's `targets` with column "misconception".
- The row carries no `wrongNamed`. A named answer has no mix-up id by design (classify.js, to-brain 053 F), so no remediation is owed.
- The four children's walk is 0.

**Checker:** --standard 0. Plain and --d36 give 8 each, all quick questions (S5-4). `--all` 0.

## Third pass (M9's seven modes)
Structure errors per mode, before → after (the 8 quick-question lines are not counted, S5-4):

| mode | before | after |
|---|---|---|
| plain | 0 | 0 |
| --standard | 0 | 0 |
| --d36 | 0 | 0 |
| --d32 | 21 | 3 |
| --d33 | 0 | 0 |
| --d34 | 2 | 0 |
| --d35 | 3 | 0 |

`--all` exits 0.

**Fixed:**
- **d32 rule 1 (13 Hindi forms):** rewritten in other words. Each says "metre" for "m" and uses other objects, e.g. c2 "Khidki pe 3 metre ka kapda latka hai. Cm mein yeh kitna hua?" and teachback "Saikil chalate hue 7 km 30 metre poore kiye…". Each form keeps the card's numbers and slots.
- **d32 rule 5:** three last sentences are now each card's own:
  - s2 rem0.then: "Nahar ki lambai kitne metre hai?"
  - s2 rem1.then: "Poori daud kitne metre ki hai?"
  - s2 c3: "Gaon ki sadak kitne km ki hai?"
- **d32 rule 6 and d34:** two points cut.
  - s2 e2 (40 → 34): "…jaise 2 km 50 m = 2050 m. Bache metre sau se kam hon, toh sau ki jagah 0 aata hai."
  - s3 e2 (43 → 31): "1 km chalne mein lagbhag 12 minute lagte hain, isliye km jagahon ki doori ke liye hai, jaise ghar se market. Oonchai ke liye socho: kuch kadam, ya minuton ki chaal."
- **d35 rule 1:**
  - The s2 worked step gets a resultBoard "4 km: 4000 m | 85 m: pehle se metre".
  - The s2 own step's why is now "4000 + 85 = 4085, aur sau ki jagah 0 rehta hai".
- **d35 rule 4:** s1 e1 gets the reask "100 m wali kitni daud milkar 1 km banti hain?"

**For main's PICTURE_NONE (the 3 d32 lines left; M10 fails for each):**
- s1 worked steps[0].ask (key "metre"): any drawing of the round and the km shows the unit. Another number's picture shows the same unit by analogy.
- s2 worked steps[0].ask (key "4 km"): any drawing marks which part is not yet in metres. Another number (3 km 20 m) gives it by analogy.
- s3 e2 (key "kam"): any drawing puts the tower and 1 km in one unit. Another height, e.g. 100 m against 1000 strides, gives "kam" by analogy. It is also an explain card, not a check or then-card.

**Grader probe (S5-5):** the changed cards were probed with classifyFast (s1 e1, s2 rem0.then, rem1.then, c3). Every key and accept form grades correct, and every named wrong answer grades as the misconception.

**Walk** (`…/fx3/`): matrix rc=0, check rc=0, every gated predicate 0; pending 18 → 17.

**Drives** (`…/d3/`, the reader's drive.json): one gated predicate fires on the named wrong answers, skillRemediation, the same rows as in the second pass. They are for the third reader to judge:
- e2cm2000 6/8/10
- c2cm3000 16/18/20
- e3six2 26/28/30
- e3pic 28/30

**Heard with the turn before:**
- steady 10, 42, 52, 62, 68
- stuck 8, 56
- offtopic 50, 78

## Fourth pass (third read 20f77691)
- **B5** (s1 e2):
  - The named reason for "2000 cm" now stops at what her answer shows: "2000 cm toh 20 m ho jaate, 2 m nahi."
  - The simpler is another way in: "School ki metre wali scale socho: us par 100 cm ke nishaan hote hain. Kapda aisi do scale jitna lamba hai."
  - Drive e2cm2000: row 6 reason, row 8 pointAlt, row 10 scale, row 11 "200 cm" right. "1 m = 100 cm" is now said once, in the point (row 4).
- **C:**
  - s2 c3 now asks "…Woh kitne km ki hai?", so the road is named once.
  - s1 c2's Hindi form says "parda".
  - s3 c1's Hindi form says "ped".
  - **Left:** "kuch secondon ka" into accept. The probe sends it to the model, but adding it trips Learning 019 A.1 ("names the answer the question does not state"). That would be a fifth error in --standard; I reverted it, so S5 or main decides.
- **Probes (classifyFast):**
  - s1 e2 and s1 c2: right forms grade correct, the named wrong answers misconception.
  - s2 c3: right forms grade correct.
  - s3 c1: the accepted forms grade correct; "kai minute" grades misconception.
- **Modes:** as before. plain and --d36: the 8 quick-question lines. --standard, --d33, --d34, --d35: 0. --d32: 3, the PICTURE_NONE lines. `--all` 0.
- **Walk** (`…/fx4/`): matrix rc=0, check rc=0, gated 0.

## Fifth pass (test 050 W3)
- **Cause:** the prompt of the s3 worked example's own step ended "cm, metre ya km?". `optionsIn` reads the last option, "km", as an option of its own, and a units-only option never matches the key in `sameAnswer`. So the test counted "km hoga", "km hai" and "km hogi" as dressed wrong answers.
- **Fix:** the options were reordered: "…unit chuno: km, metre ya cm?" (en matched). Key and accept are unchanged; no accept form was added (M16, M17).
- **Results:**
  - Scratch test: this script's rows are gone (the W3 rows left are c5-ch03-t01's).
  - Probe: "km hoga", "km hai" and "kilometre mein hoga" grade correct; "cm" and "metre" go to the model.
  - Modes: --d32 has 3 (PICTURE_NONE), every other mode 0.
  - Walk: check rc=0, gated predicates 0.

## Sixth pass (M17 sample b, 0f0add5d)
s3 c2 (key Yes): "sahi hai" and "haan, sahi hai" added to accept.
- **Probe:** both, and "haan sahi hai", grade correct. "nahi" grades misconception; "sahi nahi hai" and "galat hai" go to the model.
- **Knock-on:** the Hindi form's "Kya uski baat sahi hai?" now named an accepted form (Learning 019 A.1). It is now "Maidan par sirf 90 dikh raha hai, unit gayab hai; {friendF} ke hisaab se 90 metre. Kya yeh theek hai, haan ya nahi?" (en matched). "haan" and "haan theek hai" grade correct; "nahi" grades misconception.
- **Correction:** 8c503d40's "maan lein" form graded "haan, maan lein" incorrect, so I replaced it the same pass. Its report line said "correct"; that was wrong.
- **Checks:** G4 copy (rightBad assert on): 24 pass, no row of this script. Modes as before (--d32: 3 PICTURE_NONE). Walk check rc=0.
