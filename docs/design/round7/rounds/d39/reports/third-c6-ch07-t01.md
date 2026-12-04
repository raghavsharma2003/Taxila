# Third read, round d39: c6-maths-ch07-t01 (live)

Fixer's second pass `444ccd262` (diff from `66a8fa054`). Offline walk, four children: `check-run` exits 0. Checker plain, `--standard`, `--d36`: 0. Rows 0-based.

## Findings

**B1. Steady 40, offtopic 58 ("7 dost").** "6 se zyada doston mein baanto, toh har hissa 1/6 se bhi chhota ho jaata hai; ab apna option phir se dekho." She hears why 7 fails and it does not give 4 away. But this is c1's whole rule. Two turns later c1 asks for the fewest parts smaller than 1/6 (key 7; steady 42, offtopic 60), and steady answers "7". Then c1's close says "6 se zyada hisson par" again (steady 44, offtopic 62). Also, "phir se dekho" is said over the 3-part and 6-part strips, where the option list no longer shows. It must show her, on those strips, that a 7-way share is less than one 6-strip piece. It must not state the general rule.

**C1. Stuck 54.** "Pehli patti ke ek hisse ke neeche doosri patti ki lakeeren dekho" is true of `fraction-bars@1`, which stacks the strips. But the card counts parts, and one line falls under a third. Use "hisse" instead of "lakeeren".

**C2. Steady 12, steering 26.** "Aise" now says three of that length, which is true of the third strip. The first piece is coloured: that is the template's.

**C3. `skills[2].explain[2].simpler` (not walked).** It now leads to 40, but it repeats `ask.simpler`'s two steps in general words.

**C4. `skills[0].explain[1].simpler` (not walked).** "jo hissa" should be "jis hisse ko".

**C5. `wrap.ack` (R1).** I checked with `ackFits`:
- "theek tha", "haan", "bore ho gaya": all three forms.
- "maza aaya": [1] only.
- "thoda mushkil tha": [0] and [2].

Every reachable form is true of the reply. None grades or promises, and there is one thanks form. It complies. One doubt: "Achha, theek hai, sun liya" can sound brusque after "bore ho gaya".

## Second reader's rows

- B1: cured by something worse (new B1).
- B2: cured.
- B3: cured (C1).
- B4: cured (C3).
- B5: cured (C5).
- C1: the template's, as the fixer says.
- C2: cured (C4).
- C3: the walk's.

**Ready for a judged run: no.** In the way: B1 (steady 40, offtopic 58, `yourStep.whyAlt`).
