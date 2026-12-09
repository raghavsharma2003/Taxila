# Seventh read: c4-ch04-t01 (staged), round d41 S4

Heard 75186a5b3..89571d72d. Scratch `d41/r7-c4-ch04-t01/`, with drives in `drv/` (80) and `drvb/` (25).

- **Checker:** plain, `--standard`, `--d36`, `--d33`, `--d34` and `--d35` (each with `--standard`) exit 0. `--d32 --standard` fails on exactly the three M8a rows. `--all` exits 0.
- **Walk:** red only at steering 16 (orderParts, partOnce, pictureDrawn; M4) and steering 18 (orderDisplaced, the knock-on under M8b). skillRemediation reads 0.

## A
- **A1. s1 rem[0].then (key Yes): code marks right replies wrong.**
  - Plain: "haan, wahi hai", "haan, yahi hai", "haan, 7284 hai" and "haan, 7284 hi likha hai" each hear "Nahi, yeh theek nahi hai." (xR0, xR1, xR3, xR8).
  - After a miss, the reask asks "Kya board par likha number seven thousand two hundred eighty-four hi hai?". The replies it invites, "haan, wahi hai" and "haan, 7284 hi hai", hear "Nahi, yeh jawab nahi hai." (xQ0, xQ2).
  - The accept list must take what the prompt and the reask invite.
- **A2. s1 c3 and s2 c3 (key No): the child's correction is told it is false.**
  - s1 c3: "8614 hai" hears "8614 hai sahi nahi hai." (xC1). "fourteen hai" and "eight thousand six hundred fourteen hai" hear "Nahi, yeh theek nahi hai." (xC2, xC0).
  - s2 c3: "500 hai" hears "500 hai sahi nahi hai." (xS0), and "paanch sau" is marked incorrect (xS1).
  - The lists hold "nahi, fourteen hai" and "nahi, 500 hai", but not the same correction said without "nahi". A child answers "Kya yeh baat theek hai?" this way.
  - Each list must take the bare correction. Re-drive it afterwards against value_names_wrong.

## C
- **C1.** Some replies still go to the model, so a dry drive hears no evidence. This shows up as reaskReturn on 5 drive rows ("Achha, ab pehle wale sawaal ko phir se dekhte hain"):
  - s1 c3 after its Hindi form ("Kya usne sahi bola?"): "galat bola", "nahi, galat bola" (cH2, cH3).
  - s2 c3: "nahi, aisa nahi maan sakte" (sH3).
  - rem[0].then: "theek nahi hai" (rWH1).
  - The accept lists can take the "bola" forms the Hindi form invites. The return line said after a no-evidence reply to a Hindi form is the walk's (R4).
- **C2.** The teach-back drives flag requestHelped and hindiNoFormNoLine (tbH 56), as the sixth read found. The Hindi form is said, and "4608" is right.

## What else was checked
- **Plain and after the Hindi form:**
  - These right forms are taken: "haan, theek hai", "haan ji", "haan bilkul", "sahi hai", "haan, sahi likha hai", "nahi, sahi nahi bola", "galat padha", "nahi, theek nahi padha", "nahi maan sakte", "nahi, 500 hai" and "nahi, galat hai" (rR, rH, cR, cH, sR, sH).
  - Every named wrong form hears a verdict and then the remediation. Unnamed wrong forms ("haan, theek hai" at s1 c3, "haan, sahi hai" at s2 c3) hear a verdict and the card's simpler.
  - No named wrong form blocks a right reply on these drives.
- **The own step's picture (7350):**
  - It draws 7|3|5|0, with no 6, 4 or 2 and no 0 in the hundreds.
  - It is no card's key and does not lean to 642.
  - Its caption is true of the screen as held.
  - 6042 is right (pic), 642 hears the remediation (picW1), and 6402 hears a verdict and the forty-two simpler (picW2).

## The sixth reader's rows
| Row | Verdict | Where |
|---|---|---|
| A1 | cured for "haan, theek hai", plain and after Hindi; the same fault stands on other right forms (A1 above) | rR0, rH0; xR, xQ |
| C1 | cured: the picture no longer has the shape of 6402 | pic, picW2 |
| C2 | cured: "almaariyon", ends on "kaise likhoge?" | tbH |
| C3 | cured in part (C1 above) | cH0, rWH0, sW2; cH2, sH3 |

Ready for a judged run: no. A1 (rem[0].then must take "haan, wahi hai", "haan, yahi hai", "haan, 7284 (hi) hai") and A2 (s1 c3 must take "8614 hai" and "fourteen hai"; s2 c3 must take "500 hai" and "paanch sau") stand in the way.
