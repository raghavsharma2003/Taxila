# Cold read: c4-ch04-t02 (c4-maths-ch04-t02, staged), round d41 S4

Script as at 51eead0ca. My walk: `/tmp/claude-0/s/270297527662/scratchpad/d41/r-c4-ch04-t02/m/` (status: matrix rc 0, check rc 0,
every gated predicate 0). Drives (picture and Hindi at all 18 cards and 3 asked steps, every named wrong answer, Hindi-form
answers): `…/r-c4-ch04-t02/drv/`. Checker: plain, `--standard`, `--d36`, `--d32/33/34/35 --standard` all exit 0, 0 errors;
`--all` exits 0. Hunt 4: `tests/r7-board-ref.test.mjs` passes (17 subtests); no subtest names this script.

## Pass 6: sentences against the screen held

**A1. s3 worked example: a number line spoken over a two-column table.** `workedExample.board` (and every step: no
`resultBoard`) is `compare@1` "Line: 6000 se 7000 | 10 chhalaang ‖ Numbers: 6300 | 6800". Steady 74: "…Is line par ek
chhalaang kitne ki hai?"; 76: "6000 se chalein toh 6300 teesre nishaan par hai, aur 6800 aathven par. … Ab 6800 wale nishaan
se 7000 tak kitni chhalaang hain?" No line, no mark, no jump is drawn; the own step asks her to count jumps on nothing (steady
answered "4" twice, 77-79). Same in drives spic2, shin2, ssam2. Inherited board, but the asked step now points at it. Cure:
step 1 asked without "is line" (its `reask` already carries "10 barabar chhalaang"), and a `resultBoard` from step 1 on that is
the line (`number-line-scale@1` 6000-7000, step 100, marks 6300 and 6800) so step 2's told line and the own step are said over
it.

**A2. s3 `remediation[0]` has no board; its `say` contradicts the screen.** "Pehle beech ka nishaan dhoondo: 0 se 6000 ka
beech 3000 hai…" is held over the card's own line until the follow-up's board goes up (`held.pages`: 0-175 the card's
board): the 1000-2000 line at e2 (drive w14 row 40), 2000-3000 at c1 (w16 row 46), 0-2000 at c2 (w17 row 48), whose middles
are 1500, 2500, 1000. Give it its own board (0-6000 with its middle; not the then-card's picture again) and a `viewCaption`.

**B1. s2 e2 point: four numbers and their order over a two-number board.** "4610, 4083, 4502 aur 4091, sab mein 4 hazaar
hain, toh sau dekho: 6, 0, 5 aur 0. … Kram hai 4083, 4091, 4502, 4610." (steady 52, stuck 72, offtopic 64) over
"4083: 0 sau, 8 dahaai ‖ 4091: 0 sau, 9 dahaai". 4610 and 4502, the hundreds 6 and 5 and the order are heard only. A
compare board with the four numbers and their "sau, dahaai" fits (four items).

**B2. s3 asked step's picture leans to a wrong answer.** `steps[0].ask.pictureBoard` is 6000-7000 at step 500 (two jumps,
labels 6000, 6500, 7000) while the step asks the size of one of "10 barabar chhalaang" (spic2 row 42): the drawing says 500.
Another line by the same method (S4-R6), or the M8a list if every honest line draws 100.

**B3. s2 c2's board sorts the thousands for her.** "3 hazaar: 3064 | 3460 | 3406 ‖ 2 hazaar: 2980" places 2980 last before
she answers, on a card that targets the thousands-only belief (inherited). Pose it as the other order cards: "Numbers |
Kram: bade se chhote".

Pictures otherwise: every "Ek aur jodi/list dekho: …" caption names its numbers and is true as drawn; none puts the asked
digit in the asked place (main's conditions 1, 2). Own-number pictures of s1 e2, e3 and s3 c1, c2, the follow-up and the own
step draw the method, not the key (S4-R7). C1: s1 e1's picture draws a "hazaar 1" row only under 1012, the one feature the
point just named; borderline lean.

## Pass 1: method and words
**B4. Renamed nouns in Hindi forms.** s1 `remediation[0].then.hindi` "Isha ne 5196 **ank** kamaaye": `ank` is this lesson's
digit (`terms`), here points. s1 `checks[1].hindi` "Bada **khazana** kaun rakhta hai?" makes 1998 rupees a treasure. s1
`explain[0].ask.hindi` "**Bhara hua** zyada kaun sa hai?" asks which box is fuller, not which has more beads.

C2. s3 e1 answer board writes the template's "7 khaane" while she says "7 chhalaang" (the span label cannot take
"chhalaang" as a count). C3. `wrap.covered` names comparing and the line, not ordering.

## Pass 2 and 4: cards solved, numbers recomputed
All 18 cards, three asked steps, three own steps, the three follow-ups and the teach-back solve to their keys from words and
board; every why and whyAlt recomputed (75 vs 72 hundreds, 618 vs 615 tens, 3100, 5200, 6710, 648 vs 642 tens, 100 vs 300,
100 vs 400) is true. C4: s3 c1 `whyAlt` "ek chhota nishaan aage … chaar baaki" names small marks its step-500 answer board
does not draw.

## Pass 3: boards under the sentences after an answer
Closes and told answers are true of their answer boards. The order cards' answer boards do not write the order (S4-R5;
listed, not a finding).

## Pass 5: routing and help
**B5. s3 e2's "1800" routes to a remediation that does not hear it.** `explain[1].ask` (nearer to 1500: 1400 or 1800)
`targets` line-spacing; the child who said 1800 hears that a small number sits near 0 on a 0-6000 line (w14). Her mistake is
which of two numbers is nearer a third. Route it elsewhere or drop `wrongIfMis` so she gets the card's `simpler` (distances
from 1500); walk it by hand (R6).

**B6. s2 `remediation[0]`: the same idea three turns running, a handle already used.** Offtopic 66-70: `say` ("Ek jaise
hazaar wale numbers barabar nahi hote… sau… dahaai"), `then.simpler` (the same rule), `sayAlt` ("ek hi class ke bachche
lambai se line mein") which is e2's `pointAlt` image ("Ek hi umar ke bachche lambai se line"). No board, though its `move`
asks for a Th|H|T|O table. A board of its own numbers by place and a new handle.

**B7. Own-step help that repeats or leads past the step.** Stuck 46→48: yourStep `simpler` "Hazaar aur sau barabar hain,
toh faisla dahaai karegi. Dono score ke dahaai ke ank milao." then the worked `simpler` "Dono score mein hazaar aur sau ke ank
ek jaise hain. Ab dahaai ke ank milao.": the same twice. Steady 80: s3's worked `simpler` sends her to count 6300→7000 too (7,
refused). The second wording is the walk's (ownStepWorkedHelp, R4), but both can be made true on both paths at no cost (R4's
exception): a new handle for s1, a 6800-only ending for s3.

Other helps end on the card's task; bridges and their easier wordings pass R2.

## The session's named hunts
- Asked step's key said or drawn in its turn: none (s1, s2, s3).
- **B8. Hindi forms that drop part of the question or offer words the accept list does not take** (driven, `drv/acc`): s1 e1
  "agle mein" ("agle wala", "agla dabba" not taken); s1 c1 "Ek utsav mein 3104 aur agle roz 3089 aadmi…" drops "pehle din"
  and both options ("pehle roz" not taken); s1 own step "Sohan ne ya Pooja ne?" and e2 "kisne jodi?" invite "Sohan ne",
  "Mohan ne" (not taken); s3 e1 "shuru se ginti mein kaunsa" drops "0 ke baad": counting 0 gives "aathvan", refused; s3 c1
  "kis ke kareeb" drops the options ("2000 ke kareeb" not taken); s3 follow-up "shuru ke kareeb" not in its list;
  teach-back "Ek pustakalay ki … doosre ki" makes the noun masculine, the list holds only "doosri…". The dry walk cannot ask
  the model; the forms still invite these words. Add the words or keep the card's.
- Changed numbers: changed everywhere, except C5: s3 `problemAlt` drops "10 barabar chhalaang", the given step 1 needs.
- C6. s2 asked step's picture (populations beside "Hazaar 4, 4, 4, 4") shows only what the prompt just said.
- C7. `joints.asideReturn[0]` "Cricket mein kaunsi cheez sabse zyada hoti hai?" straight after a "zyada" verdict (offtopic
  8) is a puzzling question.

## The author's list (no order 026 for this topic)
Hooks set up 999/1000: cured (steady 4). s1 e1 `simpler` ends on which box comes after 1000: cured (stuck 12). Bridges as
present facts: cured. Answer boards pose the card plus its mark; reasons name drawn numbers: cured. "Every card has a
picture": yes, but B2. s3 problem no longer says 100: cured, but by something worse unless A1 is fixed (the step points at a
line that is not there). Author's claim that "daayen wala" at s1's asked step routes to the right-to-left remediation: not
so; the walk tells the step (drive ws0), which teaches fine. Author's question 1 (own-digit pictures of s1's explain cards):
keep e2 and e3; e1 is C1.

## For the walk order
pointNoFit (steady 44, 52; offtopic 4, 10, 60; steering 4; stuck 4); thenHelpOtherBoard (steady 10; steering 16, 18, 32;
stuck 26, 30; offtopic 70); ownStepWorkedHelp (steady 80, stuck 48; see B7); returnColdAfterVerdict (offtopic 8); "Ab tum
batao…" with the question unsaid after a picture caption (stuck 18, offtopic 26, steering 14, drive w16t 50); "Toh poora
jawab:" (steady 32, 62, 82).

## Questions for main
Span labels: `number-line-scale@1` writes "khaane" by default and reads any other count word as a length; this lesson's unit
word is "chhalaang" (C2). What I would do: ask ST to accept the lesson's count word; until then leave it.

## Fix first
1. A1: the s3 worked example's line, drawn while she is asked to count on it.
2. A2 with B5: the s3 remediation's own board, and routing 1800 away from it.
3. B8 with B4: the Hindi forms (accept words, kept question, kept nouns).

Ready for a judged run: no.
