# Fixer, third pass: c7-ch05-t01

Old → new: `../changes/c7-ch05-t01.md`, "Fixer, third pass". Walk: `/tmp/claude-0/s/312180774066/scratchpad/s7/fixer-c7-ch05-t01/f3w1/`.

| # | Now | Heard at |
|---|---|---|
| A1 | The s1 asked step's resultBoard is a compare: "Seedhi patri: 180°" beside "Extra 30° hatakar: 180° − 30° = 150°". It draws no crossing, so it makes no false 30°/150° pair and nothing sits where "bada" is written next | steady 16, offtopic 14, steering 36 |
| B1 | The s3 e2 picture is `angle@1` 35° and 145° drawn apart: "Yahan 35° aur 145° ke angle alag-alag bane hain; is X par aisi do jodiyan hain." It gives something to add, does not state the full turn and does not say "upar ke do" | drives only |
| B2 | The s2 remediation[0] sayAlt has a new way in: "Kisi ek line par khade hokar dekho: uske ek taraf ke do angle milkar poori seedhi line, 180°, bharte hain. Toh diya hua angle 180° mein se nikaalo." | stuck 62 → 64 |
| C | The picture frame is varied in 3 forms over 13 captions | drives |
| C | The s2 problem names the "?" first: "Pehle COB, phir uske bagal wala BOD nikaalenge." | steady 56, stuck 78, offtopic 60 |
| C | The 7 Hindi forms say "angle", not "khula hissa"; the top angle is "sabse upar wala angle" | drives |
| C | afterAside[0]: "Achha, ab wapas padhai par chalte hain." It is true before a point | steering 28, steady 40 |
| C left | offtopic 18, the own-step worked simpler: the walk's ownStepWorkedHelp. The double "Achha" at aside replies is the walk's | — |

## Keys
No key changed. I checked the s3 e2 picture against the card (35 + 145 + 35 + 145 = 360, still hers to add) and the s2 problem against its asked step (COB 122°) and own step (BOD 58°).

## Checks
- **Member, six lists:** all seven modes give one line, s1 c3's picture, which is listed for main (M8).
- **Real checker:** `--standard` passes; `--all` exits 0; `check.mjs` is untouched.
- **Walk:** matrix rc 0, check rc 0, no gated row, 16 pending.

## Fourth reader, hear first
1. steady 16–18: the compare board under "Haan, 150°…".
2. stuck 64: the new help at the 140° card.
3. The s3 e2 picture (drive c14).
4. steady 56: the s2 problem, the "?" on COB, and the asked step.
5. The varied picture captions (drives c04, c07, c10).
