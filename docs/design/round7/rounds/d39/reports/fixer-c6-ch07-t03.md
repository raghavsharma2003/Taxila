# Fixer, round d39: c6-maths-ch07-t03 (staged, to go live)

Script commit `b49c1dafe`. Walk rows are `director` indices from my walk after the fix.

| Finding | Done (old → new) | Heard at |
|---|---|---|
| 1 A s1 rem[0].say | "Chahe kaato ya milao, har hissa badalta hai…" → "Pehli patti 2/3 hai. Doosri mein har hissa 2 mein kata: kul 3 se 6, rangeen 2 se 4, toh 4/6. Do-do hisse milao toh 4/6 phir 2/3 ho jaata hai." Names the drawing; the join is the strip read back (Pass 5); no then-key | steady 4, stuck 34, offtopic 4, steering 10 (own board from char 54) |
| 2 B s1 rem[0].then.simpler | "…saare hisse dobara gino…" → "Pehli patti ke har hisse ke neeche doosri patti ke do chhote hisse hain, yaani har hissa dugna hua. Isliye 5/6 ka neeche bhi dugna hota hai, aur upar bhi dugna." No count; a new handle (the aligned strips) | steady 8, stuck 38, steering 16 (split, bars held left) |
| 3 B s3 rem[1].say | "Hisse chhote kaato toh numbers bade…" → "Pehli patti mein 12 mein se 9 rangeen, doosri mein 4 mein se 3. Numbers alag, par rang dono mein ek hi jagah tak hai. Isliye rang ki tulna karo: dono ko lowest terms mein lao." sayAlt → the division 9/12 to 3/4. (Fractions written "12 mein se 9": the checker refuses "9/12" in a say over this then-board) | not reached |
| 4 B s2 e[1].viewCaption | "Board par baayein 10/15…" → "Yahan 2/3 dikh raha hai: 10/15 ke hisse paanch-paanch milkar 3 mein se 2 bante hain." No kind word: the checker's view for this board is none, the walk's `altCall` a 2/3 strip; true of both | not reached |
| Pass 1 B s3 rem[0].sayAlt "Upar" | → "Seedhi ke aakhri dande tak tab pahunchoge…" | not reached |
| Pass 5 B join served with a cut | in finding 1 | as 1 |
| Pass 5 B 5/6 help, three alike | finding 2 is now the alignment handle | stuck 36–42 |
| Pass 5 B s1 bridge simpler | 2nd sentence → "Aage yeh ginti bina patti banaye, sirf numbers se nikalenge." | not reached |
| Main: s1 e[0].ask.simpler | "Pehle socho … kul kitne … Phir rangeen…" → "Socho, ek hissa 3 chhote hisse ban gaya. Toh poori patti mein 4 baar 3 hisse hain, aur rangeen 3 baar 3: yahi naya bhinn hai." (times, not two counts) | stuck 8; steering 8 beside the hindi form |
| Main: worked close + card | answer → "6/8 aur 9/12, dono 4 mein se 3: rang barabar."; why → "ek size ke hisson mein hi ginti milti hai". Words per turn: 70/72/71/71 → 60/62/61/61 | steady 26, stuck 52, offtopic 20, steering 38; why said in all four |
| R1 wrap.ack | already fits R1: "Achha, samajh gayi." (noting, no thanks), "Theek hai, batane ke liye shukriya." (thanks), "Hmm, ab mujhe pata chal gaya." (either). Not changed | |

I read every remediation say against its board. s1 rem[1], s2 rem[0] and s2 rem[1], and s3 rem[0] already name their drawing. The two that did not are s1 rem[0] and s3 rem[1], both fixed above.

**C findings.** Fixed: "baant" → "bhaag" in the s2 bridge simpler. s3 rem[0].simpler → "Har bhaag ke baad socho, dono numbers ka koi aur common factor hai kya; jab tak hai, bhaag karte raho." Left: the 15/20 answer board, because the checker warns on the label "3/4 = 15/20" (`fraction_bars_label_value`); the s3 own step's board, which is the walk's; the dead step whyAlts (checker F).

**Keys re-solved:** 10/12, 9/12, "the same" (6/8, 15/20), 8/11, 2/5, the s1 worked "3". All unchanged.

**Checks.** The checker passes in plain, `--standard` and `--d36` (staged prefix), exit 0. Its output differs from HEAD only in the remediation word counts. `--all` exits 1 on c5-maths-ch02-t03, another fixer's uncommitted file. The walk exits 0. `check-run` exits 0 with every gated predicate 0 and the same 13 pending as before. Of the 4 test files, 3 fail: d32-lists on c4-ch01-t02, and two P6/Studio-014 counts on the live pilots. None of the three is from this script. `d32Errors` on this script gives [] (plain and forced).

**Live board rules.** I ran `tests/r7-board-ref.test.mjs` from a symlink mirror with this script in `data/lesson-scripts` beside the six live scripts: 17/17 pass, including the SC2 loop and the director5 misses loop. With the script alone, SC2 passes; director5 fails only on its total of at least 45 boards.

**Boards changed:** none.

**Commits:** `b49c1dafe` (script), plus this report's commit.

**A second reader should hear first:** steady 4 and stuck 34 (the new say, then the card), stuck 36–42 (four help wordings in a row), steering 8, steady 26.

## For the walk order
- A help turn ending "Ab tum batao, main sun rahi hoon." / "Jo bhi socha hai, woh bol do." with the question not said: steady 8, stuck 38, steering 22.
- A goodbye reply that names "mushkil" when the child found it hard, chosen by kind of reply (R1).
- Close and card are still about 61 words. "Toh poora jawab:" and the lead-in are the walk's.
