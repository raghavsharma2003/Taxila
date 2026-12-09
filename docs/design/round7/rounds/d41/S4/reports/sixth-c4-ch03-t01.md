# Sixth read: c4-ch03-t01, staged (d41 S4)

Diff 187cfa83c..fe505340e; scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r6-c4-ch03-t01/`.

**Walk:** matrix rc 0, check rc 1; only steering 16 (M4). No child reaches a changed line: heard on drives (`drv/o-*`).

**Modes:** six modes rc 0. `--d32 --standard` fails on exactly the three M8a rows. `--all` rc 0.

## Findings
- **A1. s1 c2: the new wrong list makes the right answer go unheard.**
  - Wrong forms "15 waala group", "15 bachchon wala" hold every content word of a right reply: `classify.js` value_names_wrong sends it to the model.
  - After the Hindi form, "14 waala group" gets the false return "Chalo, ab pichhle sawaal par wapas chalte hain." (s1h-14 18). The fixer's hc05 re-run shows it too.
  - Plain "14 waala group" and "14 bachchon wala" get a bare reask (o-right 16).
  - The accept list must take the Hindi form's own words exactly.
- **A2. s1 c2: the Hindi form's option "koi nahi" is not heard.**
  - After the Hindi form it gets the false return (s1h-koi_nahi 18).
  - Plain, it gets a bare reask (s1-koinahi 16).
- **A3. S4-R8 (every option card names each other option): three cards don't.**
  - s1 e2 "Even" gets a bare reask (s1e2-even 6).
  - s1 e3 "Odd" gets a bare reask (e3-odd 8).
  - s2 c3 "Odd" gets a bare reask (c3s2-odd 36), and after the Hindi form the false return (c3s2h-odd 38).
- C1. The confirm after a named wrong pick repeats it: "doosre ke 15 mein 1 akela" (s1-doosre_ki 20), "563 ka 3" (s2-baayein_wala 38).

## Heard and true
- **s2 c2.** Each named wrong form gets a verdict and the 563 reason, plain and after the Hindi form (34, 36).
- **s1 c2.** Each "doosre"/"15" form gets a verdict and its reason (16, 18).
- **Checker rule 2 holds:** no named wrong answer is a next card's or then-card's key.
- **s1 c2 picture, heap of 10 (pc05 16).**
  - Condition 1 met: it draws neither group and no routed card's key; solving from it fails.
  - Condition 2 met: caption says another example, names 10, true of the drawing.
- **M8a:** the three lines convince. s3 e1 caption true (pc14 40).

## Fifth reader's rows
| row | verdict | walk row |
|---|---|---|
| A1 s2 c2 | cured | 34, 36 |
| A1 s1 c2 | worse (A1, A2) | s1h-14 18 |
| B1 | cured | pc05 16 |
| C caption | cured | pc14 40 |

## For the walk order
- Steering 16 (M4).
- After a Hindi form, a wrong pick's reason ends "Ab tum batao…" with the question unsaid (s2h-baayein_wala 36).

## Questions for main
- The gated `skillRemediation` fires at every named-wrong pick (s1-doosre_ki 16).
- It reads the card's `targets`; a `wrongAnswers` pick carries no mix-up id. Live scripts share the shape.
- I'd have it skip `wrongNamed` ≥ 1.

Ready for a judged run: no (A1, A2 `skills[0].checks[1]`; A3 `skills[0].explain[1]`, `skills[0].explain[2]`, `skills[1].checks[2]`)
