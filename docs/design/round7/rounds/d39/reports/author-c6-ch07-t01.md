# Author report, round d39: c6-maths-ch07-t01 (live)

Full list: `changes/c6-ch07-t01.md`.

## Part 1 (order 1a)
- **steady 78 (Blocks)**, `s3 workedExample.answer`: "har bachche ko 5/3 laddoo milta hai" → "…, yaani 1 aur 2/3 laddoo".
- **steady 38**, `s2 steps[0].ask.right`: "Haan, pehle har dost ka hissa, har option mein." → "Haan, har dost ka hissa: 2 doston mein 1/2, 4 mein 1/4, 7 mein 1/7."

## Part 2 (section 2)
- **C1/4.7:** s1 e1 `pointAlt` no longer uses the hook's roti-sharing; it now says "…4 barabar hisson ko jodo, toh poori roti banti hai…". s1 e1 `simpler` (stuck 12) is now "1/4 ko ek-chauthai bhi kehte hain…".
- **C2:** s1 `remediation[0].say` is now "…ek hissa teen baar rakho toh poori patti banti hai… Doosri ka koi hissa teen baar mein patti nahi banata." s1 e2 `whyAlt` is now "Agar teeno hisse 1/3 hote, toh teeno ek jitne lambe hote…".
- **C3/4.3/4.4:** `asideReturn[1]` is now "Chalo, ab {aside} ki baat: usmein tumhare saath kaun-kaun hota hai?" and `[2]` is "Ab {aside} ki baari: yeh tumhe kisne sikhaya tha?". Stuck 58's return no longer opens cold (pending 1 → 0).
- **"6 nahi" three times:** cut from s1's close `why`.
- **steady 68:** `whyShort` is now "har ek ko poori chikki, aur bachi chikki ka 1/5".
- **Left, C8/4.13 answer boards:** the order says the checker's rule for them comes first.

## Part 3 (section 4)
- **4.5:** `wrap.ack[2]` "Hmm, achha, sun liya." → "Achha, sun liya; aisa lagna bilkul theek hai."
- Through the walk's `ackFitting`: "thoda mushkil tha" can get it; a child who liked it never does.
- Already true here: a kept `asidePark` form; an answer board for the closing question.

## Part 4
- **Checked:** 154 wordings, 137 of which name a figure, a number or "yahan/is". 33 checked against the walk's held page, the rest against their own board or `pictureBoard`.
- **Changed (8):** s1 e2 `whyAlt` ("is patti" was said over the A/B board), s1 e2 `simpler`, s1 `steps[1].simpler`, s2 e2 `whyAlt` (patti → chocolate), s2 e2 `simpler` ("Teeno" over two bars), s2 `steps[1].simpler`, s3 e2 `simpler`, s3 e3 `simpler`.
- **Left:** s3 e1 `simpler`, because two rewrites tripped the board gate (W10).
- **No screen seen:** `viewCaption` second views.

## Re-solved
5/3 = 1 and 2/3; 1/2, 1/4, 1/7; 30 ÷ 6 = 5; 6/5 = 1 + 1/5. No key or accept list changed.

## Checks
- **Checker:** plain, `--standard` and `--d36` give the same output as before. `--all` exits 1, but only on c5-maths-ch02-t03.
- **Offline walk:** exit 0, every gated predicate 0. Each changed row is said once and is true of its held board.
- **Named tests:** 57 pass, 1 fails. `r8-picture-turn` P6 (`measured@1` 21/22 → 22/23) is not mine: this script has no `measured@1`.
- **Pinned by my change:** `tests/r8-d37-054d.test.mjs:88` expects null for a verdict-led return after a told side-topic in this script. It now gets back-to form `[1]`, as the order asks.
- **Not mine:** `r8-d37-054d.test.mjs:98` and `:176`, and `r8-d36-checker.test.mjs:117`.

## Commits
80fdf6574, a706cc9c9, 4c0e28890, e2ffced99 (parts 1 to 4), then the report.

## Least sure (hear first)
1. On the told path of s3's own step (not walked), its `why` says "5/3, yaani 1 aur 2/3", and the close then says the pair again.
2. Return `[2]` after "sixer maara" keeps the topic but not the sixer. Keeping it needs `{said}` (the walk's).
3. In offtopic, the Virat line has shifted to "sabse achha kya lagta hai?" followed by "Oho, batting!". (the walk's, 4.2).
4. Over a bar drawn 1/2, 1/4, 1/4, does a child see that no part fits three times?
