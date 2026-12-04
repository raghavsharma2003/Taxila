# Author report, c5-maths-ch02-t01 (round d39)

Full old → new list: `docs/design/round7/rounds/d39/changes/c5-ch02-t01.md`.

## Part 1 (1a row 1, steering 22, blocks the cap)
| Field | Old → new |
|---|---|
| `s1 remediation[2].simpler` | "Ek lambi chocolate ko neeche wali sadak ke gaps jitne …" → "Is sadak par 7 barabar gaps hain. Ek lambi chocolate ke 7 barabar hisse karo toh ek hissa 1/7 hai; khilone ka ek gap bhi waise hi 1/7 kilometre hai. Jitne gaps, utne hisse." |

I changed the sentence, not the board. The walk says it over the remediation's own one-road board (`den` 7), and the two-road board is the follow-up card's reveal. Walked: steering 22 is said over `den` 7, then the card board comes back at "Chalo"; the child answers 1/6.

## Part 2 (section 2)
| Row | Old → new |
|---|---|
| Hindi forms (steady 38, stuck 10, offtopic 32) | three `hindi` forms rewritten in plainer Hindi, using the lesson's words (line, gap, mark), and not repeating the hint |
| Repeated frame (steady 14, stuck 64) | s1 e3 prompt "Ab wahi 0 se 1, …" → "Isi line ko 10 barabar gaps mein bhi kaata hai. …"; s2 e1 prompt "Is baar line 8 …" → "Ab isi line par 8 barabar gaps bhi bane hain. …" |
| Bridge simpler (stuck 62) | → "Agle hisse mein 0 se ek nahi, kai gap chalenge. Jitne gap chaloge, wahi ginti fraction mein upar aayegi." |
| Close never ties "dhai sau metre" (steady 26) | `s1 workedExample.why` → "4 barabar gaps mein har gap 1/4 kilometre hai, chahe metre mein naapo; pehla khamba theek ek gap par hai" |

Left: "Ab tak samajh aaya?" after "nahi" (the walk's).

## Part 3 (section 4)
- **4.3:** `asideReturn[2]` → "Chalo, ab {aside} ki baat karte hain: usme tumhare saath kaun-kaun hota hai?". Pending `returnColdAfterVerdict` went from 2 to 0 (steady 120, offtopic 162).
- **4.5:** the three `wrap.ack` forms are now written by kind (checked with `ackFitting`):
  - "mushkil" → [1] "Achha, sun liya; mushkil lage toh bhi chalega." or [2] "Samajh gayi; abhyaas se mushkil kam hoti hai."
  - a liking → [0] "Batane ke liye shukriya, yeh sunkar khushi hui."
- **4.13/4.14:** the teachback answer board's mark 9 is now labelled "9/7 = 1 2/7".
- **1a asidePark:** the script already has a true kept form ([2]). Left.
- **Not mine:** 4.2 "Arre wah/Oho, Rohit!" (`data/lesson-aside-replies.json`) and 4.12.

## Part 4
I checked 206 wordings: 41 against the screen the walk puts under them, and 165 against their own or kept board. I changed four:
- s2 e2 `whyAlt`: "4 gap ke baad bhi tum 1 se pehle ho" was untrue of the 3-gap line drawn → "1/5 wale 4 gap chalkar bhi …"
- s2 r3 `simpler`: "board par mark ek hi hai" → "woh ek hi patthar hai"
- s2 r2 `then.why`: it never said the answer → it now ends "toh woh 2/3 se pehle rukte hain"
- s3 worked `answer`: → "7/4 = 1 aur 3/4, yaani paune do" (the step accepts "paune do")

I could not see a screen for 75 captions (`viewCaption`, `answerViewCaption`, `pictureCaption`). I read them against the board's params, not a rendered second view. No `simpler` repeats its own say (highest in-order overlap 0.53).

## Keys re-solved
All untouched:
- s1 e3: 1/10
- s2 e1: 5/8
- s1 c2: 1/12
- s1 r3 then: 1/6
- s1 own step: 1/4 km
- s2 r2 then: before 2/3
- s3 own step: 1 aur 3/4
- teachback: 9/7

## Checks
- Checker: plain, `--standard` and `--d36` give the same result as before (only one info line's word count moved, 51 → 49). `--all` exits 0.
- Walk w5: exit 0 and every gated predicate 0. Pending counts: `thenHelpOtherBoard` 3 → 4 (steering 22, now true of its board), `returnColdAfterVerdict` 2 → 0.
- Tests: 57 pass, 1 fails. The failure is `tests/r8-picture-turn.test.mjs:46` (P6): `measured@1` went from 21/22 to 22/23. This script has no `measured` board, so another author's script moved it. My `fraction-line@1` count is unchanged (64/65).
- No test pins this script's old words.

## Commits
- 30fc3cd6b part 1
- 68250e570 part 2
- 18a382d30 part 3
- d843142b3 part 4
- this report

## Least sure (hear first)
1. **Steady and offtopic close of the s1 worked problem ("chahe metre mein naapo").** It is a weak tie: the checker refuses "250 metre" because no board can draw it.
2. **Steering 22.** The wording works on 7 and leaves the step to 6 to "jitne gaps, utne hisse".
3. **The asideReturn[2] form for an untold side-topic**, and the told one where it replaced "Sixer ki baat tumne ki thi: …" (the sixer is no longer named).
4. **The wrap acks for "anything else" answers** ("mushkil lage toh bhi chalega" to "theek tha").
