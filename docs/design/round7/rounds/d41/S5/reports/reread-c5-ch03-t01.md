# Second read: c5-maths-ch03-t01 (c5-ch03-t01), round d41 S5

I read the fixer's diff 77076cce..6482574e (the script has not changed since). Walk: matrix rc=0, check rc=0, "check done", every gated predicate 0. Pending: pointNoFit 7, thenHelpOtherBoard 6, workedNoFit 1, ownStepWorkedHelp 1. Checker: plain, `--standard` and `--d36` each rc=1. Each has one error besides the quick lines, rule 7 at s2/e2 (S5-4/M1). `--all` rc=0. Rows are director turn indices in my walk's `.json`.

## A
- **A1 (rule 7, R10; s2 e2; steady 42–44, offtopic 50).** The fixer's A1 cure (shade 0 → 1) makes the board write "1/4". The reason "2 se clockwise 3, 4, 5" now uses a 4, and nothing in the turn says it. The fixer's clock-map line replaced the point's old "4 barabar hisson mein". The point or the card must say the circle's 4 parts, or the reason must stop counting through 4.
- **A2 (S5-5 (1); s3 e2 `hindi`, not walked; it is the fixer's cure for "kitne kone").** "Woh kitne quarter ghoom gayi?" invites "do quarter". `classifyFast` grades "do quarter", "2 quarter", "2 quarters" and "do quarter turn" **incorrect** against key 2, so a child who answers what she was asked is told she is wrong. The easier wording must ask in the card's own unit, right angles, or every quarter form it invites must grade right.

## B
- **B1 (s2 rem[0].say; stuck 62, routed from s2 e1).** "Is gol ko ghadi socho: upar 12, neeche 6…" is said while e1's compare board (two columns) is held. The circle comes in only at the card (char 198). The say must not point at a circle unless one is up on every path (a board of its own, R5).
- **B2 (steady 42→46, offtopic 50→54).** "Is gol ko ghadi socho: upar 12…" opens the e2 point and then the s2 remediation two turns later. The same frame is said twice in one skill.
- **B3 (made by the clock map; steady 48, 62, 82, 86).** Once the circle is a named clock ("daayein 3"), every quarter answer board lights 12→3. Over that board the lesson says "5 se 6, 7, 8", "4 se 3, 2, 1", "10 se 9, 8, 7" (the opposite side) and the teachback's "2 se 1, phir 12, phir 11". The first reader's C is now false of the screen. Each such sentence must be true of where the board's lit quarter is, or the board must light no misplaced quarter.
- **B4 (2/4 said twice; steady 12, offtopic 10). Not cured.** "aadha chakkar 2 quarter turn hai, aur har quarter turn gol ka ek hissa. Ab 4 mein se 2 hisse bhare hain, yaani 2/4, aadha chakkar." The same fact comes back to back in other words, and steady 14 says it a third time. The e2 point must say only what is new.
- **B5 (s1 rem[0].simpler; stuck 42, steering 18).** "Aadha chakkar mein tum pehle ek quarter ghoomte ho, phir ek aur, aur ulti taraf aa jaate ho" is the say's second sentence again. Stuck hears "a quarter, then one more" at 36, 38, 42 and 44. The simpler needs another way in, or no field.
- **B6 (s2 e3 whyAlt; steady 52).** One turn earlier the point called the 3 shaded parts "teen-chauthai chakkar clockwise". The hint now treats them as "ulti taraf ke teen quarter", and "seedhi taraf" is a second name for clockwise. The hint must agree with what the point said is drawn, and use one name.

## C
- s1 rem[0].say ends "tum theek ulti taraf dekhte ho", one step from the poster answer.
- The doors card's answerBoard is its board again.
- s3 rem[0].sayAlt's "har quarter ke 3 number jodkar" repeats the say's "3 number jodo" (not walked).
- s2 e3's named wrong reason "Doosri taraf se wahi jagah gol ka khaali hissa hai" calls a place a part (not walked).

## lines@1 cross straight
It is truer only as **s3 e2's answerBoard** (12→6 = 2 right angles): two square corners under the straight-angle arc are what the card says. Three costs:
- `straight: true` writes "180°", which this lesson never says (degrees are not taught here; "?" is no answer).
- The straight line runs 3–9, so the close "12 se 3, 3 se 6" would not be true of it.
- With deg 90 it draws the key, so it can never be the posing board.

s1 e3's half-open angle already uses `angle@1` at 180°. M5 is now out of date for lines@1, which main should note.

## The first reader's rows
| row | verdict | walk |
|---|---|---|
| A1 s2 e2 board | cured; the cure raised rule 7 (A1 above) | steady 42 |
| A2 s1 rem[0].then gives e1's key | cured | offtopic 6, steady 10 |
| A2 s3 rem[0].then | cured (compare board, "unka aadha") | not walked |
| A3 c2 wrong 4 = teachback key | cured (key 11, wrong 5; probe right) | steady 82–86 |
| B s1 c2 bare board | cured | stuck 54–56 |
| B s3 e1 close halves | cured | steady 70 |
| B s2 rem say, no numbers | cured from e2/e3; not from e1 (B1) | steady 46; stuck 62 |
| B tester | cured | steady 18 |
| B s1 bridge 3/4 | cured | steady 34 |
| B 2/4 twice | not cured (B4) | steady 12 |
| B s2 e3 why | cured; whyAlt worse (B6) | steady 54, 52 |
| B s2 bridge "aage" | cured | steady 66 |
| B s1 sayAlt repeat | cured; simpler now repeats the say (B5) | steady 8, stuck 42 |
| B s2 e3 routing | cured: bare "3" gets its own reason, "…anticlockwise" goes to the direction help | offtopic 54 |
| B s3 rem[0] "gino" | cured | not walked |
| B s3 e2 "kitne kone" | cured by something worse (A2) | not walked |
| B s1 own-step frame | cured | probe |

Grader probe (S5-5) on s1 e1, s1 c2, s1 rem[0].then, s2 e2, s2 e3, s3 rem[0].then, s3 e2 and the teachback: every key and accept form grades right, and every named wrong answer grades misconception. A2 is the one exception. R1: the three `wrap.ack` forms did not change, and they still fit any reply.

**For the walk order:** pointNoFit 7; thenHelpOtherBoard 6; workedNoFit 1; ownStepWorkedHelp (offtopic 68); "Ab tum batao" with the question unsaid (steady 8, stuck 40, steering 14); the English key in a told line (stuck 44, steering 22).

**Ready for a judged run: no.** A1 and A2 stand in the way, and so do six B (B1–B6). A third read follows the fixer.
