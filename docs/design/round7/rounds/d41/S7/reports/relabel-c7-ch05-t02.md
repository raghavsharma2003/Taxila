# Relabel read, c7-ch05-t02 (fixer pass 61329a5df, ruling S12)

Heard: the diff of s1 and s2 remediation[0].then. Walk `/tmp/claude-0/s/312180774066/scratchpad/s7/rl-c7-ch05-t02/walk/`: steady 10–12 and 56–58, stuck 36–44, steering 26–28, offtopic 66–70; gate red only on steering 16/18 (M4). Drives in `drives.json` and `drives2.json` beside it: a miss, "pata nahi" ×6, Hindi, picture, "samajh nahi aaya", English wrong answer.

Solved: s1 is doosri jodi (2 cm everywhere; pehli 3 then 4 cm). s2 is doosri crossing (90°; pehli 85°). Keys right. Every board, picture and answer-board puts pehli left and doosri right. Told answers (stuck 44; drives s1 14, s2 40) say the key and why. No help names the key.

## A
- **A1** (drive s2-hindi-jagah 34–38). Hindi form: "Perpendicular kaunsi jagah hai, pehli ya doosri?". Child: "doosri jagah". Graded "other". Row 36 re-asks with "ab pehle wale sawaal ko phir se dekhte hain"; row 38 helps as if she were wrong. The Hindi form must name the options as the board does ("crossing"), or the card must accept the words it asks with.

## B
- **B1** (drive s2-pehli 33–42). Child: "pehli". The prompt's colons make `optionsIn` read its options as "Perpendicular kaunsi, pehli" and "doosri". So "pehli" and "pehli wali" go to the model. Rows 34–42 re-ask, help, then tell the key; none says she was wrong. At s1, "pehli" is graded wrong (drive s1-pehli 8). The s2 prompt's last question must parse to pehli/doosri, as s1's does.

## C
- **C1** (steady 12, offtopic 70): "…pehli ka 85°. Achha, ab pehle wale sawaal…": "pehli" and "pehle wale" in one breath (joint).
- **C2** (offtopic 66): "Ek doosri tarah se… Doosri: dono tirchhi": "doosri" twice, two meanings (joint).

No earlier reader rows on this pass.

**Ready for a judged run: no** (A1, B1).
