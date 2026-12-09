# Author: c5-maths-ch13-t02 (c5-ch13-t02), d41 S5

I upgraded the script in place. Its three skills, four misconceptions and ladder still match the kit. Every changed field, grouped by
error kind, is in `../changes/c5-ch13-t02.md`.

## Checker (structure errors; boards and runtime 0 before and after)
| mode | before | after |
|---|---|---|
| plain | 3 | 8 |
| --standard | 65 | 0 |
| --d36 | 4 | 8 |
| --standard --d32 | 71 | 0 |
| --standard --d33 | 67 | 0 |
| --standard --d34 | 69 | 0 |
| --standard --d35 | 93 | 0 |

- **The 8 left in plain and --d36** are all "every explain beat has a quick question". Under S5-4 / M1 these count as passing, and I
  added no quicks.
- **`--all` exits 0.**
- **Before, by kind:**
  - 26 missing Hindi forms;
  - 26 missing reasks;
  - 6 hooks over 20 words;
  - 3 worked openings of 104 to 130 words, with 2 told steps and own steps that hand over the sum;
  - 4 remediations over 49 words;
  - 6 missing answer-board captions;
  - 3 missing joints;
  - a recap bridge;
  - "7s".
- **Once the teachback switched on v2.4**, the checker also asked for:
  - the whole v2.4 set;
  - pictures on 19 cards;
  - answer boards that pose the posing board's figure;
  - whys that name their value over boards that draw it;
  - captions free of later keys;
  - Hindi forms with the question's digits;
  - names off the {friend} pool.

## Walk gate (`…/a-c5-ch13-t02/w7/`)
- matrix rc=0, check rc=1.
- **Gated rows went from 23 to 7.** All 7 are listed below as the walk's.
- **Cured:**
  - missRemediationJoint (7);
  - plainNoUnhelped (3);
  - replyPointCardNext (2);
  - readerAgrees, questionThreeRunning, pictureSame, teachingParts, endsOnQuestion, keyCheckinBareCard, returnBeforeWayBack and
    reaskSameAfterHelp.
- **Pending rows went from 33 to 23.**
  - reaskNoForm went from 8 to 0, and repeatedAuthored from 8 to 0.
  - What is left: cardNoFit 10, thenHelpOtherBoard 7, pointNoFit 5, ownStepWorkedHelp 1.

### Gated rows that are the walk's (M4)
- **steering 16/18: orderParts, orderStays, partOnce and orderDisplaced. All four have one cause.**
  - What happens: e1's key is told, then its answer-board picture, then the child asks for "ek aur picture". The walk poses e2's card
    without e2's point.
  - That ordering comes from the request reply.
  - The sister topic has the same four rows (author-c5-ch13-t01).
- **offtopic 12: returnLed.**
  - What happens: after a follow-up card's close, the missed e2 card is posed again. The turn opens with the asidePark reply to "mujhe
    cricket pasand hai", so the backTo joint has no place.
  - The joint exists, and no field picks the seam.
- **steady 54/56: skillRemediation and orderRemediation.**
  - What happens: c1 is posed alone after a go-on check-in, and the child gives its named wrong answer. The walk says "Nahi, yeh jawab
    nahi hai. Yeh hissa saaf hua?" and gives the remediation a turn later.
  - The remediation fits one turn with its card (37/49). Shortening its say and changing the wrong answer's words did not change this.
  - The before-walk has the same pair at s1 c3 (offtopic 60/62).

## Grader probes (S5-5; `probe.mjs`)
I probed every card, step and the teachback.
- **Fixed:** right answers that graded incorrect or went to the model. I added accept forms for:
  - reversed and pair-order lists ("6, 3, 2, 1", "1, 28, 2, 14, 4, 7");
  - lists with unspaced commas;
  - "haan sahi hai";
  - "14 aur 1".
- **No wrong reading grades right.** No named wrong answer equals a right answer by value.

## Boards (R5)
- Every card without a second view has a `pictureBoard` of another number, named in its caption. So no PICTURE_NONE entry is needed,
  and the topic may join D32_PICTURES_READY.
- I changed many posing boards and answer boards (all in the changes file). No test pins them, as far as I know.

## Blind solve (S5-2: S5's)
Everything is new or changed except s1 c1/c2/c3 keys, s2 e1/c1/c2, and s3. New items:
- the teachback;
- the asked steps (3, 3, no);
- the own steps;
- s1 rem2's then-card (8);
- s2 c3 (32);
- s2 rem0's then-card (10);
- s2 rem1's then-card (33).

## Measures (teacher turns / mean words / over 45 / over 60 / longest)
| child | before | after |
|---|---|---|
| steady | 56 / 41.4 / 25 / 8 / 71 | 54 / 38.9 / 23 / 5 / 63 |
| stuck | 35 / 37.3 / 10 / 5 / 67 | 41 / 37.9 / 14 / 3 / 63 |
| offtopic | 35 / 33.9 / 10 / 5 / 86 | 39 / 38.4 / 16 / 2 / 63 |
| steering | 27 / 38.0 / 10 / 4 / 71 | 34 / 36.5 / 12 / 2 / 62 |

## Questions
1. **The rule that a check's wrongIfMis must not start with the key's first number clashes with list keys** (script.js:93 and
   check.mjs). On s1 c3 and s2 c3 every honest wrong list starts with 1. So `wrongIfMis` must stay "the list without 9: 1, 3, 27".
   A child's own "1, 3, 27" then grades incorrect, not as the misconception, and gets no remediation. Should list cards be exempt?
2. **For the walk order (R1):** a reply that hears "mushkil" by name.

## Rows to hear first (w7)
- steady 2: the first turn.
- steady 14–20: s1's asked step, then the own step.
- steady 46–50: s2's worked example.
- steady 52–62: c1, then the remediation a turn late.
- steady 80–84: s3's worked example.
- steady 98–106: c3, the teachback and the wrap.
- stuck: e3's help ladder.
- steering 8–18.
