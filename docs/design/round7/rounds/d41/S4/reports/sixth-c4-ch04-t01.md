# Sixth read: c4-ch04-t01 (staged), round d41 S4

Heard: 4ad4ff1a6 to 75186a5b3 (one commit). Scratch `d41/r6-c4-ch04-t01/` (drives `drv`, `drv2` to `drv5`).

- **Checker:** plain, `--standard`, `--d36`, `--d33`, `--d34`, `--d35` (each with `--standard`) exit 0. `--d32 --standard` fails on exactly the three M8a rows. `--all` exits 0.
- **Walk:** red only at steering 16 (orderParts, partOnce, pictureDrawn: M4) and steering 18 (orderDisplaced: knock-on of 16, M8b). No child reaches a changed line, so the changes were heard on drives.

## A
- **A1. s1 rem[0].then (key Yes): the right reply "haan, theek hai" is told it is wrong.** Where: drv5 v0 (plain card), drv4 z11 and drv5 v3 (after the Hindi form, which asks "…Kya yeh theek hai?"). She hears "Nahi, yeh theek nahi hai. Shabdon ke har hisse se…". This is a code verdict, so a live lesson does the same: at a yes/no key, a reply of three words or fewer that matches no accept form is wrong. The accept list must take the "theek" forms that the card's Hindi form invites. The fifth pass did not cause this; the end-of-AGENTS check (right answers on a drive, plain and after Hindi) found it.

## C
- **C1.** The own step's new picture, 1405, puts its 0 in the tens, where the step writes 4, and its 4 in the hundreds. That is the shape of 6402. On a drive, 6402 is heard as wrong, with the step's simpler (pic17w 49-50). It leans only slightly; fix it if that costs nothing.
- **C2.** The teach-back's Hindi form puts 4608 books in one "almaari" (the English says shelves). Its last sentence is an imperative, "likhkar batao", but ends on "?".
- **C3.** Denials on the yes/no cards go to the model, so on a dry run they show as no evidence:
  - s1 c3 after Hindi: "nahi, sahi nahi bola" gets a false return (z8).
  - rem[0].then after Hindi: "nahi, theek nahi hai" (z10).
  - s2 c3: "haan, maan sakte hain" gets a bare "Ab tum batao." (drv3 y1).
  - s2 c3's accept list now carries its own right-side form. s1 c3 could do the same.
- **Predicate note:** the teach-back Hindi drives flag requestHelped and hindiNoFormNoLine (tbA, tbB, tbW 56), though the form is said. The same flags fire on the fifth reader's drv3, before this change. These are the predicate's.

## The fifth reader's rows
| Row | Verdict | Where heard |
|---|---|---|
| B1 | cured. All nine named forms, plain and after Hindi, hear a verdict and the reason: "Nahi, yeh theek nahi hai." or "8125 ka sahi nahi hai.", then "Daayein wale 8125 mein 2 dahai…" Seven right forms are read correct both ways. "dono barabar" goes to the remediation. The skillRemediation flags are M13's. | drv p0-p8 24, h0-h8 26, p9/h9; drv2 r0-r6, rh0-rh6 |
| C1 | cured in part. The three captions now differ, and each is true of what is drawn. The new lean is C1 above. | pic17 48, pic18 50, thp14 42 |
| C2 | cured: "sajaai gayi" and "utaaroge" are gone. See C2 above. | tbA 56 |
| C3 | cured: "nahi maan sakte" and "nahin maan sakte" are read correct, plain and after Hindi. | c3p1 35, c3h1 37, c3h2 37 |

## Newest lessons, across the lesson
- **Option cards:** every card names its other option.
  - s2 e2 now names "daayein".
  - s3 c3 hears 60 as wrong and 600 as right, plain and in Hindi (v5-v7).
  - The yes/no cards name their other answer through `wrongIfMis`.
  - The fault left is A1.
- **Pictures (S4-R8):** none of the 25 draws its own key, the next card's key, or a key of a card on the same remediation, and none leans to a named wrong answer. 2513 and 6128 redraw keys of cards that were already answered: harmless.
- **The three M8a lines convince.** s1 c3 and s1 rem[0].then: an unsplit picture hides the number the asking points at (M7 condition 1), and they are yes/no cards (S4-R8). s1 worked step 1: the boxes' count is the key or leans to another count.

## Walk rows
- Steering 16: M4.
- Steering 18: knock-on of steering 16 (M8b).

Ready for a judged run: no. A1 (s1 rem[0].then's accept list must take "haan, theek hai") stands in the way.
