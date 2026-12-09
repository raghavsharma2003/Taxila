# Second read: c6-maths-ch07-t04 (c6-ch07-t04), round d41 S6

Heard: `git diff 598fbc81 69c622be` (the fixer's 8753d0bb and 69c622be), the asked worked steps included (M6). My walk
(scratch `S6/rr-c6-ch07-t04/walk`): matrix rc 0, check rc 1. The only gated red rows are steering 16 `noPictureThenBoard`
and `noPictureAfterView` (M2, unchanged since the cold read). Pending rows only: `vpcWhole` at steady 30 and stuck 56.
Checker: `--standard` 0. Plain and `--d36` give 9 rows each, all of them M1 quick-question rows. `--all` exits 0.

## Findings
- **A1. s3 `remediation[1].say`** (steady 70, after "3/10"): "…kam ho toh bhinn aadhe se kam, **warna zyada**." This
  is false when the top is exactly half the bottom. The tank card c1 asks exactly that case (4 of 8, key "bilkul
  aadha"), and it is said at steady 82. B3 was cured by something worse: the old line named both cases. The say must
  name the "more" case and leave the equal case out.
- **B1. s1 worked `why`**, in the close at steady 16, offtopic 16, stuck 22 and steering 32: "sabne utne hi hisse khaye,
  toh bade hisson wale ka cake zyada." "utne hi" refers to nothing: the 4 is not said. "…wale ka cake zyada" is heard as
  "his cake is bigger", but the cakes are one size. That is B9's fault, now in the close. At stuck 22 and steering 32 it
  comes before "Ravi ne sabse kam cake khaya", so nothing about eating has been said yet. The why must say 4 parts each,
  and that the one with bigger parts ate more.
- **B2. s2 `yourStep.whyAlt`** (no child reaches it). It is help for a second "dono barabar" or for "4/5" after m-gap is
  spent, and its reask follows in the same turn: "…5/6 aur 4/5 ko 30 ke hisson mein likho, tab farak gin kar
  dikhega." + "30 ke hisson mein likh kar batao…". That is the card's own instruction, said twice in one turn. The way
  into thirtieths (×5 and ×6) is only in `simpler`. The whyAlt must give that step, not the card again.
- **B3. s3 e2 `ask.hindi`** (no child): "…2/7, beech ki jagah 1/2 se aage hai ya peeche?" The `accept` list takes
  "pehle" but not "peeche". `classifyFast` returns no verdict for "peeche", "peeche hai" or "1/2 se peeche", so a right
  answer in the help's own word is left to the model. The hindi must ask in words that `accept` takes, or `accept` must
  take "peeche".
- C: `didFrames[2]` + `did` gives "Aaj ke bhinn ki tulna wale paath mein tumne … 1 litre se tulna ki" (tulna twice). Some
  lines read "3 aur 2 ko seedha tulna nahi kar sakte" and "har bottle ko … tulna karenge"; they should be "ki tulna".
  B10's longer point makes 68-word turns at steady 30 and stuck 56 (pending, not gated).
- Asked steps (M6): s1 is heard at steady 12–14, offtopic 10–14, steering 18–24 and stuck 16–20 (its no-picture line is
  the walk's). s2 is heard at steady 34–38: its board shows "neeche 6 / neeche 5", not the 30. s3 is heard at steady
  76–78. Each is true of its held board, none shows its key, and each `right` names the child's answer. The step keys
  Ravi, 30 and kam hold.
- Captions, from `captionViewOf` and `altCall` on the script as it is now: s2 e3's view is a 4-part bar with 3 shaded and
  a 6-part bar with 5 shaded. The teach-back's view is an 8-part bar and a 12-part bar. Both captions are true.
- The `wrap.ack` forms are unchanged. The new `tiredBye` (stuck 82, offtopic 80) and `afterKeyReturn` lines are sound.

## The first reader's rows
| Row | Verdict |
|---|---|
| A1 | Cured: the view and its caption agree (4 with 3, 6 with 5). Unreached. |
| A2 | The fixer is right. `altCall` draws a 5/12 bar, but `pictureTurn` lays out no view at any band (`captionViewOf` null). Under M3 the caption is dead text, and it is true of the held table. |
| A3 | Cured. Steady 66, held: a 7-gap line with 3/7 and 4/7. The hindi has a new accept gap (B3). |
| A4 | Cured: no board. The say names no number. |
| B1 | Cured. |
| B2 | Cured (stuck 2, steering 2, the cards). |
| B3 | Cured by something worse: A1. |
| B4 | s3 cured (steady 80). s1 is now said, but its reason is B1. |
| B5 | Cured. `classifyFast` grades "Anjali ne" as `wrongNamed` 1, so `walkRemedy` gives no remediation. The help is the child's own reason, then the reask. |
| B6 | Cured (steady 44, stuck 66, offtopic 52). |
| B7 | Cured (stuck 12, steering 10). |
| B8 | Not cured: B2. |
| B9 | Cured (stuck 20; the 4/11, 4/9, 4/7 tie at steady 12). |
| B10 | Cured (steady 30, stuck 56, offtopic 44, steering 48). |

## For the walk order
Steering 16 (M2). The pointNoFit and returnColdAfterVerdict rows are pending. "Ab tum batao" with the question left
unsaid: stuck 38, offtopic 30.

**Ready for a judged run: no.** A1 (s3 `remediation[1].say`, "warna zyada") stands in the way, with B1, B2 and B3.
