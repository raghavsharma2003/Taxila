# Seventh read and M17 sample c: c5-maths-ch03-t02 (d41 S5)

The diff heard is 5680a648..46ce9952. The walk is `m17c/w` and the drives are in `m17c/d`: the Hindi form followed by "haan, paper corner jaise hain", "paper corner jaise" and "nahi"; bare "paper corner jaise"; "pata nahi" followed by a yes; and rem[0] reached from e2 with "right angle", then "B wali", the Hindi form with "b wali", "C wali" then B, and "A aur B wali" then B.

## The change heard
- **Walk.** All four children reach s1 e3: steady 45, stuck 47 and 65, offtopic 33 and 51, steering 51 and 57.
  - The tiles board comes in at "Tile ko…", including on the return after the kitaab card.
  - The prompt asks the right-angle question, and "yaani paper corner jaise hain" names its Hindi phrase.
  - The Hindi form asks "…paper corner jaise hain, haan ya nahi?". Both of its yes forms grade correct and lead to the close.
  - "nahi" leads to the kitaab remediation, then back to the card.
  - rem[0]: "B wali" and "b wali" grade correct, both plain and after the Hindi form. "C wali" hears C's own reason, and "A aur B wali" hears the two-corner reason.
- **Gated rows:** only steering 16 and stuck 52 (M4).
- **Checker:** plain shows only the 9 quick lines; --d36 shows those plus a T36 line within its limit (59/60); --d32 shows only the 4 PICTURE_NONE cards. --standard, --d33, --d34, --d35 and `--all` exit 0.
- **G4 wall** (S5's scratch copy): 24/24, with no row of this script.

**A:** none. **B:** none.

**C**
- C1. In the Hindi form, "koi kinaara seedha na dikhe" uses "seedha" in the sense of "seedhi tile" (upright). A child could hear it as "straight", which a square's edges always are.
- C2. The close "Sahi jawab, kyunki kone ab bhi right angle hain, kyunki tile wahi hai" has kyunki twice. This is the walk's lead before the why from fd6ebee3; it is not from this change and the sixth read heard it.
- C3. These are the grader's (M16):
  - "haan, khule hain", "khule hain" and "haan, pehle jaise" grade incorrect. "khule" is no longer invited.
  - "yes they are" and "haan woh hain" grade incorrect here and at s3 c1 alike.
  - "paper corner jaise hi hain" goes to the model.

## Sixth read's rows
| Row | Verdict |
|---|---|
| A1 | Cured: the card's own yes forms grade correct, plain and after the Hindi form |
| B1 | Cured: it asks for the right angle; the Hindi form's phrase is stated in the prompt and accepted |
| C1 | Left |
| C2 | Cured |
| C3 | Grader's, listed |

## M17 sample
**Coverage.** 249 in-scope replies over all 31 keyed cards: explain asks, asked steps, own steps, checks, remediation follow-ups and the teach-back. Graded with `classifyFast`, with targets built as the walk builds them and the teach-back as in `classify.js`.
- Forms included: options, Hindi-form and reask wording, help endings, bare values, yes/no with and without haan/nahi, and each named wrong answer and other option said the same ways.
- 130 replies are right and 119 wrong.

**Results**
- Right: 128 correct, 2 to the model (s3 step0 "utni hi", which the Hindi form invites; s1 step0 "patang ka kona"), 0 incorrect, 0 misconception.
- Wrong: 49 misconception, 19 incorrect, 51 to the model, 0 correct.
- **Misses: 0.**

**G4 batch.** 47 replies built on the accept forms, at s1 e3, rem0, rem1, own, s2 e3 and s3 c1:
- the denials: "ab bhi nahi", "paper corner jaise nahi", "hain nahi", "nahi rahenge";
- mixed picks: "A aur B wali", "B aur C wali", "teeno wale", "B wali nahi".

No wrong reply grades correct, and all 13 right forms grade correct.

**Accept forms a wrong-answer child could say:** none.
- The new e3 forms ("paper corner jaise", "haan, paper corner jaise") assert the key. The wrong side says "nahi" or "…nahi".
- "B wali"/"b wali" name only B; "C wali" is filed under C's named wrong answer.
- I checked the older forms too: s2 e3 "seedhi line hai", s2 rem0 "seedhi line", s3 c1 "dono acute" and s1 own "note aur deewar wale". Each one names the key.

Ready for a judged run: yes
