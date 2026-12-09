# Relabel read, c7-ch05-t02 (fixer pass 61329a5df, ruling S12)

Heard: that commit's diff (s1 and s2 remediation[0].then). Walk `/tmp/claude-0/s/312180774066/scratchpad/s7/rl-c7-ch05-t02/walk/`: steady 10–12 and 56–58, stuck 36–44, steering 26–28, offtopic 66–70; gate red only on steering 16/18 (M4). Drives `.../rl-c7-ch05-t02/drives.json` and `drives2.json`: a miss, "pata nahi" ×6, "Hindi mein bolo", "picture dikhao", "samajh nahi aaya", an English wrong answer.

Solved: s1 is doosri jodi (2 cm everywhere; pehli is 3 cm then 4 cm). s2 is doosri crossing (90°; pehli is 85°). Both keys are right. In every turn the board, picture and answer-board titles put pehli on the left and doosri on the right. The told answers (stuck 44; drives s1 14, s2 40) say the key and why. No help names the key.

## A
- **A1** (drive s2-hindi-jagah 34–38). The Hindi form asks "Perpendicular kaunsi jagah hai, pehli ya doosri?". The child says "doosri jagah". It is graded "other". Row 36 re-asks with "ab pehle wale sawaal ko phir se dekhte hain", and row 38 gives help as if she were wrong. The Hindi form must name the options as the board does ("crossing"), or the card must accept the answer in the words it asks with.

## B
- **B1** (drive s2-pehli 33–42). The child says "pehli". Because of the prompt's colons, `optionsIn` reads its options as "Perpendicular kaunsi, pehli" and "doosri". So "pehli" and "pehli wali" go to the model. Rows 34–42 re-ask, help, then tell the key, and none of them says she was wrong. At s1, "pehli" is graded wrong (drive s1-pehli 8). The s2 prompt's last question must parse to pehli/doosri, as s1's does.

## C
- **C1** (steady 12, offtopic 70): "…pehli ka 85°. Achha, ab pehle wale sawaal…" puts "pehli" and "pehle wale" in one breath (joint).
- **C2** (offtopic 66): "Ek doosri tarah se… Doosri: dono tirchhi" uses "doosri" twice in one turn with two meanings (joint).

This pass had no earlier reader rows.

**Ready for a judged run: no** (A1, B1).
