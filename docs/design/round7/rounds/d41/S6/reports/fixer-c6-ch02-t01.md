# Fixer report: c6-maths-ch02-t01 (c6-ch02-t01), round d41 S6

Reader: `reader-c6-ch02-t01.md` (ed6cd761), 2 A, 11 B. Walk after the fixes:
`/tmp/claude-0/s/046805458998/scratchpad/S6/fixer-c6-ch02-t01/walk2/` (rows `<child> <row>` of its `director` array).

| # | fixed / left | old → new, and where it is heard now |
|---|---|---|
| A1 | fixed | "sira" removed from the whole script (0 left). Meaning endpoint → "endpoint" ("ek sira matlab kiran" → "ek endpoint matlab kiran"; "Do sire, toh rekhakhand" → "Do endpoints, toh rekhakhand"). The worked simpler's rule gets its limit: "Bindu toh bas ek jagah hai; baaki ka naam endpoints ki ginti se milta hai." c2: "ek sire par dot … doosre sire par arrow" → "ek taraf dot … doosri taraf arrow" (prompt, reask, hindi, why, caption, boards "ek taraf" / "doosri taraf"); c1 "dono sire par dots" → "dono taraf dots". Steady 34-38, stuck 54-58 |
| A2 | fixed | s1 rem0 sayAlt "Ek dhaaga socho jiske dono sire…" → "Socho ek seedhi lakeer jo dono taraf hamesha badhti rahe, kaagaz ke bahar bhi. Uska koi endpoint hi nahi, isliye naapne ke liye na shuruaat milti hai na ant." Stuck 40, offtopic 44 |
| B1 | fixed | s1 worked board "kiran: ek endpoint / rekhakhand: do endpoints" → "inko: P, laser, darwaze ka kinaara, patri / batao: ?, ?, ?, ?". Steady 22 |
| B2 | fixed | s3 e1 board names its corners A-D; point "…par A aur C jaise aamne-saamne ke bindu bhi jodi hain, unka rekhakhand beech se jaata hai"; close "AB, BC, CD, DA kinaare par, aur AC, BD beech se: kul 4 + 2 = 6" (steady 72, 76). Worked board hexagon → compare "A se: 5 taar / baaki stop se: ?"; own step's answer board "baaki stop se: 4 + 3 + 2 + 1", why "A se 5, baaki stop se 4 + 3 + 2 + 1: kul 15 taar" |
| B3 | fixed, not by `add` | `mark.add` is refused by the checker (markGroundErrors: "A compare add is refused"). c1 board "rassiyan 21 / jhande ?" → "har do jhande: 1 rassi / kul rassiyan: 21"; c2 "8 jhande: ? rassiyan" → "ek aur jhanda: har do ke beech rassi"; their answer boards dropped, so no "?" is under a close (steady 94, 96) |
| B4 | partly | "Kiran yaani ray" at s1 e3's point (steady 14). "bindu yaani point", "rekha yaani line", "rekhakhand yaani line segment" were written and refused by the checker in all modes: "one word per idea in chapter c6-maths-ch02 (line / rekha)… (point / bindu)" (main 2026-11-15, twins). Left for main: the chapter rule or a glossed-form exemption |
| B5 | fixed | "dono endpoints M aur N barabar hain" → "koi endpoint pehla nahi: M se padho ya N se, toh NM bhi wahi rekhakhand hai" (stuck 66, offtopic 60) |
| B6 | fixed | afterAside[0] → "Achha, ab apne paath par lautte hain."; asidePark[0]/[1] "yeh bindu aur naam wala kaam" → "yeh kaam" (steady 72, steering 28, offtopic 62) |
| B7 | fixed | cricket hook → "Cricket pitch dono wicket par rukti hai, isliye uski lambai tay hai: 22 gaz." First turn 57/60 (steady 2) |
| B8 | fixed | s1 rem1 sayAlt → "Tum ek jagah khade hokar seedhe aage dekhte ho: nazar tumhari aankh se shuru hoti hai…" (offtopic 22) |
| B9 | fixed | rem1 simpler → the drawing ("torch wali jagah dot…, roshni wali taraf arrow", offtopic 24); then.simpler → "…samundar ki taraf woh kahin thamti nahi." (steady 18, offtopic 20); rem0 simpler → the ruler from one endpoint to the other (stuck 42) |
| B10 | fixed | s2 rem0 say → "Ek gaadi A se chalkar B ke aage nikal jaati hai: kiran AB. Doosri B se chalkar A ke aage: kiran BA, ulti disha." (steady 58); sayAlt a bird flying past B; simpler "Do gaadiyan…" |
| B11 | fixed | s3 told step (c) folded into the own step: "Isi tarah C se 3, D se 2, E se 1 aur F se koi nayi taar nahi. A ki 5 aur B ki 4 ke saath kul kitni taarein hain?" (steady 84; after the hint, steady 90) |

C fixed: s1 c1 and c2 open "Socho," (imagined drawings); s2 c1 why "dono kiranein … disha mein jaati hain"; s3 hook "bijli ki ek seedhi taar" (the worked wires); s3 e2 caption "kinaaron se jude hue"; s2 bridge's easier first sentence says what s2 taught. Left: no template draws a segment, ray or line (walk order).

Keys re-solved: s3 e1 (6: AB BC CD DA + AC BD), own step (5 + 4 + 3 + 2 + 1 = 15), c1 (7), c2 (28), s1 c1/c2, rem then-cards: all agree; no key or accept list changed.

## Checks
- M6: both asked worked steps kept (s1 step (b), s3 step B); B11 folded only the told step (c) into the own step. M7: no read-aloud card here.
- The script and this report were committed as they stood at the usage stop (8aa78f89); the walk, checker and tests above were run on that exact file (regenerated, byte-identical).
- Checker: --standard 0; plain and --d36 only the 8 M1 quick-question rows; `--all` 0.
- Walk: matrix 0, check 1 with one gated row, steering 14 `noPictureThenBoard` (M2). Pending 15 (pointNoFit 8, thenHelpOtherBoard 6, workedNoFit 1).
- Tests: 57 pass, 1 fail from this script: `tests/r8-picture-turn.test.mjs` "main 21:08 (director20 c6 stuck 18, steering 14)", line 318 pins `inScriptTerms("Yeh rekha hai aur yeh rekhakhand", lines) === "Yeh line hai aur yeh line segment"`, i.e. that this script says line / line segment. It now says rekha / rekhakhand, and the rule (a picture line takes the script's own term) still holds. A pinned old word; test not edited.

## Rows a second reader should hear first
Steady 22 (worked board), 34-38 (c2 with "taraf"), 58 (s2 rem0), 72-76 (s3 e1 with corners), 84-90 (own step), 94-96 (s3 c1/c2 boards); stuck 40-42 (rem0 sayAlt, simpler); offtopic 20-24 (rem1 help).

## Pass 1b (S3): the English names back
- Every spoken `hi` (hooks, points, cards, reasons, help, captions, joints, wrap, greetSimpler, board titles and items)
  says point, line segment, line, ray, endpoint again; `terms` keeps the Hindi words. Every other fix of pass 1 stays (A1
  "sira" gone, A2, B1-B11).
- Glosses once, at the first point: s1 e1 "Line segment, yaani rekhakhand," (steady 2) and s1 e3 "Ray, yaani kiran," (steady
  14). "point, yaani bindu" and "line, yaani rekha" were written and refused in all three modes by the chapter rule
  ("one word per idea in chapter c6-maths-ch02 (point / bindu)", "(line / rekha)": the twin's Hindi word counts against
  the chapter's word even inside a gloss), so those two are not glossed. B4 is closed: the child's English answer and her
  confirmation now use one word.
- Keys back to English, the Hindi word in `accept`: s1 e1 point (bindu), e3 ray (kiran), worked step (b) ray, own step
  line (rekha), c2 ray, s2 e3 line segment (rekhakhand), own step ray OB, c3 line segment MN (rekhakhand); `wrongIfMis`
  likewise. s1 c1 stays "dots wali" (rule 10). Multi-word accept forms say the English name ("nahi, ab line hai"), so a
  key read from them is one name (the walk's stuck 44 had said "ab rekha hai" beside "line": twinsData, gone).
- Captions that would name "line" (refused, Learning 018 A.1, no view over a figure board) point without the name:
  s1 e1, e2, s2 e1. Two fits: worked step (b) prompt "(b) Laser pointer se nikli roshni rukti nahi: point, line segment,
  line ya ray?" (14 words), s3 e2 whyShort "AB aur BA dono gine: har line segment dugna aaya" (10).
- Checks: --standard 0; plain and --d36 only the 8 M1 rows (T36 57/60); `--all` 0. Walk: matrix 0, check 1, the one gated
  row steering 14 (M2); pending 15 (pointNoFit 8, thenHelpOtherBoard 6, workedNoFit 1). Tests of the fixer brief: 58 pass,
  0 fail (`r8-picture-turn` "main 21:08" passes again). Turns: steady mean 46.6, over 45: 34, over 60: 6, longest 69.
- Rows heard (steady, all four children): every teacher row, since every row changed its names; read in steady 2-104 with
  the turn before. Keys re-solved: unchanged answers, English forms.

## Second pass (reread f000c1ce: no A, 5 B)
| # | fixed | old → new (where heard; walk `fixer-c6-ch02-t01/p2/walk2`) |
|---|---|---|
| B1 | yes | s2 e1 whyAlt "Line segment ka koi shuru wala endpoint nahi hota; N se padho ya M se…" → a rope held at M by her and at N by a friend: "dost ki taraf se woh NM hai, rassi wahi." (stuck 68) |
| B2 | yes | s1 rem0 sayAlt "Socho ek seedhi lakeer jo dono taraf hamesha badhti rahe…" → a picture: "Railway station par khade hokar patri ko dono taraf dekho: patri dono taraf aage hi aage jaati dikhti hai, kahin khatam hoti nazar nahi aati. Aisi cheez ki poori lambai koi naap nahi sakta." (stuck 40, offtopic 44) |
| B3 | yes | `joints.afterPark[0]` "Ab yeh kaam poora karte hain." → "Chalo, ab wahin se aage badhte hain."; [2] "Abhi apne kaam par…" → "Abhi padhai par wapas chalte hain." (steady 72, offtopic 62) |
| B4 | yes (R6) | s3 own step: `targets` m-only-sides and `wrongIfMis` "6" removed (they routed "6" to the edges remediation, with no edge drawn or said); a named wrong answer instead: `wrongAnswers` [{ "6", why "6 toh bus stop ki ginti hai; taar har jodi ki hoti hai, isliye har stop ki nayi taarein jodo." }]; whyAlt no longer speaks of edges. Walked by hand with a drive (`p2/drive.json`, seek the s3 asked step, then "@key", "6", "pata nahi"): "6 sahi nahi hai. 6 toh bus stop ki ginti hai; … A se 5, B se 4, C se 3, D se 2 aur E se 1 nayi taar: kul kitni taarein hain?" then the simpler, then 15. The other s3 cards still route to the remediation over their own boards (e1's named quadrilateral, c1/c2) |
| B5 | yes | s1 c2 simpler "Dot wali taraf endpoint hai. Arrow wali taraf…" (the close's words) → "Laser wali roshni yaad karo: pointer par shuru hui aur aage kabhi khatam nahi hui. Yeh drawing bhi waisi hi hai." (stuck 56, then the close at 58) |

C fixed: C1 s3 e2 answer board "10 rekhakhand" → "10 line segment"; `s2.c3.wrongIfMis` "poori rekha" → "poori line"; worked `result`s English (point; ek endpoint, toh ray; do endpoints, toh line segment; ray OA). C2 s2 bridge simpler's second sentence → "Aage yahi line segment jodi-jodi karke ginenge." C3 rem1 simpler "torch wali jagah" → "shuru wali jagah" (offtopic 24); rem1 sayAlt "door tak jaati hai" → "aage badhti hi jaati hai" (offtopic 22).

Keys re-solved: none changed; the own step is still 15 (5 + 4 + 3 + 2 + 1).

Checks: --standard 0; plain and --d36 only the 8 M1 rows; `--all` 0. Walk: matrix 0, check 1, only steering 14 (M2). Pending 16: pointNoFit 8, thenHelpOtherBoard 6, workedNoFit 1, and ownStepWorkedHelp 1 (steady 88: the steady child now says "17" twice; the second help is the worked problem's simpler, said at the own step — R4's listed walk item, `ownStepWorkedHelp`). Tests of the fixer brief: 58 pass, 0 fail. Steady: mean 45.8, over 45: 31, over 60: 6, longest 69.

Rows a third reader should hear first: stuck 40 (railway), stuck 56-58 (c2 help then close), stuck 66-68 (s2 e1 reason then whyAlt), steady 72 and offtopic 62 (park then afterPark), steady 84-90 and the drive `own6` (own step and its wrong answers), offtopic 22-24.

## Third pass (M9): the seven checker modes
| mode (with --standard) | before | after |
|---|---|---|
| plain / --d36 | 8 / 8 (M1 quick rows) | 8 / 8 (M1 quick rows) |
| --standard | 0 | 0 |
| --d32 | 41 | 17, all rule 7 (no second view, no pictureBoard): the 17 cards of the PICTURE list below |
| --d33 | 0 | 0 |
| --d34 | 5 | 0 |
| --d35 | 11 | 0 |
`check.mjs --all` 0. Walk (`fixer-c6-ch02-t01/p3/walk2`): matrix 0, check 1: steering 14 `noPictureThenBoard` (M2) and stuck 52
`returnInsideWorked` (below). Tests of the fixer brief: 58 pass, 0 fail.

### Changed fields by card id (for the blind solve; no key changed)
- s1/e1 (ask): `hindi` → "Ek kamre ke andar neeche wale kisi bhi kone ko dekho; use point maanoge ya line segment?"; `whyShort` new "us jagah ki lambai nahi, toh point".
- s1/e2 (point and ask): `point` cut ("…chalti hai…; Kaagaz par bas uska hissa banta hai."), `mustSay` drops "naap nahi sakte"; `hindi` → "Line MN ko ek baar 5 cm tak kheencha aur ek baar 50 cm tak; kya 50 cm wali tasveer mein line MN badi ho gayi, haan ya nahi?"; `whyShort` new "dono ek hi line MN ke hisse"; `pictureBoard` compare@1 scale "copy par 5 cm | blackboard par 50 cm" + caption.
- s1/e3 (point): cut by one word ("chalti hai").
- s1/c1, s1/c2: `hindi` in other words (c1 asks without options; c2 offers line segment, line ya ray).
- s1/workedExample: `board` right column "?" ×4 → "point", "line segment", "line ya ray" (the choices, no "?"); `viewCaption` new.
- s2/e2: `hindi` → "Naam QP wali ray ka dot kis letter par lagega, P ya Q?"; `reask` new.
- s2/e3: `hindi` → "Jo ray K se chali thi, use L par hi khatam kar diya; ab uska naam ray rahega ya line segment?".
- s2/remediation[0].then: `reask` new. s2/remediation[1].then: `hindi` in other words (U, V, 2 cm, W kept).
- s2/c1, s2/c2: `hindi` in other words (c2: "…kaunsi bindi galat jagah lagi hai, G ya H?").
- s2/workedExample: `board` items "O se A" / "O se B" (O drawn); own step `answerBoard` likewise; own step `reask` new.
- s3/e1: `reask` new; `pictureBoard` lines@1 cross (ends A, C, B, D at O: only the two across segments) + caption.
- s3/e2: `point` cut ("A se 4 nayi jodiyan, B se 3, … phir C se 2 aur D se 1."); `pictureBoard` compare "A se: AB, AC, AD, AE | B se: BC, BD, BE" + caption.
- s3/remediation[0].then: `hindi` in other words; `pictureBoard` compare "P se: PQ, PR, PS, PT | P ke bagal mein: Q, T" + caption.
- s3/c1, s3/c2: `hindi` in other words; `pictureBoard` compare growth tables (jhande 2, 3, 4 | rassiyan 1, 3, 6; jhande 3, 4, 5 | rassiyan 3, 6, 10) + captions. None draws 7 or 28.
- s3/workedExample: step B `resultBoard` compare "A se: 5 taar | B se: 4 nayi taar"; step B `ask.pictureBoard` compare "B se: BA, BC, BD, BE, BF | pehle gini: BA = AB"; own step `board` and `answerBoard` equal-groups sizes [5, 4, 3, 2, 1] (Learning 024 rule 1), `viewCaption` new, `why` "5 + 4 + 3 + 2 + 1 = 15, har jodi ki ek taar", `hindi` "5 aur 4 mein 3, 2 aur 1 bhi milao: bus stopon ke beech sab taarein kitni hui?"; `answer` "Har stop ki nayi taarein milakar 15 taarein yaani 15 line segment banenge". Drive `own6` walked again: the 6 hears its named reason, then 15.

Every hindi form that offers options offers only the key, an accept form or the named wrong answer (P/Q, G/H, ray/line segment,
point/line segment, line segment/line/ray, haan/nahi).

### PICTURE list (M8: no PICTURE_NONE entry added; one line each on what an honest drawing would show)
- s1/e3 (sunlight): any drawing of the light from the sun is a ray: the key.
- s1/remediation[0].then (AB with arrows added): the drawing is a line with arrows: the key ("nahi").
- s1/remediation[1].then (lighthouse light): the drawing shows its one endpoint: the key (1).
- s1/c1 (dots vs arrows, 7 cm): no template draws dot or arrow ends; the drawing would set the stopping one beside the endless one, the key.
- s1/c2 (dot one side, arrow the other): the drawing is a ray: the key.
- s1/workedExample.steps[1].ask (laser): the drawing is a ray: the key.
- s1/workedExample.yourStep (track with arrows): the drawing is a line: the key.
- s1/e1 (room corner): an honest picture exists (a floor plan, shape@1 square with a corner marked) and was written; it breaks the walk at steering 16/18 (orderParts, partOnce, pictureDrawn, orderDisplaced), the M2 case already recorded, so it is left out and listed here.
- s2/e1 (other name of segment MN): a drawn segment with M and N labelled reads NM from the other end: the key.
- s2/e2 (ray QP starts where): the drawing puts the dot at Q: the key.
- s2/e3 (ray KL stopped at L): the drawing is a segment KL: the key.
- s2/remediation[0].then (torches E, D; ray ED): the drawing shows the light from E: the key.
- s2/remediation[1].then (W past V on ray UV): the drawing shows W on the ray: the key.
- s2/c1 (ray TS and TR): the drawing is one ray through S and R: the key.
- s2/c2 (ray GH, which dot is not an endpoint): the drawing shows the arrow past H: the key.
- s2/c3 (common part of rays MN and NM): the drawing shows the segment MN they share: the key.
- s2/workedExample.yourStep (ray from O towards B): the drawing of that ray labels it OB: the key.

### A gated row I judge the walk's (M2 evidence)
Stuck 52, `returnInsideWorked` ("a return inside a worked example (back to worked)"): "Sixer ki baat tumne ki thi: tab
tumhare saath kaun tha?". The stuck child's aside came inside s1's worked example (row 33, parked at row 34 with the script's
asidePark form); the walk returns it at the check-in after the own step's remediation key (row 50-52), before going back to
(d). No script field sets when a park is returned; the row appeared because this pass's text changes moved the reactive
child's path (row 26: two misses at s1/e3 instead of one). Nothing tried in the script would place the return without
writing around the walk.

Rows a reader should hear first: steady and offtopic s3 e1-e2 (shorter points), s3 worked (result board, own step heaps,
answer); stuck 26-54 (the new path, the return at 52); the picture turns on s3 cards; every hindi form above where asked.

## Fourth pass (m9read 8907860a: A1, A2, B1-B4; blind flags s1/e2, s3/e2)
| # | fixed | changed fields by card id (old → new) and where heard (walk `fixer-c6-ch02-t01/p4/walk`, drives `p4/drv`) |
|---|---|---|
| A1 | yes | s1/workedExample `board` right column "point / line segment / line ya ray" (three rows beside P, laser, door) → one item, title "batao": "point/line segment/line/ray", so no row sets a name beside a thing; `viewCaption` says the names are one list to choose from (drive step0pic) |
| A2 | yes | s1/e2 `prompt` "…Kya blackboard wali line MN zyada lambi hai, haan ya nahi?" → "Copy par line MN ka 5 cm hissa bana, blackboard par 50 cm ka. Kya isse line MN khud lambi ho gayi, haan ya nahi?"; `reask` likewise ("…kya line MN khud lambi ho gayi…"); `hindi` → "Socho, kisi ne line MN ko pehle chhota aur phir bahut bada kheencha, 5 cm aur 50 cm; kya MN naam wali line isse lambi ho jaati hai, haan ya nahi?"; `pictureBoard`/`pictureCaption` removed (the two bars to scale pointed to "haan"; no template draws one endless line): s1/e2 joins the PICTURE list. Drives e2haan ("haan" routes to the longer-line remediation, then back), e2hp |
| B1 | yes | s3/e2 `point` "…phir C se 2 aur D se 1." → "Ab 5 point A se E tak hain. A se 4 nayi jodiyan, B se sirf 3, kyunki BA toh AB hi hai; C aur D se bhi sirf nayi." (the child finds C's and D's; drive card13 last row) |
| B2 | yes | s3/e1 `pictureBoard` lines@1 cross: `point: "O"` removed; caption without it (drive card13) |
| B3 | yes | s2/c1 `hindi` → "Kaagaz par T se nikli ek ray chalte-chalte S aur R ko chhooti hai; kya iske do naam TS aur TR ek hi ray ke hain, haan ya nahi?" (one question; drives card10, c1ts: "haan" correct) |
| B4 | yes | s3/c1 `pictureCaption` → "Yeh is sawaal ke jhande nahi, ek chhoti misaal hai: do, teen aur chaar jhandon ki rassiyan."; s3/c2 → "Yeh bhi alag misaal hai: teen se paanch jhande, aur har baar ek jhanda badhne par rassiyan kitni badhin." (drives card16, card17) |
| C1 | yes | s3/remediation[0].then `pictureBoard` → one row: "P se: PQ, PR, PS, PT | P ke bagal mein: Q, T" (drive s3rem0) |
| C2 | yes | s1/e2 `whyShort` → "dono ek hi line MN ke hisse hain" (s1/e3 point loses one word for the turn: "…isliye doosri taraf arrow hai, dono taraf nahi.") |
| C3 | yes | s1/c2 `hindi` → "Bindi ek taraf, teer ulti taraf: is tasveer ko kya kahoge, line segment, line ya ray?" (drive card5) |

Keys unchanged; re-solved: s1/e2 "nahi" (the line itself is not longer), s3/e2 10, s1/c2 ray, s2/c1 haan, s3 rem then 2.

Checks: plain and --d36 the 8 M1 rows; --standard, --d33, --d34, --d35 0; --d32 18, all rule 7 (the PICTURE list); `--all` 0;
tests of the fixer brief 58 pass, 0 fail. Walk: matrix 0, check 1, three gated rows, each the walk's (M2):
- steering 14 `noPictureThenBoard` (known).
- stuck 52 `returnInsideWorked` (the m9 reader agrees: `boundary`/`thenDone` in state.js; no script field enters it).
- steering 16 `jointRotation` ("noPicture form 1 again before the others"): new because e2's dishonest picture is gone, so the
  second picture request there meets the no-picture line again; help.js calls `noPictureLine(script, { first: true })` at
  both call sites, so the first form is said each time whatever the script holds. Cure tried: none possible in the script
  (e2's only picture pointed to the wrong answer, A2; no template draws an endless line).

PICTURE list now (18): s1/e1 (M2 reason), s1/e2 (new: an honest picture is one endless line with arrows; no template
draws it), s1/e3, s1/remediation[0].then, s1/remediation[1].then, s1/c1, s1/c2, s1/workedExample.steps[1].ask,
s1/workedExample.yourStep, s2/e1, s2/e2, s2/e3, s2/remediation[0].then, s2/remediation[1].then, s2/c1, s2/c2, s2/c3,
s2/workedExample.yourStep.

Rows to hear first: drives step0pic, e2haan, e2hp, card5, card10, card13, card16, card17, s3rem0; steering 14-18.

## Fifth pass (r5 415d935a: B1, B2; blind flag s1/remediation[0].then; C)
| # | fixed | changed fields by card id (old → new); drive (`fixer-c6-ch02-t01/p5/drv`) |
|---|---|---|
| B1 | yes | s2/c1 `hindi` "…kya iske do naam TS aur TR ek hi ray ke hain…" → "Kaagaz par T se nikli ek ray chalte-chalte S aur R ko chhooti hai; T se S ki taraf jaane wali aur T se R ki taraf jaane wali, kya yeh ek hi ray hai, haan ya nahi?" (TS and TR no longer called its names). Drive s2c1hi: "nahi" → the s2 ray-two-ends remediation, then back |
| B2 | yes (R6) | s1/c2 new `wrongAnswers` [{ "line" (accept "a line", "line hai"), why "Yahan arrow sirf ek taraf hai; doosri taraf dot hai, aur dot par woh ruk jaati hai." }] (names no option: Learning 023 rule 2). Drives c2line (after the Hindi form) and c2line2 (from the prompt, twice): "line" is graded a miss and hears its reason, then the help, then "ray" |
| blind | yes | s1/remediation[0].then `prompt` "…Ab A aur B ke aage dono taraf arrows lagaye. Kya uski lambai ab bhi 6 cm hai…" → "Line segment AB 6 cm ka hai. A aur B ke aage arrows lage. Kya ab bhi AB ki poori lambai 6 cm hai, haan ya nahi?"; `reask` and `hindi` ask the whole length ("poori lambai", "poora 6 cm"). Key "nahi" unchanged. Drive rem0then |
| C | yes | s1/c2 `hindi` "tasveer" → "drawing"; s1/e2 `hindi` drops "Socho," (drive e2hi); s3/c2 `pictureCaption` "Yeh bhi alag misaal" → "Yeh ek aur alag misaal" |

Keys unchanged; re-solved s2/c1 (haan), s1/c2 (ray), s1 rem0 then (nahi: with arrows past A and B the whole of AB has no length).

Checks: plain and --d36 the 8 M1 rows; --standard, --d33, --d34, --d35 0; --d32 18 (the PICTURE list, unchanged); `--all` 0.
Walk: matrix 0, check 1, the three M2 rows (steering 14, steering 16, stuck 52) and nothing else. Tests: 57 pass, 1 fail, not
from this script: `tests/r8-learning-d32-lists.test.mjs` "d32 lists: D32_READY and D32_PICTURES_READY hold the same nine
topics, each once" fails since 5b343d0f added c6-maths-ch07-t05 to those lists (the test pins nine topics).

## Sixth pass (r6 1af32072: B1, B2; blind re-solve 3; C)
| # | fixed | changed fields by card id (old → new); drive (`fixer-c6-ch02-t01/p6/drv`) |
|---|---|---|
| B1 | yes | s1/c2 `wrongAnswers[0].why` "Yahan arrow sirf ek taraf hai; doosri taraf dot hai…" → "Tumhare jawab ke liye dono taraf arrows chahiye the; is drawing mein arrow sirf ek hai." (from her answer, what a line needs; names no option). Drive c2line |
| B2 | yes (key "nahi" stays) | s1/remediation[0].then asks about the whole arrowed drawing: `prompt` → "AB 6 cm ka line segment hai. A aur B ke aage arrows lage. Kya ab poori drawing ko ruler se naap sakte ho, haan ya nahi?"; `reask` → "Arrows lagne ke baad kya poori drawing ko ruler se shuru se ant tak naap sakte ho, haan ya nahi?"; `hindi` → "6 cm ke AB ke aage dono taraf teer bana diye; kya ab us poori cheez ko scale rakh kar naapna mumkin hai, haan ya nahi?"; `why` → "pehle AB dots par rukta tha; ab dono taraf arrows hain, woh line hai, toh poori drawing nahi naapi ja sakti"; `whyAlt` → "Ruler ko ek endpoint se doosre endpoint tak rakhte hain; arrows lagte hi A aur B endpoint nahi rahe."; `accept` adds "naap nahi sakte", "nahi, naap nahi sakte". Drive rem0then ("haan" ×3 through both hints and the Hindi form, then "nahi") |
| blind 3 | yes | s3/remediation[0].then `prompt` → "P, Q, R, S, T ek ghere mein ek ke baad ek hain. P ko baaki sab se jodo: kitne line segment beech se jaate hain?"; `reask` → "Ghere mein ek ke baad ek P, Q, R, S, T: P se baaki sab tak ke line segment mein se kitne beech se jaate hain?" Drive s3rem |
| C | yes | s2/c1 `hindi` "…kya yeh ek hi ray hai…" → "…kya yeh dono ek hi ray hain…" (drive s2c1hi); the rem0 reask after its hint no longer says "dono taraf arrows" (B2's new reask) |

Keys unchanged; re-solved: s1 rem0 then (nahi: past A and B the drawing has no end), s3 rem then (2: PR, PS), s1/c2 (ray), s2/c1 (haan).

Checks: plain and --d36 the 8 M1 rows; --standard, --d33, --d34, --d35 0; --d32 18 (the PICTURE list); `--all` 0. Walk:
matrix 0, check 1, only the three M2 rows (steering 14, steering 16, stuck 52). Tests: 57 pass, 1 fail, not this script's:
`r8-learning-d32-lists` "hold the same nine topics" (since 5b343d0f).

## Seventh pass (r7 8c403dc5: B1, B2, C; orchestrator: change what the s1 rem0 follow-up asks)
| # | fixed | changed fields by card id (old → new); drive (`fixer-c6-ch02-t01/p7/drv`) |
|---|---|---|
| B1 | yes (new question, new key) | s1/remediation[0].then now asks what the arrowed AB is. `prompt` → "AB 6 cm ka line segment tha. A aur B ke aage dono taraf arrows lag gaye. Ab yeh line segment hai ya line?"; `reask` → "Dono taraf arrows lagne ke baad 6 cm wala AB line segment hai ya line?"; `hindi` → "6 cm wale AB ke aage teer bana diye, ek A ke paar aur ek B ke paar; ab use line segment kahoge ya line?"; `key` "nahi" → "line"; `accept` → a line, line hai, ab line hai, ab woh line hai, now it is a line, rekha; `wrongIfMis` "haan" → "line segment" (its reason is the `whyAlt`, as Learning 023 rule 2 requires; a separate `wrongAnswers` entry for it is refused); `why` → "pehle AB dots par rukta tha; ab dono taraf arrows hain, toh woh line hai, kyunki uska koi endpoint nahi" (ends on the reason); `simpler` → "…Ab dono taraf arrows hain; socho, jo kahin na ruke use kya kehte hain." The remediation's `say` no longer names the key word ("Arrows ka matlab hai ki woh kaagaz ke aage bhi chalti hai. …"). Drives thenline ("line" right), thenseg ("line segment" a miss, the help, then "line"), thenpn ("pata nahi" ×2), thenhi (Hindi form, "line segment" ×2, then "line") |
| B2 | yes | s1/remediation[0].then `whyAlt` (the ruler again) → "Arrows ka matlab hai ki woh A aur B par ab nahi rukta; jo kahin na ruke, uske do endpoints hote hi nahi." (hears "line segment": what stops nowhere has no two endpoints) |
| C | yes, in the checker's terms | s1/c2 `wrongAnswers[0].why` → "Dono taraf arrows hote toh woh kahin na rukti; yahan arrow ek hi taraf hai, doosri taraf dot." The offered "Line hoti toh…" names "line" and not "ray" and is refused (Learning 023 rule 2: a named wrong answer's reason names no single option). Drive c2line |

Re-solved: s1 rem0 then: arrows past A and B on both sides → no endpoint → a line (key "line"); "line segment" is the
misconception's answer. The board ("pehle: dots A, B, 6 cm | ab: dono taraf arrows") is unchanged and true of the card.

Checks: plain and --d36 the 8 M1 rows; --standard, --d33, --d34, --d35 0; --d32 18 (the PICTURE list); `--all` 0. Walk:
matrix 0, check 1, only the three M2 rows. Tests: 57 pass, 1 fail, not this script's (`r8-learning-d32-lists`, since 5b343d0f).
For the blind solve: the changed card is s1/remediation[0].then (new question and key).

## Eighth pass (r8 7cede363: B1, C; the director20 test)
| # | fixed | changed fields by card id (old → new); drive (`fixer-c6-ch02-t01/p8/drv`) |
|---|---|---|
| B1 (R3) | yes | s1/remediation[0] `sayAlt` (the second help at the new follow-up card) ended "…Aisi cheez ki poori lambai koi naap nahi sakta." → ends on what the card asks, without the key word: "Railway station par khade hokar patri ko dono taraf dekho: patri dono taraf aage hi aage jaati dikhti hai, kahin khatam hoti nazar nahi aati. Ab socho, dono taraf arrows wale AB ko kya naam doge." Drives thenseg2 ("line segment" ×3: the easier wording, the railway form ending on the name, the ruler with the card; then "line") and thennaap ("naap nahi sakte" is read as no answer and gets the next help with the card whole; then "line") |
| C | yes | s1/remediation[0].then `whyAlt` "…uske do endpoints hote hi nahi." → "…jo kahin na ruke, uska ek bhi endpoint nahi." |

The gloss "line yaani rekha": written in s1/e2's point exactly as the base had it ("…par line yaani rekha ka koi endpoint
nahi…", no comma) and run in all seven modes; every mode refuses it with
`S one word per idea in chapter c6-maths-ch02 (line / rekha): this script says rekha where the chapter's lessons say line (main 2026-11-15)`.
Left out. So `tests/r8-learning-director20.test.mjs` "W1: a term is glossed once per script" (which takes this script as
its fixture and adds a second "line yaani rekha" to s2 e1, expecting "glossed again") still fails: it pins the base's
first gloss (M14's case).

Checks: plain and --d36 the 8 M1 rows; --standard, --d33, --d34, --d35 0; --d32 18 (the PICTURE list); `--all` 0. Walk:
matrix 0, check 1, only the three M2 rows. Tests (the four and director20): 69 pass, 2 fail, neither curable here:
`r8-learning-d32-lists` "nine topics" (since 5b343d0f) and `r8-learning-director20` "W1" (above).

## Ninth pass (M17: accept forms only)
Forms added (each the yes/no side the card's own question invites; checked with classifyFast through the sampler's
`probe.mjs`, before → after, and its wrong-side neighbours after):
- s2/c1 (key haan, "Kya ray TS aur ray TR ek hi ray hai, haan ya nahi?"): + "ek hi ray hai", "ek hi ray", "haan, ek hi"
  (each incorrect → correct). Neighbours after: "nahi", "nahi hai" misconception; "alag ray hai" incorrect; "ek hi ray nahi
  hai", "ek hi nahi", "nahi, ek hi nahi" model (none correct).
- s2/remediation[1].then (key haan, "Kya W ray UV par hai, haan ya nahi?"): + "hai", "par hai" (incorrect → correct), "W ray
  par hai" (model → correct). Neighbours after: "nahi", "nahi hai", "par nahi hai" misconception; "W ray par nahi hai" model.
- s1/e2 ask (key nahi, "Kya isse line MN khud lambi ho gayi, haan ya nahi?"): + "lambi nahi hui", "nahi hui" (model →
  correct). Neighbours after: "hui", "haan hui", "lambi hui", "haan, lambi hui", "lambi ho gayi" incorrect.
No other change.

Checks: plain 0, --standard 0, --d36 0, --d33 0, --d34 0, --d35 0; --d32 18, all the PICTURE rows; `--all` 0; G4
(`tools/g4.sh c6-maths-ch02-t01`): ok, right forms 3924 (correct 3919, model 0), wrong forms 6887. Tests: 57 pass, 1 fail,
not this script's (`r8-learning-d32-lists` "nine topics", since 5b343d0f). No walk (accept lists only).

## Tenth pass (M17b b7071a19: reversed-letter forms)
- s2/e1 ask (key NM; the prompt gives MN): accept "N M" removed. Probe after: "NM", "segment NM" correct; "N M", "MN", "M N", "line segment MN", "N-M" model (none correct).
- s2/workedExample.yourStep (key ray OB): accept "O B" removed. Probe after: "ray OB", "OB" correct; "ray BO" misconception; "O B", "BO", "B O", "ray B O", "O se B" model.
- Every other card where letter order matters, probed unchanged: s2/e2 (key Q): "Q", "Q se" correct; "P", "P se", "P par" misconception. s2/c2 (key H): "G", "G par", "G wala" misconception. s2 rem[0].then (key E wali): "D", "D wali", "D par" incorrect; "E" correct. s2/c3 (key line segment MN; MN and NM name the same segment, both right): "MN", "NM" correct, "M N" model. s3 rem[0].then (key 2): "PQ aur PT" incorrect; "SP aur RP" reads incorrect though it names the same two segments (a right child refused, not a wrong one passed: listed, not added).
- s2/remediation[1].then (key haan): + "haan, hissa hai" (correct). "hissa hai" was added and refused by the checker in every mode: `S c6-maths-ch02-t01-s2/remediation[1].then.hindi: names the answer "hissa hai" that the question does not state (Learning 019 A.1)` (the Hindi form says "…us ray ka hissa hai, haan ya nahi?", the prompt "…ray UV par hai…"). Left out, so "hissa hai" alone still reads incorrect: a miss for main. The cure would be the Hindi form (e.g. "…kya W bhi us ray par hai, haan ya nahi?", whose echo "par hai" is accepted and in the prompt), which this pass was told not to change. "hissa nahi hai", "nahi, hissa nahi hai" stay model (not correct).
Keys unchanged; re-solved s2/e1 (NM) and s2 own step (ray OB).

Checks: plain, --standard, --d36, --d33, --d34, --d35 0; --d32 18 (the PICTURE rows); `--all` 0; G4 ok; tests 57 pass,
1 fail, not this script's (`r8-learning-d32-lists` "nine topics"). No walk (accept lists only).
