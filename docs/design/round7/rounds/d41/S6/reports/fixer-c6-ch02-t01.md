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
