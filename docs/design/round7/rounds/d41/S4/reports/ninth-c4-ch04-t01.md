# Ninth read: c4-ch04-t01 (staged), round d41 S4

I heard e45cf0857..8e1abd6e0, the eighth pass. Scratch: `d41/r9-c4-ch04-t01/`.
- I drove 302 lessons on the script (`inv/`, `inv2/`).
- I drove 292 on a scratch copy (`rig/`) with the forms below added. All 162 right replies read right, and every wrong reply got a verdict.

- **Checker:** six modes exit 0. `--d32` fails only on the three M8a rows. `--all` exits 0.
- **Walk:** red only at steering 16 (M4) and steering 18 (knock-on, M8b).
- **s2 rem[0].then (stuck 68):** it asks one question. Its 4316 board comes up at the card. All 13 right forms read right, and all 10 wrong forms get a verdict.

## A
- **A1. s1 rem[0].then (key Yes): code marks the new Hindi form's own answers wrong.**
  - The Hindi form now asks "…Kya yeh sach hai?".
  - "sach hai", "haan, sach hai", "yeh sach hai", "sach" and "bilkul sach" hear "Nahi, yeh theek nahi hai." This happens plain and after the Hindi form (inv r0-r0..r3, r11).
  - So does a bare "hai", given to the reask "…hi hai?".
  - "sach nahi hai" (wrong) gets no verdict.
  - Cured by something worse.

## B
- **B1. Grader rows that are the script's (M16 b).** On `rig/`, naming them left every right form right. So "holds a right form's words" does not hold: "nahi, theek nahi hai" is already named beside the accepted "theek hai".
  - rem[0].then: "nahi, sahi nahi hai", "sahi nahi likha", "theek nahi likha" and "wahi nahi hai" (all wrong) get no verdict.
  - s1 c3 and s2 c3: "theek hai" (wrong) hears "Ab phir se socho".
  - s3 c3: "60 nahi, 600", the bare correction, is re-asked.
- **B2. Predicate forms missed.** These right replies go to the model and are re-asked:
  - s1 c3: "nahi, sahi nahi hai", "sahi nahi padha".
  - s2 c3: "theek baat nahi hai", "nahi, yeh baat theek nahi hai", "sirf 5 nahi", "nahi, 5 ke barabar nahi".
  - rem[0].then: "haan, wahi likha hai".

  These wrong replies get no verdict: "haan, usne sahi bola" (s1 c3) and "nahi, wahi nahi likha" (rem[0].then).

## C
- **C1.** Wrong-side corrections get no verdict: "600 nahi, 60", "fourteen nahi, forty", "500 nahi, 5". Naming them works.

## The fixer's grader table
| Row | Verdict |
|---|---|
| rem[0].then "sahi/theek nahi likha", "wahi nahi hai", "nahi, sahi nahi hai" | script's (B1) |
| s1 c3 and s2 c3 "theek hai" | script's (B1) |
| s3 c3 "60 nahi, 600" | script's (B1) |
| "nahi, 7284 nahi hai", "nahi, 8614 hai" | grader's (a given) |
| "nahi, fourteen hona chahiye", "galat nahi padha", "nahi, 50 hai" | grader's |
| "5281 ka 2", "8125 ka 2", s1 c1, s2 c1 | grader's (several numbers) |
| wrong-side corrections | C1 |
| asked step "ank", "number" | the walk's |

## The eighth reader's rows
| Row | Verdict |
|---|---|
| A1 | cured for its forms; worse ("sach hai", A1) |
| A2 | cured (s3c3 r1-r3) |
| A3 | cured (stuck 68; s2r0t) |
| B1 | cured (e2: 18/18 right, 18/18 wrong with a verdict) |
| C1 | cured |
| C2 | not cured (B1) |

Ready for a judged run: no. A1, B1 and B2 stand in the way.
