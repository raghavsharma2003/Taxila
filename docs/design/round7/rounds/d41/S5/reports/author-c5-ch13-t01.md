# Author: c5-maths-ch13-t01 (c5-ch13-t01), d41 S5

I upgraded the script in place. The cards, steps and keys still match the kit's three skills and three misconceptions. No card's key
changed, except where I added asked steps (see Blind solve). Every changed field is in `../changes/c5-ch13-t01.md`.

## Checker (structure + boards errors)
| mode | before | after |
|---|---|---|
| plain | 4 | 7 |
| --standard | 62 | 0 |
| --d36 | 5 | 7 |
| --standard --d32 | 190 | 0 |
| --standard --d33 | 182 | 0 |
| --standard --d34 | 186 | 0 |
| --standard --d35 | 213 | 0 |

- **The 7 left in plain and --d36** are all "every explain beat has a quick question". Under S5-4 / M1 these count as passing, and
  I added no quicks.
- **`--all` exits 0.**
- **Before:**
  - rule 7 (R10) at s2 c2 and c3;
  - `{friend} kehta`;
  - "8s";
  - a 96-word first turn.
- **Once a teachback switches on v2.4:** the whole v2.4 set, 6 hooks over 20 words, 3 worked openings of 77 to 115 words, 4
  remediations over 49 words, 19 cards with no picture, and 26 missing reasks.

## Walk gate (`…/a-c5-ch13-t01/w4/`)
- matrix rc=0, check rc=1.
- **Gated rows went from 29 to 5.** missRemediationJoint, firstTeachLong, questionThreeRunning, plainNoUnhelped, helpLadder,
  replyPointCardNext and readerAgrees are gone.
- **Pending rows went from 29 to 14.**

### Gated rows that are the walk's (M4)
- **steady 10, keyWithWordingUnsaid ("a told answer while skills[0].explain[1].simpler was never said").**
  - What happens: the child says "pata nahi" at e2's card. The walk's help is e2's `pointAlt` (C1's second wording). After one miss
    (41), the walk tells the key.
  - The explain beat's `simpler` is reached only by a clarify request, never by a miss.
  - No field cures this at no cost. `pointAlt` is required, and an `ask.simpler` would be one more unsaid wording.
  - This row was red in the before-walk too.
- **steering 16/18: orderParts, partOnce, pictureDrawn and orderDisplaced. All four have one cause.**
  - What happens: the child asks for a second picture after e1's told key and its picture (the 4×4 groups). The walk says
    `noPicture` and `afterKeyGoOn`, and then poses e2's card without e2's point.
  - That ordering comes from the request reply. No field of e1 or e2 changes it.

## Grader probes (S5-5; `probe.mjs`)
I probed every card, step and the teachback with the key, the accept forms, wrongIfMis and the method's answers.
- **Fixed:** three right answers graded as incorrect. I added accept forms for them: s1 e3 "haan girega", s1 c2 "haan aate hain",
  s3 c3 "10 minute baad".
- **No named wrong answer equals a right answer by value.**
- **Left for the walk order:** s1 c2 grades "303" (the method's answer to a yes/no card) as incorrect.

## Boards (R5)
- Every card without a second view has a `pictureBoard`. Each one draws another number by the same method, or a part short of the
  key (M10). Because of this, the topic needs no PICTURE_NONE entry and may join D32_PICTURES_READY.
- s1 rem0's board is now `number-line-scale@1` 0–12.
- s2 rem1's board now shows 4 and 14 (2 | 28).
- s2 c2 and c3 have new posing boards (R10).
- The worked examples have result boards (scales and compares), and each own step has a scale board.
- No test pins these, as far as I know.

## Blind solve
S5 runs it (S5-2). It is new or changed for:
- the teachback (36);
- the asked steps: s1 ₹48, s2 18, s3 20;
- s1 rem1's then-card (60 → 66);
- s2 c2 and c3 (new boards);
- s2 we's own step, now "carry both lists on" (24);
- s3 we's own step, now "add 20 days to 1 June" (21 June);
- all the cards from before.

## Measures (teacher turns / mean words / over 45 / over 60 / longest)
| child | before | after |
|---|---|---|
| steady | 54 / 42.1 / 27 / 7 / 77 | 40 / 43.3 / 19 / 4 / 71 |
| stuck | 36 / 35.2 / 9 / 4 / 81 | 40 / 36.9 / 12 / 3 / 64 |
| offtopic | 41 / 41.6 / 19 / 5 / 77 | 41 / 40.0 / 17 / 4 / 71 |
| steering | 26 / 37.8 / 9 / 4 / 82 | 29 / 37.5 / 10 / 3 / 64 |

## Questions
1. s3's own step now says its 20 days (R10). Its `wrongIfMis` "11 July" (product-only) can no longer be reached there. That
   misconception now shows at the asked step 1 (40), where `wrongIfMis` is not read. Should the own step drop its targets?
2. For the walk order (R1): a reply that hears "mushkil" by name.

## Rows to hear first (w4)
- steady 2: the first turn, 51 words.
- steady 16–22: s1's asked step, then the own step over the 0–56 scale.
- steady 38–44: s2's bridge, then e1 and e2.
- steering 12–18.
- The teachback and wrap at the end of steady and stuck.
