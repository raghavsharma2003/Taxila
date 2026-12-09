# Fixer report: c5-maths-ch01-t01 (c5-ch01-t01), round d41, session S5

Every A and B from the reader is fixed; none is left. Row numbers are from my final walk, fw2.

| # | Fixed: old → new | Heard at |
|---|---|---|
| A1 | Removed "72,350" (s2.e1), "6,15,200" (s2.e2), "3,50,000" (s2.c1) and "3,04,050" (teach-back) from `accept`. `sameAnswer` now matches no key or accept form to a named wrong answer, except at the two C rows (left, below). | steady 47, 59 |
| B1 | s1.c2 board `lakh [do lakh] \| baaki [paanch hazaar, chaar sau]` → `lakh, hazaar [do lakh, paanch hazaar] \| baaki [chaar sau]`. The prompt now opens "Screen par lakh, hazaar aur baaki hissa likha hai." | steady 22, stuck 52 |
| B2 | s2.c1 board → `naam [lakh, hazaar, baaki] \| hissa [teen, pachaas, 000]`. The hint now names all three names before "har do naamon ke beech ek comma". | steady 58 |
| B3 | s3.e1 card board `Paanch ank/Chhah ank` → `pehla [8 9 0 0 0] \| doosra [1 1 0 0 0 0]`, unmarked. The prompt is now "…pehla 89,000 ya doosra 1,10,000?". The caption is true of this board. | steady 68, offtopic 74 |
| B4 | The left titles of the s2.e2 and s2.e3 boards changed "group" → "3,72,600" and "7,30,060". | steady 40, 48 |
| B5 | s2.c2 "A mein 460,500 aur B mein 4,60,500" → "Board par yahi number do tarah likha hai, A aur B mein." Its hindi and reask changed to match. | steady 60, offtopic 66 |
| B6 | The remediation say "Comma se pehle ke dono khaane hazaar ke hain" → "Ek comma ho toh uske pehle ka group hazaar ka hai; do commas hon toh sabse pehla group lakh ka." | steady 26, stuck 30, offtopic 8, steering 18 |
| B7 | Hook "…usse bade number ko naya khaana chahiye" → "Cricket stadium mein 45,000 log baithe hain: yeh number das-hazaar ke khaane tak jaata hai." (15 words; the first turn stays at 60/60) | all four, rows 2–4 |
| B8 | s1.e2 point now says "Comma se pehle ka 10 hazaar ke saath padhte hain, aur 0 khaali khaane ki jagah rakhta hai". | steady 10, stuck 14, offtopic 6, steering 12 |
| B9 | s2.e3's card is now a comma-placing question: "4 5 2 0 1 8 … kya 4 aur 5 ke beech comma aayega?" (key haan; the international grouping gives nahi). Its why, whyShort, simpler, hindi and reask were rewritten. s1's reasons were varied: c1, e2 and the follow-up card's why now read "60/50 ke baad comma hai…". | steady 48–51, steering 52–61 |
| B10 | s1.e1's ask.simpler no longer names the new place: "…number ko ek aur khaana chahiye. Woh khaana jodkar 9,999 ke baad wala number banao." | steady 4, stuck 8 |

**Walk-order rows made true at no cost (R4)**
- s1.e1 pointAlt now ends "…ek lakh; chaar ank ke sabse bade number ke saath bhi yahi hota hai".
- s1 worked `simpler` now ends "…aur phir poora number ankon mein likho".
- s2 worked `simpler` now ends "…phir har group ko uske naam ke saath padho".
- These are heard at steady 6, stuck 40 and offtopic 54.

**C findings**
- Fixed:
  - s2.c3's why no longer opens "naam se:".
  - s1's worked why no longer calls the lakh place empty.
  - s2.e3's simpler now says "Aakhri group, baaki, akela bolte hain".
  - s1's own step no longer says "commas ke saath", in its prompt, hindi or reask.
- Left:
  - s1's own step and s1.c2 still accept "1,07,040" and "2,05,400". Read comma-blind, these equal "107,040" and "205,400". The skill on these cards is the zeros, and no prompt there promises commas.
  - left/right and baayein/daayein are both still used.
  - s2's worked close still does not say 6,09,275 (authoredWhole needs the Hindi words).

**Keys to re-solve (S5-2)**: s2.e3 (new, haan), s2.c1, s2.c2, s3.e1 (new board), s1.c2 (new board), s1's own step.

**Checks**
- `--standard`: 0 errors.
- Plain and `--d36`: 8 errors each, all "every explain beat has a quick question" (passing under S5-4/M1).
- `--all`: exits 0.
- Walk: both rc 0, gated 0. Pending predicates: 15 (vpcWhole 4, pointNoFit 6, ownStepWorkedHelp 2, thenHelpOtherBoard 2, returnColdAfterVerdict 1).
- The four named tests: 58 of 58 pass.

**A second reader should hear first**
- steady 48–51: s2.e3's comma question and its help
- steady 58–61: s2.c1 and s2.c2
- steady 26: the remediation after a lakh miss
- steady 68: s3.e1 over its new board
- rows 2–4 of each child: the hook
