# Sixth read: c4-maths-ch03-t01 (c4-ch03-t01), staged, round d41 S4

Diff 187cfa83c..fe505340e (script change in 20473c1f3). Scratch `/tmp/claude-0/s/270297527662/scratchpad/d41/r6-c4-ch03-t01/`: walk `m/`, drives `drv/o-*`.

**Walk:** matrix rc 0, check rc 1. The only gated row is steering 16 (M4). No child reaches a changed line, so every change was heard on drives.

**Modes:** plain, `--standard`, `--d36`, `--d33 --standard`, `--d34 --standard` and `--d35 --standard` rc 0. `--d32 --standard` rc 1 on exactly the three M8a rows. `--all` rc 0.

## Findings
- **A1. s1 c2: the new wrong list makes the right answer go unheard.** The fix is worse than the fault it cured.
  - The Hindi form's own right answer "14 waala group" was taken at the fifth read. Now it is not taken, and she hears "Chalo, ab pichhle sawaal par wapas chalte hain." (o-more/s1h-14 18). The fixer's own re-run drv5-hindi/hc05 shows the same.
  - Plain "14 waala group", "14 wala group" and "14 bachchon wala" get a bare reask (o-right, row 16).
  - The cause: the wrong forms "15 waala group" and "15 bachchon wala" have content words that the right reply also holds, and `classify.js` (value_names_wrong) sends such a reply to the model.
  - The key's accept list must take the forms the Hindi form invites, exactly.
- **A2. s1 c2: the Hindi form offers "ya koi nahi", and that option is not heard.**
  - After the Hindi form, "koi nahi" or "koi bhi nahi" gets the false return (o-opt/s1h-koi_nahi 18, o-more/s1h-koibhinahi 18).
  - Plain "koi nahi" gets a bare reask (s1-koinahi 16). Only "kisi ki nahi" reaches the any-odd-digit remediation.
  - The mix-up must be heard in the Hindi form's words.
- **A3 (S4-R8: every option card names each other option).** The unnamed option is not heard on three more cards:
  - s1 e2 ("9 odd hai ya even?"): "Even" gets a bare reask (o-yn/s1e2-even 6).
  - s1 e3: "Odd" gets a bare reask (o-three/e3-odd 8).
  - s2 c3: "Odd" gets a bare reask (c3s2-odd 36), and after the Hindi form it gets the false return (c3s2h-odd 38).
- C1. The confirm after a named wrong pick says half of it again in the next turn: "doosre ke 15 mein 1 akela" (s1-doosre_ki 20) and "563 ka 3" (s2-baayein_wala 38).

## Heard and true
- s2 c2: "baayein wala", "baayein", "left", "ulte haath wala" and "563" each get a verdict and the reason for 563, plain and after the Hindi form (rows 34 and 36). The verdict hears her pick ("563 sahi nahi hai").
- "536", "536 wala", "right wala" and "daayein taraf wala" are taken.
- s1 c2 "doosre ki", "doosra", "15 wala", "the second group" and "15 waala group" each get a verdict and the 15-is-odd reason (row 16; after the Hindi form, row 18).
- Checker rule 2 holds: "doosre ki" is not s1 c3's key (0), "baayein wala" and "563" are not s2 c3's key (Even), and neither is the key of the any-odd-digit then-cards (Yes, Even).
- **s1 c2 picture (pc05 16), checked strictly against main's two conditions:**
  - Condition 1: a heap of 10 draws neither group and is not the key of the next card or of any card that routes to the same remediation, so solving the card from it fails.
  - Condition 2: the caption says it is another example, names the 10, and is true of the heap.
- s3 e1 caption (pc14 40): true; it now says what the heaps hold.
- **M8a:** s1/e3, s1/rem[0].then and s2/steps[0] convince.

## Fifth reader's rows
| row | verdict | walk row |
|---|---|---|
| A1 s2 c2 | cured | s2-baayein_wala 34, s2h-baayein_wala 36 |
| A1 s1 c2 | other option cured; cured by something worse (A1, A2 above) | s1h-14 18, s1h-koi_nahi 18 |
| B1 | cured | pc05 16 |
| C e1 caption | cured | pc14 40 |

## For the walk order
- Steering 16 (M4).
- After a Hindi form, a wrong pick's reason ends "Ab tum batao, main sun rahi hoon." with the question unsaid (s1h-15_waala_group 18, s2h-baayein_wala 36).

## Questions for main
- The gated `skillRemediation` predicate fires at every named-wrong pick (s1-doosre_ki 16, s2-baayein_wala 34).
  - It reads the card's `targets`, but `classify.js` records a `wrongAnswers` pick with no mix-up id.
  - The live scripts carry the same shape (c5-maths-ch02-t03 on 7 cards).
  - I would leave the script as it is and have the predicate skip `wrongNamed` of 1 or more.

Ready for a judged run: no (A1 and A2 `skills[0].checks[1]`; A3 `skills[0].explain[1]`, `skills[0].explain[2]`, `skills[1].checks[2]`)
