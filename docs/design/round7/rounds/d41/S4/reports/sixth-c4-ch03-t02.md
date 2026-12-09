# Sixth read: c4-maths-ch03-t02 (d41 S4, staged)

Heard: the diff from 4928324fb to 9fb09ad3a (the fixer's fifth pass, 0c45bd1e9 and 9fb09ad3a). Files are in `/tmp/claude-0/s/270297527662/scratchpad/d41/r6-c4-ch03-t02/` (walk `m/`; drives `w/pic`, `w/hi`, `w/opt`, `w/k`).
- **Walk:** matrix rc 0. The only gated row is steering 16 (M4). 13 rows are pending, as before.
- **Checker:** all seven modes give 0 (plain, `--standard`, `--d36`, and `--d32`/`--d33`/`--d34`/`--d35` each with `--standard`). `--all` also gives 0.
- **Drives:** a picture asked at all 18 cards, the 3 steps and the 5 remediation then-cards, plus s3 e2 sent through its remediation. Each changed Hindi form is followed by a wrong option, then by the key. Every wrong option is tried on the option cards.

## A
- **A1. The calendar remediation's picture draws 19, the key of s3 e2** (driven `r-s3e-pic`). The child says "13" at "12 tareekh Tuesday … theek neeche?" and is routed to the remediation. She asks for a drawing and hears "Tuesday 5 tareekh se Do khaane neeche 19 tareekh hai". This is the same Tuesday column as e2's own picture (5, 12, ?). The next turn returns her to e2. This breaks R6 and main's conditions. The picture must draw no date of a Tuesday-5 month.
- **A2. The s3 own-step caption is false** (`card14`). The drawing is titled Sunday and shows 3, 17, 31. The caption says "Har baar 14 din baad agla". She hears that the next Sunday comes 14 days later. The very next sentence asks "agla Tuesday". The caption and drawing must say "two weeks apart" (as the s3 step's "Do hafte baad" does), never "agla".

## B
- **B1. A picture that leans to a wrong answer is a fault (R5).** Two yes/no cards have one:
  - s3 c3: 5, 10, 15 with +5, +5. Its first step equals its first number, just as 6→12 does, and the rule then holds. It models the trap.
  - s1 remediation then: 31, 35, 39, 43, all +4.

  On a yes/no card, any picture of another example either copies to the key "nahi" or leans to "haan". S4-R6 itself sends such a card to the M8a list.
- **B2. The option cards do not name their other options as wrong answers.** On s1 c1, "B" gets no verdict. On s1 c2, so do "pehla", "doosra" and "chautha". In each case she hears a bare reask, and does not hear her mistake. After the Hindi form, that reask opens with a false "Ab us sawaal par lautte hain jo humne pehle chhoda tha" (`w/k/ekbhi`). The changed Hindi form of s1 c2 also offers "ya ek bhi nahi", and that answer is not taken as the named wrong "koi nahi". Each option needs a verdict and a reason (`wrongAnswers`).
- **B3. Strictly, ten other-example pictures draw a key of another card.** Only A1's 19 carries its relation. The others:
  - 8: s1 c1, s2 own step, s2 rem then 2.
  - 32: s2 own step.
  - 6: s2 c2, s2 c3, s2 rem then 2, s3 rem then 2.
  - 7: s2 c3. This is s3 c2's key, which comes later.
  - 17: s3 own step, s3 c1.
  - 15: s3 c3. This is s3 c1's key.

  The cure is cheap: choose example numbers outside the lesson's keys. The own-number explain pictures are out of scope here: they draw their givens.

## C
- The s2 step picture "48, 12, 3" uses two of the card's own numbers. On the card, 12 is also 48's quarter, which invites "chautha".
- The s1 step Hindi form says no numbers (R10).
- The s1 c2 Hindi form drops the board's noun "Pattern".
- The s2 c1 Hindi "ulti ginti 50, 44, 38, 32 tak aayi" is stiff.

## Sound
- Every other-example picture now fails both tests (from the picture alone, and copying it onto the card).
- Every caption names its example. All are true except A2's.
- After each changed Hindi form, the right answer is taken. A named wrong answer is heard as wrong.
- "teesri jagah" and "16 aur 23 ke beech" are now taken.
- "haan" on both yes/no cards gets a verdict.

## Fifth reader's rows
| Row | Verdict |
|---|---|
| A1 own-step picture draws 15 | cured; its new caption is A2 |
| B1 copying gives the key (11) | cured; the yes/no pictures now lean (B1) |
| B2 captions do not name the example | cured; one is false (A2) |
| B3 M8a line at the s2 step | cured (`--d32` 0) |
| B4 s1 c2 Hindi | cured; its "ek bhi nahi" is B2 |
| C s3 c3 lean | judged a fault: B1 |
| C s2 c3 draws 16 | cured; it now draws 7 (B3) |
| C kataar / ulti ginti / niche | cured |

## For the walk order
- Steering 16 (M4).
- `ownStepWorkedHelp`, offtopic 34.
- A no-evidence reply after a Hindi form is reasked with a false "lautte hain".

## For the blind solve
- s1 c2's accept list grew.
- Four Hindi forms changed.
- 19 pictures changed.

## Questions for main
On a yes/no card, condition 1 leaves only a lean. Should both cards go on the M8a list (and therefore stay out of `D32_PICTURES_READY`)? I would list them.

Ready for a judged run: no. A1, A2 and B1 to B3 stand in the way.
