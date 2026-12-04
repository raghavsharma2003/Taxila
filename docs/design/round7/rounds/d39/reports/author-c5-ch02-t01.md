# Author report, c5-maths-ch02-t01 (round d39)

Full old → new list: `docs/design/round7/rounds/d39/changes/c5-ch02-t01.md`.

## Part 1 (1a row 1, steering 22)
`s1 remediation[2].simpler`: "Ek lambi chocolate ko neeche wali sadak ke gaps jitne …" → "Is sadak par 7 barabar gaps hain. Ek lambi chocolate ke 7 barabar hisse karo toh ek hissa 1/7 hai; khilone ka ek gap bhi waise hi 1/7 kilometre hai. Jitne gaps, utne hisse."

I changed the sentence, not the board. The walk says it over the remediation's own one-road board (`den` 7); the two-road board is the follow-up card's reveal. Walked: it is said over `den` 7, and the child then answers 1/6.

## Part 2 (section 2)
- **Hindi forms** (steady 38, stuck 10, offtopic 32): three `hindi` forms rewritten in plainer Hindi. They use the lesson's own words and do not repeat the hint.
- **Repeated frames** (steady 14, stuck 64): two prompts rewritten.
  - s1 e3 "Ab wahi 0 se 1, …" → "Isi line ko 10 barabar gaps mein bhi kaata hai. …"
  - s2 e1 "Is baar line 8 …" → "Ab isi line par 8 barabar gaps bhi bane hain. …"
- **Bridge simpler** (stuck 62): → "Agle hisse mein 0 se ek nahi, kai gap chalenge. Jitne gap chaloge, wahi ginti fraction mein upar aayegi."
- **Metres tie** (steady 26): s1 worked `why` now says "… har gap 1/4 kilometre hai, chahe metre mein naapo; …". The reason is said in all four walks. "Ab tak samajh aaya?" after a "nahi" is the walk's, so I left it.

## Part 3 (section 4)
- **4.3:** `asideReturn[2]` → "Chalo, ab {aside} ki baat karte hain: usme tumhare saath kaun-kaun hota hai?". `returnColdAfterVerdict` went from 2 to 0.
- **4.5:** the `wrap.ack` forms are now written by kind (checked with `ackFitting`). "mushkil" gets "Achha, sun liya; mushkil lage toh bhi chalega." or "Samajh gayi; abhyaas se mushkil kam hoti hai."; a liking gets "Batane ke liye shukriya, yeh sunkar khushi hui."
- **4.14:** the teachback answer board now labels its 9/7 mark "9/7 = 1 2/7".
- **1a asidePark:** the script already has a true kept form ([2]). Left.
- **Not this script's:** 4.2 (the name replies) and 4.12.

## Part 4
I checked 206 wordings: 41 against the screen the walk shows, 165 against their own or kept board. I changed four:
- s2 e2 `whyAlt`: "4 gap ke baad bhi …" was untrue of the 3-gap line drawn → "1/5 wale 4 gap chalkar bhi …"
- s2 r3 `simpler`: "board par mark ek hi hai" → "woh ek hi patthar hai"
- s2 r2 `then.why`: it now says the answer ("… toh woh 2/3 se pehle rukte hain")
- s3 worked `answer`: → "7/4 = 1 aur 3/4, yaani paune do" (the step accepts "paune do")

I had no screen for 75 captions; I read them against the board's params, not a rendered view. No `simpler` repeats its own say (highest in-order overlap 0.53).

## Keys re-solved
All untouched: 1/10, 5/8, 1/12, 1/6 km, 1/4 km, before 2/3, 1 aur 3/4, 9/7.

## Checks
- **Checker:** plain, `--standard` and `--d36` give the same result as before. `--all` exits 0.
- **Walk:** exit 0, every gated predicate 0.
- **Tests:** 57 pass, 1 fails. The failure is `tests/r8-picture-turn.test.mjs:46` (P6): `measured@1` went from 21/22 to 22/23. This script has no `measured` board, so another author's script moved it; my `fraction-line@1` count is unchanged. No test pins this script's old words.

## Commits
30fc3cd6b, 68250e570, 18a382d30, d843142b3 (parts 1 to 4), c3f2373cd (this report).

## Hear first
1. **The s1 worked close ("chahe metre mein naapo").** It is a weak tie: the checker refuses "250 metre" because no board can draw it.
2. **Steering 22.** The wording works on 7 and leaves the step to 6 gaps to the child.
3. **asideReturn[2].** It is now said to a child who told a side-topic, in place of the walk's "Sixer ki baat tumne ki thi …", and the sixer is no longer named.
4. **The wrap acks** heard by "anything else" answers.
