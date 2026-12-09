# Second read: c6-maths-ch07-t04, round d41 S6

Heard: `git diff 598fbc81 69c622be` (asked steps included). Walk (`S6/rr-c6-ch07-t04/walk`): matrix rc 0, check rc 1. The
only gated red rows are steering 16 `noPictureThenBoard` and `noPictureAfterView` (M2). Checker: `--standard` 0. Plain
and `--d36` give 9 M1 quick-question rows each. `--all` gives 0.

## Findings
- **A1. s3 `remediation[1].say`** (steady 70, after "3/10"): "…kam ho toh bhinn aadhe se kam, **warna zyada**." This is
  false when the top is exactly half the bottom. Tank card c1 (4 of 8, key "bilkul aadha") asks that case at steady 82.
  B3 was cured by something worse. The say must name the "more" case, not "otherwise".
- **B1. s1 worked `why`** (steady 16, offtopic 16, stuck 22, steering 32): "sabne utne hi hisse khaye, toh bade hisson
  wale ka cake zyada." "utne hi" points at nothing: the 4 is unsaid. "…ka cake zyada" is heard as "his cake is bigger",
  though the cakes are one size (B9's fault, now in the close). At stuck 22 and steering 32 it comes before anything is
  said about eating. It must say 4 parts each, and that he ate more.
- **B2. s2 `yourStep.whyAlt`** (unreached). It is the help for a second "dono barabar" or for "4/5", and its reask follows
  in the same turn: "…5/6 aur 4/5 ko 30 ke hisson mein likho, tab farak gin kar dikhega." + "30 ke hisson mein likh kar
  batao…". That is the card's own instruction, said twice. Only `simpler` holds the way in (×5, ×6). The whyAlt must give
  that step.
- **B3. s3 e2 `ask.hindi`** (unreached): "…beech ki jagah 1/2 se aage hai ya peeche?" `accept` takes "pehle" but not
  "peeche". `classifyFast` gives no verdict for "peeche" or "1/2 se peeche". The hindi must ask in accepted words, or
  `accept` must take "peeche".
- C: `didFrames[2]` + `did` says "tulna" twice in one sentence. Two lines say "ko … tulna nahi kar sakte" and "ko …
  tulna karenge" where "ki tulna" is meant. B10's longer point makes 68-word turns at steady 30 and stuck 56 (`vpcWhole`,
  pending).
- Asked steps (M6): s1 at steady 12–14, offtopic 10–14, steering 18–24 and stuck 16–20. s2 at steady 34–38, where the
  board shows "neeche 6 / neeche 5", not 30. s3 at steady 76–78. Each is true of its held board, none shows its key, and
  each `right` names the child's answer. The keys Ravi, 30 and kam hold.
- `tiredBye` (stuck 82) and `afterKeyReturn` are sound. `wrap.ack` is unchanged.

## The first reader's rows
| Row | Verdict |
|---|---|
| A1 | Cured: `captionViewOf` draws a 4-part bar (3 shaded) and a 6-part bar (5 shaded), and the caption says so. |
| A2 | The fixer is right. `altCall` draws a 5/12 bar, but `pictureTurn` lays out no view at any band (`captionViewOf` null). Under M3 the caption is dead text, and it is true of the held table. |
| A3 | Cured (steady 66, held: the 7-gap line with 3/7 and 4/7). See B3. |
| A4 | Cured: no board, and the say names no numbers. |
| B1 | Cured: the view is 8-part and 12-part bars, and the caption names both. |
| B2 | Cured (stuck 2, steering 2). |
| B3 | Cured by something worse: A1. |
| B4 | s3 cured (steady 80). s1 is said now, but see B1. |
| B5 | Cured: "Anjali ne" is graded `wrongNamed` 1, so `walkRemedy` gives no remediation, and her own reason is said. |
| B6 | Cured (steady 44, stuck 66, offtopic 52). |
| B7 | Cured (stuck 12, steering 10). |
| B8 | Not cured: see B2. |
| B9 | Cured (stuck 20, steady 12). |
| B10 | Cured (steady 30, stuck 56, offtopic 44, steering 48). |

For the walk order: steering 16 (M2). "Ab tum batao" at stuck 38 and offtopic 30.

**Ready for a judged run: no.** A1 stands in the way, with B1, B2 and B3.
