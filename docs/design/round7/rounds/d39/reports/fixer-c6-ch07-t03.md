# Fixer d39: c6-maths-ch07-t03 (staged)

Script commit `b49c1dafe`. Rows are from my walk after the fix.

| Finding | Fixed | Heard |
|---|---|---|
| 1 A s1 rem[0].say | "Chahe kaato ya milao…" → "Pehli patti 2/3 hai. Doosri mein har hissa 2 mein kata: kul 3 se 6, rangeen 2 se 4, toh 4/6. Do-do hisse milao toh 4/6 phir 2/3 ho jaata hai." Speaks the board, reads the join back (Pass 5), no then-key | steady 4, stuck 34, offtopic 4, steering 10 |
| 2 B then.simpler | "…dobara gino…" → "Pehli patti ke har hisse ke neeche doosri patti ke do chhote hisse hain, yaani har hissa dugna hua. Isliye 5/6 ka neeche bhi dugna hota hai, aur upar bhi dugna." | steady 8, stuck 38, steering 16 (split, bars left) |
| 3 B s3 rem[1].say | → "Pehli patti mein 12 mein se 9 rangeen, doosri mein 4 mein se 3. Numbers alag, par rang dono mein ek hi jagah tak hai. …" sayAlt → dividing 9/12 by 3 to 3/4 | not reached |
| 4 B s2 e[1].viewCaption | → "Yahan 2/3 dikh raha hai: 10/15 ke hisse paanch-paanch milkar 3 mein se 2 bante hain." | not reached |
| s3 rem[0].sayAlt "Upar" | → "Seedhi ke aakhri dande tak…" | not reached |
| Help at 5/6 alike | row 2 gives a new handle | stuck 36–42 |
| s1 bridge simpler | → "Aage yeh ginti bina patti banaye, sirf numbers se nikalenge." | not reached |
| Main: s1 e[0] simpler | → "Socho, ek hissa 3 chhote hisse ban gaya. Toh poori patti mein 4 baar 3 hisse hain, aur rangeen 3 baar 3: yahi naya bhinn hai." | stuck 8, steering 8 |
| Main: close + card | answer → "6/8 aur 9/12, dono 4 mein se 3: rang barabar."; why → "ek size ke hisson mein hi ginti milti hai". Words 70/72/71/71 → 60/62/61/61 | steady 26, stuck 52, offtopic 20, steering 38 |
| R1 acks | Already fit R1 (noting / thanks / either). Not changed | |

I read every remediation say against its board. The two that did not name their drawing were s1 rem[0] and s3 rem[1], both fixed.

**C findings.** Fixed: "baant" → "bhaag", and the s3 rem[0].simpler no longer says "factor dekho". Left: the 15/20 label, because the checker warns on "3/4 = 15/20"; the s3 step board (the walk's); the dead step whyAlts.

**Keys re-solved, all unchanged:** 10/12, 9/12, same, 8/11, 2/5, 3.

**Checks.**
- The checker exits 0 in plain, `--standard` and `--d36`. Its output differs from HEAD only in remediation word counts.
- `--all` exits 1 on c5-maths-ch02-t03, another agent's uncommitted file.
- The walk exits 0. `check-run` exits 0 with every gated predicate 0 and the same 13 pending as before.
- Of the four test files, three tests fail, none from this script: d32-lists on c4-ch01-t02, and the P6 and Studio-014 tests on live pilots. `d32Errors` on this script gives [].

**Live board rules.** I ran `r7-board-ref` from a symlink mirror with this script among the live scripts: 17/17 pass, including the SC2 and director5 loops.

**Boards:** none changed.

**Commits:** `b49c1dafe`, `10afaf37e`.

**A second reader should hear first:** steady 4, stuck 34–42, steering 8, steady 26.

## For the walk order
- A help turn that ends "Ab tum batao, main sun rahi hoon." with the question not said: steady 8, stuck 38, steering 22.
- An ack that names "mushkil", chosen by the kind of reply (R1).
- Close and card are still about 61 words. "Toh poora jawab:" and the lead-in are the walk's.
