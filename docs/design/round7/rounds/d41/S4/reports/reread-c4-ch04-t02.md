# Second read: c4-ch04-t02 (staged), round d41 S4

Diff 51eead0ca..22590a25e. Walk `/tmp/claude-0/s/270297527662/scratchpad/d41/rr-c4-ch04-t02/m/`: matrix 0, check 0,
gated 0 (pending as the fixer's). Seven checker modes: 0 errors. Drives: `…/rr-c4-ch04-t02/drv/out/`, `…/drv/out2/`. New
keys re-solved (100, 2, 4800; 8053, 8305, 8350; "0 ke paas"): all hold.

## A
**A1. s1 c3: a right answer is marked wrong by code.** c3a 17-18: "4310 bada hai" → "Nahi, yeh jawab nahi hai." The
accept list has only "nahi, 4310 bada hai". It must take the forms a child uses to say Zoya is wrong.

## B
**B1. s3 worked: 4600 spoken for nothing.** Steady 76: "…4300 teesra nishaan hai, 4600 chhatha, aur 4800 aathvaan."
ys3t 48: "…jabki 4300 se, jo 4600 se bhi peeche hai, poori 7" is no reason. On a scratch copy, 4600 kept only in
`result` (W4 needs it there) and dropped from `told` and `yourStep.why` passes all seven modes.

**B2. s3 own step's picture shows nothing new.** ys3p 44: "Yahan 4000 se 5000 tak har 100 par nishaan hai, aur 4800 par
alag nishaan." The new own-step `board` is that line with 4300 marked too (LESSONS; S4-R7).

**B3. s2 remediation "5170 pehle aata hai" with no order.** rm2 34, after c2 ("sabse bade se sabse chhote"). c2 and e3
(big to small) route here, so this is false on her path. The `simpler` does the same.

**B4. Hindi forms invite words the list does not take.** These get a false "Achha, ab pehle wale sawaal ko phir se
dekhte hain." or worse:
- s1 own step: "Sohan aage raha" (y1h 13-14). The form itself is unnatural: "6482 aur 6428 ke khel".
- s1 follow-up: "Rohit aage chal raha hai" is read as an aside (r0h 17-18).
- Teach-back: "doosri taraf ka" is not taken, so the teach-back is told (tbh2 51-54). "dher" renames the count of books.
- Unchanged option-card forms: Gopi "Badi rakam kis gullak mein hai?" drops "Sana ya Gopi", and "Gopi ki gullak mein"
  is not taken (r1h 19-20). s3 e2: "1400 kam door hai" is not taken (x2h 41-42).

**B5. Yes/no right-side forms not taken.** s1 c3: "nahi, theek nahi hai", "theek nahi hai", "nahi, sahi nahi hai" (c3b,
c3c, c3e); after the Hindi form, "nahi, yeh baat theek nahi" gets the false return (c3h 19-20). s3 c2: "nahi, theek nahi
hai", "nahi, galat hai", "galat jagah hai" (k2a, k2d, k2b); after the Hindi form, "nahi, sahi nahi kiya" and "galat kiya"
get the false return (k2h, k2h2 49-50).

## C
C1. The s3 remediation's middle 2000 is c1's option "2000 ke paas" and the end of c2's line. C2. "Baayen" in three new
captions. C3. s3 follow-up: "shuru ke paas" twice in accept, "madhya" beside "beech". C4. s2 c2 `why` no longer says why
2980 is last. C5. s1 own-step `simpler` (the whole tens of 6482) is harder than the step; s1 e1 Hindi "dibba",
"motiyaan".

Heard and true: the s3 worked line and its spans (steady 74-82); step 1's 0-50 picture (st3p 42); the s3 remediation's
0-4000 board (k1w 46); s2 e2 and c2 boards (steady 52, 64); the s2 remediation and its money handle (offtopic 66-70); the
1800 path (x2w 40, x2t 40-46); `whyAltAsHelp` with verdict, true reason and card again (c1w 16, c2w 18, k1w 48, tbw 50).
Every named wrong pick and "haan, sahi hai" hears a verdict and a reason. No wrong form holds a right reply's words.

## First reader's rows
| Row | Verdict | Row |
|---|---|---|
| A1 | cured (new B1) | steady 74-82 |
| A2 | cured | k1w 46 |
| B1, B2, B3 | cured | steady 52; st3p 42; steady 64 |
| B4 | cured; new rename in B4 ("dher") | tbh2 |
| B5 | cured | x2w 40 |
| B6 | cured; new B3 | offtopic 66-70 |
| B7 | cured (s3's help is said over the table: the walk's ownStepWorkedHelp) | steady 80 |
| B8 | named forms cured; new ones in B4 | y1h, r0h |
| C2-C5, C7 | cured; C1, C6 left, agreed | — |

## For the walk order
pointNoFit, thenHelpOtherBoard, ownStepWorkedHelp, returnColdAfterVerdict (the fixer's rows). An unheard reply after a
help turn gets "pehle wale sawaal" even when the question is the same one.

Ready for a judged run: no (A1; B1-B5)
