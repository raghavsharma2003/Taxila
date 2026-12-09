# Eighth read: c4-ch04-t01 (staged), round d41 S4

Heard 89571d72d..e45cf0857. Scratch `d41/r8-c4-ch04-t01/`; my 312 drives are in `inv/` (`peek.txt`).

- **Checker:** six modes exit 0; `--d32 --standard` fails only on the three M8a rows; `--all` exits 0.
- **Walk:** red only at steering 16 (M4) and 18 (knock-on, M8b). skillRemediation reads 0.
- **Fixer's inventory:**
  - Re-scored: 394 drives, 4 fail, as reported.
  - No named wrong form blocks a right reply.
  - No accept form is a wrong answer in disguise.
- **The st1 failures ("ank", "number"):** these replies go to the model, not code. They are not read as an echo. Dry, she asks again. No script cure: the walk does not read a named wrong answer at an asked step (`check.mjs` line 1653). These rows are the walk's.
- **The changed s2 c3 simpler:** true over 3500. It now leads to 500, which the card takes.

## A
- **A1. s1 rem[0].then (key Yes): code marks some right replies wrong.**
  - "yeh sahi hai", "usne sahi likha" and "haanji" hear "Nahi, yeh theek nahi hai." (r0-r6, r8, r10; also after the Hindi form).
  - The Hindi form ("Kya yeh sahi hai?") invites "yeh sahi hai".
  - The accept list must take these forms.
- **A2. s3 c3 ("600 ya 60?"): "pehla wala" is marked wrong** (s3c3-r2). The accept list must take the first-option forms.
- **A3. s2 rem[0].then asks two questions but its key answers only one.**
  - It asks "4 kis jagah par hai? Uski value kitni hai?" (the Hindi form asks both too).
  - "hazaar ki jagah" answers the first question rightly and hears "Nahi, yeh theek nahi hai." (s2r0t-w0, w1).
  - It must ask only what its key answers (R3: do not widen the accept list).

## B
- **B1. s2 e2: "200 wala" (the left number) hears "200 wala sahi nahi hai."** (e2-r8)

## C
- **C1. Right forms that go to the model:**
  - s1 c3: "theek nahi bola", "usne galat bola", "nahi, chaudah", "nahi, 8614 hai";
  - s2 c3: "galat baat hai", "nahi, value 500 hai";
  - e2: "left number ka", "pehle number ka";
  - rem[0].then: "haan, yeh sahi hai".
- **C2. rem[0].then: "galat likha", "sahi nahi likha" and "wahi nahi hai" go to the model.** They are named nowhere.
- **C3. A reply that says several numbers ("4 7 1 5", "5 dahai yaani 50") is heard as no single answer.** This is the walk's.

## The seventh reader's rows
| Row | Verdict | Where |
|---|---|---|
| A1 | cured for its forms; the same kind stands (A1) | inv-r0 |
| A2 | cured | inv-c3 r1, r3; inv-s2c3 r1, r2 |
| C1 | cured for its forms; the kind stands (C1) | inv-c3, inv-s2c3, inv-r0 w13 |

Ready for a judged run: no. A1, A2 and A3 stand in the way.
