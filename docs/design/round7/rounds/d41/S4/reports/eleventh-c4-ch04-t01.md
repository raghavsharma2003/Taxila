# UNFINISHED. Eleventh read: c4-ch04-t01 (staged), round d41 S4

Stopped on main's order. Heard 0069bae8c..7ca88704d. Scratch: `d41/r11-c4-ch04-t01/`.

## What was checked
- **Checker:** six modes exit 0. `--d32 --standard` fails only on the three M8a rows. `--all` exits 0.
- **Walk:** red only at steering 16 (M4) and steering 18 (knock-on, M8b). Same as the tenth read.
- **(a) A or B outside reply forms:** none found.
  - The new rem[0].then Hindi form was heard in a drive. It is true of the board as held ("Likha number 7284").
  - The three "…ki keemat kitni hai?" forms were heard over place-value@1.
- **Tenth reader's rows:**

| Row | Verdict |
|---|---|
| A1 | Cured. Every question form ("kya hai?", "hai?", "sach mein?"…) now reads wrong. |
| B1 | Cured for reaskRunning and reaskSameAfterHelp (0 on 161 Hindi drives). Worse in reply forms: see the sample. |
| Sample rows | All 30 cured. |

- **(b) Generated sample:** 575 right forms and 307 wrong forms over 30 cards, driven plain and after the Hindi form (1764 drives).
  - In-scope right forms not taken: **91** (two generator glitches dropped).
  - Wrong forms read correct: **0**.
  - **Told WRONG (14):**
    - rem[0].then: "sankhya sahi/theek hai", "number sahi/theek hai", "yeh theek hai", "(haan,) sahi utaara", "usne theek likha", "usne sahi utaara". The new Hindi form invites these ("Board wali sankhya…", "utaara").
    - s1 c3 and s2 c3: "nahi, bilkul nahi", "nahi nahi".
    - s3 step: "haan, shunya".
  - **Unheard, sent to the model (77):**
    - rem[0].then (21): "board wali sankhya sahi/theek hai", "haan, {yeh/sankhya/number…} sahi/theek hai", "{haan,} Zoya ne sahi/theek likha (hai)/utaara", "haan, usne theek likha/sahi utaara", "(haan,) galat nahi hai".
    - s1 c3 (25): "{nahi,} {usne/Zoya ne} galat padh liya / theek nahi bola / galat bola", "Zoya ne {theek/sahi nahi padha, galat padha}", "nahi, usne sahi nahi padha", "(nahi,) padhna galat hai", "nahi, aath hazaar chhe sau chaudah hai".
    - s2 c3 (10): "(nahi,) yeh baat sahi/theek nahi hai", "(nahi,) (aisa) maan nahi sakte", "value sirf 5 nahi hai", "(nahi,) Zoya galat hai", "Zoya ki baat galat hai".
    - s2 e2 (6): "baayein wali sankhya ka", "baayein wale ka bada", "baayein ka bada hai", "baayein wale ki value/keemat zyada hai", "baayein wale ka 2 zyada hai".
    - s2 step (12): "{uski/ank ki} jagah dekhenge/dekhunga/dekhungi/dekhni padegi", "ank ki jagah dekhni hogi", "kaunsi/woh kis jagah par hai", "jagah dekhte hain".
    - s2 c2 (1): "kul 6043 pencil".
    - s3 c2 (2): "nahi, 8060 (hoga)".
  - Wrong forms that hear only a bare reask (not misses; listed): 87, mostly negated forms on rem[0].then ("sankhya galat hai", "galat utaara").
    - After the Hindi form, these and the unheard right forms make gated `reaskReturn` fire ("ab pehle wale sawaal ko phir se dekhte hain"; 44 of 161 Hindi drives).
  - Not counted: s2 rem[0].then "4000 / chaar hazaar ke barabar" (to the model), invited by sayAlt's "hazaar ke barabar".
  - Files: `s/peek.json`, `s/gen.mjs`.

## What was not checked
- **(c) The G4 wall:** not run. A scratch copy with the topic on `STAGED` (and its length pin set to 4) is ready at `r11-c4-ch04-t01/g4/`.
- The full check-run over all 1764 drives was stopped. Only the 161 Hindi drives were checked.

Ready for a judged run: no. There are 91 misses (14 of them a right answer told wrong), and G4 was not run.
