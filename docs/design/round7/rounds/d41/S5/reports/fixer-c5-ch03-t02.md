# Fixer: c5-maths-ch03-t02 (c5-ch03-t02), d41 S5, after reader de0a4f6c

Walk: `scratchpad/d41/a-c5-ch03-t02/fw2/`. Every A and B is fixed; none is left.

| Finding | Fixed (row where heard) |
|---|---|
| A clock (s2 worked) | Speaks of the space between the hands: "9 baje suiyon ke beech paper corner jitna kona hai"; "8 baje khulaav paper corner se zyada, seedhi line se kam". No "12 se 9", no "9 se aage", no 12 over the board (steady 46–52, offtopic 60–64). |
| A s2 rem[1].then | "Obtuse kaunsa" → "Acute kaunsa, P ya Q?" (key P). Its why no longer says "acute" (e1's key comes back next). Hand walk: e1 "right angle" → rem[1] → P → back to e1 (steering 42, offtopic 74). |
| A grader (S5-5) | New accept forms: s1 e1 "4 quarter turn"; s1 e3 "right angle hain", "haan, abhi bhi"; s2 e3 and c1 "aadha chakkar"; s3 c1 "dono ek jaise", "same type". s1 rem[0].then has wrongAnswers "A aur B" (+4 forms). Probe: no right graded wrong and no wrong graded right. "haan obtuse hai" at s2 e3 grades incorrect, not misconception. |
| A --d32 r10 | s3 e1.reask names no key. The simplers of s2 rem0.then, s2 and s3 yourStep and the teachback name no option, or all of them. |
| A --d32 r7 | pictureBoards with tester: s1 steps[0].ask, s1 yourStep, s2 e3. |
| A --d35 | s1 answer has no "₹10"/"2" digits in hi ("do kone"); s2 step0 right/told have no "12". |
| B "bahar" on acute | s2 e1, s3 e1, s3 e2 answerViewCaption → "…doosri bhuja paper corner ke andar hai". |
| B "do kone" | s2 c1 and rem0.then: "paper corner … sirf aadha dhakta hai". |
| B "dekho" | s3 c2.simpler, s3 rem1.then.simpler and s1 e1.simpler → "yaad karo" / "socho". |
| B dead captions | Kept: `--standard` requires them (director23 C). The three cards now get pictureBoards, so a picture request draws something. |
| B s1 e2.why | "samosa ki doosri bhuja paper ke andar ruki, toh nok kam khuli hai" (steady 14). |
| B s3 "size", "ghumaav" | c1 → "khulaav ek hi hai"; e3.why → "khulaav". |
| B help repeated | s1 e3.pointAlt is a photo frame (stuck 18). s3 rem[2] is a carrom board. s2 rem0 and rem1 simplers are new ways in. s1 rem0.simpler is book vs scissors (stuck 46). |
| B s1 e3 told reason | "kone ab bhi right angle hain, kyunki…" (stuck 26). |
| B dead own step | "Toh teeno mein se kitne kone right angle hain?" (steady 20). |
| B four lengths | s3 e2 point cut to "Bhuja ki lambai badhane se…"; mustSay 4/12 cm dropped. |
| B --d32 r1 | 18 hindi forms rewritten in other words. |
| B --d32 r4 | `told` on steps[1] ×3. |
| B --d32 r6 / --d34 | Reasons shortened and points cut (s1 e2/e3, s2 e2/e3, s3 e2). |

**C items:**
- Fixed:
  - "deewar ka kona" is now one name (the s1 answer).
  - "trace kiya" → "wahi khulaav banaya".
  - The strip caption no longer says "poora chakkar".
- Left: "seedha" in three senses.

## Keys
- One key changed: s2 rem1.then is now P.
- All other keys stand, re-solved. For S5's solver: the changed prompts (s2 rem1.then, s2 step0, s1 yourStep, s3 c1) and the 18 hindi forms.

## Checks (S lines, before → after)
| mode | before | after |
|---|---|---|
| plain | 9 | 9 |
| --standard | 0 | 0 |
| --d36 | 9 | 9 |
| --d32 | 39 | 4 |
| --d33 | 0 | 0 |
| --d34 | 5 | 0 |
| --d35 | 3 | 0 |

- Plain and `--d36` are the quick lines (S5-4).
- The 4 left in `--d32` are the agreed PICTURE_NONE cards.
- `--all` exits 0.

## Walk gate and tests
- Walk gate: matrix rc=0. Gated rows, both the walk's (M4):
  - steering 16 (listed);
  - stuck 52 returnInsideWorked: the parked aside comes back between the follow-up's told key and the return to the own step. This is the same row as author walk w1 (stuck 50), and no field reaches it.
- The four tests: 57 of 58 pass. The failure, "d32 lists hold the same nine topics", comes from S5's commit 28d89c8a (c5-ch03-t01 joined the D32 lists), not from this script.

## Commits
fd6ebee3, plus this report.

## Hear first
- steady 46–52 (clock)
- steering 42 (acute follow-up)
- stuck 16–26 (s1 e3)
- steady 14–22 (s1 worked)
- steady 70 (s3 e2)
