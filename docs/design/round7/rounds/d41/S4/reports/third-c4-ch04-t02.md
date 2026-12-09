# Third read: c4-ch04-t02 (staged), round d41 S4

Diff 22590a25e..cc67986e3 (a11a07880, cc67986e3). Walk `/tmp/claude-0/s/270297527662/scratchpad/d41/r3-c4-ch04-t02/m/`:
matrix 0, check 0, gated 0 (pending as the fixer's). Seven modes: rc 0. Fixer's inventory sampled with its evaluator
over every card (`inv/` 590, `inv2/` 286): each right form correct. My drives (`…/r3-c4-ch04-t02/drv/out/`, 220
lessons, plain and after the Hindi form): 44 right-side forms inside M16 missed.

## A
**A1. s1 c3: right corrections marked wrong by code.** "4310 aage hai" (the Hindi form's own verb) and "4310 zyada hai"
→ "Nahi, yeh jawab nahi hai." (drv s1c3-R3h, R1). Bare reask or false "pehle wale sawaal": "nahi, 4310 aage/zyada
hai", "(nahi,) 4287 bada nahi hai" (the question's adjective), "nahi, baat theek nahi hai", "Zoya galat hai".

**A2. s3 e1: the bare value marked wrong.** "7th nishaan", "saatwa" → "Nahi, yeh jawab nahi hai." (drv s3e1-R4, R2).

## B
**B1. Forms the card's own prompt, reask or Hindi form invite, unheard** (bare reask; after the Hindi form "Achha, ab
pehle wale sawaal ko phir se dekhte hain."):
- s1 e1 "doosre dibbe mein", "doosre mein motiyaan zyada hain"; e2 "Mohan ke zyada"; e3 "Neeli aage hai", "Neeli ke
  run zyada"
- s1 asked step "baayein se karni chahiye", "baayein ka milaunga"; own step "Sohan ka (score) bada hai"
- s1 c1 "pehle din badi thi"; c2 "Ravi ke (paise) zyada", "Ravi ke paas badi rakam hai"; Gopi "Gopi zyada rakhta
  hai", "Gopi ke paas badi rakam hai"
- s3 e2 "1400 kam door padta hai"; c1 "2000 ke paas aata hai"; c2 "nahi, beech mein nahi aata" (the reask's verb),
  "nahi, sahi nahi hai", "(nahi,) galat rakha"
- teach-back "doosri mein badi hai"

## C
C1. s3 remediation: "0 se 1000 ka beech 500 hai", then "600 kahan aayega, 0 ke paas ya beech mein?" (steady 238): 600
sits just past the middle just heard.
C2. s3 own-step `why` ("4300 ko 4600 aur 4800 paar karke poori 7") is said nowhere; 4600 for nothing, "5000 tak" dropped.
C3. s1 own step: `simpler` and Hindi form both open "Hazaar aur sau barabar nikle", after step 1 told it.
C4. Named wrongs whose reason does not hear the pick: s3 own "4", s3 e1 "70".

Heard and true: s2 e1's named orders (inv2 s2e1-W0, W1); s3 e1 one question (steady 202); s3 own-step named wrongs
(inv2 s3own-W0); s2 remediation's order (offtopic 190). No accept form a wrong answer could say; no two-question card.

## Second reader's rows
| Row | Verdict | Row |
|---|---|---|
| A1 | its form cured; siblings not (new A1) | drv s1c3 |
| B1, B2, B3 | cured | steady 210; own-step picture; offtopic 190 |
| B4 | named forms cured (inv s1own-R6h, s1r0-R5h, s1r1-R3h, tb-R14h, s3e2-R3h); their other words not (new B1) | drv |
| B5 | named forms cured (inv s1c3, s3c2); siblings not (new A1, B1) | drv |

## For the walk order
- "Ab tum batao, main sun rahi hoon." with the question unsaid after the Hindi form, at whyAltAsHelp picks (inv2
  s2e1-W0h, s3e1-W0h, s3own-W0h).
- Asked steps: an unnamed wrong form is reasked with no verdict (inv s1step0-W3; inv2 s2step0-W0 "dahaai"), the model's
  live. A named one IS read ("Nahi, kuch aur hai." and the told step, inv s1step0-W0), so s2's step can name "dahaai".
- Teach-back Hindi form: teachbackKeyBoard, requestHelped, hindiNoFormNoLine fire though it is said (drv tb-R0h 50).
- M13 predicates: none fired on named wrong picks (gate over my drives and the fixer's s1 drives).
- pointNoFit, thenHelpOtherBoard, returnColdAfterVerdict (pending).

Ready for a judged run: no (A1, A2, B1)
