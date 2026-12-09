# Fixer report: c7-maths-ch02-t01 (c7-ch02-t01), second pass

Every row of `reread-c7-ch02-t01.md` is fixed; none is left. The script commit is 861c3309e. Changed fields are in
`S7/changes/c7-ch02-t01.md` under "Fixer, second pass". Walk: `.../s7/fixer-c7-ch02-t01/after2/`. The reader's drives,
re-run: `.../fixer-c7-ch02-t01/d`, `d2`, `d4`.

| # | fixed: old → new (where it is heard now) |
|---|---|
| A1 | Old: "pehle 35 aur 3 jodo, toh 190 aata hai: itne paise the hi nahi". New: "Pehle 35 + 3 = 38 jodo, phir 38 × 5 = 190 banta hai; par ₹35 aur ₹5 ke 3 sikke, yaani 15, milkar sirf 50 hain." The board now shows "Pehle jod: galat 35 + 3 = 38, 38 × 5 = 190" beside "Pehle guna: sahi 3 × 5 = 15, 35 + 15 = 50". Heard at d2 s3e1-550pn 107 and s3e2-pic 125. The remediation's `simpler`, which the walk also says at its follow-up card, is now true there too: "Guna wala block kahani mein ek saath aata hai: pehle uska daam nikalo, phir baaki number ke saath jodo." |
| B1 | The bottle board now has "zyada piya" on the left, matching the toffee card (37 taken) and Rani's card that it is said beside. The titles "Is/Us bottle se" and the caption name no side (steady 60, stuck 58, steering 50). |
| B2 | Step 3's told line was "…toh bracket ka bill ₹170." and is now "Andar 110 aur 60 judte hain: yahi bracket ka bill hai." The own step was "Toh ₹500 ke note mein se…" and is now "₹170 ka bill ₹500 ke note se chukaya: Raju ko kitne rupaye wapas milenge?" (steady 20, stuck 32). |
| B3 | The s3 own step now says "…board par ₹10 ka har note: har cousin ko kitne rupaye mile?" A new named wrong answer "4" says: "4 sirf har cousin ke note ginte hain; sawaal rupaye ka hai, aur har note ₹10 ka hai." Heard at steady 74 and d s3own-4. |
| B4 | The teach-back's accept list no longer takes the bare expressions "300 − 4 × 45"; every form left names Sonu. |
| B5 | Old: "₹15 ka ek samosa ke hisaab se…" (33 words). New: "₹15 wali cheez 4 baar aur ₹10 wali 3 baar li: poora hisaab guna aur jod se ek line mein kaise likhoge?" It keeps both prices and is under 50% overlap (stuck 10). |

**C findings:**
- Taken:
  - The remediation's follow-up card picture is now the book's 30 back 7.
  - "toh bracket ka bill ₹170. Toh…" is gone (B2).
  - c1's why is now "14 ghatta hai 90 mein se" (S3).
  - The follow-up card's why no longer opens on "nahi:".
- Left: "Poora jawab" still does not repeat the expression. An answer board that writes 500 − (2 × 55 + 3 × 20) is too long for `shape@1` (text_too_long), and saying it over a board that does not draw it breaks Learning 023 rule 1. The expression is drawn on step 2's result board.

**Keys solved again:**

| card | key |
|---|---|
| s1 own step | 330 |
| s3 own step | 40 (4 is the named wrong answer) |
| teach-back | Sonu |
| s3 remediation's follow-up card | nahi |
| s1 e1 | 4 × 15 + 3 × 10 |

**Checks:**
- Member copy, all seven modes: 0 each.
- Real checker: `--standard` 0; `--all` 0.
- Walk gate: matrix 0. The only gated rows are steering 16 and 18 (M4).
- Tests (cards-hear, d32-lists, picture-turn, board-ref, director20): 71 of 71 pass.

**The d3 tb-pic throw comes from the walk, not this script.** A second "picture dikhao" at the teach-back after its
`pictureBoard` throws at propose.js:746 ("B1: help (end:teachback, picture) said over compare@1 … not the board up").
The identical drive on c6-maths-ch07-t03 (`.../fixer-c7-ch02-t01/dref.json`) throws the same way. Without a teach-back
`pictureBoard` it does not throw, but it loops ("Iski aur koi tasveer…", 301 turns). This goes to the walk order with
the reader's `drive/d3.json`.

**For the walk order:** steering 16 and 18 (M4); stuck 32 (ownStepWorkedHelp); thenHelpOtherBoard; returnColdAfterVerdict; the teach-back picture throw.

**Commits:** 861c3309e (script and changes); this report in the next commit.

**A third reader should hear first:**
- d2 s3e1-550pn 107–113 (A1 and its follow-up card);
- stuck 58–62 and steering 50–54 (bottles);
- stuck 32 (B2);
- steady 74 and d s3own-4 (B3);
- stuck 10 (B5).
