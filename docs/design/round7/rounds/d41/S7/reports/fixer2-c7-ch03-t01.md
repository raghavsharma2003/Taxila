# Fixer, second pass: c7-ch03-t01 (round d41 S7)

Every A and B of the second read is fixed, and every M9 row is fixed in the script, with none listed for main. The script passes all seven member modes.

Inputs: `reread-c7-ch03-t01.md` and main's M9. Fields: `../changes/c7-ch03-t01.md` under "Fixer, second pass". Walk: scratchpad `s7/fixer2-c7-ch03-t01/walk`. The reader's drives were walked again in `.../dr` and `.../dr2`.

## The second read's rows
| Row | Fix | Heard |
|---|---|---|
| A1 | The s3 own step's pictureBoard now has `scale: true`, so the strips its caption names are drawn. | drive s3y-pic 46, held `s3:worked#picture` |
| A2 | The asked step now accepts "0.4 cm" and "0.4". Its confirm ties the two forms: "Haan, 4/10 cm, yaani 0.4 cm: har chhota hissa 1/10 cm hai." | drive st1-wrong 8; steady 16 |
| B1 | The own step's board is the eraser's fourth cm alone (`wholes@1` strip, 4/10 shaded). Its caption: "Yahan rubber ka chautha centimetre gol bana hai: 10 chhote hisson mein se 4 rangeen." It no longer draws one whole plus 4/10. | steady 18 |
| B2 | The e3 simpler is now another way in: "Har daam ko pehle paise mein bolo, phir paise mein se paise ghatao." The pointAlt now speaks of the places, not of the 2s. | — |
| B3 | The s3 rem[1] sayAlt now contrasts where the 0 sits: "₹3.5 mein point ke baad 0 nahi hai… ₹3.05 mein 0 pehli jagah par hai… 0 kahan hai, isse daam badal jaata hai." | steady 88 |
| B4 | The s2 rem[1] sayAlt now ends on the boxes the card asks for: "Jitne hundredths, utne akele khaane rangne hain." | stuck 64, steering 60 |
| B5 | The s3 asked step's confirm ties her form to the key: "Haan, 0.07 m, yaani 7/100 m: …" | steady 78 |

C findings:
- **Fixed:**
  - C1: the s2 close is now "0.47 hai", so "4 tenths aur 7 hundredths" is not said three times.
  - C2: offtopic now hears "Numerator" instead of "upar wale number".
  - C5: the s3 close reads "7 cm ek tenth metre se kam hai, isliye tenths ki jagah khaali rehti hai".
  - C6: the coin help now ends on 0.3 m, not on rupees.
  - C7: the neeli answer caption no longer names 0.2 m, and the gullak card no longer accepts a bare "0.36".
- **Left:**
  - C3 (two "later" lines stacked) is the walk's.
  - C4 (0.47 said over a strip) is the template's limit.

## M9 rows (41 at the start)
All are fixed; none are listed for main.
- **Learning 023 rule 1, 13 rows:**
  - The asked steps have result boards that draw what their told and confirm lines say: s1 "3 cm ke aage: 4/10 cm, 0.4 cm | 1 hissa: 1/10 cm"; s2 "47 khaane: 4 rows, 7 bache"; s3 "7 cm: 7/100 m, 0.07 m".
  - Each own step now has its own board, a `wholes@1` strip. Its answer board titles the same strip "3 + 0.4 = 3.4", "0.4 + 0.07 = 0.47" or "2 m 7 cm = 2.07 m".
  - The closes and the own-step reasons say only what is drawn.
- **Learning 020 rule 7, 14 rows:** each card on a board with no second view now has a pictureBoard and pictureCaption. The pictures are scale compares, fraction-parts strips or zoom lines, and none of them shows a key.
- **Learning 020 rule 1, 14 rows:** the Hindi forms are written in other words: dori, fita, thaan, kida, parchi, metre written out in full.

## Keys solved again
All the keys are unchanged: 4/10 cm (now also taking 0.4 cm), 3.4 cm, 4 rows, 0.47, 0.07 m, 2.07 m, 36 paise and 82 cm.

## Checks
| Check | Result |
|---|---|
| `s7-member-check.mjs` in plain, `--standard`, `--d36`, `--d32`, `--d33`, `--d34` and `--d35` | 0 errors in all seven |
| Real `--standard` | 0 |
| `--all` | exits 0 |
| Walk | matrix 0, check 0; pending 18, all the walk's |
| The brief's four tests | 58 pass |
| `check.mjs` | untouched |

## Rows a third reader should hear first
- **Asked steps:**
  - steady 14–20, the s1 worked example, including its picture at 18;
  - steady 38–42, s2;
  - steady 76–80, s3.
- **Drives:** st1-wrong 8 and s3y-pic 46.
- **The sayAlts:** steady 88, stuck 64.
- **The new pictures:** they need a request at each card.
