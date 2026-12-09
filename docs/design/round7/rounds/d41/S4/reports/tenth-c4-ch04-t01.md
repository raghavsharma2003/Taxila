# Tenth read: c4-ch04-t01 (staged), round d41 S4

Heard 8e1abd6e0..0069bae8c. Scratch: `d41/r10-c4-ch04-t01/`.

- **Checker:** six modes exit 0. `--d32` fails only on the three M8a rows. `--all` exits 0.
- **Walk:** red only at steering 16 (M4) and steering 18 (knock-on, M8b).
- **G4 wall:** 24/24 pass. The wall does not load this script, so I ran its G4 logic on it in `probe/`: 516 right forms and 1054 wrong forms, with no breach.

## A
- **A1. rem[0].then: the tail's bare "hai" and "sach" make a question read right.**
  - "kya hai?", "matlab kya hai?", "hai?", "sach mein?" and "kya sach hai?" all hear "Bilkul sahi", plain and after the Hindi form (`s2/` q0-q7, 20/20).
  - At 8e1abd6e0 every one of them read wrong.
  - Both forms fail M17's wrong-side check, so they are removed.

## B
- **B1. rem[0].then's Hindi form ends on the prompt's own question word for word ("…Kya yeh sahi hai?").**
  - Gated reaskRunning and reaskSameAfterHelp fire on every Hindi request at this card (29/29; `s2/h-*` row 8).
  - The form must end on another question, and its accept list must take what that question invites.

## Fresh sample (M17)
- **Sample:** 122 fresh in-scope forms (70 right, 52 wrong), each driven plain and after the Hindi form.
- **Misses: 36.**
  - **s1 c3** (7), to the model: "usne theek/sahi nahi padha", "nahi, usne theek nahi padha", "(nahi,) padhna sahi nahi hai", "forty galat hai", "nahi, forty nahi fourteen hai".
  - **rem[0].then, right side** (4), to the model: "haan, yeh sahi likha hai", "haan, seven thousand two hundred eighty-four hai", "haan, ankon mein sahi likha", "haan, yahi number hai".
  - **rem[0].then, wrong side** (5), no verdict: "sahi nahi", "(nahi,) yeh sahi nahi hai", "(nahi,) yeh galat hai".
  - **s2 c3** (4): "nahi, value 5 nahi hai", "nahi, aisa nahi hai", "baat theek nahi hai", "maan nahi sakte".
  - **"ke barabar"** (9), invited by the Hindi forms of s2 e1, s2 yourStep and s2 c1:
    - Right replies to the model: "7000/70/50 ke barabar", plus the Hindi-word forms.
    - Wrong replies with no verdict: "7 ke barabar", "5 ke barabar".
  - **s2 e2** (1): "baayein wale ka zyada".
  - **s2 asked step** (4), invited by "dekhna hoga": "jagah dekhna hoga" and three like it.
  - **s3 asked step** (1): "sau mein shunya" is **marked wrong in code**. "sau mein 0" is accepted.
  - **s3 c2** (1): "800060 nahi, 8060".

## Replies the grader marks wrong
- 13 cold corrections on write-the-number cards ("600010028 nahi, 6128" and 12 more like it).
- s2 rem[0].then "4000 ke barabar".

## The ninth reader's rows
| Row | Verdict |
|---|---|
| A1 | Cured for its forms, but by something worse: this read's A1 and B1. |
| B1 | Cured for its forms. The kind stands (rem[0].then wrong side). |
| B2 | Cured for its forms. The kind stands (s1 c3, s2 c3). |
| C1 | Cured. |

## Questions for main
- Is a cold "X nahi, Y" on a card that stated no wrong value a bare correction, or a multi-number reply? I read it as multi-number. If it is a bare correction, add 13 misses.

Ready for a judged run: no. A1 and B1 stand in the way, and the sample has 36 misses (over 2).
