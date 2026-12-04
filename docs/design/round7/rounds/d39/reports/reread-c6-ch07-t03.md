# Second read, round d39: c6-maths-ch07-t03 (staged, to go live)

Script at fixer commit `b49c1dafe` (report `10afaf37e`, `eaf7f3816`). Checker plain, `--standard`, `--d36` (staged prefix): exit 0.
Walk `--staged`, four children: `check-run` exit 0, gated 0 (pending `pointNoFit` 9, `thenHelpOtherBoard` 4). Files put back.

## Findings

**A1. `skills[0].explain[0].ask.simpler` tells the card's answer** (stuck 8, steering 8). Child: "pata nahi" / "thoda hindi
mein samjhao". Heard: "…poori patti mein 4 baar 3 hisse hain, aur rangeen 3 baar 3: yahi naya bhinn hai." then "naya bhinn
kaunsa hai?". Only 4 × 3 and 3 × 3 are left. In stuck 10 and steering 8 the `hindi` form then asks the very two counts the
simpler just gave (the reader's section 2 overlap: not cured, made worse). It must leave the child the counting.

**A2. `then.simpler` at the 5/6 card** (steady 8, stuck 38, steering 16). Child: "pata nahi" / "5/12". "…yaani har hissa dugna
hua" is false of the screen: every part is halved; only the count doubles. That is this lesson's own mix-up (count against
size). And "5/6 ka neeche bhi dugna… upar bhi dugna" leaves only 5 × 2 and 6 × 2: the key less a doubling. "Neeche" also means
below and denominator in consecutive sentences. It must say the count doubles, not the part, and stop short of the card's
numbers.

**B1. `skills[0].remediation[0].say`, last sentence, is e2's point said first** (steady 4→12, offtopic 4→10, steering 10→28).
"Do-do hisse milao toh 4/6 phir 2/3 ho jaata hai." Six to eighteen turns later e2 opens "Ulta bhi hota hai… Do-do hisse milao…
4/6 = 2/3" as new. A child missing e2 ("4/10", its `wrongIfMis`, not walked) hears it back the next turn. Main's Q1: the first two
sentences are true of the 2/3-over-4/6 board (unlabelled, equal-width bars) and followable with it up; "kul 3 se 6, rangeen 2
se 4" is clipped but speakable. The join sentence must not use e2's example or frame.

**B2. `skills[2].remediation[1].say`/`sayAlt` name 9/12, the e3 card's own fraction** (not reached). e3 ("Pehla bhinn 9/12…
12/16", `wrongIfMis` "12/16") routes here; "Pehli patti mein 12 mein se 9… doosri mein 4 mein se 3… rang ek hi jagah tak", and
the sayAlt "9 ÷ 3 = 3, 12 ÷ 3 = 4, toh 3/4", tell half of the card she returns to. True of its board, which drew 9/12 before
this round. The remediation must not draw or name a fraction of a card that routes to it.

**B3. Help at the 5/6 card (main's Q2, stuck 36–42)**: `whyAlt` (each coloured part becomes two), `sayAlt` (a line through one
coloured part), `simpler` (coloured parts are parts too, so they were cut): one idea three times. `then.simpler` is the one new
way in (A2). The ladder runs strong then back to weaker. Two of the four must be other ways in.

**C1.** `skills[2].remediation[0].simpler` and `[1].simpler` are their say's last rule reworded (not reached).
**C2.** s1 worked close "ek size ke hisson mein hi ginti milti hai": "milti" can be heard as "match"; "rang barabar" is verbless.
**C3.** s2 e2 `viewCaption` is true of its view (`altCall`: a lone 2/3 strip) but recites 10/15 and fives before the re-ask.

Main's Q3, every remediation `say` against its own board, by ear: s1 rem0 (2/3 → 4/6), s1 rem1 (half strip cut into eighths),
s2 rem0 (3/5 → 6/10), s2 rem1 (1/4, 3/6), s3 rem0 (48 ÷ 2, 66 ÷ 2), s3 rem1 (9/12, 3/4): each names what is drawn, truly. Faults
are B1 and B2, not the boards.

Goodbye (R1, `ackFits`): "theek tha", "haan", "bore ho gaya" reach all three; "maza aaya" only the thanks form; "thoda mushkil
tha" the two noting forms. Each is true of each reply. Holds.

## The first reader's rows

| Row | Verdict | Walk row |
|---|---|---|
| 1 A s1 rem0 say silent on its board | cured, but its join sentence brings in something worse (B1) | steady 4, stuck 34 |
| 2 B then.simpler "dobara gino" | cured by something worse (A2) | stuck 38 |
| 3 B s3 rem1 say | cured; new B2 | not reached |
| 4 B s2 e2 viewCaption | cured (C3) | not reached |
| 5 C 15/20 label | left; fixer's reason holds | steady 38 |
| 6 C s3 step board | the walk's | steady 76 |
| "Upar" in s3 rem0 sayAlt | cured | not reached |
| Pass 5 rem0 cut for join misses | join now said, through e2's example (B1) | stuck 34 |
| Pass 5 help alike at 5/6 | not cured (B3) | stuck 36–42 |
| s1 bridge simpler | cured (R2 holds) | not reached |
| Sec. 2 simpler/hindi overlap | not cured, worse (A1) | stuck 8–10, steering 8 |
| "baant" | cured | — |

## For the walk order
Help turns ending "Jo bhi socha hai, woh bol do." / "Ab tum batao…" with the question unsaid (stuck 38, steady 8); the
remediation's wordings at its then-card swap in the remediation's board and back each turn (stuck 40, 42; `thenHelpOtherBoard`).

Would anything stop it going live: yes, A1 and A2.

**Ready for a judged run: no.** A1, A2, B1, B2 and B3 stand in the way.
