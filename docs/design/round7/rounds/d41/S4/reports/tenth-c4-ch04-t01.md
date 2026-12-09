# Tenth read: c4-ch04-t01 (staged), round d41 S4

Heard 8e1abd6e0..0069bae8c (72da071d0, 0069bae8c). Scratch: `d41/r10-c4-ch04-t01/` (`s/`, `s2/`, `probe/`).

- **Checker:** six modes exit 0. `--d32` fails only on the three M8a rows. `--all` exits 0.
- **Walk:** red only at steering 16 (M4) and steering 18 (knock-on, M8b), the same as the ninth read.
- **G4 wall** (`tests/r8-script-cards-hear.test.mjs`): 24/24 pass. Its G4 test does not load this script, so I ran its G4 logic on the script in `probe/`. It covers 30 cards, 516 right forms and 1054 wrong forms, with no breach.
- **M13:** s2 e2 "daayein wale number ka" gives skillRemediation (6 rows). These are order 057 A3's rows.

## A
- **A1. rem[0].then: the tail's bare "hai" and "sach" make a question read right.** These replies hear "Bilkul sahi" and the told reason, both plain and after the Hindi form (`s2/` q0-q7, 20/20):
  - "kya hai?"
  - "matlab kya hai?"
  - "hai?"
  - "hai na?"
  - "sach mein?"
  - "kya sach hai?"

  At 8e1abd6e0 every one of them read wrong. A doubting child ("sach mein?") is on the wrong side. Under M17 both forms fail the check and are removed.

## B (outside reply forms)
- **B1. rem[0].then's Hindi form ends on the prompt's own question word for word ("…Kya yeh sahi hai?").**
  - Gated reaskRunning and reaskSameAfterHelp fire at row 8 of every Hindi request at this card (29/29 Hindi drives; `s2/h-*`).
  - h-hh fires again at row 10.
  - It is the only such form in the script. The Hindi form must end on a question that is not the prompt's last sentence, and its accept list must take what it invites.

## Fresh sample (M17)
- **Tried:** 248 forms (163 right, 85 wrong), plain and after the Hindi form (496 drives, `s/`).
  - 14 are outside scope (below).
  - 112 equal a listed form.
- **Fresh in-scope forms:** 122 (70 right, 52 wrong). **Misses: 36**, each in both paths.
  - **s1 c3** (7): "usne theek nahi padha", "nahi, usne theek nahi padha", "usne sahi nahi padha", "padhna sahi nahi hai", "nahi, padhna sahi nahi hai", "forty galat hai", "nahi, forty nahi fourteen hai". These go to the model.
  - **rem[0].then, right side** (4), to the model: "haan, yeh sahi likha hai", "haan, seven thousand two hundred eighty-four hai", "haan, ankon mein sahi likha", "haan, yahi number hai".
  - **rem[0].then, wrong side** (5), no verdict: "sahi nahi", "yeh sahi nahi hai", "nahi, yeh sahi nahi hai", "yeh galat hai", "nahi, yeh galat hai".
  - **s2 c3** (4): "nahi, value 5 nahi hai", "nahi, aisa nahi hai", "baat theek nahi hai", "maan nahi sakte".
  - **"ke barabar"**, which the Hindi forms of s2 e1, s2 yourStep and s2 c1 invite ("kitne ke barabar hai?") (9):
    - Right replies to the model: "7000 ke barabar", "saat hazaar ke barabar hai", "70 ke barabar", "sattar ke barabar hai", "50 ke barabar", "pachaas ke barabar hai".
    - Wrong replies with no verdict: "7 ke barabar", "5 ke barabar".
  - **s2 e2** (1): "baayein wale ka zyada".
  - **s2 asked step** (4), invited by "pehle kya dekhna hoga?": "jagah dekhna hoga", "uski jagah dekhni hogi", "pehle jagah dekhni hogi", "kis jagah par hai woh dekhenge".
  - **s3 asked step** (1): "sau mein shunya" is **marked wrong in code** ("Nahi, yeh nahi hai"). "sau mein 0" is accepted.
  - **s3 c2** (1): "800060 nahi, 8060", a correction of the wrong value the card states.

## Replies the grader marks wrong (outside scope)
- A correction said cold to a write-the-number card, where no one stated the wrong value: "600010028 nahi, 6128", plus 12 more like it (s1 e2, yourStep, c1, c2, rem[1].then; s2 c2, rem[1].then; s3 e1, e3, yourStep, c1, rem[0].then, rem[1].then).
- s2 rem[0].then "4000 ke barabar" (not invited there).

## The ninth reader's rows
| Row | Verdict |
|---|---|
| A1 | Cured for its forms (7/7), but by something worse: this read's A1 and B1. |
| B1 | Cured for its forms (7/7). The kind stands (rem[0].then wrong side). |
| B2 | Cured for its forms (9/9). The kind stands (s1 c3, s2 c3). |
| C1 | Cured (3/3 misconception). |

## Questions for main
- Should the "X nahi, Y" correction to a write-the-number card that stated no wrong value count as M16's bare correction, or as a multi-number reply? I read it as a multi-number reply. If it is a bare correction, add 13 misses.

Ready for a judged run: no. A1 and B1 stand in the way, and the sample has 36 misses (over 2).
