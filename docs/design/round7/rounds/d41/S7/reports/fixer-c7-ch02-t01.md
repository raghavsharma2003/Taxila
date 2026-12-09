# Fixer report: c7-maths-ch02-t01 (c7-ch02-t01), first pass, round d41 S7

Every B of `reader-c7-ch02-t01.md` is fixed (none left), plus the M9 rows. Script commit 26804597d. Every changed
field is listed in `S7/changes/c7-ch02-t01.md` under "Fixer". Rows are from my walk:
`/tmp/claude-0/s/312180774066/scratchpad/s7/fixer-c7-ch02-t01/after/`.

| # | fixed: old → new (where it is heard now) |
|---|---|
| B1 | The pictures no longer draw the key. s1 c1 was "90 back 14" → now "30 back 7", the book's example (offtopic 26). The remediation's follow-up card was "42 back 20, 5" → now "20 back 5". s3 e2's A column was "₹30 × 4" → now "kitaab / 4, ₹30". |
| B2 | The three s1 worked steps now have `resultBoard`s (bill parts, expression, inside the bracket). The close's why was "bracket ne … ek saath note mein se ghataya" → now "dono daam guna se aaye, jod se bill bana, aur minus ne use note se hataya", heard at steady 22. |
| B3 | Sums are now always "pehla/doosra jod". Parts are named by their number: "23 wala hissa 24 hua … 48 wala hissa 47 hua" (steady 32, 38, 46). The e1 boards are titled "pehla" and "doosra", the own step's are "247 → 250" and "389 → 386", and c3's whyAlt names its parts the same way. The bottle board now reads left "kam piya", right "zyada piya". |
| B4 | "kam 30 hota hai" → "7 ghatana hai, 30 mein se". The close is now "9 ghatta hai 45 mein se, toh shuru 45 se" (steady 6, 14). |
| B5 | The why now says the key: "₹15 wale samose ka 4 × 15, ₹10 wali chai ka 3 × 10: 4 × 15 + 3 × 10" (stuck 36, steering 30, steady 6). |
| B6 | The s3 remediation now shows what goes wrong: "pehle 35 aur 3 jodo, toh 190 aata hai: itne paise the hi nahi. Guna pehle: 15, phir 35 + 15 = 50", with its own board. Its `simpler` is new. No child walks this remediation (see below). |
| B7 | s3's told step 2 now gives its why: "÷ 4 bracket ke poore jawab par lagta hai, sirf 20 par nahi" (steady 74). The s1 own step is now "Toh ₹500 ke note mein se Raju ko kitne rupaye wapas milenge?" (steady 20). |
| B8 | The s2 e1 Hindi form is now "Jode bina socho: 23 aur 48 milakar zyada hain, 24 aur 47 milakar, ya dono ek jitne?" (steady 36). |
| B9 | The s1 e1 card and its Hindi form now say ₹15 and ₹10 (steady 2). The hook was cut to 11 words to keep the first turn at 60/60. |
| B10 | The step-1 `right` is now "Haan, pehle poora bill: chawal ka 2 × 55 aur biscuit ka 3 × 20." (steady 20). |
| B11 | New teach-back: "Sonu ne ₹300 mein se ₹45 wali 4 copiyan li, Tina ne ₹300 mein se ₹46 wali 4 copiyan. Poora hisaab lagaye bina batao, kiske paas zyada paise bache?" The key is Sonu. It needs both skills: write each spend as an expression, then compare without working it out. Steady 80, 82. |
| M9 | Learning 023 rule 1, 9 rows. The s2 and s3 steps now have resultBoards that draw 3 and 160. The s1 own step is posed on `shape@1` (the ₹500 note, bill ₹170), and its answer board names 500 − 170 = 330. The s3 own step is posed on `equal-groups@1` (a heap of 16 ₹10 notes), and its answer board deals it 4 × 4, titled 160 ÷ 4 = 40. The two closes now say only what their boards draw. |

**C findings:**
- Taken:
  - the s2 e1 `pointAlt` no longer names a number line;
  - the s2 e2 and c2 reasons now go on to what is left;
  - "Kahani yeh hai:" replaces the bare label.
- Left:
  - the "Bill mein" label;
  - s3 e1's `wrongIfMis` ₹550 (its reask states 50 + 5 × 10);
  - the "Cricket mein … ginte ho?" return.

**Keys solved again:**

| card | key |
|---|---|
| s1 e1 | 4 × 15 + 3 × 10 |
| s1 e2 | 45 − 9 |
| s1 c1 | haan |
| s1 worked step 1 | poora bill |
| s1 own step | 330 |
| s2 e1 | barabar |
| s2 worked step 1 | 3 |
| s2 own step | barabar |
| s2 c1, c3 | unchanged |
| s3 e2 | A |
| s3 own step | 40 |
| s3 remediation's follow-up card | nahi |
| teach-back | Sonu (300 − 180 = 120 against 300 − 184 = 116) |

The changed Hindi forms are all at or under half of their card's content words.

**Checks:**
- **Member copy, all seven modes** (plain, `--standard`, `--d36`, `--d32` to `--d35`): 0 each.
- **Real `--standard`:** 0. The real plain mode fails only the 7 `quick` lines that membership removes.
- **`--all`:** exits 0.
- **Walk gate:** matrix 0. The only gated rows left are steering 16 and 18, the walk's (M4).
- **Tests** (script-cards-hear, d32-lists, picture-turn, board-ref, director20): 71 of 71 pass.

**Not heard in any child's walk:** the s3 remediation (B6) and the s1 own step's answer board. A driven lesson would hear them.

**Commits:** 26804597d (script and changes); this report is in the next commit.

**Rows a second reader should hear first:**
- steady 2–6, 14 (B9, B5, B4);
- steady 16–22 (the s1 worked example with its boards and its close);
- steady 32–46 (the s2 names);
- steady 72–76 (worked s3);
- steady 80–82 (the new teach-back);
- the s3 remediation's text and its 190 board, read directly from the script.
