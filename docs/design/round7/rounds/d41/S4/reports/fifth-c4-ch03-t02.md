# Fifth read: c4-maths-ch03-t02 (d41 S4, staged)

I heard the diff from 5eaeb4696 to 4928324fb (fc8014761, 4928324fb).
- **Walk:** `/tmp/claude-0/s/270297527662/scratchpad/d41/r5-c4-ch03-t02/`, matrix rc 0. The only gated row is steering 16 (`noPictureThenBoard`, `pictureDrawn`; M4). 13 rows pending, as before.
- **Checker:** plain, `--standard`, `--d36`, `--d33`, `--d34` and `--d35` give 0. `--d32` gives 1, the s2 step's picture row only. `--all` gives 0.
- **Drives:** `d/` asks for a picture at all 18 new pictures and at the M8a step. `d2/` asks for Hindi at each changed form, and sends a wrong answer into every remediation.
- **Boards:** the result boards, own-step scales and answer boards are held as authored (`held`, steady 24/26/54/56/70/72). None draws a key before it is asked. Every close and own-step reason states only numbers its board draws. The s3 close's reason is said (steady 72).

## A
- **A1, s3 own-step picture** (`card14`): "Friday 1, 8, 15, 22, 29". The next card, c1, asks for the Friday after the 8th, and the answer is 15. S4-R6 rules out a picture that draws the next card's key. It must draw no date that answers c1.

## B
- **B1, main's condition 1 fails on 11 of the 18 pictures.** Applying the picture's own relation to the card's numbers gives the key:
  - The calendar cards copy "+7":
    - s3 step: Fri 1 → 8, so 9 (`step2`).
    - c1: Wed 4 → 11, so 15 (`card15`).
    - c2: Sat 20 → 13, so 7 (`card16`).
    - rem then: Mon 3 → 10, so 27 (`r-s3a-pic`).
    - Own step: 5th Friday, so 30 (`card14`).
  - s2 own step: "aadha", so 6 (`card08`).
  - s2 c2 and s3 rem then: "dugna", so 64 and 80 (`card10`, `r-s3b-pic`).
  - s2 c3 and s2 rem then: "har kadam pichhle se (ek) bada", so 29 and 22 (`card11`, `r-s2b-pic`).
  - s1 rem then: +5, +5, +6, with the caption "ek kadam baaki se alag hai", gives "nahi" (`r-s1-pic`). It follows the remediation that has just said the same thing.

  Each of these needs a relation that copying gets wrong (another ratio, another step), or an M8a line. The 7 that pass are the s1 step, s1 own step, s1 c1, s1 c2, s2 c1, s2 rem then and s3 c3. Copying any of them gives a wrong answer.
- **B2, condition 2 fails on all 18.** Each caption says "Ek aur … dekho", but none names its example. That is the "name no number" the fixer chose. The child hears only the card's numbers, in the reask, while another pattern is on the screen. Each caption must name what it draws (its numbers or its date) in the shortest form. Every caption is true of its drawing.
- **B3, the M8a line (s2 asked step) does not convince.** Another part relation drawn by the same method, such as each number a quarter of the one before, draws no "aadha", and copying it gives a wrong part. Its no-picture turn already speaks "48 aur 48 jodo toh 96 banta hai" (`step1`). It goes back to the fixer.
- **B4, s1 c2 Hindi:** "…ek jagah badhat baaki jagahon jaisi nahi hai. Woh kaunsi jagah hai?"
  - It drops the board's noun "Kadam" and the card's options, "koi nahi" included.
  - Answers in its own words are not taken. "teesri jagah" and "16 aur 23 ke beech" both read no_evidence, and the reason is then told (`hi-c2-jagah`).
  - It must keep "kadam" and the choices.

## C
- s3 c3's picture (5, 10, 15; +5, +5) shows a rule that holds, which leans towards "Yes".
- s2 c3's picture draws 16, the key of the next card (s3 e1). They are in different skills.
- s1 c1 Hindi: "kataar" is another name for the pattern, and "ginti ek jaisi badhti" is weaker than "same number each time".
- s2 c1 Hindi drops "ulti ginti" and "rocket", so "Udaan se pehle" has no subject.
- s3 e2 Hindi spells "niche" where the script spells "neeche".

## Heard and sound
- The other 12 Hindi forms keep the question and the board's nouns. Each right answer is taken after them (`d2/h*`, `r-*-hi`).
- The calendar boards no longer show "?". The reasons ("theek neeche agle hafte ka Friday hai, 15 tareekh") are true over "Theek neeche: agla Friday".
- The s3 e2 point cut reads well, and its givens are kept.

## Fourth reader's rows
There were no A or B rows. Its C (own-step accept forms) is unchanged.

## For the walk order
- Steering 16 (M4).
- `ownStepWorkedHelp`, offtopic 34 (pending).
- The step's `wrongIfMis` "3" is never read.

## For the blind solve
The keys did not change. Solve the 18 pictures again under condition 1.

Ready for a judged run: no. A1, B1, B2, B3 and B4 stand in the way.
