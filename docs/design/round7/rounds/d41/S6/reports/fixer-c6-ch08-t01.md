# Fixer: c6-maths-ch08-t01 (round d41, S6), after the cold read (06fb0174: 2 A, 11 B)

Built on 9199b99e. Walk of this pass: `/tmp/claude-0/s/046805458998/scratchpad/S6/author-c6-ch08-t01/fix5/`.

| finding | what I did |
|---|---|
| A1 s1 boards | The radius labels say "radius", "radius 7 cm" and "radius 11 cm", never OA. The worked problem now gives "radius 7 cm" and no OA. The told step is "AB mein centre O ke dono taraf ek-ek radius aata hai". The own step is "Har radius 7 cm hai. Toh poora AB kitne cm lamba hai?" (steady 9-12). |
| A2 s2 e3 answer board | The checker refuses an uneven answer board over a circle posing board ("give it its own unmarked board"), and an uneven posing board would show the key. So the card is now a compass that closes ("4 cm se simat kar 3 cm"), and its answer board is the slack circle (shape@1 circle + `slack`, `guide`, name "baad mein 3 cm"). That board draws the wrong shape truthfully. why, whyShort, whyAlt, simpler, hindi and reask now say "3 cm" / "simat" (steady 23-24). |
| B1 compare words | Every compare now uses "tulna karo": s2 c1, s3 e2, s3 c1, the s3 own-step simplers, the s3 step `do`s, s3 c1 `did` and `wrap.covered`. "milakar" stays only for adding. |
| B2 s3 e2 why | The why now says "isliye point andar hai". |
| B3 same sum | s1 e2 is now diameter → radius ("diameter AB 22 cm … radius?", 11 cm; 12 → 6 is kit item rl-o2). s2 e2 is now "Agar compass poora 14 cm khol do, toh bana circle kitne cm chauda hoga?" (28 cm, wrongIfMis 14 cm). |
| B4 closes | All three closes now say their reason (steady 12, 28, 38). s1 why: "diameter radius ka dugna hota hai, toh 2 × 7 = 14". s2: "16 ÷ 2 = 8, aur nok se pencil tak radius jitni doori chahiye". s3: "5 m, radius ke 4 m se zyada hai, toh G circle ke paar hai". The s3 answer is shortened and the directions are cut from s3 c1's prompt, so the close fits. |
| B5 s2 rem[1] | The say now names the mistake: "Khulaav badla toh doori badli, aur line gol nahi rahi." The then-card is a compass going 6 → 4 cm (key 2 cm; wrongIfMis "0", "koi fark nahi"), with a slack answer board, new sayAlt and simpler (offtopic 27-29). |
| B6 s1 rem[0] | e2's wrong answer is now doubling (44 cm), which the halving then-card refuses (52 is wrong). There is one fold only: the say no longer folds anything (steady 6). |
| B7 s1 e3 | The e3 simpler ends "Radius AB ka aadha hai, CD ka nahi." (stuck 14). The rem[1] simpler says "kisi aur chord ka nahi". "chhoo" became "guzre" in pointAlt and the step simpler. |
| B8 | The s3 rem[0] and rem[1] simplers are new ways in (where the string ends; the peg in the middle). |
| B9 | s1 e1's card says "har ek centre se 4 cm". s2 e1 says "3 cm khulaav se bane …". s2 e2 says 14. Their hindi forms carry the same numbers. |
| B10 | All the reader's invited forms are graded correct (driven). The rem[0] then-card's hindi now says "bana sakti hai", the card's own phrase, which is accepted; "ban sakta hai" stayed with the model and cannot be accepted, because the checker refuses accepting a phrase the card does not say. G4 wall: ok, 0 breaches. |
| B11 | Both bridges' simplers now open on what was learnt, in the present tense. No compass is claimed on the board. |

**C findings.** Fixed: "chhoo"/"guzarti"; s2 e3 "khul"/"khisak" (now "simat" throughout); the s2 worked `answer` (it no longer names steps nobody did). Left: "arc" over a board with no arc, and "ghera" meaning both edge and ring.

**Steering 16/18** stay under M4/M2. The cost: the steering child never hears e2's point, so never hears what a diameter is before its card.

## Changed fields by card id (re-solve these)
| card | fields | key |
|---|---|---|
| s1 e1 | prompt, reask, hindi, accept | 8 cm |
| s1 e2 | board, prompt, reask, hindi, key, accept, wrongIfMis, why, whyShort, whyAlt, answerBoard, pictureBoard, pictureCaption, simpler | **11 cm** |
| s1 e3 | simpler, pointAlt | 5 cm |
| s1 worked | board, problem, problemAlt, givens, simpler, answer, why, step 0 simpler, step 1 (all) | — |
| s1 own step | prompt, reask, hindi, simpler, why, whyAlt, answerBoard, pictureBoard | 14 cm |
| s1 c2 | accept | nahi |
| s1 rem0 / rem1 | say, simpler / simpler | — |
| s2 e1 | prompt, reask, hindi | 6 cm |
| s2 e2 | prompt, reask, hindi, key, accept, wrongIfMis, why, whyShort, whyAlt, answerBoard, pictureBoard, simpler | **28 cm** |
| s2 e3 | prompt, reask, hindi, why, whyShort, whyAlt, accept, answerBoard, simpler | nahi |
| s2 worked | answer, why | 8 cm |
| s2 c1, c2 | simpler / accept | — |
| s2 rem0 then | hindi, accept | haan |
| s2 rem1 | move, say, sayAlt, simpler; then: all | **2 cm** |
| s3 e2 | why, simpler | andar |
| s3 worked | answer, why, step `do`s, own-step simpler | bahar |
| s3 c1 | prompt, simpler, did, accept | nahi |
| s3 rem0, rem1 | simpler; then accept | — |

I re-solved every changed card by hand.

## Checks
- All five `--standard` modes are 0. Plain and `--d36` show the 8 M1 rows only. `--all` is 0.
- The four tests: 57/58. The failure is `d32-lists` (M14).
- Walk: matrix rc 0, check rc 1 on steering 16/18 only. Pending rows: 11.

## Rows a second reader should hear first (fix5)
1. steady 4-7: s1 e2 and its remediation.
2. steady 9-12 and stuck 16-27: the s1 worked example.
3. steady 22-24: s2 e2 and e3.
4. offtopic 26-29: s2 rem[1].
5. stuck 14: e3's second miss.
6. steady 28 and 38: the closes.
