# Author report: c4-maths-ch06-t01 (staged), round d39

Full old → new list: `docs/design/round7/rounds/d39/changes/c4-ch06-t01.md`.

## Part 1: blocking rows (section 1)
| Row | Old → new |
|---|---|
| steady 74 | s3 e2 `whyShort` "lagbhag 15 se 20 centimetre, ungliyon jitna" → "har ungli lagbhag ek centimetre, toh ungliyon jitne centimetre". This holds for every accepted answer from 10 to 25. Walk: "Haan, sahi hai, kyunki har ungli…" to "lagbhag 23". |
| stuck 21-22 | s1 e3 `ask.targets` (edge-start) removed, so the "8" answer gets no remediation. `wrongIfMis` "8" stays. Its own `whyAlt` ("8 toh pencil ki lambai hai, nishaan nahi…") is now the help. Walk: stuck 66, then the child answers 12 two turns later. |

## Part 2: section 2
| Row | Old → new |
|---|---|
| steady 86 | "ginti hazaar se bhi upar" → "ginti bahut, bahut lambi ho jaati" |
| stuck 58/60/64 | 1 cm stays "khaana". The feeta's 10 cm space is now "tukda" in 16 fields of s2 (mustSay included). I tried "hissa" first; the checker's one-word-per-idea rule refuses it next to "tukda". |
| hook row 4 | "Cricket bat ka handle bhi…" → "Cricket bat ke saath scale rakho, toh lambai dikh jaati hai." |
| steering 8 | s1 e1 `hindi` → "Crayon ka ek sira 3 par hai, doosra 9 par. …" (it no longer says "gino") |
| stuck 66, offtopic 8 | `asideReturn[0]` → "Jaisa kaha tha, ab {aside} ki baat: …" |
| Tumhari baari | Label dropped from the 3 yourStep prompts and from `yourTurn[2]` |
| helpSpent | "koi baat nahi" dropped from all three forms |

## Part 3: section 4
`asidePark[2]` → "{aside} ki baat maine yaad rakhi hai, thodi der mein zaroor karenge." (matches the walk's kept-park reader). `wrap.ack[2]` → "Achha, sun liya; sach bataya, yeh achha kiya." The walk gives it to a "mushkil" answer or any other answer, never to one that liked the lesson. The teachback `answerBoard` was already there. Left for others: the 11 cards of 4.13/4.14, because the order says the checker rule comes first.

## Part 4: wordings against the screen
I checked 152 wordings: 29 against the walk's held screen in all four children and 123 against their own board or picture. Changed:
- s2 c1 `whyAlt` and `simpler` pointed at a "lakdi" the compare board does not show. Both now point at what the board says ("board par likha hai").
- s3 e3 `simpler` was the point's first sentence again. It now uses a new image (your own step against 5 cm).
- The s2 step confirm now says its result: "3 metre ke 300 centimetre".
- The s3 worked answer adds "yaani 750 centimetre", because the step accepts "750 centimetre".

I tried and put back the range-free `why`s of s3 e2 and s3 c3: the checker requires a card's `why` to name its key's value. Both are qualified ("chahe", "chhote kamre mein"). Every remediation say/sayAlt is heard over its own board. No wording had a screen I could not find.

Re-solved: s1 e1 (6 cm), s1 e3 (12), s2 e2 (1 m 40 cm), s2 rem0.then (1 m 30 cm), the three own steps (7 cm; 2 m 60 cm; 7 m 50 cm). No key or accept list changed.

## Gates
- Checker, plain, `--standard` and `--d36` (staged prefix): exit 0 before and after. The structure, boards and runtime counts are unchanged. "W6 left to turn time" went from 23 to 24 (informational); I did not trace which change caused it.
- `--all`: 0.
- Offline walk `--staged`: exit 0 and check-run 0, with every gated predicate at 0.
- The four tests: 57/58. P6 (`tests/r8-picture-turn.test.mjs:46`, measured@1 21/22 → 22/23) fails on a live pilot (`data/lesson-scripts/c6-maths-ch06-t01.json`, being edited by another author). It does not read staged scripts.
- Live-only rules: `tests/r7-board-ref.test.mjs` only reads `data/lesson-scripts`. I ran its SC2 and director5 loops on the staged file with a copy of those loops in scratch: 4 remediation boards all spoken, 13 boards with 0 misses.
- Not checked without moving the file (they read `data/lesson-scripts` only): r7-learning-d9…d13, r7-compile, r7-brain-askboard, r7-brain-v6-checks, r8-board-grammar, r8-learning-director20/22, r8-d37-054a2/a3/c, r8-d35-fu-*, r8-director24-*, r8-director32-049-b6, knows, interests-near.
- No test pins this script's old words.

## Commits
327421a52 (part 1), 2e03944be (part 2), dd02b2454 (part 3), 9e90963bb (part 4), plus the report commit.

## Least sure, hear first
- s2 "tukda" now means the feeta's 10 cm piece and also the rope's "kata tukda". Hear steady 141-165 and steady 176 together.
- stuck 64-76: the "8" path without a remediation. Does the whyAlt alone carry it?
- s1 hook (stuck/offtopic/steering 13): "toh lambai dikh jaati hai".
- steady 291: "sach bataya" said to "mujhe laga aisa hi hoga".
