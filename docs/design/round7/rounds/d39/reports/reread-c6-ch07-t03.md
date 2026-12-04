# Second read, round d39: c6-maths-ch07-t03 (staged, to go live)

Script at fixer commit `b49c1dafe`. Checker plain, `--standard`, `--d36` (staged): exit 0. Walk `--staged`: `check-run` exit 0,
gated 0. Regenerated files put back.

## Findings

**A1. `skills[0].explain[0].ask.simpler` tells the card's answer** (stuck 8, steering 8). Child: "pata nahi" / "thoda hindi
mein samjhao". "…poori patti mein 4 baar 3 hisse hain, aur rangeen 3 baar 3: yahi naya bhinn hai." then "naya bhinn kaunsa
hai?": only 4 × 3 and 3 × 3 are left. The `hindi` form then asks the two counts it just gave (stuck 10, steering 8). It must
leave her the counting.

**A2. `then.simpler` at the 5/6 card** (steady 8, stuck 38, steering 16). Child: "pata nahi" / "5/12". "…yaani har hissa dugna
hua" is false of the screen: each part is halved, the count doubles; that is this lesson's own mix-up. "5/6 ka neeche bhi
dugna… upar bhi dugna" is the key less one doubling. It must say the count doubles, and stop short of the card's numbers.

**B1. `remediation[0].say`'s last sentence is e2's point said first** (steady 4→12, offtopic 4→10, steering 10→28). "Do-do hisse
milao toh 4/6 phir 2/3 ho jaata hai."; later e2 opens "Ulta bhi hota hai… Do-do hisse milao… 4/6 = 2/3" as new. An e2 miss
("4/10") hears it again at once. Main's Q1: the first two sentences are true of the unlabelled 2/3-over-4/6 bars and followable
with the board up; "kul 3 se 6, rangeen 2 se 4" is clipped but speakable. The join must not use e2's example or frame.

**B2. `skills[2].remediation[1].say`/`sayAlt` name 9/12, the e3 card's own fraction** (not reached). e3 ("9/12… 12/16",
`wrongIfMis` "12/16") routes here; "12 mein se 9… 4 mein se 3… rang ek hi jagah tak" and "9 ÷ 3 = 3, 12 ÷ 3 = 4, toh 3/4" tell
half of the card she returns to. The remediation must not draw or name a routing card's fraction.

**B3. Help at the 5/6 card (main's Q2, stuck 36–42).** `whyAlt`, `sayAlt` ("lakeer") and `simpler` are one idea three times
(coloured parts are cut too); `then.simpler` is the one new way in (A2), and weaker help follows it. Two must be other ways in.

**C1.** s3 rem[0] and rem[1] `simpler` reword their say's last rule (not reached).
**C2.** s1 worked close: "ginti milti hai" can be heard as "match"; "rang barabar" is verbless.
**C3.** s2 e2 `viewCaption` is true of its view (`altCall`: a 2/3 strip) but recites 10/15 before the re-ask.

Main's Q3, by ear: every remediation `say` names what its own board draws, truly (s1 rem0, rem1; s2 rem0, rem1; s3 rem0,
rem1). The faults are B1 and B2.

R1 (`ackFits`): "theek tha", "haan", "bore ho gaya" reach all three forms; "maza aaya" the thanks form; "thoda mushkil tha" the
two noting forms. Each true of each reply.

## The first reader's rows

| Row | Verdict | Walk row |
|---|---|---|
| 1 A s1 rem0 say | cured; its join brings B1 | steady 4 |
| 2 B then.simpler recount | cured by worse (A2) | stuck 38 |
| 3 B s3 rem1 say | cured; new B2 | unreached |
| 4 B s2 e2 caption | cured (C3) | unreached |
| 5 C 15/20 label | left; fixer right | steady 38 |
| 6 C s3 step board | walk's | steady 76 |
| "Upar" sayAlt | cured | unreached |
| join misses served a cut | by e2's example (B1) | stuck 34 |
| help alike at 5/6 | not cured (B3) | stuck 36–42 |
| s1 bridge simpler | cured | unreached |
| simpler/hindi overlap | not cured, worse (A1) | stuck 8–10 |
| "baant" | cured | — |

## For the walk order
Help ending "Jo bhi socha hai, woh bol do." with the question unsaid (stuck 38); remediation wordings at the then-card swap
boards each turn (stuck 40, 42).

Would anything stop it going live: yes, A1 and A2.

**Ready for a judged run: no.** A1, A2, B1, B2, B3.
