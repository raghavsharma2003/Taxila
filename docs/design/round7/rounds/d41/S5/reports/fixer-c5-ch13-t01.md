# Fixer pass 1: c5-maths-ch13-t01 (c5-ch13-t01), d41 S5

I fixed every A and B the reader raised (a9a586d2) and left none. Rows below are from my walk at `…/a-c5-ch13-t01/f1/m`.

## A findings
| # | Fix | Heard at |
|---|---|---|
| A1 | `steps[1].told` now says "…toh gullak mein ₹56 ho jaate hain." `resultBoard` is a 0–56 scale. | steady 20, stuck 37, offtopic 23 |
| A2 | The own step now says "Ab mendhak ki 6 wali aur tidde ki 8 wali list aage badhao. …", and `hindi` carries 6 and 8 too. | offtopic 61, and 67 (way back from 6/14) |
| A3 | Added accepts: s1 e3 "girega" and "haan, 100 par girega"; s1 c2 "haan rehte hain"; s2 c3 "18 aur 36". All now probe correct. | offtopic 20 ("haan, girega") |
| A4 | rem0.then now says "6 ke multiples laal list mein, 14 ke hara list mein. Sabse pehla number kaunsa hai jo dono list mein hai?". The why and `viewCaption` now name the lists. `hindi` names colours with no chart. | offtopic 63–67 |
| A5 | New M10 pictures, each another number named in its caption: s1 own step: day 5, ₹40 (5×8 groups); s1 c3: 7 × 1, 7 × 2; s1 rem0.then: the 6-frog; s2 c2: 3 and 5 lists; s2 rem1.then: the 5-frog. | offtopic 27 |

## B findings
| # | Fix |
|---|---|
| B1 | The point now introduces its frog: "Dekho, ek mendhak 4-4 koodta hai: 4, 8, 12 aur 16 par girta hai. …" T36 is 58 of 60. |
| B2 | s3 e1 now asks "12 minute ke baad, yeh dono ghantiyan agli baar kitne minute par saath bajengi?" `hindi` carries 12. "12" probes incorrect. |
| B3 | rem1.say is now "Ginti mein aakhri number nahi hota: kisi bhi number ke baad agla aa jaata hai. …". `sayAlt` is now 7 × 50 = 350, then 357. A say must not name numbers its then-board lacks, which ruled out 1000/1001. |
| B4 | The rem1.then why is now "60 + 6 = 66, toh list 60 ke aage bhi chalti hai". |
| B5 | e2.simpler now says the lists go on past 50 and to carry both on. No 100, and no undrawn numbers (checker). |
| B6 | The s2 own-step simpler is now true of its 6-tick board: "Board par mendhak ke 6-6 wale nishaan hain. Har nishaan ko dekho ki woh 8 ki ginti mein bhi aata hai ya nahi; …" |
| B7 | Two `hindi` forms change "2 wala nishaan" and "3 wale nishaan" to "theek 2/3 par". |
| B8 | s3 c1 now says "lights", c3 says "ghantiyan", and "agla mel" is now "dobara ek saath" in c1, c2, c3 and rem0.then. |
| B9 | s2 rem0.simpler is now "4 ki ginti aur 6 ki ginti 12 par hi mil jaati hain, 4 × 6 se kaafi pehle." |
| B10 | The s3 own-step simpler now counts the days from 1 June until 20 are done. |
| B11 | Every caption now says "Yeh ek doosra … hai" and names the number: s1 c1 (6), s1 c2 (90), s1 rem1.then (5 × 10, 5 × 11), s2 c1 (boxes of 4 and 6), s2 c3 (2 and 7), s2 rem0.then (2 and 5). |

Question 1: I dropped `targets` and `wrongIfMis` from s3's own step. "11 July" now goes to the model.

C findings: I fixed s1 c2's `viewCaption`. I left "pehla common number" and "common factor", and the D/P lines are the checker's to decide.

## PICTURE_NONE
None. Every picture shows another number. The topic needs no entry.

## Checks
| mode | before | after |
|---|---|---|
| plain | 7 quick | 7 quick |
| --d36 | 7 quick | 7 quick |
| --standard, --d32, --d33, --d34, --d35 | 0 | 0 |

- `--all` exits 0.
- Walk gate: matrix 0 and check 1, with only the five rows that are the walk's (M4): steady 10 keyWithWordingUnsaid, and steering 16/18 orderParts, partOnce, pictureDrawn and orderDisplaced.
- Pending rows: 14 → 12.
- Four tests: 57 pass and 1 fails. The failure is d32-lists "D32_READY and D32_PICTURES_READY hold the same nine topics". It reads the lists in check.mjs, not this script.

## Blind solve
S5 needs to solve these again:
- s2 rem0.then (42), reworded;
- s3 e1 (24), reworded;
- s2's own step (24), reworded;
- s1 rem1's then-card.

## Second reader should hear first
- offtopic 13 (rem1.say)
- offtopic 23 and stuck 37 (₹56)
- offtopic 61–67 (s2's own step and rem0.then)
- offtopic 27 (picture)
- steady s3 e1
- steering 12–18

## Second pass (reread 79cde41c; pass 1 was commit b88d3356)
Rows: walk `…/a-c5-ch13-t01/f2/m`; the reader's drives re-run in `d/` and `d2/`.

| # | Fixed | Heard |
|---|---|---|
| A1 | s3 e1 now asks from the start: "Abhi se gino: 12 ke baad dono ghantiyan kaunse minute par phir saath bajengi?" The reask and `hindi` ask the same way ("kaunse minute par", "shuru se ginkar"). | d/s3e1 41 and steady s3 e1 |
| B1 | s1 rem1 `sayAlt` is now the times table past 10: "Pahada 10 par nahi rukta: 2 × 10 = 20 ke baad 2 × 11 = 22 aur 2 × 12 = 24 bhi hote hain." | stuck 27, after "koi nahi" |
| B2 | s2 e2.simpler: "10 ke saare multiples ke aakhir mein shunya hota hai. 25 ki ginti mein 50 ke baad agla aisa number dhoondho." | steady 47, then "one hundred" |
| B3 | s2 rem0.simpler: "12 kele 4-4 ke guchchhon mein bhi poore bant jaate hain aur 6-6 ke guchchhon mein bhi; …" | d/s2rem0b 35, after `sayAlt` at 33 |
| B4 | rem0.then `hindi`: "Laal list mein 6 ki ginti, hari list mein 14 ki ginti. …" Also "hara" → "hari" in the prompt, why, `viewCaption` and board titles. | d/s2rem0 |
| B5, B6 | I dropped the pictures from s1 c2, s1 rem0.then, s2 c2 and s2 rem1.then. They are listed below. | --d32 |

**Probes (S5-5):**
- s3 e1: "24", "24 minute par" and "24 ve minute par" grade correct. "12" and "36" grade incorrect.
- "aur 12 minute baad" still grades incorrect, but it is no longer an answer to the asking as it stands.
- s2 rem0.then, s2 e2 and s3 c3 are unchanged in grading.

**C findings fixed:**
- s1 c1's picture sides are labelled "6 ko baantne wale" and "6 ki ginti".
- The s1 own-step simpler no longer repeats 48→56: "Board par dekho: 50 kisi nishaan par hai, ya do nishaanon ke beech."
- The s3 own-step simpler now says "1 June ko mat gino: …".
- s3 c3 `hindi` now says "baji" and "50 minute".
- s3 e1 `hindi` no longer says "agla milan".

**PICTURE_NONE (for main):**
- s1/c2: any drawing of the count by 3 going on gives "haan".
- s1/remediation[0].then: hops start at the jump, so no smaller number is ever landed on, and the picture gives "nahi".
- s2/c2: lists drawn from their starts show nothing below them, and the picture gives "nahi".
- s2/remediation[1].then: the same as s1/remediation[0].then.

So the topic joins D32_PICTURES_READY at main's merge.

**Checks:**
- --standard, --d33, --d34 and --d35 pass with 0.
- --d32 shows only the four PICTURE_NONE cards.
- plain and --d36 show only the 7 quick-question lines.
- `--all` exits 0.
- Gate: the five walk rows only. Pending rows: 12.

**Blind solve (S5):** s3 e1 (reworded) and s2 rem0.then (reworded).

## Third pass (third read eeed3b4d)
Rows: walk `…/a-c5-ch13-t01/f3/m`; the reader's three drive files re-run into `p3d1`–`p3d3`. I changed only the fields below.

| # | Fixed | Heard |
|---|---|---|
| A1' | s3 e1 now accepts the ordinal forms "chaubeesve minute par", "24th", "24th minute" and "chaubeesve". Under M16 it also accepts the invited "24 minute par" and "24ve minute par". All probe correct; "12th" and "barahve minute par" grade incorrect. | p3d3 |
| B3 | s2 rem0.simpler is another way in, from the product downwards: "Guna se neeche bhi jaancho: 4 × 6 ka aadha 12 hai, aur 12 tak 4 bhi pahunchta hai aur 6 bhi." | p3d1/s2rem0b 35, after `sayAlt` at 33 |
| B7 | The s2 rem0.then picture is now 9 and 15: Laal 9…45, Hari 15, 30, 45. Its caption says "…dono 45 par milte hain, 9 × 15 se kaafi pehle". The pair meets before its product and shares no 2 with 6 and 14. | p3d1/s2rem0 33 |

**C findings fixed:**
- The "hara" caption is gone, replaced by the new caption.
- s1 c1's picture now has "6 ke multiples" on the left and "6 ko baantne wale" on the right, the opposite side from List B. (p3d1/s1c2-pic 15)
- s3 e1.simpler now carries the lists past 12 with no new numbers: "12 ke baad ghanti A ki list mein 4-4 aur ghanti B ki list mein 6-6 jodte jao, …" Naming 16, 20 and 18 fails the checker. (p3d3/e1c13 41)

**Probes:**
- s1 c1: "B" and "List B" grade correct; "A" grades as the misconception.
- s2 rem0.then: "42" grades correct; "84" grades as the misconception.

**Replies the grader marks wrong (M16):**
- s3 e1: "aur 12 minute baad", which counts from 12 and so answers another question. "24 minute baad" goes to the model.

**Checks:**
- --standard, --d33, --d34 and --d35 show 0 errors.
- --d32 shows only the four PICTURE_NONE cards.
- Plain and --d36 show only the 7 quick-question lines.
- `--all` exits 0.
- Walk gate: only the five walk rows.

**Blind solve (S5):** no key changed.

## Fourth pass (fourth read 83b8e270)
| # | Fixed | Heard |
|---|---|---|
| B3' | s2 rem0.simpler no longer uses the halving shortcut. It now carries one list and checks each number against the other, a method true in general that does no operation on the product: "Badi wali list se shuru karo: 6, phir 12. Har number par dekho ki woh 4 ki list mein hai ya nahi; 12 pehla aisa number hai." | drive s2rem0b row 35 (`…/a-c5-ch13-t01/p4d`), after `sayAlt` at 33 |
| C | s3 e1 now also accepts "chaubeeswe minute par" and "twenty fourth". Both probe correct, and "twelfth" probes incorrect. | probe |

s2 rem0.then grades as before: 42 is correct and 84 is the misconception. I changed no key and no other field.

**Checks:**
- --standard, --d33, --d34 and --d35 show 0 errors.
- --d32 shows only the four PICTURE_NONE cards.
- Plain and --d36 show only the 7 quick-question lines.
- `--all` exits 0.
- Walk gate (`f4`): only the five walk rows.

## Fifth pass (M16–M18 sample, 5ce401a0)
- **A fixed:** s3's own step no longer accepts the bare "21". "21 July" and "21 May" now go to the model, and "21 June" grades correct.
- **Misses fixed (M18):**
  - s1 e3 accepts "100 par girega"; "nahi girega" goes to the model.
  - s1 c2 accepts "aate rehte hain" and "aate hain"; "nahi aate" goes to the model and "ruk jaate hain" grades incorrect.
  - s2 c2 accepts "2 factor hai"; "2 (common) multiple hai" grades incorrect.
- **Re-solve:** every key stands: 21 June, Yes, Yes, No.
- **G4 copy:** run with line 293's assert on, 24 pass, and no row from this script.
- **Checks:**
  - plain, --d36, --standard, --d33, --d34 and --d35 all pass with 0;
  - --d32 shows the 4 PICTURE_NONE cards only;
  - `--all` exits 0;
  - the walk gate shows only the five walk rows.

## Sixth pass (sample d, fa17e9a07)
- **New accept forms (the 9 the script invites):**
  - s1 e3: "pahunchega", "haan pahunchega", "aayega", "haan, 100 par aayega" and "haan, theek 100 par girega";
  - s1 c2: "chalti rahegi" and "haan, chalti rahegi";
  - s1 own step: "do nishaanon ke beech" and "beech mein hai".
- **Hindi forms (A.1):** 019 A.1 then refused the s1 e3 and s1 c2 `hindi`, because each used an accepted verb. Each now uses the prompt's verb instead, "girega" and "aate rehte hain", with c2 rewritten so that at most half its content words are the card's.
- **Number spellings:** "chhiyasat", "athara", "attharah", "athara par", "chobis", "beyalis" and "chattis", each on its card.
- **Probes:** every new form grades correct. "nahi …" replies grade as the misconception or go to the model; "ruk jaayegi", "nishaan par hai" and "saath" grade incorrect. Every key stands.
- **Checks:**
  - G4 copy (assert on): 24 pass, no row from this script;
  - six modes 0, and --d32 shows the 4 PICTURE_NONE cards only;
  - `--all` exits 0;
  - the walk gate shows only the five walk rows.

## Seventh pass (sample e, a7943be93; M20, M21)
- **M18 removals:** the bare "2 factor hai" at s2 c2 now grades incorrect, and "nahi, 2 factor hai" still grades correct. "21 tareekh" at s3's own step now goes to the model.
- **s1 e3's Hindi form:** reworded without "ek din", keeping "girega".
- **Accepted:**
  - s1 e3: "haan aayega" and "100 par aayega".
  - s1 c2: "chalti rehti hai", "rehte hain" and "aate rahenge". c2's simpler is reworded so it no longer names "chalti rehti hai" (020 rule 10).
  - Wrong replies go to the model or grade incorrect.
- **Number spellings:** I had added them on every card keyed 18, 20, 24, 36, 42, 48 or 66 before M21 arrived. M21 lets them stay. None is a wrong-side number.
- **M20:** s1 c1 now says "pehli list / doosri list" in the prompt, `hindi`, reask, why, boards and caption. The key is "doosri" and `wrongIfMis` is "pehli". Re-solved: the key stands as the second list. "doosri", "second" and their list forms grade correct; "pehli" grades as the misconception; "pehli list", "first", "1" and "2" go to the model.
- **Checks:**
  - G4 copy: 24 pass, no row from this script;
  - six modes 0, and --d32 shows the 4 PICTURE_NONE cards only;
  - `--all` exits 0;
  - the walk gate shows only the five walk rows.

## Eighth pass (sample f, 9b8aa5ba7)
- **s1 e3:** the Hindi form ("Jo 5-5 karke badhta hi jaaye, kya woh bilkul 100 par girega…") and the reask ("…kabhi theek 100 par girega…") now use the prompt's "100 par girega". The three missed forms are accepted. All "nahi …" replies go to the model or grade as the misconception.
- **s1 c2:** the reask is now one yes/no in the key's direction: "300 ke aage bhi kya 3 ki ginti mein multiples aate rehte hain, haan ya nahi?" A bare "haan" can only mean yes; "nahi" grades as the misconception. Heard in the walk.
- **M20, s3 e1:** "Ghanti A/B" is now "school ki ghanti / mandir ki ghanti" in the point, `pointAlt`, `simpler`, reasons, Hindi form, reask, boards and caption. The why names both bells for the answer board. Heard at steady s3 e1. 24 grades correct; 12, 48 and 36 grade incorrect.
- **C:** the s1 c1 Hindi form says "Pehli taraf".
- **Checks:**
  - G4 copy: 24 pass, no row from this script;
  - six modes 0, and --d32 shows the 4 PICTURE_NONE cards only;
  - `--all` exits 0;
  - the walk gate shows only the five walk rows.
