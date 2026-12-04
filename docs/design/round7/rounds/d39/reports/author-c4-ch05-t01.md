# Author report: c4-maths-ch05-t01 (round d39)

Full old → new list: `docs/design/round7/rounds/d39/changes/c4-ch05-t01.md`.

**Part 1.** No blocking row is this topic's; its 1a row (kept park form) is in part 3.

**Part 2 (section 2).**
| Row | Old → new |
|---|---|
| stuck 30/32: `remediation[1].simpler` same idea as `sayAlt` | "Khaane se pehle wali poori chocolate ke saare tukde neeche wale number mein jaate hain…" → "Fraction ko neeche se upar padho: poori chocolate ke itne tukdon mein se, itne tukde khaye gaye. Har jawab ko isi tarah padh kar jaancho." (a new handle: read the fraction as "itne mein se itne"; said over its own 10-piece board, true there) |
| steering 8 / stuck 10: e1 `hindi`, `simpler` | "…kitna hai, fraction mein?" → "…kitna hai?"; simpler "Dono gintiyan fraction mein kahan jaati hain" → "kaunsi ginti upar likhi jaati hai aur kaunsi neeche" |
| steady 36: c1 `hindi` | "…sab ek size ke nahi…" → "Laddoo toot kar 3 tukde hue, aur teeno barabar nahi hain…" (the checker refuses "aadha/ek-tihaai" here) |
| offtopic 32: "bhinn" | "Jo tukde kha liye, unka theek bhinn 2/4 hai ya 2/2?" → "Chocolate ke jo tukde kha liye gaye, unke liye kiski baat theek hai: Pinky ki 2/4 wali, ya Golu ki 2/2 wali?" |
Left: `terms[0]` "bhinn" (a glossary entry for matching, never spoken).

**Part 3 (section 4, 1a last row).**
| Row | Old → new |
|---|---|
| 1a: kept park | `asidePark[2]` "{aside} ki baat thodi der mein karenge." → "{aside} ki baat mujhe yaad hai, yeh kaam hote hi zaroor karenge." (`asideAgainLine` now returns it in place of "Cricket wali baat maine likh li hai.") |
| 4.5 goodbye (steady 108) | `wrap.ack[1]` "Hmm, theek hai, samajh gayi." → "Achha, tumne dil se bataya, shukriya."; `[2]` "Achha, theek hai, maine sun liya." → "Sun liya, mushkil laga toh koi baat nahi." The new walk's steady 313 to "thoda mushkil tha": "Sun liya, mushkil laga toh koi baat nahi." |
| 4.12 (steady 92/96) | `afterWorked[1]` "Chalo, ab tumhari apni baari." → "Agla sawaal tum khud hal karo." |
Left: 4.13 (teachback already has an answer board); 4.14 K1 (true values, need boards not words); 4.2/4.6 forms are in `data/lesson-aside-replies.json`, not mine.

**Part 4.** 158 wordings checked; 1 changed: the Pinky card's `why` gains "Pinky wala" so, told alone, it names who is right. Remediation `say`/`simpler` are said over the remediation's own board (stuck 32's held pages; the checker's own-board gate agrees), so four wordings I first rewrote were true and were restored. Not reached in any walk, checked against their own boards only: skill 2 remediations [0] and [1], skill 3 remediation [0], skill 3 checks 1–2.

**Re-solved.** The Pinky card (key "Pinky", accepts untouched); c1 laddoo (1/2) from the new Hindi form; e1 roti (1/2) from the new Hindi form; the then-card from its new Hindi form. No key or accept list changed.

**Checks.** Checker plain, `--standard`, `--d36` pass as before (output identical); `--all` exits 1 on c5-maths-ch02-t03 (another author's script mid-edit), this topic ok. Offline walk exit 0, check-run exit 0, every gated predicate 0; the ungated hindiNewWords, requestHelped, wrapTwoTurns, hindiCard, authoredWhole and helpLadder rows are gone. Tests: 57 pass, 1 fails: `tests/r8-picture-turn.test.mjs:46` (P6), `measured@1` 22/23 against 21/22. This script has no `measured@1` board, so another author's change moved that count. No test pins this script's old words (`tests/r8-d34-052e.test.mjs` 164–169 uses old ack strings as literals, from its own fixture).

**Commits.** f50aed561 (parts 2–3, in one commit), b77c5fd13 (part 4), and this report's commit.

**Hear first (least sure).**
1. `wrap.ack[2]` is also eligible for a neutral reply ("theek tha") and for the turn-one ack after the key's check-in, where "mushkil laga toh" may land oddly.
2. `asidePark[2]` said at a FIRST park ("Cricket ki baat mujhe yaad hai…").
3. stuck 32: "Fraction ko neeche se upar padho…": is it clear to a class-4 child?
4. "2/4, Pinky wala" in the confirm after the child has just said "Pinky" (steady 37, stuck 102): is the extra phrase heard as noise?
